// Connects the browser to the game, which is written in Blood. This only passes the finger in,
// finished pixels and sound samples out, and keeps the child's progress, because WebAssembly cannot reach the browser by itself.
const canvas = document.getElementById("screen"), context = canvas.getContext("2d", { alpha: false });
const CHUNK = 512;
try {
  const { instance } = await WebAssembly.instantiateStreaming(fetch("game.wasm"));
  const blood = instance.exports;
  blood.__wasm_call_ctors?.();
  const reserve = (size) => {
    const at = blood.blood_alloc(size, 16) >>> 0;
    if (!at) throw new Error("out of memory");
    new Uint8Array(blood.memory.buffer, at, size).fill(0);
    return at;
  };
  const world = reserve(blood.game_size()), samples = reserve(CHUNK * 4);
  const pixels = reserve(320000 * 4);
  let image;
  blood.game_start(world, 1, Date.now() >>> 0);

  // ── Progress: a few numbers that stay on this device ──
  const NAME = "hippos-picnic", count = blood.game_kept(), notes = reserve(count * 4);
  let saved = "";
  try {
    saved = localStorage.getItem(NAME) ?? "";
    const numbers = saved.split(",").map(Number);
    if (numbers.length === count) {
      new Uint32Array(blood.memory.buffer, notes, count).set(numbers);
      blood.game_recall(world, 1, notes, count);
    }
  } catch { /* Storage can be switched off. Then each visit starts afresh. */ }
  function save() {
    blood.game_keep(world, 1, notes, count);
    const now = new Uint32Array(blood.memory.buffer, notes, count).join();
    if (now === saved) return;
    saved = now;
    try { localStorage.setItem(NAME, now); } catch { /* As above. */ }
  }
  setInterval(save, 1000);
  addEventListener("pagehide", save);

  // Every pixel of the game covers the same whole number of real ones, so that all stay square.
  function fit() {
    const real = devicePixelRatio || 1, wide = Math.round(innerWidth * real), tall = Math.round(innerHeight * real);
    let block = Math.max(1, Math.round(Math.min(wide, tall) / 180));
    while (Math.ceil(wide / block) * Math.ceil(tall / block) > 320000 || wide / block > 2000) block++;
    canvas.width = Math.max(60, Math.ceil(wide / block));
    canvas.height = Math.max(60, Math.ceil(tall / block));
    canvas.style.width = `${(canvas.width * block) / real}px`;
    canvas.style.height = `${(canvas.height * block) / real}px`;
    blood.game_fit(world, 1, canvas.width, canvas.height);
    image = context.createImageData(canvas.width, canvas.height);
  }
  addEventListener("resize", fit);
  fit();

  // ── The finger: the first one counts, so that a resting palm does not steal the food ──
  let finger = null, at = [0.5, 0.7], touching = false, fresh = false;
  const place = (e) => { at = [e.clientX / canvas.clientWidth, e.clientY / canvas.clientHeight]; };
  addEventListener("pointerdown", (e) => {
    startSound();
    if (finger !== null) return;
    finger = e.pointerId; touching = fresh = true; place(e);
  });
  addEventListener("pointermove", (e) => { if (finger === null || e.pointerId === finger) place(e); });
  for (const name of ["pointerup", "pointercancel"]) addEventListener(name, (e) => {
    startSound(); // some browsers allow sound only once a finger has lifted
    fill(e);
    if (e.pointerId !== finger) return;
    finger = null; touching = false;
  });
  addEventListener("blur", () => { finger = null; touching = false; });
  addEventListener("contextmenu", (e) => e.preventDefault());
  for (const name of ["touchstart", "touchmove", "touchend", "gesturestart", "dblclick"]) {
    addEventListener(name, (e) => { if (e.cancelable) e.preventDefault(); }, { passive: false });
  }

  // Android phones and tablets go full screen, so that small hands do not hit the browser's buttons.
  // An iPad leaves full screen when a finger swipes down, so there the Home Screen icon does it instead.
  function fill(e) {
    if (e.pointerType !== "touch" || "standalone" in navigator || document.fullscreenElement) return;
    document.documentElement.requestFullscreen?.({ navigationUI: "hide" }).catch(() => {});
  }

  // ── Sound: the game makes the samples, and the browser plays them ──
  let audio, until = 0;
  function startSound() {
    audio ??= new AudioContext();
    if (audio.state !== "running" && !document.hidden) audio.resume();
  }
  document.addEventListener("visibilitychange", () => { if (document.hidden) { save(); audio?.suspend(); } else audio?.resume(); });
  function playSound() {
    if (audio?.state !== "running") return;
    const now = audio.currentTime;
    if (until < now) until = now + 0.03;
    // Stays a little ahead, so that a slow picture leaves no gap.
    while (until < now + 0.08) {
      blood.game_sound(world, 1, samples, CHUNK, audio.sampleRate);
      const buffer = new AudioBuffer({ length: CHUNK, sampleRate: audio.sampleRate });
      buffer.copyToChannel(new Float32Array(blood.memory.buffer, samples, CHUNK), 0);
      const source = new AudioBufferSourceNode(audio, { buffer });
      source.connect(audio.destination);
      source.start(until);
      until += CHUNK / audio.sampleRate;
    }
  }

  let last = performance.now();
  function frame(now) {
    // A tap shorter than a frame still counts as a touch.
    blood.game_point(world, 1, at[0], at[1], touching || fresh ? 1 : 0);
    fresh = false;
    blood.game_step(world, 1, Math.min((now - last) / 1000, 0.05));
    last = now;
    blood.game_draw(world, 1, pixels, canvas.width * canvas.height);
    // Looked up anew each time, because the memory moves when it grows.
    image.data.set(new Uint8Array(blood.memory.buffer, pixels, image.data.length));
    context.putImageData(image, 0, 0);
    playSound();
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
} catch (error) {
  const problem = document.getElementById("problem");
  problem.textContent = `The game could not start: ${error.message}`;
  problem.hidden = false;
  throw error;
}

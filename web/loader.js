// Connects the browser to the game, which is written in Blood. This only passes keys and touches in,
// and finished pixels and sound samples out, because WebAssembly cannot reach the browser by itself.
const KEYS = {
  KeyA: 1, ArrowLeft: 1, KeyD: 2, ArrowRight: 2, KeyW: 4, ArrowUp: 4, KeyS: 8, ArrowDown: 8,
  Space: 16, ShiftLeft: 32, ShiftRight: 32, Enter: 64, NumpadEnter: 64, Escape: 128, KeyP: 128, KeyC: 256,
};
const canvas = document.getElementById("screen");
const down = new Map(); // key or finger -> KEYS number
let audio;
let tapped = 0; // keys pressed since the last frame, so a quick tap is never missed

function press(name, key) { if (!down.has(name)) tapped |= key; down.set(name, key); startSound(); }

addEventListener("keydown", (e) => {
  if (!KEYS[e.code] || e.metaKey || e.ctrlKey || e.altKey) return;
  e.preventDefault();
  press(e.code, KEYS[e.code]);
});
addEventListener("keyup", (e) => down.delete(e.code));
addEventListener("blur", () => { for (const name of down.keys()) if (typeof name === "string") down.delete(name); });

// ── Phones and tablets: buttons on the screen, sideways, and full screen ──
const touch = matchMedia("(pointer: coarse)").matches;
const pad = document.getElementById("touch"), gate = document.getElementById("gate");
const upright = matchMedia("(orientation: portrait)");
const root = document.documentElement;
const goFull = root.requestFullscreen ?? root.webkitRequestFullscreen; // iPhones have neither
const isFull = () => !!(document.fullscreenElement ?? document.webkitFullscreenElement) || navigator.standalone === true
  || matchMedia("(display-mode: fullscreen), (display-mode: standalone)").matches;
let racing = false, plain = false;

function pause() { release(); if (racing) tapped |= KEYS.Escape; }
function release() {
  down.clear();
  for (const button of pad.querySelectorAll(".down")) button.classList.remove("down");
}
function checkGate() {
  const shut = touch && (upright.matches || !(plain || isFull()));
  if (shut && gate.hidden) pause();
  gate.hidden = !shut;
}

// Each finger holds one button, and can slide to its neighbours without lifting.
const fingers = new Map();
function hold(id, button) {
  const old = fingers.get(id);
  if (old === button) return;
  fingers.set(id, button);
  old?.classList.remove("down");
  button.classList.add("down");
  down.delete(id);
  press(id, Number(button.dataset.key));
}
function lift(e) {
  startSound(); // browsers allow sound only once a finger has lifted
  fingers.get(e.pointerId)?.classList.remove("down");
  fingers.delete(e.pointerId);
  down.delete(e.pointerId);
}
if (touch) {
  pad.hidden = false;
  pad.addEventListener("pointerdown", (e) => {
    const button = e.target.closest("[data-key]");
    if (button) { e.preventDefault(); hold(e.pointerId, button); }
  });
  addEventListener("pointermove", (e) => {
    const from = fingers.get(e.pointerId);
    const to = from && document.elementFromPoint(e.clientX, e.clientY)?.closest("[data-key]");
    if (to && to.parentNode === from.parentNode) hold(e.pointerId, to);
  });
  addEventListener("pointerup", lift);
  addEventListener("pointercancel", lift);
  addEventListener("contextmenu", (e) => e.preventDefault());
  document.getElementById("full").hidden = !goFull;
  document.getElementById("plain").classList.toggle("only", !goFull);
  document.getElementById("hint").hidden = !!goFull;
  document.getElementById("full").addEventListener("click", async () => {
    startSound();
    try {
      await goFull.call(root, { navigationUI: "hide" });
      await screen.orientation.lock("landscape"); // turns the picture by itself where allowed
    } catch { /* The page asks the player to turn the phone instead. */ }
    checkGate();
  });
  document.getElementById("plain").addEventListener("click", () => { plain = true; startSound(); checkGate(); });
  upright.addEventListener("change", checkGate);
  for (const name of ["fullscreenchange", "webkitfullscreenchange"]) document.addEventListener(name, checkGate);
  checkGate();
}
document.addEventListener("visibilitychange", () => {
  if (document.hidden) { pause(); audio?.ctx.suspend(); } else audio?.ctx.resume();
});

// ── Sound: the game makes the samples, and the browser plays them ──
function startSound() {
  audio ??= { ctx: new AudioContext(), until: 0 };
  if (audio.ctx.state !== "running" && !document.hidden) audio.ctx.resume();
}
const CHUNK = 512;
function playSound(fill) {
  if (audio?.ctx.state !== "running") return;
  const { ctx } = audio, now = ctx.currentTime;
  if (audio.until < now) audio.until = now + 0.03;
  // Stay a little ahead, so that a slow frame leaves no gap.
  while (audio.until < now + 0.07) {
    const buffer = new AudioBuffer({ length: CHUNK, sampleRate: ctx.sampleRate });
    buffer.copyToChannel(fill(ctx.sampleRate), 0);
    const source = new AudioBufferSourceNode(ctx, { buffer });
    source.connect(ctx.destination);
    source.start(audio.until);
    audio.until += CHUNK / ctx.sampleRate;
  }
}

// ── The game ──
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
  const game = reserve(blood.game_size()), picture = reserve(blood.screen_size());
  const pixels = reserve(640 * 240 * 4), samples = reserve(CHUNK * 4);
  const context = canvas.getContext("2d");
  let image;
  // The picture takes the shape of the window, so that it fills it.
  function fit() {
    canvas.width = blood.game_width(innerWidth, innerHeight);
    canvas.style.aspectRatio = `${canvas.width} / 240`;
    canvas.style.width = `min(100%, 100dvh * ${canvas.width} / 240)`;
    image = context.createImageData(canvas.width, 240);
  }
  addEventListener("resize", fit);
  fit();

  blood.game_start(game, 1, touch ? 1 : 0);
  canvas.addEventListener("pointerdown", (e) => {
    const box = canvas.getBoundingClientRect();
    blood.game_point(game, 1, picture, 1, (e.clientX - box.left) / box.width, (e.clientY - box.top) / box.height);
    startSound();
  });
  let last = performance.now();
  function frame(now) {
    let keys = tapped;
    for (const key of down.values()) keys |= key;
    tapped = 0;
    blood.game_step(game, 1, keys, Math.min((now - last) / 1000, 0.1));
    last = now;
    blood.game_draw(game, 1, picture, 1, pixels, image.width * 240, image.width);
    // Looked up anew each time, because the memory moves when it grows.
    image.data.set(new Uint8Array(blood.memory.buffer, pixels, image.data.length));
    context.putImageData(image, 0, 0);
    racing = blood.game_racing(game, 1) === 1;
    pad.classList.toggle("racing", racing);
    playSound((rate) => {
      blood.game_sound(game, 1, samples, CHUNK, rate);
      return new Float32Array(blood.memory.buffer, samples, CHUNK);
    });
    requestAnimationFrame(frame);
  }
  canvas.focus();
  requestAnimationFrame(frame);
} catch (error) {
  const problem = document.getElementById("problem");
  problem.textContent = `The game could not start: ${error.message}`;
  problem.hidden = false;
  throw error;
}

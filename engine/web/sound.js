// Plays the samples a game makes. Every game's page shares this.
//
// Phones often leave a page's sound dead after a trip to another app, a call or a lock, even while
// they say that it is running. So this drops it on the way out and opens a new one on the way back.
export const CHUNK = 512;
let audio, until = 0, wanted = false, seen = -1, stuck = 0;

function drop() {
  audio?.close().catch(() => {});
  audio = undefined;
  until = 0; seen = -1; stuck = 0;
}

/** Call it from every tap and key: browsers allow sound only after one. */
export function startSound() {
  wanted = true;
  if (document.hidden) return;
  audio ??= new AudioContext();
  if (audio.state !== "running") audio.resume().catch(() => {}); // the next tap tries again
}

/** Call it every frame. `fill(rate)` answers the next CHUNK samples. */
export function playSound(fill) {
  if (audio?.state !== "running") return;
  const now = audio.currentTime;
  // Its clock stands still when it is dead.
  if (now !== seen) { seen = now; stuck = performance.now(); }
  else if (performance.now() - stuck > 1500) { drop(); startSound(); return; }
  if (until < now || until > now + 1) until = now + 0.03;
  // Stays a little ahead, so that a slow picture leaves no gap.
  while (until < now + 0.08) {
    const buffer = new AudioBuffer({ length: CHUNK, sampleRate: audio.sampleRate });
    buffer.copyToChannel(fill(audio.sampleRate), 0);
    const source = new AudioBufferSourceNode(audio, { buffer });
    source.connect(audio.destination);
    source.start(until);
    until += CHUNK / audio.sampleRate;
  }
}

function back() { if (wanted && !document.hidden) startSound(); }
document.addEventListener("visibilitychange", () => { if (document.hidden) drop(); else back(); });
addEventListener("pagehide", drop);
addEventListener("pageshow", back);

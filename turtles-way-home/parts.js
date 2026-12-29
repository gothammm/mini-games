/// Parts of packed files, from the server of the page or another one. The browser keeps them, and lets the oldest go when it has no room.
const STORE = "bloodbit-parts";
const TOGETHER = 8;
/// A part that did not come is asked for again after so many milliseconds, and then after twice the time, up to the longest.
const AGAIN = 500;
const LONGEST = 30000;
const LATE = 20000;
const KEEP = 1000;

const NOTHING = new Uint8Array(0);

const parts = new Map();
const row = [];
let running = 0;

const wait = (time) => new Promise((then) => setTimeout(then, time));

async function kept(key) {
    try {
        const answer = await (await caches.open(STORE)).match(key);
        return answer && new Uint8Array(await answer.arrayBuffer());
    } catch {
        return undefined;
    }
}

async function keep(key, bytes) {
    try {
        const store = await caches.open(STORE);
        for (let tries = 0; tries < 8; tries++) {
            try {
                return await store.put(key, new Response(bytes));
            } catch {
                const old = await store.keys();
                await Promise.all(old.slice(0, Math.max(old.length >> 2, 1)).map((one) => store.delete(one)));
            }
        }
    } catch {
        // A private window keeps nothing, and the game goes on.
    }
}

async function ask({ path, at, size }) {
    const answer = await fetch(path, { headers: { range: `bytes=${at}-${at + size - 1}` }, signal: AbortSignal.timeout(LATE) });
    if (answer.status === 404 || answer.status === 403 || answer.status === 410) return null;
    if (!answer.ok) throw new Error(`${answer.status}`);
    const bytes = new Uint8Array(await answer.arrayBuffer());
    const part = answer.status === 206 ? bytes : bytes.subarray(at, at + size);
    if (part.length !== size) throw new Error("too short");
    return part;
}

async function bring(part) {
    const key = new URL(`${part.path}?at=${part.at}&size=${part.size}`, location.href).href;
    part.bytes = await kept(key);
    for (let time = AGAIN; part.bytes === undefined; time = Math.min(time * 2, LONGEST)) {
        try {
            part.bytes = await ask(part);
            if (part.bytes && !part.only) keep(key, part.bytes.slice());
            if (part.bytes && part.only) await keep(key, part.bytes);
        } catch {
            await wait(time);
        }
    }
    if (part.only && part.bytes) part.bytes = NOTHING;
}

async function work() {
    if (running >= TOGETHER || !row.length) return;
    running++;
    const part = row.shift();
    await bring(part);
    running--;
    work();
}

/// How many bytes of `path#at+size` are there: -2 while they come, and -1 when the server does not have them.
/// With a `!` at the end the browser only keeps them for later, after all that the game needs now.
export function partLength(name) {
    let part = parts.get(name);
    if (!part) {
        const [, path, at, size, later] = name.match(/^(.*)#(\d+)\+(\d+)(!?)$/);
        part = { path, at: Number(at), size: Number(size), only: later === "!", bytes: undefined };
        parts.set(name, part);
        const first = part.only ? -1 : row.findIndex(({ only }) => only);
        row.splice(first < 0 ? row.length : first, 0, part);
        work();
    }
    return part.bytes === undefined ? -2 : part.bytes === null ? -1 : part.bytes.length;
}

/// The bytes go to the game, and the page forgets them a moment later: the corners and the pictures of a small model can lie in the same part.
export function takePart(name) {
    const { bytes } = parts.get(name);
    setTimeout(() => parts.delete(name), KEEP);
    return bytes;
}

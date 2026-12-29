// The way of the package `lobby` to a server of `gate` with rooms. A page asks for it with `<meta name="bloodbit-lobby" content="wss://...">`.
// Without an address there it is the server that this page came from, when `?rooms` stands in the address of the page, else none.
const CARRIES = ["lobby ", "peers ", "realm ", "chat ", "voice "];
const KEY = "bloodbit lobby key";

const address = () => {
    const written = document.querySelector('meta[name="bloodbit-lobby"]').content.trim();
    if (written) return written;
    return new URLSearchParams(location.search).has("rooms") ? `${location.protocol === "https:" ? "wss" : "ws"}://${location.host}/play` : null;
};

const randomKey = () => Array.from(crypto.getRandomValues(new Uint8Array(16)), (byte) => byte.toString(16).padStart(2, "0")).join("");
const keptIn = (store) => {
    const key = store.getItem(KEY) ?? randomKey();
    store.setItem(KEY, key);
    return key;
};

// Who has the key is this player, so it stays in this browser and never goes into the game. A second window is somebody else while the first one is open.
const ownKey = () => new Promise((done) => {
    try {
        if (!navigator.locks) return done(keptIn(localStorage));
        navigator.locks.request(KEY, { ifAvailable: true }, (lock) => {
            done(keptIn(lock ? localStorage : sessionStorage));
            return lock ? new Promise(() => {}) : undefined;
        }).catch(() => done(randomKey()));
    } catch {
        done(randomKey());
    }
});

// A link as an invitation: the code stands behind `#`, which a browser sends to no server. It is taken out of the address, so that a reload does not go back into a room that is over.
const invited = (door) => {
    const code = new URLSearchParams(location.hash.slice(1)).get("join") ?? "";
    if (!/^[A-Za-z]{5}$/.test(code)) return;
    history.replaceState(history.state, "", location.pathname + location.search);
    door.send(`lobby invited ${code}`);
};

export const open = async (door) => {
    const server = address();
    if (!server) return door.send("lobby none");
    door.send(`lobby link ${location.origin}${location.pathname}${location.search.replace(/\s/g, "")}#join=`);
    // The part of the world, from the clock of the computer: `Europe/Rome` gives `europe`. More of it nobody needs.
    const region = Intl.DateTimeFormat().resolvedOptions().timeZone?.split("/")[0].toLowerCase() ?? "";
    if (/^[a-z]{1,16}$/.test(region) && region !== "etc" && region !== "utc") door.send(`lobby region ${region}`);
    addEventListener("hashchange", () => invited(door));
    invited(door);
    const key = await ownKey();
    const before = door.onmessage;
    let wire = null, wait = 500, hello = "hello", elsewhere = false;
    const connect = () => {
        wire = new WebSocket(server);
        wire.onopen = () => {
            wire.send(`lobby ${hello} ${key}`);
            hello = "again";
        };
        wire.onmessage = ({ data }) => {
            if (typeof data !== "string" || /[\r\n]/.test(data)) return;
            if (data === "lobby open") wait = 500;
            elsewhere ||= data === "lobby elsewhere";
            door.send(data);
        };
        wire.onclose = () => {
            wire = null;
            if (elsewhere) return;
            door.send("lobby lost");
            wait = Math.min(wait * 2, 10000);
            // A page in a hidden tab stands still, so it comes back when somebody looks at it.
            setTimeout(() => document.hidden ? document.addEventListener("visibilitychange", connect, { once: true }) : connect(), wait);
        };
    };
    door.onmessage = (line) => {
        if (!CARRIES.some((head) => line.startsWith(head))) return before?.(line);
        if (wire?.readyState === WebSocket.OPEN && wire.bufferedAmount < 65536) wire.send(line);
    };
    connect();
};

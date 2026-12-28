/*
  Keeps this device's Studio in step with the shared copy at /studio/sync.
  Loaded by /studio and /teleprompter, which go on reading and writing
  localStorage as before, so both still work offline.

  "studio:base" is the shared copy as this device last saw it. Comparing it with
  what is here and what is there tells who changed what, field by field:
  - changed on one side only: that side wins, deletions included
  - changed on both: this device wins, and the other text goes to Earlier versions
  - first sign-in on a device: the shared copy wins, this device's text is kept
    the same way
  The assistant's chat and the passcode stay on the device.
*/
(() => {
  const COLS = ["episodes", "tasks", "history"];
  const ls = localStorage;
  const same = (a, b) => JSON.stringify(a) === JSON.stringify(b);
  const isObj = (x) => !!x && typeof x === "object" && !Array.isArray(x);
  /* Throws on damaged data rather than reading it as "everything was deleted". */
  const read = (k) => JSON.parse(ls.getItem("studio:" + k) || "{}");
  const local = () => ({
    ...Object.fromEntries(COLS.map((c) => [c, read(c)])),
    templates: read("templates"),
    brief: ls.getItem("studio:brief") || "",
  });
  const store = (d) => {
    for (const k of [...COLS, "templates"]) ls.setItem("studio:" + k, JSON.stringify(d[k] || {}));
    ls.setItem("studio:brief", d.brief || "");
  };
  function base() {
    if (ls.getItem("studio:episodes") === null) return null;
    try { return JSON.parse(ls.getItem("studio:base")); } catch { return null; }
  }

  function merge(was, here, there, first, lost, path = []) {
    if (same(here, there)) return here;
    if (same(here, was)) return there;
    if (same(there, was)) return here;
    if (isObj(here) && isObj(there)) {
      const out = {};
      for (const k of new Set([...Object.keys(there), ...Object.keys(here)])) {
        const v = merge(isObj(was) ? was[k] : undefined, here[k], there[k], first, lost, [...path, k]);
        if (v !== undefined) out[k] = v;
      }
      return out;
    }
    if (here === undefined || (first && here === "")) return there;
    if (there === undefined || (first && there === "")) return here;
    const [win, lose] = first ? [there, here] : [here, there];
    if (path[0] === "episodes" && path.length === 3 && typeof lose === "string" && lose.trim())
      lost.push({ ep: path[1], field: path[2], old: lose, by: "sync", at: Date.now() });
    return win;
  }
  function combine(was, here, there) {
    const lost = [], out = merge(was || {}, here, there, !was, lost);
    for (const h of lost) out.history = { ...out.history, ["h" + Date.now().toString(36) + Math.random().toString(36).slice(2, 8)]: h };
    return out;
  }

  const api = {
    state: ls.getItem("studio:pass") ? "syncing" : "off",
    before: async () => {},   // the page saves half-typed text here
    onchange: () => {},       // newer content has arrived
    onstate: () => {},
    now, soon, signIn, signOut,
  };
  const setState = (s) => { api.state = s; api.onstate(s); };
  const stop = (code) => Object.assign(Error(code), { code });

  async function call(method, query, body, pass) {
    let res;
    try {
      res = await fetch("/studio/sync" + query, {
        method, body, cache: "no-store",
        headers: { "content-type": "application/json", "x-studio-passcode": encodeURIComponent(pass ?? ls.getItem("studio:pass") ?? "") },
      });
    } catch { throw stop("offline"); }
    const out = await res.json().catch(() => ({}));
    if (!res.ok) throw stop(out.code || "failed");
    return out;
  }

  async function round() {
    for (let i = 0; i < 6; i++) {
      await api.before();
      const was = base(), here = local();
      const got = await call("GET", was ? "?have=" + encodeURIComponent(was.v) : "");
      const there = got.data || was.data;
      const all = combine(was && was.data, here, there);
      let v = got.v;
      if (!same(all, there)) {
        try { v = (await call("PUT", "", JSON.stringify({ v, data: all }))).v; }
        catch (e) { if (e.code === "stale") continue; throw e; }
      }
      /* Anything typed while that was in flight is laid on top. */
      await api.before();
      if (!ls.getItem("studio:pass")) return;
      const latest = local(), out = combine(here, latest, all);
      if (!same(out, latest)) store(out);
      ls.setItem("studio:base", JSON.stringify({ v, data: all }));
      if (!same(out, latest)) api.onchange();
      if (!same(out, all)) soon();
      return;
    }
    throw stop("failed");
  }

  let running = null, timer;
  function now() {
    if (!ls.getItem("studio:pass")) { setState("off"); return Promise.resolve("off"); }
    if (running) { soon(); return running; }
    /* One tab at a time, or two tabs would fight over studio:base. */
    const work = () => navigator.locks ? navigator.locks.request("studio-sync", round) : round();
    running = work()
      .then(() => "ok", (e) => { if (!e.code) console.error(e); return e.code || "failed"; })
      .then((s) => { running = null; if (!ls.getItem("studio:pass")) s = "off"; setState(s); return s; });
    return running;
  }
  function soon() { clearTimeout(timer); timer = setTimeout(now, 1200); }

  /* The passcode is kept only once the website has accepted it. */
  async function signIn(pass) {
    try { await call("GET", "?have=", undefined, pass); } catch (e) { return e.code; }
    ls.setItem("studio:pass", pass);
    return now();
  }
  /* Clears this device. Refuses if something here has not been sent yet. */
  async function signOut() {
    if (running) await running;
    const s = await now();
    if (s !== "ok" || !same(local(), base()?.data)) return s === "ok" ? "failed" : s;
    clearTimeout(timer);
    for (const k of Object.keys(ls)) if (k.startsWith("studio:")) ls.removeItem(k);
    /* The teleprompter holds its own copy of any episode opened in it. */
    try {
      const own = JSON.parse(ls.getItem("tp:scripts") || "[]").filter((s) => !s.ep);
      ls.setItem("tp:scripts", JSON.stringify(own));
    } catch {}
    setState("off");
    return "off";
  }

  addEventListener("online", now);
  document.addEventListener("visibilitychange", now);
  setInterval(() => { if (!document.hidden && !["wrong_passcode", "not_set_up"].includes(api.state)) now(); }, 20000);
  setTimeout(now);
  window.StudioSync = api;
})();

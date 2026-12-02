/*
 * Role Radar — local demo runtime.
 *
 * In Claude, the artifact runtime provides window.claude.use("db") and
 * window.claude.use("user"). Outside Claude those don't exist, so this file
 * installs a small stand-in backed by localStorage and seeded from
 * data/sample-roles.json. It does nothing when the real runtime is present.
 *
 * Supported surface (only what index.html uses):
 *   db.collection(name).onSnapshot(cb, errCb)
 *   db.doc("col/id").get() / .set(data) / .update(patch) / .onSnapshot(cb, errCb)
 *   user.can(permission)
 *
 * Reset the demo: localStorage.removeItem("rr-demo-db") and reload.
 */
(function () {
  if (window.claude && typeof window.claude.use === "function") return;

  const KEY = "rr-demo-db";
  const listeners = new Set();
  let store = null;

  function load() {
    try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { return null; }
  }
  function persist() {
    try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {}
    listeners.forEach(fn => fn());
  }
  async function seed() {
    const saved = load();
    if (saved) return saved;
    let data = { roles: {}, meta: {}, settings: {} };
    try {
      const res = await fetch("data/sample-roles.json");
      if (res.ok) data = await res.json();
    } catch (e) { /* opened from file:// — fall back to the empty store */ }
    return data;
  }
  const ready = seed().then(s => { store = s; persist(); });

  const split = path => { const i = path.indexOf("/"); return [path.slice(0, i), path.slice(i + 1)]; };
  const snapDoc = (id, data) => ({ id, exists: data != null, data: () => (data == null ? undefined : { ...data }) });

  const db = {
    collection(name) {
      return {
        onSnapshot(cb) {
          const emit = () => {
            const col = (store && store[name]) || {};
            cb({ docs: Object.keys(col).map(id => snapDoc(id, col[id])) });
          };
          listeners.add(emit);
          ready.then(emit);
          return () => listeners.delete(emit);
        }
      };
    },
    doc(path) {
      const [col, id] = split(path);
      const read = () => (store && store[col] ? store[col][id] : undefined);
      return {
        async get() { await ready; return snapDoc(id, read()); },
        async set(data) { await ready; (store[col] ||= {})[id] = { ...data }; persist(); },
        async update(patch) {
          await ready;
          const cur = read();
          if (!cur) { const err = new Error("Document not found"); err.code = "not_found"; throw err; }
          store[col][id] = { ...cur, ...patch }; persist();
        },
        onSnapshot(cb) {
          const emit = () => cb(snapDoc(id, read()));
          listeners.add(emit);
          ready.then(emit);
          return () => listeners.delete(emit);
        }
      };
    }
  };
  const user = { async can() { return true; } };

  window.claude = { use: async cap => (cap === "db" ? db : cap === "user" ? user : null) };

  document.addEventListener("DOMContentLoaded", () => {
    const bar = document.createElement("div");
    bar.textContent = "Demo mode · sample data stored in this browser only";
    bar.style.cssText = "background:#151314;color:#fbfbfa;font:13px/1.4 system-ui,sans-serif;text-align:center;padding:6px 12px";
    document.body.prepend(bar);
  });
})();

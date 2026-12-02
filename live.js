/* The Feed Before Christmas — live data (Supabase). One room per city: ?city=frankfurt, default Berlin. */
window.TFBC = (() => {
  const API = "https://ktapwafcminratklzwox.supabase.co/rest/v1";
  const KEY = "sb_publishable_ZZhRZmCsRllyBw7vmC73dQ_rs2WEj8w"; // publishable key: safe in the page, writes only go through the game's functions
  const qs = new URLSearchParams(location.search);
  const city = /^f/i.test(qs.get("city") || "") ? "frankfurt" : "berlin";
  const QR = {"berlin": {"n": 33, "p": "M0 0h7v1h-7zM8 0h4v1h-4zM13 0h3v1h-3zM17 0h2v1h-2zM21 0h2v1h-2zM26 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM11 1h5v1h-5zM18 1h5v1h-5zM24 1h1v1h-1zM26 1h1v1h-1zM32 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h1v1h-1zM11 2h1v1h-1zM13 2h2v1h-2zM19 2h1v1h-1zM21 2h1v1h-1zM23 2h1v1h-1zM26 2h1v1h-1zM28 2h3v1h-3zM32 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h2v1h-2zM14 3h2v1h-2zM17 3h1v1h-1zM21 3h1v1h-1zM23 3h2v1h-2zM26 3h1v1h-1zM28 3h3v1h-3zM32 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM10 4h4v1h-4zM15 4h1v1h-1zM17 4h1v1h-1zM19 4h1v1h-1zM24 4h1v1h-1zM26 4h1v1h-1zM28 4h3v1h-3zM32 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM9 5h1v1h-1zM11 5h1v1h-1zM13 5h2v1h-2zM18 5h1v1h-1zM20 5h1v1h-1zM22 5h2v1h-2zM26 5h1v1h-1zM32 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h7v1h-7zM8 7h2v1h-2zM12 7h1v1h-1zM14 7h1v1h-1zM18 7h1v1h-1zM20 7h1v1h-1zM22 7h3v1h-3zM0 8h2v1h-2zM3 8h2v1h-2zM6 8h1v1h-1zM9 8h1v1h-1zM12 8h6v1h-6zM19 8h2v1h-2zM23 8h2v1h-2zM26 8h1v1h-1zM32 8h1v1h-1zM1 9h3v1h-3zM7 9h1v1h-1zM10 9h1v1h-1zM14 9h1v1h-1zM19 9h1v1h-1zM23 9h1v1h-1zM27 9h2v1h-2zM30 9h2v1h-2zM0 10h1v1h-1zM2 10h5v1h-5zM8 10h2v1h-2zM12 10h1v1h-1zM14 10h1v1h-1zM17 10h1v1h-1zM21 10h3v1h-3zM25 10h1v1h-1zM27 10h1v1h-1zM31 10h2v1h-2zM1 11h3v1h-3zM5 11h1v1h-1zM7 11h2v1h-2zM14 11h2v1h-2zM17 11h3v1h-3zM22 11h1v1h-1zM24 11h1v1h-1zM27 11h1v1h-1zM29 11h2v1h-2zM0 12h2v1h-2zM3 12h1v1h-1zM6 12h1v1h-1zM8 12h3v1h-3zM13 12h2v1h-2zM19 12h1v1h-1zM23 12h2v1h-2zM26 12h2v1h-2zM31 12h2v1h-2zM0 13h1v1h-1zM4 13h1v1h-1zM8 13h3v1h-3zM12 13h1v1h-1zM17 13h1v1h-1zM21 13h1v1h-1zM23 13h1v1h-1zM25 13h1v1h-1zM27 13h1v1h-1zM3 14h1v1h-1zM5 14h2v1h-2zM8 14h1v1h-1zM10 14h1v1h-1zM14 14h2v1h-2zM18 14h5v1h-5zM28 14h1v1h-1zM2 15h3v1h-3zM8 15h1v1h-1zM10 15h1v1h-1zM12 15h3v1h-3zM16 15h1v1h-1zM20 15h1v1h-1zM22 15h1v1h-1zM24 15h5v1h-5zM30 15h1v1h-1zM32 15h1v1h-1zM4 16h3v1h-3zM9 16h1v1h-1zM11 16h2v1h-2zM15 16h1v1h-1zM20 16h1v1h-1zM22 16h8v1h-8zM31 16h2v1h-2zM0 17h2v1h-2zM3 17h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM9 17h3v1h-3zM17 17h4v1h-4zM25 17h4v1h-4zM31 17h2v1h-2zM0 18h5v1h-5zM6 18h1v1h-1zM12 18h3v1h-3zM16 18h1v1h-1zM19 18h1v1h-1zM21 18h1v1h-1zM23 18h2v1h-2zM26 18h3v1h-3zM32 18h1v1h-1zM0 19h1v1h-1zM7 19h2v1h-2zM10 19h2v1h-2zM13 19h1v1h-1zM15 19h2v1h-2zM19 19h1v1h-1zM22 19h1v1h-1zM25 19h2v1h-2zM30 19h3v1h-3zM1 20h1v1h-1zM6 20h1v1h-1zM10 20h2v1h-2zM13 20h1v1h-1zM17 20h1v1h-1zM0 21h1v1h-1zM5 21h1v1h-1zM7 21h1v1h-1zM10 21h1v1h-1zM12 21h2v1h-2zM16 21h1v1h-1zM18 21h2v1h-2zM22 21h2v1h-2zM25 21h1v1h-1zM27 21h3v1h-3zM31 21h1v1h-1zM0 22h1v1h-1zM2 22h7v1h-7zM11 22h1v1h-1zM13 22h1v1h-1zM15 22h4v1h-4zM20 22h1v1h-1zM23 22h1v1h-1zM25 22h3v1h-3zM31 22h2v1h-2zM0 23h1v1h-1zM5 23h1v1h-1zM8 23h1v1h-1zM11 23h3v1h-3zM16 23h2v1h-2zM22 23h1v1h-1zM24 23h1v1h-1zM28 23h1v1h-1zM30 23h1v1h-1zM0 24h4v1h-4zM6 24h4v1h-4zM11 24h3v1h-3zM15 24h2v1h-2zM22 24h7v1h-7zM31 24h1v1h-1zM8 25h1v1h-1zM13 25h2v1h-2zM16 25h3v1h-3zM21 25h1v1h-1zM23 25h2v1h-2zM28 25h4v1h-4zM0 26h7v1h-7zM10 26h4v1h-4zM16 26h1v1h-1zM19 26h2v1h-2zM23 26h2v1h-2zM26 26h1v1h-1zM28 26h1v1h-1zM30 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM10 27h2v1h-2zM15 27h1v1h-1zM19 27h1v1h-1zM22 27h3v1h-3zM28 27h3v1h-3zM32 27h1v1h-1zM0 28h1v1h-1zM2 28h3v1h-3zM6 28h1v1h-1zM8 28h2v1h-2zM14 28h1v1h-1zM19 28h2v1h-2zM22 28h8v1h-8zM31 28h2v1h-2zM0 29h1v1h-1zM2 29h3v1h-3zM6 29h1v1h-1zM8 29h7v1h-7zM16 29h4v1h-4zM21 29h2v1h-2zM24 29h2v1h-2zM27 29h1v1h-1zM29 29h4v1h-4zM0 30h1v1h-1zM2 30h3v1h-3zM6 30h1v1h-1zM11 30h1v1h-1zM15 30h1v1h-1zM17 30h1v1h-1zM19 30h1v1h-1zM21 30h2v1h-2zM25 30h1v1h-1zM28 30h1v1h-1zM31 30h2v1h-2zM0 31h1v1h-1zM6 31h1v1h-1zM8 31h1v1h-1zM10 31h1v1h-1zM12 31h1v1h-1zM14 31h3v1h-3zM22 31h1v1h-1zM25 31h1v1h-1zM27 31h1v1h-1zM29 31h4v1h-4zM0 32h7v1h-7zM8 32h3v1h-3zM12 32h3v1h-3zM16 32h3v1h-3zM24 32h1v1h-1zM27 32h2v1h-2z"}, "frankfurt": {"n": 33, "p": "M0 0h7v1h-7zM10 0h1v1h-1zM12 0h1v1h-1zM14 0h1v1h-1zM16 0h1v1h-1zM18 0h4v1h-4zM23 0h1v1h-1zM26 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h1v1h-1zM10 1h1v1h-1zM13 1h1v1h-1zM15 1h1v1h-1zM18 1h1v1h-1zM22 1h1v1h-1zM24 1h1v1h-1zM26 1h1v1h-1zM32 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM12 2h1v1h-1zM16 2h1v1h-1zM21 2h3v1h-3zM26 2h1v1h-1zM28 2h3v1h-3zM32 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h3v1h-3zM12 3h4v1h-4zM17 3h1v1h-1zM20 3h1v1h-1zM22 3h3v1h-3zM26 3h1v1h-1zM28 3h3v1h-3zM32 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM16 4h1v1h-1zM19 4h2v1h-2zM23 4h2v1h-2zM26 4h1v1h-1zM28 4h3v1h-3zM32 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h2v1h-2zM11 5h2v1h-2zM15 5h4v1h-4zM20 5h2v1h-2zM26 5h1v1h-1zM32 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h1v1h-1zM24 6h1v1h-1zM26 6h7v1h-7zM9 7h3v1h-3zM14 7h3v1h-3zM18 7h2v1h-2zM21 7h4v1h-4zM0 8h5v1h-5zM6 8h4v1h-4zM11 8h1v1h-1zM13 8h2v1h-2zM16 8h2v1h-2zM20 8h1v1h-1zM22 8h4v1h-4zM27 8h1v1h-1zM29 8h1v1h-1zM31 8h1v1h-1zM1 9h2v1h-2zM4 9h2v1h-2zM10 9h1v1h-1zM12 9h2v1h-2zM19 9h5v1h-5zM26 9h1v1h-1zM30 9h3v1h-3zM0 10h2v1h-2zM3 10h2v1h-2zM6 10h1v1h-1zM8 10h1v1h-1zM10 10h1v1h-1zM13 10h4v1h-4zM20 10h3v1h-3zM25 10h3v1h-3zM29 10h1v1h-1zM31 10h1v1h-1zM0 11h1v1h-1zM2 11h4v1h-4zM12 11h1v1h-1zM15 11h1v1h-1zM18 11h2v1h-2zM21 11h1v1h-1zM23 11h2v1h-2zM28 11h1v1h-1zM30 11h1v1h-1zM1 12h1v1h-1zM5 12h2v1h-2zM9 12h2v1h-2zM12 12h3v1h-3zM16 12h2v1h-2zM20 12h1v1h-1zM22 12h1v1h-1zM24 12h2v1h-2zM27 12h3v1h-3zM0 13h2v1h-2zM3 13h1v1h-1zM7 13h2v1h-2zM13 13h1v1h-1zM16 13h2v1h-2zM19 13h2v1h-2zM23 13h1v1h-1zM26 13h1v1h-1zM31 13h2v1h-2zM0 14h5v1h-5zM6 14h2v1h-2zM9 14h1v1h-1zM11 14h3v1h-3zM15 14h1v1h-1zM18 14h1v1h-1zM20 14h2v1h-2zM25 14h1v1h-1zM31 14h1v1h-1zM0 15h1v1h-1zM2 15h1v1h-1zM7 15h1v1h-1zM9 15h3v1h-3zM14 15h3v1h-3zM21 15h1v1h-1zM24 15h2v1h-2zM30 15h1v1h-1zM6 16h2v1h-2zM11 16h1v1h-1zM13 16h5v1h-5zM22 16h1v1h-1zM24 16h2v1h-2zM27 16h2v1h-2zM31 16h1v1h-1zM0 17h1v1h-1zM2 17h2v1h-2zM8 17h1v1h-1zM12 17h1v1h-1zM16 17h1v1h-1zM18 17h6v1h-6zM25 17h2v1h-2zM29 17h1v1h-1zM31 17h2v1h-2zM0 18h2v1h-2zM4 18h3v1h-3zM8 18h2v1h-2zM13 18h5v1h-5zM20 18h3v1h-3zM24 18h2v1h-2zM27 18h1v1h-1zM29 18h1v1h-1zM31 18h1v1h-1zM2 19h1v1h-1zM5 19h1v1h-1zM8 19h3v1h-3zM12 19h1v1h-1zM15 19h1v1h-1zM20 19h3v1h-3zM27 19h1v1h-1zM30 19h1v1h-1zM1 20h2v1h-2zM4 20h3v1h-3zM8 20h1v1h-1zM12 20h3v1h-3zM17 20h1v1h-1zM19 20h1v1h-1zM22 20h1v1h-1zM25 20h1v1h-1zM28 20h1v1h-1zM31 20h1v1h-1zM0 21h1v1h-1zM5 21h1v1h-1zM8 21h1v1h-1zM10 21h1v1h-1zM14 21h1v1h-1zM16 21h1v1h-1zM18 21h4v1h-4zM23 21h1v1h-1zM25 21h2v1h-2zM29 21h1v1h-1zM31 21h2v1h-2zM0 22h1v1h-1zM3 22h2v1h-2zM6 22h2v1h-2zM9 22h1v1h-1zM11 22h2v1h-2zM14 22h3v1h-3zM18 22h1v1h-1zM25 22h1v1h-1zM27 22h1v1h-1zM29 22h1v1h-1zM31 22h1v1h-1zM0 23h1v1h-1zM2 23h2v1h-2zM8 23h1v1h-1zM11 23h1v1h-1zM14 23h1v1h-1zM21 23h1v1h-1zM23 23h2v1h-2zM27 23h1v1h-1zM29 23h2v1h-2zM0 24h1v1h-1zM2 24h1v1h-1zM5 24h3v1h-3zM11 24h1v1h-1zM13 24h3v1h-3zM17 24h1v1h-1zM19 24h2v1h-2zM24 24h6v1h-6zM32 24h1v1h-1zM8 25h2v1h-2zM12 25h1v1h-1zM14 25h1v1h-1zM16 25h5v1h-5zM23 25h2v1h-2zM28 25h3v1h-3zM32 25h1v1h-1zM0 26h7v1h-7zM8 26h1v1h-1zM13 26h1v1h-1zM15 26h2v1h-2zM20 26h1v1h-1zM22 26h3v1h-3zM26 26h1v1h-1zM28 26h1v1h-1zM30 26h2v1h-2zM0 27h1v1h-1zM6 27h1v1h-1zM9 27h2v1h-2zM12 27h1v1h-1zM16 27h1v1h-1zM19 27h3v1h-3zM23 27h2v1h-2zM28 27h5v1h-5zM0 28h1v1h-1zM2 28h3v1h-3zM6 28h1v1h-1zM8 28h2v1h-2zM12 28h3v1h-3zM16 28h2v1h-2zM19 28h1v1h-1zM22 28h1v1h-1zM24 28h5v1h-5zM0 29h1v1h-1zM2 29h3v1h-3zM6 29h1v1h-1zM8 29h2v1h-2zM14 29h1v1h-1zM18 29h2v1h-2zM23 29h3v1h-3zM28 29h1v1h-1zM30 29h1v1h-1zM0 30h1v1h-1zM2 30h3v1h-3zM6 30h1v1h-1zM8 30h5v1h-5zM14 30h3v1h-3zM20 30h2v1h-2zM23 30h1v1h-1zM26 30h1v1h-1zM29 30h1v1h-1zM31 30h1v1h-1zM0 31h1v1h-1zM6 31h1v1h-1zM8 31h2v1h-2zM11 31h1v1h-1zM16 31h1v1h-1zM19 31h4v1h-4zM26 31h1v1h-1zM29 31h2v1h-2zM0 32h7v1h-7zM8 32h1v1h-1zM11 32h2v1h-2zM17 32h3v1h-3zM22 32h1v1h-1zM24 32h2v1h-2zM27 32h1v1h-1zM31 32h1v1h-1z"}};
  const H = { apikey: KEY, "Content-Type": "application/json" };
  const LS = "tfbc-live-" + city;
  const load = () => { try { return JSON.parse(localStorage.getItem(LS)); } catch (e) { return null; } };
  const save = () => { try { localStorage.setItem(LS, JSON.stringify(T.me)); } catch (e) {} };
  const uuid = () => (crypto.randomUUID ? crypto.randomUUID() : "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === "x" ? r : (r & 3 | 8)).toString(16); }));
  const subs = new Set();
  const emit = () => subs.forEach(f => { try { f(); } catch (e) {} });
  const rpc = (fn, body) => fetch(API + "/rpc/" + fn, { method: "POST", headers: H, body: JSON.stringify(body) })
    .then(r => r.ok ? r.text().then(t => (t ? JSON.parse(t) : null)) : Promise.reject(new Error(fn + " " + r.status)));
  const get = (q) => fetch(API + q, { headers: H }).then(r => r.ok ? r.json() : Promise.reject(new Error(q + " " + r.status)));
  const T = {
    city, cityName: city === "frankfurt" ? "Frankfurt" : "Berlin",
    me: load(), players: [], revealed: false, online: null,
    qrPath: QR[city].p,
    on(f) { subs.add(f); return () => subs.delete(f); },
    join(name, av, col) {
      const me = T.me || { id: uuid(), secret: uuid(), pending: [] };
      Object.assign(me, { name: String(name || "Player").slice(0, 24), av: av | 0, col: col | 0, joined: true });
      T.me = me; save(); emit();
      return rpc("tfbc_join", { p_id: me.id, p_secret: me.secret, p_city: city, p_name: me.name, p_av: me.av, p_col: me.col })
        .then(() => { me.synced = true; save(); flush(); }).catch(() => { me.synced = false; save(); });
    },
    round(oks) {
      if (!T.me) return;
      T.me.pending = (T.me.pending || []).concat([oks.slice(0, 5).map(Boolean)]); save(); flush();
    },
    reveal(pin, on) { return rpc("tfbc_reveal", { p_city: city, p_pin: String(pin), p_on: !!on }).then(ok => { if (ok) { T.revealed = !!on; emit(); } return !!ok; }); },
    reset(pin) { return rpc("tfbc_reset", { p_city: city, p_pin: String(pin) }).then(ok => { if (ok) pollPlayers(); return !!ok; }); }
  };
  let flushing = false;
  function flush() {
    const me = T.me; if (!me || flushing) return;
    if (!me.synced) { if (me.joined) rpc("tfbc_join", { p_id: me.id, p_secret: me.secret, p_city: city, p_name: me.name, p_av: me.av, p_col: me.col }).then(() => { me.synced = true; save(); flush(); }).catch(() => {}); return; }
    if (!me.pending || !me.pending.length) return;
    flushing = true;
    // re-join first, so a phone still counts after the host cleared the test players
    rpc("tfbc_join", { p_id: me.id, p_secret: me.secret, p_city: city, p_name: me.name, p_av: me.av, p_col: me.col })
      .then(() => rpc("tfbc_round", { p_id: me.id, p_secret: me.secret, p_oks: me.pending[0] }))
      .then(() => { me.pending.shift(); save(); flushing = false; flush(); })
      .catch(() => { flushing = false; });
  }
  const proj = location.hash === "#screen";
  function pollRoom() {
    get("/rooms?select=revealed&city=eq." + city).then(r => { const v = !!(r[0] && r[0].revealed); T.online = true; if (v !== T.revealed) { T.revealed = v; emit(); } })
      .catch(() => { T.online = false; });
  }
  function pollPlayers() {
    if (!proj) return;
    get("/players?select=id,name,av,col,correct,answered,lights,joined_at,updated_at&city=eq." + city + "&order=updated_at.asc")
      .then(r => { const sig = JSON.stringify(r); if (sig !== T._sig) { T._sig = sig; T.players = r; emit(); } }).catch(() => {});
  }
  pollRoom(); pollPlayers(); flush();
  setInterval(pollRoom, proj ? 3000 : 6000);
  setInterval(pollPlayers, 3000);
  setInterval(flush, 10000);
  addEventListener("online", flush);
  return T;
})();

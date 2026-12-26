'use strict';
/* Version web : remplace la partie Android (lecture, téléchargement, partage) par les fonctions du navigateur. */
const WEB = (() => {
const BASE = 'https://quran-audio.abdeljawad.com/audio/ahmed_saleh_rajab/', D = document, W = window;
const iOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1;
const standalone = navigator.standalone === true || matchMedia('(display-mode: standalone)').matches;
const ls = { get(k, d) { try { return JSON.parse(localStorage.getItem(k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };
const url = s => BASE + String(s).padStart(3, '0') + '.mp3', dur = s => QA[s - 1][0] / 12;
let T; const applyFixes = (f, off) => { T = QA.map((r, i) => { let prev = -1; const n = r.length - 1; return r.slice(1).map((v, j) => prev = Math.max(prev + 1, Math.min(v + off + (f[(i + 1) + ':' + (j + 1)] || 0), dur(i + 1) - (n - j) * 50))); }); };
applyFixes(ls.get('fixes', {}), (ls.get('cfg', {}) || {}).offset || 0);
const count = s => T[s - 1].length, start = (s, a) => T[s - 1][a - 1], end = (s, a) => a < count(s) ? T[s - 1][a] : dur(s);

/* ---------- fichiers audio gardés sur l’appareil ---------- */
const STORE = 'audio-v1', files = new Set(ls.get('files', []));
const saveFiles = () => ls.set('files', [...files]);
const local = async s => { if (!files.has(s) || !W.caches) return null; const r = await (await caches.open(STORE)).match(url(s)); if (r) return r.blob(); files.delete(s); saveFiles(); return null; };
if (W.caches) caches.open(STORE).then(c => c.keys()).then(k => { const on = new Set(k.map(r => +r.url.slice(-7, -4))); for (const s of [...files]) if (!on.has(s)) files.delete(s); saveFiles(); }).catch(() => { });

/* ---------- lecture par morceaux coupés exactement au début d’une aya ---------- */
const OFF = 358; // étiquette ID3 (45 octets) + trame d’information : le son commence après
const el = new Audio(); el.preload = 'auto'; el.preservesPitch = true;
let q = null, seg = null, nextSeg = null, gen = 0, st = 'stopped', speed = 1, msg = '', direct = false, timer = 0, lastA = '', ranged = false; // ranged : le navigateur accepte les demandes partielles
const publish = () => { const o = { state: st }; if (q) Object.assign(o, { s: q.s, a: q.a, rv: q.rv, speed }); if (st === 'error') o.msg = msg; App.audio(o); meta(); };
const set = s => { if (s !== st) { st = s; publish(); } };
const frame = (b, i) => b[i] === 255 && (b[i + 1] & 0xfe) === 0xfa && (b[i + 2] >> 4) === 7;
const sync = b => { for (let i = 0; i < Math.min(b.length - 700, 1500); i++) if (frame(b, i) && (frame(b, i + 313) || frame(b, i + 314))) return i; return 0; };
async function bytes(s, a, b) {
  const f = await local(s); if (f) return new Uint8Array(await f.slice(a, b).arrayBuffer());
  for (let k = 0; ; k++) try {
    const r = await fetch(url(s), { headers: { Range: `bytes=${a}-${b - 1}` } }); if (!r.ok) throw new Error('HTTP ' + r.status);
    const u = new Uint8Array(await r.arrayBuffer()); if (r.status === 206) ranged = true; return r.status === 206 ? u : u.slice(a, b);
  } catch (e) { if (!ranged && e instanceof TypeError && await fetch(url(s), { method: 'HEAD', cache: 'no-store' }).then(r => r.ok, () => false)) throw new RangeError('partiel refusé'); if (k >= 2 || navigator.onLine === false) throw e; await new Promise(z => setTimeout(z, 500 << k)); }
}
/* morceau : ayat a0 à a1 de la sourate s ; from = premier instant (ms) */
async function make(s, a0, first, intro) {
  const max = q.ts === s ? Math.min(q.ta, count(s)) : count(s), from = intro && a0 === 1 ? 0 : start(s, a0); let a1 = a0;
  if (!q.rv) { const want = first ? 14000 : 120000; while (a1 < max && end(s, a1) - from < want) a1++; }
  const z = QA[s - 1][0], x = Math.min(z - 800, OFF + Math.round(from * 12)), y = a1 === count(s) ? z : Math.min(z, OFF + Math.round(end(s, a1) * 12)), b = await bytes(s, x, y), k = from === 0 ? 0 : sync(b);
  return { s, a0, a1, base: from + k / 12, url: URL.createObjectURL(new Blob([b.subarray(k)], { type: 'audio/mpeg' })) };
}
const drop = g => { if (g && g.url) URL.revokeObjectURL(g.url); };
const after = g => q.rv ? null : q.ts === g.s && g.a1 >= q.ta ? (q.rr ? [q.fs, q.fa] : null) : g.a1 < count(g.s) ? [g.s, g.a1 + 1] : g.s < 114 ? [g.s + 1, 1] : null;
function prefetch() { drop(nextSeg && nextSeg.v); nextSeg = null; const n = seg && !seg.direct && after(seg); if (!n || direct && !files.has(n[0])) return; const me = { k: n.join(), v: null }; me.p = make(n[0], n[1], false, n[1] === 1 && n[0] !== q.fs).then(v => { if (nextSeg === me) me.v = v; else drop(v); return v; }); me.p.catch(() => { }); nextSeg = me; }
async function load(s, a, first, intro) {
  const g = ++gen; q.s = s; q.a = a; set('loading'); publish();
  try {
    let v;
    if (nextSeg && nextSeg.k === s + ',' + a) { const n = nextSeg; nextSeg = null; v = await n.p; } else if (!direct || files.has(s)) v = await make(s, a, first, intro);
    if (g !== gen) { drop(v); return; }
    drop(seg); if (!v) v = { s, a0: a, a1: count(s), base: 0, direct: true };
    seg = v; el.src = v.direct ? url(s) : v.url; el.defaultPlaybackRate = el.playbackRate = speed;
    if (v.direct) { const t = (intro ? 0 : start(s, a)) / 1000; await new Promise((ok, ko) => { el.onloadedmetadata = ok; el.addEventListener('error', ko, { once: true }); }); el.currentTime = t; }
    if (g !== gen) return; if (q.paused) { set('paused'); return; }
    await el.play(); if (g !== gen) return; el.playbackRate = speed; set('playing'); loop(); prefetch();
  } catch (e) {
    if (g !== gen) return;
    if (!direct && e instanceof RangeError) { direct = true; load(s, a, first, intro); return; } // le navigateur refuse les morceaux : lecture directe
    if (e && e.name === 'NotAllowedError') { q.paused = true; set('paused'); return; }
    msg = navigator.onLine === false ? 'Pas de connexion' : 'Lecture impossible, réessayez'; set('error');
  }
}
const now = () => seg.base + el.currentTime * 1000;
function loop() { clearInterval(timer); timer = setInterval(tick, 60); }
function tick() {
  if (!q || !seg || st !== 'playing') return; const t = now();
  if (seg.direct) { if (t >= end(q.s, q.a) - 60 && (q.rv || q.ts === q.s && q.a === q.ta)) { ended(); return; } if (el.seeking) return; }
  let a = seg.direct ? q.a : seg.a0; while (a < seg.a1 && t >= end(seg.s, a)) a++;
  if (a !== q.a) { q.a = a; publish(); }
}
function ended() {
  if (!q || !seg) return; const g = seg;
  if (q.rv && (q.rv < 0 || q.done < q.rv)) { q.done++; el.currentTime = Math.max(0, (start(q.s, q.a) - g.base) / 1000); el.play(); return; }
  q.done = 0;
  if (q.ts === q.s && q.a >= q.ta) { if (q.rr && (q.rr < 0 || q.rdone < q.rr)) { q.rdone++; load(q.fs, q.fa, false); } else stop(); return; }
  if (q.a < count(q.s)) load(q.s, q.a + 1, false); else if (q.s < 114) load(q.s + 1, 1, false, true); else stop();
}
el.addEventListener('ended', () => { if (seg && !seg.direct) q.a = seg.a1; if (seg && seg.direct) q.a = count(q.s); ended(); });
el.addEventListener('pause', () => { if (st === 'playing' && !el.ended && q) { q.paused = true; set('paused'); } });
el.addEventListener('play', () => { if (st === 'paused' && q) { q.paused = false; set('playing'); loop(); } });
el.addEventListener('timeupdate', tick);
function stop() { gen++; clearInterval(timer); el.pause(); el.removeAttribute('src'); el.load(); drop(seg); drop(nextSeg && nextSeg.v); seg = nextSeg = q = null; set('stopped'); }
const pause = () => { if (!q) return; q.paused = true; if (st === 'loading') { set('paused'); return; } el.pause(); set('paused'); };
const resume = () => { if (!q) return; q.paused = false; if (st === 'error' || !seg || seg.s !== q.s) { load(q.s, q.a, true); return; } el.play().catch(() => { }); set('playing'); loop(); };
function jump(d) {
  if (!q) return; let { s, a } = q; q.paused = false; q.done = 0;
  if (d > 0) { if (a < count(s)) a++; else if (s < 114) { s++; a = 1; } else return; } else if (seg && now() - start(s, a) > 2500) { } else if (a > 1) a--; else if (s > 1) { s--; a = count(s); }
  if (q.ts && (s > q.ts || s === q.ts && a > q.ta)) { q.ts = q.ta = 0; q.rr = 0; } if (s < q.fs || s === q.fs && a < q.fa) { q.fs = s; q.fa = a; }
  if (seg && seg.s === s && a >= seg.a0 && a <= seg.a1) { q.a = a; el.currentTime = Math.max(0, (start(s, a) - seg.base) / 1000); el.play().catch(() => { }); set('playing'); publish(); loop(); } else load(s, a, true, a === 1 && d > 0);
}
/* iOS n’autorise le son qu’après un geste : on « réveille » l’élément avec 0,05 s de silence */
const SIL = (() => { const n = 400, b = new Uint8Array(44 + n), v = new DataView(b.buffer), w = (o, t) => [...t].forEach((c, i) => b[o + i] = c.charCodeAt(0)); w(0, 'RIFF'); v.setUint32(4, 36 + n, true); w(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true); v.setUint32(24, 8000, true); v.setUint32(28, 8000, true); v.setUint16(32, 1, true); v.setUint16(34, 8, true); w(36, 'data'); v.setUint32(40, n, true); b.fill(128, 44); return URL.createObjectURL(new Blob([b], { type: 'audio/wav' })); })();
let awake0 = false;
function play(o) {
  gen++; clearInterval(timer); drop(seg); drop(nextSeg && nextSeg.v); seg = nextSeg = null; q = null; st = 'loading';
  if (!awake0) { awake0 = true; el.src = SIL; const p = el.play(); if (p) p.catch(() => { }); } else el.pause();
  if (navigator.audioSession) try { navigator.audioSession.type = 'playback'; } catch { }
  q = { s: o.s, a: o.a, fs: o.s, fa: o.a, ts: o.ts || 0, ta: o.ta || 0, rv: o.rv || 0, rr: o.rr || 0, done: 0, rdone: 0 }; speed = o.speed || 1; load(o.s, o.a, true, o.intro);
}
function meta() {
  const m = navigator.mediaSession; if (!m || !q) { if (m) m.playbackState = 'none'; return; }
  const k = q.s + ':' + q.a; if (k !== lastA && W.MediaMetadata) { lastA = k; m.metadata = new MediaMetadata({ title: `Sourate ${QD.s[q.s - 1][0]}, aya ${q.a}`, artist: 'Cheikh Ahmed Rajab', album: 'Coran Qalun', artwork: [{ src: 'icon-512.png', sizes: '512x512', type: 'image/png' }] }); }
  m.playbackState = st === 'playing' || st === 'loading' ? 'playing' : 'paused';
}
if (navigator.mediaSession) for (const [k, f] of [['play', () => resume()], ['pause', () => pause()], ['stop', () => stop()], ['nexttrack', () => jump(1)], ['previoustrack', () => jump(-1)]]) try { navigator.mediaSession.setActionHandler(k, f); } catch { }

/* ---------- téléchargements ---------- */
const queue = []; let busy = 0, abort = null;
async function work() {
  if (busy || !queue.length) return; const s = busy = queue.shift(), z = QA[s - 1][0]; abort = new AbortController();
  try {
    const e = navigator.storage && navigator.storage.estimate ? await navigator.storage.estimate() : null; if (e && e.quota && e.quota - e.usage < z * 1.2) throw new Error('space');
    let parts = [], got = 0;
    if (direct) { const r = await fetch(url(s), { signal: abort.signal }); parts = [await r.blob()]; got = z; }
    else while (got < z) { const to = Math.min(z, got + 1048576); let r; for (let k = 0; ; k++) try { r = await fetch(url(s), { headers: { Range: `bytes=${got}-${to - 1}` }, signal: abort.signal }); if (!r.ok) throw new Error('HTTP'); break; } catch (x) { if (abort.signal.aborted || k > 2) throw x; await new Promise(o => setTimeout(o, 700 << k)); } const b = await r.blob(); parts.push(b); got += b.size; App.download(s, Math.min(got, z), z, 'working'); }
    const b = new Blob(parts, { type: 'audio/mpeg' }); if (b.size !== z) throw new Error('taille');
    await (await caches.open(STORE)).put(url(s), new Response(b, { headers: { 'Content-Type': 'audio/mpeg' } })); files.add(s); saveFiles(); App.download(s, z, z, 'complete');
  } catch (e) { const why = abort.signal.aborted ? 'cancelled' : e.message === 'space' || e.name === 'QuotaExceededError' ? 'space' : 'error'; for (const x of queue.splice(0)) App.download(x, 0, 0, 'cancelled'); App.download(s, 0, 0, why); }
  busy = 0; work();
}
const persist = () => { if (navigator.storage && navigator.storage.persist) navigator.storage.persist().catch(() => { }); };

/* ---------- pages du mushaf hors connexion ---------- */
const PG = 'pages-v1', pageUrl = p => new URL('pages/' + String(p).padStart(3, '0') + '.webp', location.href).href;
let pg = { n: 0, on: false, cb: null };
const countPages = async () => { pg.n = W.caches ? (await (await caches.open(PG)).keys()).length : 0; if (pg.cb) pg.cb(); return pg.n; };
async function allPages() {
  if (pg.on || !W.caches) return; pg.on = true; persist(); const c = await caches.open(PG), have = new Set((await c.keys()).map(r => r.url)), todo = Array.from({ length: 604 }, (_, i) => pageUrl(i + 1)).filter(u => !have.has(u)); let bad = 0;
  await Promise.all([0, 1, 2, 3].map(async () => { while (todo.length && pg.on && bad < 8) { const u = todo.shift(); try { const r = await fetch(u); if (!r.ok) throw 0; await c.put(u, r); pg.n++; } catch { bad++; todo.push(u); } if (pg.cb) pg.cb(); } }));
  const done = !todo.length; pg.on = false; await countPages(); App.toast(done ? 'Mushaf disponible hors connexion' : 'Téléchargement interrompu');
}

/* ---------- pont attendu par app.js ---------- */
let lock = null, keep = false;
const wake = async () => { try { if (keep && !lock && navigator.wakeLock && D.visibilityState === 'visible') { lock = await navigator.wakeLock.request('screen'); lock.onrelease = () => { lock = null; }; } else if (!keep && lock) { lock.release(); lock = null; } } catch { } };
const go = u => { const a = D.createElement('a'); a.href = u; a.target = '_blank'; a.rel = 'noopener'; D.body.append(a); a.click(); a.remove(); };
const copy = t => navigator.clipboard ? navigator.clipboard.writeText(t).catch(() => { }) : 0;
W.Native = {
  init: () => JSON.stringify({ night: matchMedia('(prefers-color-scheme: dark)').matches, audio: { state: 'stopped' }, files: [...files] }), files: () => JSON.stringify([...files]), ready() { setTimeout(begin, 0); },
  play: j => play(JSON.parse(j)),
  cmd(n, v) { if (n === 'stop') stop(); else if (n === 'pause') pause(); else if (n === 'resume') resume(); else if (n === 'next') jump(1); else if (n === 'prev') jump(-1); else if (n === 'speed') { speed = v; el.defaultPlaybackRate = el.playbackRate = v; } else if (n === 'repeat' && q) { q.rv = v; q.done = 0; if (seg && !seg.direct) { const pos = now(), a = q.a, s = q.s; if (v) { const g = ++gen; make(s, a, true).then(x => { if (g !== gen) return drop(x); const t = Math.max(0, now() - x.base) / 1000, p = !el.paused; drop(seg); seg = x; el.src = x.url; el.playbackRate = speed; el.currentTime = t; if (p) el.play().catch(() => { }); }).catch(() => { }); } else { drop(nextSeg && nextSeg.v); nextSeg = null; prefetch(); } } } },
  fixes(j, off) { applyFixes(JSON.parse(j), off); }, download(j) { persist(); for (const s of JSON.parse(j)) if (!files.has(s) && s !== busy && !queue.includes(s)) queue.push(s); work(); },
  cancelDownloads() { for (const x of queue.splice(0)) App.download(x, 0, 0, 'cancelled'); if (abort) abort.abort(); }, remove(s) { files.delete(s); saveFiles(); if (W.caches) caches.open(STORE).then(c => c.delete(url(s))); },
  screen(full, light, on) { D.querySelector('meta[name=theme-color]').content = getComputedStyle(D.documentElement).getPropertyValue('--surface').trim(); keep = on; wake(); }, options() { }, haptic() { if (navigator.vibrate) navigator.vibrate(12); },
  share(t) { if (navigator.share) navigator.share({ text: t }).catch(() => { }); else { copy(t); App.toast('Texte copié'); } }, copy, open: go,
};

/* ---------- démarrage ---------- */
const help = () => { const u = App.ui, d = u.layer(u.el('div', 'sheetb', `<h2>Installer sur l’iPhone</h2><p style="color:var(--sub);line-height:1.6;font-size:16px">1. Ouvrez cette page dans <b>Safari</b>.<br>2. Touchez <b>Partager</b> (le carré avec une flèche vers le haut).<br>3. Choisissez <b>Sur l’écran d’accueil</b>, puis <b>Ajouter</b>.<br><br>L’application s’ouvre ensuite en plein écran, avec son icône. Téléchargez le mushaf et les sourates depuis l’application installée : elle a son propre espace de stockage.</p><button class="big">J’ai compris</button>`)); d.querySelector('.big').onclick = u.closeLayer; };
function insets() { const p = D.getElementById('probe'), c = getComputedStyle(p); App.insets(parseFloat(c.paddingTop) || 0, parseFloat(c.paddingRight) || 0, parseFloat(c.paddingBottom) || 0, parseFloat(c.paddingLeft) || 0); }
function begin() {
  insets(); addEventListener('resize', insets); D.addEventListener('touchstart', () => { }, { passive: true }); D.addEventListener('gesturestart', e => e.preventDefault());
  matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => App.systemNight(e.matches)); D.addEventListener('visibilitychange', wake);
  history.replaceState({ r: 1 }, ''); history.pushState({ a: 1 }, ''); addEventListener('popstate', () => { if (App.back()) history.pushState({ a: 1 }, ''); else history.back(); });
  if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { }); countPages().catch(() => { });
  setTimeout(() => { for (const f of ['trad.js', 'text.js']) if (!W[f === 'trad.js' ? 'QF' : 'QT']) { const l = D.createElement('link'); l.rel = 'prefetch'; l.href = f; D.head.append(l); } }, 2500);
  if (iOS && !standalone && !ls.get('aide', 0)) setTimeout(() => { if (!D.getElementById('layer').children.length) { ls.set('aide', 1); help(); } }, 1800);
}
return W.WEB = { iOS, standalone,
  settings(body, cat) {
    const u = App.ui; cat('Hors connexion'); const b = u.el('button', 'set', '<div>Mushaf complet<small></small></div>');
    const f = () => { b.querySelector('small').textContent = pg.n >= 604 ? 'Les 604 pages sont sur l’appareil' : pg.on ? `Téléchargement : ${pg.n} pages sur 604. Touchez pour arrêter` : `${pg.n} pages sur 604. Touchez pour tout télécharger (75 Mo)`; }; pg.cb = f; f(); countPages();
    b.onclick = () => { if (pg.on) pg.on = false; else if (pg.n < 604) allPages(); f(); }; body.append(b);
    if (iOS && !standalone) { const h = u.el('button', 'set', '<div>Installer sur l’iPhone<small>Ajouter l’icône à l’écran d’accueil</small></div>'); h.onclick = help; body.append(h); }
  }, _test: { el, get q() { return q; }, get seg() { return seg; }, get direct() { return direct; }, set direct(v) { direct = v; }, start, end } };
})();

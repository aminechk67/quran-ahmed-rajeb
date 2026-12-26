'use strict';
/* Coran Qalun — interface. Données : QD (sourates, pages, quarts), QA (minutages), QT (texte, chargé à la demande). */
const App = (() => {
const $ = id => document.getElementById(id), N = window.Native, root = document.documentElement;
const S = QD.s, P = QD.p, Q = QD.q;
const PATH = {
 back:'M20 11H7.83l5.59-5.59L12 4l-8 8 8 8 1.41-1.41L7.83 13H20z', more:'M12 8a2 2 0 100-4 2 2 0 000 4zm0 2a2 2 0 100 4 2 2 0 000-4zm0 6a2 2 0 100 4 2 2 0 000-4z',
 search:'M15.5 14h-.79l-.28-.27a6.5 6.5 0 10-.7.7l.27.28v.79l5 4.99L20.49 19zm-6 0a4.5 4.5 0 110-9 4.5 4.5 0 010 9z',
 book:'M21 5c-1.1-.35-2.3-.5-3.5-.5-1.95 0-4.05.4-5.5 1.5-1.45-1.1-3.55-1.5-5.5-1.5S2.45 4.9 1 6v14.65c0 .25.25.5.5.5.1 0 .15-.05.25-.05C3.1 20.45 5.05 20 6.5 20c1.95 0 4.05.4 5.5 1.5 1.35-.85 3.8-1.5 5.5-1.5 1.65 0 3.35.3 4.75 1.05.1.05.15.05.25.05.25 0 .5-.25.5-.5V6c-.6-.45-1.25-.75-2-1zM11 19.5C9.65 18.65 7.2 18 6.5 18c-1.2 0-2.4.15-3.5.5V7c1.1-.35 2.3-.5 3.5-.5 1.34 0 3.13.41 4.5 1.24zm10-1c-1.1-.35-2.3-.5-3.5-.5-1.7 0-4.15.65-5.5 1.5V8c1.35-.85 3.8-1.5 5.5-1.5 1.2 0 2.4.15 3.5.5z',
 close:'M19 6.41L17.59 5 12 10.59 6.41 5 5 6.41 10.59 12 5 17.59 6.41 19 12 13.41 17.59 19 19 17.59 13.41 12z',
 mark0:'M17 3H7a2 2 0 00-2 2v16l7-3 7 3V5a2 2 0 00-2-2zm0 15l-5-2.18L7 18V5h10z', mark1:'M17 3H7a2 2 0 00-2 2v16l7-3 7 3V5a2 2 0 00-2-2z',
 contrast:'M12 2a10 10 0 100 20 10 10 0 000-20zm0 18V4a8 8 0 010 16z',
 play:'M8 5v14l11-7z', pause:'M6 19h4V5H6zm8-14v14h4V5z', stop:'M6 6h12v12H6z', rew:'M11 18V6l-8.5 6zm.5-6l8.5 6V6z', fwd:'M4 18l8.5-6L4 6zm9-12v12l8.5-6z',
 repeat:'M7 7h10v3l4-4-4-4v3H5v6h2zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2z', one:'M7 7h10v3l4-4-4-4v3H5v6h2zm10 10H7v-3l-4 4 4 4v-3h12v-6h-2zm-4-2V9h-1l-2 1v1h1.5v4z',
 speed:'M20.38 8.57l-1.23 1.85a8 8 0 01-.22 7.58H5.07A8 8 0 0115.58 6.85l1.85-1.23A10 10 0 003.35 19a2 2 0 001.72 1h13.85a2 2 0 001.74-1 10 10 0 00-.27-10.44zm-9.79 6.84a2 2 0 002.83 0l5.66-8.49-8.49 5.66a2 2 0 000 2.83z',
 tune:'M3 17v2h6v-2zM3 5v2h10V5zm10 16v-2h8v-2h-8v-2h-2v6zM7 9v2H3v2h4v2h2V9zm14 4v-2H11v2zm-6-4h2V7h4V5h-4V3h-2z',
 down:'M16.59 8.59L12 13.17 7.41 8.59 6 10l6 6 6-6z', dl:'M19 9h-4V3H9v6H5l7 7zM5 18v2h14v-2z', del:'M6 19a2 2 0 002 2h8a2 2 0 002-2V7H6zM19 4h-3.5l-1-1h-5l-1 1H5v2h14z',
 check:'M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z', share:'M18 16.08c-.76 0-1.44.3-1.96.77L8.91 12.7a3 3 0 000-1.4l7.05-4.11A3 3 0 1015 5c0 .24.04.47.09.7L8.04 9.81a3 3 0 100 4.38l7.12 4.16c-.05.21-.08.43-.08.65a2.92 2.92 0 102.92-2.92z',
 copy:'M16 1H4a2 2 0 00-2 2v14h2V3h12zm3 4H8a2 2 0 00-2 2v14a2 2 0 002 2h11a2 2 0 002-2V7a2 2 0 00-2-2zm0 16H8V7h11z', clock:'M12 2a10 10 0 100 20 10 10 0 000-20zm0 18a8 8 0 110-16 8 8 0 010 16zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67z',
 tr:'M12.87 15.07l-2.54-2.51.03-.03A17.52 17.52 0 0014.07 6H17V4h-7V2H8v2H1v2h11.17C11.5 7.92 10.44 9.75 9 11.35 8.07 10.32 7.3 9.19 6.69 8h-2c.73 1.63 1.73 3.17 2.98 4.56l-5.09 5.02L4 19l5-5 3.11 3.11zM18.5 10h-2L12 22h2l1.12-3h4.75L21 22h2zm-2.62 7l1.62-4.33L19.12 17z', ext:'M19 19H5V5h7V3H5a2 2 0 00-2 2v14a2 2 0 002 2h14a2 2 0 002-2v-7h-2zM14 3v2h3.59l-9.83 9.83 1.41 1.41L19 6.41V10h2V3z', left:'M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z', right:'M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z',
 none:'M12 2a10 10 0 100 20 10 10 0 000-20zM4 12a8 8 0 0112.9-6.31L5.69 16.9A7.9 7.9 0 014 12zm8 8a7.9 7.9 0 01-4.9-1.69L18.31 7.1A8 8 0 0112 20z'};
const ic = n => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${PATH[n]}"/></svg>`;
const setIcon = (b, n) => { b.innerHTML = ic(n); };
document.querySelectorAll('[data-i]').forEach(b => setIcon(b, b.dataset.i));
const el = (tag, cls, html) => { const e = document.createElement(tag); if (cls) e.className = cls; if (html != null) e.innerHTML = html; return e; };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));

/* ---------- index ---------- */
const key = (s, a) => s * 1000 + a, pageOfAyah = new Map(), pageStart = [0];
P.forEach((pg, i) => { pg.forEach(r => { const k = key(r[0], r[1]); if (!pageOfAyah.has(k)) pageOfAyah.set(k, i + 1); }); pageStart.push(key(pg[0][0], pg[0][1])); });
const pageOf = (s, a) => pageOfAyah.get(key(s, a)) || 1;
const quarterAt = k => { let lo = 0, hi = 239; while (lo < hi) { const m = (lo + hi + 1) >> 1; key(Q[m][0], Q[m][1]) <= k ? lo = m : hi = m - 1; } return lo; };
const juzOfPage = p => (quarterAt(pageStart[p]) >> 3) + 1;
const quarterPage = new Map(); Q.forEach((q, i) => { const p = pageOf(q[0], q[1]); if (!quarterPage.has(p)) quarterPage.set(p, i); });
const surahOfPage = p => { const f = P[p - 1].find(r => r[1] === 1); return f && P[p - 1][0] === f ? f[0] : P[p - 1][0][0]; };
const sname = s => 'Sourate ' + S[s - 1][0];

/* ---------- réglages persistants ---------- */
const db = { get(k, d) { try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch { return d; } }, set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { } } };
const cfg = Object.assign({ theme: 'auto', page: 'auto', bright: 87, info: true, hl: true, awake: true, vol: false, orient: 'auto', pop: true, end: 'surah', rv: 0, speed: 1, offset: 0 }, db.get('cfg', {}));
const save = () => db.set('cfg', cfg);
let marks = db.get('marks', { p: {}, a: {} }), recent = db.get('recent', []), fixes = db.get('fixes', {}), lastPage = db.get('last', 0);
const init = JSON.parse(N.init()); let sysNight = init.night, audio = init.audio, files = new Set(init.files), dl = {};

let view = 'home', page = 1, chrome = true, sel = null, stack = [];
const isDark = () => cfg.theme === 'dark' || cfg.theme === 'auto' && sysNight;
const pageTheme = () => cfg.page === 'auto' ? (isDark() ? 'night' : 'light') : cfg.page;
function applyTheme() {
  root.classList.toggle('dark', isDark());
  $('reader').classList.toggle('night', pageTheme() === 'night'); $('reader').classList.toggle('sepia', pageTheme() === 'sepia');
  $('reader').style.setProperty('--nb', cfg.bright / 100); syncScreen();
}
function syncScreen() {
  const full = view === 'reader' && !chrome;
  N.screen(full, !isDark(), view === 'reader' && cfg.awake); N.options(cfg.vol && view === 'reader', cfg.orient);
}

/* ---------- accueil ---------- */
const row = (cls, html, fn, hold) => { const b = el('button', 'row ' + cls, html); b.onclick = fn; if (hold) onHold(b, hold); return b; };
const head = (t, p, fn) => { const b = el(fn ? 'button' : 'div', 'hd', `<span>${t}</span><span>${p || ''}</span>`); if (fn) b.onclick = fn; return b; };
const surahRow = s => { const d = S[s - 1]; return row('', `<span class="n">${s}</span><span class="m"><div class="t">${sname(s)}</div><div class="d">${d[3] ? 'Makki' : 'Madani'} - ${d[2]} versets</div></span><span class="ar" lang="ar">${d[1]}</span><span class="p">${pageOf(s, 1)}</span>`, () => open(pageOf(s, 1))); };
function buildHome() {
  const f = document.createDocumentFragment(); let s = 1;
  for (let j = 1; j <= 30; j++) {
    const q = Q[(j - 1) * 8], p = pageOf(q[0], q[1]), next = j < 30 ? key(Q[j * 8][0], Q[j * 8][1]) : 1e9;
    f.append(head('Juz’ ' + j, p, () => open(p)));
    while (s <= 114 && key(s, 1) < next) f.append(surahRow(s++));
  }
  $('lSura').append(f);
  const g = document.createDocumentFragment();
  Q.forEach((q, i) => {
    const p = pageOf(q[0], q[1]), k = i % 4, h = (i >> 2) + 1;
    if (i % 8 === 0) g.append(head('Juz’ ' + (i / 8 + 1), p, () => open(p)));
    const pie = k ? `<i class="pie" style="background:conic-gradient(var(--acc) ${k * 25}%,var(--acc3) 0)"></i>` : `<i class="pie" style="background:var(--acc);font-style:normal">${h}</i>`;
    g.append(row('', `<span class="ic">${pie}</span><span class="m"><div class="t q" lang="ar">${q[2]}</div><div class="d">${sname(q[0])}, aya ${q[1]}</div></span><span class="p">${p}</span>`, () => open(p, q[0], q[1])));
  });
  $('lJuz').append(g);
}
function buildMarks() {
  const l = $('lMark'); l.replaceChildren();
  const pr = (p, icon, del) => row('', `<span class="ic">${ic(icon)}</span><span class="m"><div class="t">${sname(surahOfPage(p))}</div><div class="d">Page ${p}, Juz’ ${juzOfPage(p)}</div></span><span class="p">${p}</span>`, () => open(p), del);
  if (lastPage) l.append(head('Page actuelle'), pr(lastPage, 'book'));
  const rec = recent.filter(p => p !== lastPage).slice(0, 3);
  if (rec.length) { l.append(head('Pages récentes')); rec.forEach(p => l.append(pr(p, 'clock'))); }
  const ps = Object.keys(marks.p).map(Number).sort((a, b) => a - b), as = Object.keys(marks.a).map(k => k.split(':').map(Number)).sort((a, b) => key(...a) - key(...b));
  if (ps.length) { l.append(head('Pages favorites')); ps.forEach(p => l.append(pr(p, 'mark1', () => ask('Retirer des favoris ?', `Page ${p}, ${sname(surahOfPage(p))}`, 'Retirer', () => { delete marks.p[p]; saveMarks(); })))); }
  if (as.length) {
    l.append(head('Ayat favorites'));
    as.forEach(([s, a]) => { const p = pageOf(s, a); l.append(row('', `<span class="ic" style="color:var(--abm)">${ic('mark1')}</span><span class="m"><div class="t">${sname(s)} - aya ${a}</div><div class="d">Page ${p}, Juz’ ${juzOfPage(p)}</div></span><span class="p">${p}</span>`, () => open(p, s, a), () => ask('Retirer des favoris ?', `${sname(s)}, aya ${a}`, 'Retirer', () => { delete marks.a[s + ':' + a]; saveMarks(); }))); });
  }
  if (!ps.length && !as.length) l.append(el('div', 'empty', '<b>Aucun favori pour le moment</b>Touchez l’icône en haut d’une page pour l’enregistrer, ou appuyez longuement sur une aya pour l’ajouter.'));
}
const saveMarks = () => { db.set('marks', marks); buildMarks(); paintAll(); updateTop(); };
function onHold(b, fn) {
  let t = 0, x, y, fired = false;
  b.addEventListener('pointerdown', e => { fired = false; x = e.clientX; y = e.clientY; t = setTimeout(() => { fired = true; N.haptic(); fn(); }, 480); });
  b.addEventListener('pointermove', e => { if (Math.hypot(e.clientX - x, e.clientY - y) > 10) clearTimeout(t); });
  ['pointerup', 'pointercancel', 'pointerleave'].forEach(n => b.addEventListener(n, () => clearTimeout(t)));
  b.addEventListener('click', e => { if (fired) { e.stopImmediatePropagation(); e.preventDefault(); fired = false; } }, true);
}
const tabs = [...$('tabs').querySelectorAll('button')], pager = $('pager');
tabs.forEach((b, i) => b.onclick = () => pager.scrollTo({ left: i * pager.clientWidth, behavior: 'smooth' }));
pager.addEventListener('scroll', () => { const f = pager.scrollLeft / (pager.clientWidth || 1); $('ink').style.transform = `translateX(${f * 100}%)`; tabs.forEach((b, i) => b.classList.toggle('on', i === Math.round(f))); fast.classList.remove('on'); }, { passive: true });
/* curseur de défilement rapide */
const fast = el('div'); fast.id = 'fast'; $('home').append(fast); let fl = null, ft = 0;
const placeFast = () => { const r = fl.getBoundingClientRect(), h = r.height - 56 - (parseFloat(getComputedStyle(root).getPropertyValue('--ib')) || 0); fast.style.top = r.top + h * fl.scrollTop / Math.max(1, fl.scrollHeight - fl.clientHeight) + 'px'; return [r.top, h]; };
[$('lSura'), $('lJuz')].forEach(l => l.addEventListener('scroll', () => { fl = l; placeFast(); fast.classList.add('on'); clearTimeout(ft); ft = setTimeout(() => fast.classList.remove('on'), 1200); }, { passive: true }));
fast.addEventListener('pointerdown', e => { fast.setPointerCapture(e.pointerId); e.preventDefault(); });
fast.addEventListener('pointermove', e => { if (!fast.hasPointerCapture(e.pointerId)) return; const [t, h] = placeFast(); fl.scrollTop = clamp((e.clientY - 28 - t) / h, 0, 1) * (fl.scrollHeight - fl.clientHeight); });

/* ---------- recherche ---------- */
let textP = null, norms = null;
const loadText = () => textP || (textP = new Promise((ok, ko) => { if (window.QT) return ok(QT); const s = document.createElement('script'); s.src = 'text.js'; s.onload = () => ok(QT); s.onerror = () => { textP = null; ko(); }; document.head.append(s); }));
const latin = t => t.normalize('NFD').toLowerCase().replace(/[^a-z0-9 ]/g, '').replace(/ou/g, 'u').replace(/ch/g, 'sh').replace(/dh/g, 'd').replace(/[wv]/g, 'u').replace(/h\b/g, '').replace(/(.)\1/g, '$1').trim();
const ALEF = /[\u0622\u0623\u0625\u0627\u0671\u0870-\u0882]/g;
const arab = (t, dagger) => t.normalize('NFC').replace(/و\u0670/g, dagger ? 'ا' : 'و').replace(/\u0670/g, dagger ? 'ا' : '').replace(ALEF, 'ا').replace(/[\u0649\u06d2\u06cc\u06d1]/g, 'ي').replace(/\u0624/g, 'و').replace(/\u0626/g, 'ي').replace(/[^\u0621-\u064a ]/g, '').replace(/[ءـ]/g, '').replace(/ة/g, 'ه').replace(/اا+/g, 'ا').replace(/ +/g, ' ').trim();
let qT = 0;
async function search() {
  const raw = $('q').value.trim(), box = $('results'), my = ++qT; box.scrollTop = 0;
  if (!raw) { box.replaceChildren(el('div', 'empty', 'Nom ou numéro de sourate, numéro de page,<br>« 2:255 », ou quelques mots en arabe.')); return; }
  const f = document.createDocumentFragment(); let n = 0;
  const m = raw.match(/^(\d{1,3})\s*[:.,\s]\s*(\d{1,3})$/);
  if (m && S[m[1] - 1] && +m[2] >= 1 && +m[2] <= S[m[1] - 1][2]) { const s = +m[1], a = +m[2], p = pageOf(s, a); f.append(row('', `<span class="ic">${ic('book')}</span><span class="m"><div class="t">${sname(s)}, aya ${a}</div><div class="d">Page ${p}, Juz’ ${juzOfPage(p)}</div></span><span class="p">${p}</span>`, () => open(p, s, a))); n++; }
  if (/^\d+$/.test(raw)) { const v = +raw; if (v >= 1 && v <= 114) { f.append(surahRow(v)); n++; } if (v >= 1 && v <= 604) { f.append(row('', `<span class="ic">${ic('book')}</span><span class="m"><div class="t">Page ${v}</div><div class="d">${sname(surahOfPage(v))}, Juz’ ${juzOfPage(v)}</div></span><span class="p">${v}</span>`, () => open(v))); n++; } }
  const ar = /[\u0600-\u06ff]/.test(raw), lq = latin(raw), aq = arab(raw, true), aq2 = arab(raw, false), an = aq.replace(/^سوره /, '');
  const skel = t => t.replace(/ /g, '').replace(/[aeiouy]/g, ''), exact = S.some(d => latin(d[0]).replace(/ /g, '').includes(lq.replace(/ /g, '')));
  S.forEach((d, i) => { if (ar ? an && arab(d[1], true).includes(an) : lq.length > 1 && !/^\d/.test(raw) && (exact ? latin(d[0]).replace(/ /g, '').includes(lq.replace(/ /g, '')) : skel(lq).length > 1 && skel(latin(d[0])).includes(skel(lq)))) { f.append(surahRow(i + 1)); n++; } });
  if (ar && aq.length > 1) {
    const T = await loadText(); if (my !== qT) return;
    norms = norms || T.map(s => s.map(t => arab(t, true) + '\n' + arab(t, false)));
    let c = 0; const g = document.createDocumentFragment();
    norms.forEach((s, i) => s.forEach((t, j) => { if (!(t.includes(aq) || t.includes(aq2))) return; if (++c > 150) return; const p = pageOf(i + 1, j + 1); g.append(row('v', `<span class="m"><div class="t q" lang="ar">${T[i][j]}</div><div class="d">${sname(i + 1)}, aya ${j + 1}</div></span><span class="p">${p}</span>`, () => open(p, i + 1, j + 1))); }));
    if (c) { f.append(head(c > 150 ? '150 premières ayat sur ' + c : c + (c > 1 ? ' ayat trouvées' : ' aya trouvée'))); f.append(g); n += c; }
  }
  if (my !== qT) return;
  box.replaceChildren(n ? f : el('div', 'empty', '<b>Aucun résultat</b>Vérifiez l’orthographe ou essayez un seul mot.'));
}
function openSearch(on) { $('homeBar').hidden = on; $('searchBar').hidden = !on; $('tabs').hidden = on; pager.hidden = on; $('results').hidden = !on; if (on) { $('q').value = ''; search(); $('q').focus(); } else $('q').blur(); }
$('hSearch').onclick = () => openSearch(true); $('sBack').onclick = () => openSearch(false); $('sClear').onclick = () => { $('q').value = ''; search(); $('q').focus(); };
let sT = 0; $('q').oninput = () => { clearTimeout(sT); sT = setTimeout(search, 140); };
$('q').onkeydown = e => { if (e.key === 'Enter') $('q').blur(); };

/* ---------- lecteur ---------- */
const track = $('track'), stage = $('stage'), slides = new Map(); let W = 0, H = 0, ins = [0, 0, 0, 0]; const RATIO = 351.2 / 558;
function layout() {
  W = innerWidth; H = innerHeight; const land = W > H * .95; $('reader').classList.toggle('land', land);
  for (const s of slides.values()) place(s); shift(0, false); placeMenu();
}
function place(s) {
  const land = $('reader').classList.contains('land'), top = ins[0] + (cfg.info ? 24 : 6), bot = Math.max(ins[2], 6) + (cfg.info ? 24 : 0);
  let w, h, y;
  if (land) { w = Math.min(W - Math.max(ins[1], ins[3]) * 2, 1000); h = w / RATIO; y = top + 4; s.e.style.setProperty('--h', h); s.foot.style.top = y + h + 4 + 'px'; s.pad.style.cssText = `position:absolute;top:${y + h + bot + 60}px;height:1px;width:1px`; }
  else { w = Math.min(W, (H - top - bot) * RATIO); h = w / RATIO; y = top + (H - top - bot - h) / 2; s.foot.style.top = H - Math.max(ins[2], 6) - 21 + 'px'; s.pad.style.cssText = 'display:none'; }
  s.sheet.style.cssText = `width:${w}px;height:${h}px;top:${y}px`; s.head.style.top = ins[0] + 3 + 'px'; s.g = { w, h, x: (W - w) / 2, y };
  s.e.style.left = -(s.p - 1) * 100 + '%';
}
function slide(p) {
  let s = slides.get(p); if (s) return s;
  const e = el('div', 'slide ' + (p % 2 ? 'r' : 'l')), sheet = el('div', 'sheet'), hl = el('div'), img = new Image(), head = el('div', 'inf'), foot = el('div', 'inf b'), pad = el('div');
  img.alt = 'Page ' + p + ' du mushaf'; img.onload = () => img.classList.add('ok'); img.src = 'pages/' + String(p).padStart(3, '0') + '.webp';
  const list = [...new Set(P[p - 1].map(r => r[0]))].map(x => S[x - 1][0]).join(' · ');
  sheet.append(hl, img); e.append(sheet, head, foot, pad); s = { p, e, sheet, hl, head, foot, pad, list }; slides.set(p, s);
  place(s); info(s); paint(s); track.append(e); return s;
}
const info = s => { s.head.hidden = s.foot.hidden = !cfg.info; s.head.innerHTML = `<span>${s.list}</span>${marks.p[s.p] ? ic('mark1') : ''}<span>Juz’ ${juzOfPage(s.p)}</span>`; s.foot.textContent = s.p; };
function paint(s) {
  let h = ''; const add = (r, c) => { for (let i = 2; i < r.length; i += 4) h += `<i class="hl ${c}" style="left:${r[i] / 100}%;top:${r[i + 1] / 100}%;width:${r[i + 2] / 100}%;height:${r[i + 3] / 100}%"></i>`; };
  for (const r of P[s.p - 1]) {
    const m = marks.a[r[0] + ':' + r[1]], k = key(r[0], r[1]);
    if (cfg.hl && m) add(r, 'fav');
    if (active() && audio.s === r[0] && audio.a === r[1]) add(r, 'play');
    if (sel && k >= sel.from && k <= sel.to) add(r, 'sel');
  }
  if (s.h !== h) { s.h = h; s.hl.innerHTML = h; }
}
const paintAll = () => { for (const s of slides.values()) { paint(s); info(s); } };
const active = () => audio.state === 'playing' || audio.state === 'paused' || audio.state === 'loading';
let anim = 0;
function shift(dx, animate) {
  track.style.transition = animate ? 'transform .26s cubic-bezier(.2,.7,.3,1)' : 'none';
  track.style.transform = `translate3d(${(page - 1) * W + dx}px,0,0)`;
}
function go(p, animate) {
  p = clamp(p, 1, 604); const near = Math.abs(p - page) === 1; const changed = p !== page;
  if (changed && sel && !(P[p - 1].some(r => key(r[0], r[1]) === sel.from))) clearSel();
  page = p; slide(p); shift(0, animate && near); clearTimeout(anim);
  anim = setTimeout(() => { for (const q of [p + 1, p - 1, p + 2]) if (q >= 1 && q <= 604) slide(q); for (const [q, s] of slides) if (Math.abs(q - p) > 2) { s.e.remove(); slides.delete(q); } }, animate && near ? 280 : 30);
  const cur = slides.get(p); if (changed && cur) cur.e.scrollTop = 0;
  updateTop(); clearTimeout(go.t); go.t = setTimeout(() => { lastPage = p; db.set('last', p); }, 400);
  if (changed && cfg.pop && quarterPage.has(p) && view === 'reader') { const i = quarterPage.get(p), k = i % 4; toast(i % 8 === 0 ? `Juz’ ${i / 8 + 1}` : (k ? ['', '¼', '½', '¾'][k] + ' ' : '') + `Hizb ${(i >> 2) + 1}`); }
}
function updateTop() {
  if (view !== 'reader') return;
  $('rTitle').firstChild.textContent = sname(surahOfPage(page)); $('rTitle').lastChild.textContent = `Page ${page}, Juz’ ${juzOfPage(page)}`;
  const on = !!marks.p[page]; setIcon($('rMark'), on ? 'mark1' : 'mark0'); $('rMark').classList.toggle('on', on); $('rMark').setAttribute('aria-label', on ? 'Retirer la page des favoris' : 'Ajouter la page aux favoris');
}
function open(p, s, a) {
  closeLayer(); view = 'reader'; $('reader').hidden = false; chrome = true; $('reader').classList.remove('full');
  for (const x of slides.values()) x.e.remove(); slides.clear(); page = p; layout(); go(p, false);
  if (a) { sel = { from: key(s, a), to: key(s, a) }; paintAll(); }
  if ($('q') === document.activeElement) $('q').blur();
  syncScreen(); bar(); scrollToAyah();
}
function closeReader() {
  clearSel(); view = 'home'; $('reader').hidden = true; lastPage = page; db.set('last', page);
  recent = [page, ...recent.filter(p => p !== page)].slice(0, 6); db.set('recent', recent);
  for (const x of slides.values()) x.e.remove(); slides.clear(); buildMarks(); syncScreen(); bar();
}
function setChrome(on) { chrome = on; $('reader').classList.toggle('full', !on); bar(); syncScreen(); }

/* gestes : glisser = tourner la page, toucher = barres, appui long = aya */
let g = null;
const hit = (x, y) => {
  const s = slides.get(page); if (!s) return null; const st = s.e.scrollTop, px = (x - s.g.x) / s.g.w * 1e4, py = (y + st - s.g.y) / s.g.h * 1e4; let best = null, bd = 260;
  for (const r of P[page - 1]) for (let i = 2; i < r.length; i += 4) { const dx = Math.max(r[i] - px, 0, px - r[i] - r[i + 2]) * .63, dy = Math.max(r[i + 1] - py, 0, py - r[i + 1] - r[i + 3]); const d = Math.hypot(dx, dy); if (d < bd) { bd = d; best = r; if (!d) return r; } }
  return best;
};
stage.addEventListener('pointerdown', e => {
  if (g || e.button) return; const t = e.timeStamp;
  g = { id: e.pointerId, x: e.clientX, y: e.clientY, t, m: '', lx: e.clientX, lt: t, v: 0 };
  g.timer = setTimeout(() => { if (!g || g.m) return; const r = hit(g.x, g.y); if (!r) return; g.m = 'sel'; try { stage.setPointerCapture(g.id); } catch { } g.k = key(r[0], r[1]); sel = { from: g.k, to: g.k }; $('ayahMenu').hidden = true; paintAll(); N.haptic(); }, 380);
});
stage.addEventListener('pointermove', e => {
  if (!g || e.pointerId !== g.id) return; const dx = e.clientX - g.x, dy = e.clientY - g.y;
  if (!g.m && Math.hypot(dx, dy) > 9) { clearTimeout(g.timer); if (Math.abs(dx) > Math.abs(dy)) { g.m = 'drag'; g.x = e.clientX; hideMenu(); try { stage.setPointerCapture(g.id); } catch { } } else g.m = 'none'; return; }
  if (g.m === 'drag') {
    const d = e.clientX - g.x, dt = e.timeStamp - g.lt; if (dt > 0) { g.v = .6 * g.v + .4 * (e.clientX - g.lx) / dt; g.lx = e.clientX; g.lt = e.timeStamp; }
    if (d > 0 && page < 604) slide(page + 1); if (d < 0 && page > 1) slide(page - 1);
    g.d = (page === 604 && d > 0 || page === 1 && d < 0) ? d / 4 : d; shift(g.d, false);
  } else if (g.m === 'sel') { const r = hit(e.clientX, e.clientY); if (r) { const k = key(r[0], r[1]); const n = { from: Math.min(g.k, k), to: Math.max(g.k, k) }; if (n.from !== sel.from || n.to !== sel.to) { sel = n; paintAll(); } } }
});
const endG = (e, cancel) => {
  if (!g || e.pointerId !== g.id) return; const q = g; g = null; clearTimeout(q.timer);
  if (q.m === 'drag') { const d = q.d || 0, v = e.timeStamp - q.lt > 90 ? 0 : q.v; let t = page; if (!cancel) { if (d > 0 && (d > W * .35 || v > .35) && v > -.2) t++; else if (d < 0 && (d < -W * .35 || v < -.35) && v < .2) t--; } if (t !== page && t >= 1 && t <= 604) go(t, true); else shift(0, true); }
  else if (q.m === 'sel') showMenu();
  else if (!q.m && !cancel) { if (sel) clearSel(); else setChrome(!chrome); }
};
stage.addEventListener('pointerup', e => endG(e, false)); stage.addEventListener('pointercancel', e => endG(e, true));
document.addEventListener('contextmenu', e => e.preventDefault());
addEventListener('resize', () => { if (view === 'reader') layout(); });
addEventListener('keydown', e => { if (view !== 'reader' || $('layer').children.length) return; if (e.key === 'ArrowLeft') go(page + 1, true); if (e.key === 'ArrowRight') go(page - 1, true); });

/* ---------- menu d’aya ---------- */
const un = k => [Math.floor(k / 1000), k % 1000];
function clearSel() { sel = null; $('ayahMenu').hidden = true; paintAll(); }
function hideMenu() { $('ayahMenu').hidden = true; }
function rangeKeys() { const r = []; for (let [s, a] = un(sel.from), [s2, a2] = un(sel.to); s < s2 || s === s2 && a <= a2;) { r.push([s, a]); if (a < S[s - 1][2]) a++; else { s++; a = 1; } } return r; }
function showMenu() {
  if (!sel) return; const m = $('ayahMenu'), [s, a] = un(sel.from), [s2, a2] = un(sel.to), one = sel.from === sel.to, mk = marks.a[s + ':' + a];
  const lab = one ? `${sname(s)}, aya ${a}` : s === s2 ? `${sname(s)}, ayat ${a} à ${a2}` : `${S[s - 1][0]} ${a} – ${S[s2 - 1][0]} ${a2}`;
  m.innerHTML = `<div class="amh"><span>${lab}</span></div><div class="am4"><button class="tap" data-a="play">${ic('play')}Écouter</button>${one ? `<button class="tap" data-a="solo">${ic('one')}Aya seule</button>` : ''}<button class="tap" data-a="loop">${ic('repeat')}Répéter</button><button class="tap" data-a="share">${ic('share')}Partager</button></div><div class="dv"></div>` +
    `<button class="mi tap" data-a="mark"><span style="display:contents" class="${mk ? 'on' : ''}">${ic(mk ? 'mark1' : 'mark0')}</span><span>${mk ? 'Retirer des favoris' : 'Ajouter aux favoris'}</span></button><button class="mi tap" data-a="trad">${ic('tr')}<span>Traduction du sens</span></button>` + (one ? `<button class="mi tap" data-a="tafsir">${ic('book')}<span>Tafsir Ibn Kathir</span><small>tafsir.be ${ic('ext')}</small></button>` : '') + `<button class="mi tap" data-a="copy">${ic('copy')}<span>Copier le texte</span></button>` + (one ? `<button class="mi tap" data-a="fix">${ic('tune')}<span>Ajuster le début audio</span><small>${fixes[s + ':' + a] ? sec(fixes[s + ':' + a]) : ''}</small></button>` : '');
  m.hidden = false; placeMenu();
}
const sec = ms => (ms > 0 ? '+' : ms < 0 ? '−' : '') + (Math.abs(ms) / 1000).toFixed(1).replace('.', ',') + ' s';
function placeMenu() {
  const m = $('ayahMenu'); if (m.hidden || !sel) return; const s = slides.get(page); if (!s) return;
  let t = 1e9, b = -1e9, l = 1e9, r = -1e9; for (const v of P[page - 1]) { const k = key(v[0], v[1]); if (k < sel.from || k > sel.to) continue; for (let i = 2; i < v.length; i += 4) { t = Math.min(t, v[i + 1]); b = Math.max(b, v[i + 1] + v[i + 3]); l = Math.min(l, v[i]); r = Math.max(r, v[i] + v[i + 2]); } }
  const Y = v => s.g.y + v / 1e4 * s.g.h - s.e.scrollTop; t = Y(t); b = Y(b); const cx = s.g.x + (l + r) / 2e4 * s.g.w, mw = m.offsetWidth, mh = m.offsetHeight;
  const lo = ins[0] + 8 + (chrome ? 56 : 0), hi = H - ins[2] - 8 - (chrome ? 48 : 0);
  const y = b + 4 + mh <= hi ? b + 4 : t - 4 - mh >= lo ? t - 4 - mh : hi - b >= t - lo ? hi - mh : lo;
  m.style.left = clamp(cx - mw / 2, 8, W - mw - 8) + 'px'; m.style.top = Math.max(ins[0] + 8, y) + 'px';
}
$('ayahMenu').onclick = e => {
  const b = e.target.closest('button'); if (!b || !sel) return; const [s, a] = un(sel.from), [s2, a2] = un(sel.to), id = s + ':' + a;
  const keep = sel;
  switch (b.dataset.a) {
    case 'play': clearSel(); if (keep.from === keep.to) play(s, a, ...endOf(s, a)); else play(s, a, s2, a2); break;
    case 'solo': clearSel(); play(s, a, s2, a2); break;
    case 'loop': clearSel(); play(s, a, s2, a2, { rv: keep.from === keep.to ? -1 : 0, rr: keep.from === keep.to ? 0 : -1 }); break;
    case 'mark': { const on = !!marks.a[id]; for (const [x, y] of rangeKeys()) { const k = x + ':' + y; if (on) delete marks.a[k]; else if (!marks.a[k]) marks.a[k] = 1; } saveMarks(); clearSel(); toast(on ? 'Retiré des favoris' : 'Ajouté aux favoris'); break; }
    case 'share': case 'copy': { const act = b.dataset.a, ks = rangeKeys(); clearSel(); loadText().then(T => { const t = shareText(ks, T); if (act === 'copy') { N.copy(t); toast('Texte copié'); } else N.share(t); }).catch(() => toast('Texte indisponible')); break; }
    case 'fix': clearSel(); fixSheet(s, a); break;
    case 'trad': $('ayahMenu').hidden = true; tradSheet(rangeKeys()); break;
    case 'tafsir': clearSel(); tafsir(s, a); break;
  }
};
/* Les caractères propres à la police Qalun sont remplacés par leurs équivalents Unicode courants pour le partage. */
const plain = t => t.replace(/\u06de\s*/g, '').replace(/[\u0870\u0871]/g, 'ا\u064e').replace(/[\u0872\u0873]/g, 'ا\u0650').replace(/[\u0874-\u0882]/g, 'ا').replace(/[\u0887\u0888]/g, '').replace(/\u08c9/g, '\u06e6');
const shareText = (ks, T) => { const [s, a] = ks[0], [s2, a2] = ks[ks.length - 1]; return ks.map(([x, y]) => plain(T[x - 1][y - 1]) + ' ﴿' + String(y).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]) + '﴾').join(' ') + `\n[${sname(s)} : ${a}${ks.length > 1 ? (s === s2 ? '-' + a2 : ` – ${sname(s2)} : ${a2}`) : ''}, riwaya de Qalun]`; };

/* ---------- traduction et tafsir (numérotation Hafs chez les deux sources) ---------- */
const SLUG = 'al-fatihah al-baqarah aal-e-imran an-nisa al-maidah al-anam al-araf al-anfal at-tawbah yunus hud yusuf ar-rad ibrahim al-hijr an-nahl al-isra al-kahf maryam ta-ha al-anbiya al-hajj al-muminun an-nur al-furqan ash-shuara an-naml al-qasas al-ankabut ar-rum luqman as-sajdah al-ahzab saba fatir ya-sin as-saffat sad az-zumar ghafir fussilat ash-shuraa az-zukhruf ad-dukhan al-jathiyah al-ahqaf muhammad al-fath al-hujurat qaf adh-dhariyat at-tur an-najm al-qamar ar-rahman al-waqiah al-hadid al-mujadilah al-hashr al-mumtahanah as-saff al-jumuah al-munafiqun at-taghabun at-talaq at-tahrim al-mulk al-qalam al-haqqah al-maarij nuh al-jinn al-muzzammil al-muddaththir al-qiyamah al-insan al-mursalat an-naba an-naziat abasa at-takwir al-infitar al-mutaffifin al-inshiqaq al-buruj at-tariq al-ala al-ghashiyah al-fajr al-balad ash-shams al-layl ad-duhaa ash-sharh at-tin al-alaq al-qadr al-bayyinah az-zalzalah al-adiyat al-qariah at-takathur al-asr al-humazah al-fil quraysh al-maun al-kawthar al-kafirun an-nasr al-masad al-ikhlas al-falaq an-naas'.split(' ');
let tradP = null;
const loadTrad = () => tradP || (tradP = new Promise((ok, ko) => { if (window.QF) return ok(QF); const s = document.createElement('script'); s.src = 'trad.js'; s.onload = () => ok(QF); s.onerror = () => { tradP = null; ko(); }; document.head.append(s); }));
const hafs = (F, s, a) => { const m = F.m[s]; if (!m) return [a, a]; const v = m[a - 1]; return Array.isArray(v) ? v : [v, v]; };
function tafsir(s, a) { if (navigator.onLine === false) { toast('Le tafsir nécessite une connexion'); return; } loadTrad().then(F => N.open(`https://tafsir.be/sourate/${s}-${SLUG[s - 1]}/?ayah=${hafs(F, s, a)[0]}`)).catch(() => toast('Lien indisponible')); }
function tradSheet(ks) {
  loadTrad().then(F => {
    const one = ks.length === 1, [s, a] = ks[0], [s2, a2] = ks[ks.length - 1], seen = new Set(), was = !!$('layer').querySelector('.trad'); let h = '', off = false;
    for (const [x, y] of ks) { const [u, v] = hafs(F, x, y); if (u !== y || v !== y) off = true; for (let i = u; i <= v; i++) { const k = x + ':' + i; if (seen.has(k)) continue; seen.add(k); h += `<p>${F.t[x - 1][i - 1].replace(/&/g, '&amp;').replace(/</g, '&lt;')} <i>${x}:${i}</i></p>`; } }
    const d = layer(el('div', 'sheetb trad', `<div class="trh"><button class="ib" data-n="-1" aria-label="Aya précédente">${one ? ic('left') : ''}</button><h2>${one ? `${sname(s)}, aya ${a}` : s === s2 ? `${S[s - 1][0]}, ayat ${a} à ${a2}` : `${S[s - 1][0]} ${a} – ${S[s2 - 1][0]} ${a2}`}</h2><button class="ib" data-n="1" aria-label="Aya suivante">${one ? ic('right') : ''}</button></div><div class="trt">${h}</div>${off ? '<small>Les numéros affichés après le texte suivent la numérotation Hafs, celle de la traduction.</small>' : ''}<small>Traduction du sens : Muhammad Hamidullah (tanzil.net)</small>${one ? `<button class="ck tap" data-t>${ic('book')}<div>Lire le tafsir Ibn Kathir<small>S’ouvre sur tafsir.be, avec une connexion</small></div>${ic('ext')}</button>` : ''}`), true);
    if (was) d.style.animation = 'none';
    sel = { from: key(s, a), to: key(s2, a2) }; paintAll();
    d.querySelectorAll('[data-n]').forEach(b => { if (!one) { b.style.visibility = 'hidden'; return; } b.onclick = () => { let x = s, y = a + +b.dataset.n; if (y < 1) { if (x === 1) return; x--; y = S[x - 1][2]; } else if (y > S[x - 1][2]) { if (x === 114) return; x++; y = 1; } const p = pageOf(x, y); if (p !== page && view === 'reader') go(p, true); tradSheet([[x, y]]); }; });
    const t = d.querySelector('[data-t]'); if (t) t.onclick = () => { closeLayer(); tafsir(s, a); };
  }).catch(() => toast('Traduction indisponible'));
}

/* ---------- audio ---------- */
function endOf(s, a) {
  if (cfg.end === 'surah') return [s, S[s - 1][2]];
  if (cfg.end === 'page') { const r = P[pageOf(s, a) - 1], l = r[r.length - 1]; return [l[0], l[1]]; }
  if (cfg.end === 'juz') { const j = quarterAt(key(s, a)) >> 3; if (j < 29) { const q = Q[(j + 1) * 8]; return q[1] > 1 ? [q[0], q[1] - 1] : [q[0] - 1, S[q[0] - 2][2]]; } }
  return [0, 0];
}
function play(s, a, ts, ta, o = {}) {
  audio = { state: 'loading', s, a, rv: o.rv ?? cfg.rv, speed: cfg.speed }; followFrom = pageOf(s, a);
  N.play(JSON.stringify({ s, a, ts, ta, rv: o.rv ?? cfg.rv, rr: o.rr ?? 0, intro: !!o.intro, speed: cfg.speed })); bar(); paintAll();
  if (view === 'reader' && pageOf(s, a) !== page) go(pageOf(s, a), true);
}
function playPage() { let r = P[page - 1][0]; if (sel) r = un(sel.from); clearSel(); play(r[0], r[1], ...endOf(r[0], r[1]), { intro: true }); }
let followFrom = 0, barKey = '';
function onAudio(a) {
  const prev = audio; audio = a; if (a.got && a.got >= a.size && a.s && !files.has(a.s)) files.add(a.s);
  if (a.s !== prev.s || a.a !== prev.a || active() !== (prev.state === 'playing' || prev.state === 'paused' || prev.state === 'loading')) {
    paintAll();
    if (active() && view === 'reader') { const p = pageOf(a.s, a.a); if (p !== page && (page === followFrom || page === pageOf(prev.s || a.s, prev.a || a.a))) { if (!sel && !g) go(p, true); } followFrom = p; scrollToAyah(); }
  }
  bar();
}
function scrollToAyah() { const s = slides.get(page); if (!s || !$('reader').classList.contains('land')) return; const k = active() ? key(audio.s, audio.a) : sel && sel.from; const r = P[page - 1].find(v => key(v[0], v[1]) === k); if (r) s.e.scrollTo({ top: s.g.y + r[3] / 1e4 * s.g.h - H * .35, behavior: 'smooth' }); }
const RV = [0, 1, 2, 3, -1], SP = [.5, .75, 1, 1.25, 1.5];
function bar() {
  const b = $('abar'), st = audio.state, on = st !== 'stopped', show = view === 'reader' ? chrome : view === 'home' && on;
  document.body.classList.toggle('withbar', view === 'home' && on); if (view !== 'reader' && !on || view === 'screen') { b.hidden = true; barKey = ''; return; }
  b.hidden = false; b.classList.toggle('off', !show);
  const k = [st, audio.rv, audio.speed, st === 'loading' ? audio.s : 0, st === 'error' ? audio.msg : '', files.has(audio.s)].join(); if (k === barKey) return; barKey = k;
  const btn = (a, i, l, x = '') => `<button class="ib" data-b="${a}" aria-label="${l}">${ic(i)}${x}</button>`;
  if (st === 'stopped') b.innerHTML = `<div class="ab">${btn('start', 'play', 'Écouter')}<button class="who tap" data-b="qari"><span>Ahmed Rajab (Qalun)</span>${ic('down')}</button>${btn('opts', 'tune', 'Options audio')}</div>`;
  else if (st === 'loading') b.innerHTML = `<div class="ab">${btn('stop', 'close', 'Annuler')}<div class="st"><div class="lp"><i></i></div>Chargement : ${sname(audio.s)}…</div></div>`;
  else if (st === 'error') b.innerHTML = `<div class="ab">${btn('stop', 'close', 'Fermer')}<div class="st" style="font-size:14px">${audio.msg || 'Lecture impossible'}</div>${btn('resume', 'play', 'Réessayer')}</div>`;
  else b.innerHTML = `<div class="ab even">${btn('stop', 'stop', 'Arrêter')}${btn('prev', 'rew', 'Aya précédente')}${st === 'playing' ? btn('pause', 'pause', 'Pause') : btn('resume', 'play', 'Reprendre')}${btn('next', 'fwd', 'Aya suivante')}${btn('repeat', 'repeat', 'Répéter chaque aya', audio.rv ? `<sup>${audio.rv < 0 ? '∞' : audio.rv}</sup>` : '')}${btn('speed', 'speed', 'Vitesse', audio.speed !== 1 ? `<sup>${String(audio.speed).replace('.', ',')}</sup>` : '')}${btn('opts', 'tune', 'Options audio')}</div>`;
}
$('abar').onclick = e => {
  const b = e.target.closest('[data-b]'); if (!b) return;
  switch (b.dataset.b) {
    case 'start': playPage(); break; case 'qari': qariSheet(); break; case 'opts': audioSheet(); break;
    case 'repeat': { const v = RV[(RV.indexOf(audio.rv) + 1) % 5]; cfg.rv = v < 0 ? 0 : v; save(); audio.rv = v; N.cmd('repeat', v); barKey = ''; bar(); break; }
    case 'speed': { const v = SP[(SP.indexOf(audio.speed) + 1) % 5]; cfg.speed = v; save(); audio.speed = v; N.cmd('speed', v); barKey = ''; bar(); break; }
    default: N.cmd(b.dataset.b, 0);
  }
};

/* ---------- calques : menus, feuilles, dialogues ---------- */
function layer(node, clear) { closeLayer(); $('shade').hidden = false; $('shade').classList.toggle('clear', !!clear); $('layer').append(node); return node; }
function closeLayer() { if (!$('layer').children.length) return false; if (document.activeElement) document.activeElement.blur(); const tr = $('layer').querySelector('.trad'); $('layer').replaceChildren(); $('shade').hidden = true; if (tr && sel) clearSel(); return true; }
$('shade').onclick = closeLayer;
function menu(items) { const m = el('div', 'pop'); items.forEach(([t, f]) => { const b = el('button', 'tap', t); b.onclick = () => { closeLayer(); f(); }; m.append(b); }); layer(m, true); }
function ask(t, p, ok, fn) { const d = layer(el('div', 'dlg', `<h2>${t}</h2><p>${p}</p><div class="acts"><button>Annuler</button><button>${ok}</button></div>`)), [a, b] = d.querySelectorAll('.acts button'); a.onclick = closeLayer; b.onclick = () => { closeLayer(); fn(); }; }
let tT = 0; function toast(t) { const e = $('toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tT); tT = setTimeout(() => e.classList.remove('on'), 1500); }
const surahOpts = v => S.map((d, i) => `<option value="${i + 1}"${i + 1 === v ? ' selected' : ''}>${i + 1}. ${d[0]}</option>`).join('');
const ayahOpts = (s, v) => Array.from({ length: S[s - 1][2] }, (_, i) => `<option${i + 1 === v ? ' selected' : ''}>${i + 1}</option>`).join('');
const link = (a, b, v) => { a.onchange = () => { b.innerHTML = ayahOpts(+a.value, v ? v(+a.value) : 1); }; };
function jump() {
  const s0 = view === 'reader' ? P[page - 1][0][0] : 1, d = layer(el('div', 'dlg', `<h2>Aller à</h2><label class="lab">Page</label><input id="jp" type="number" inputmode="numeric" min="1" max="604" placeholder="1 – 604" enterkeyhint="go"><label class="lab">Sourate et aya</label><div class="fr"><select id="js">${surahOpts(s0)}</select><select id="ja">${ayahOpts(s0, 1)}</select></div><div class="acts"><button>Annuler</button><button>Aller</button></div>`));
  let useAyah = false; link($('js'), $('ja')); const oc = $('js').onchange; $('js').onchange = () => { oc(); useAyah = true; $('jp').value = ''; }; $('ja').onchange = () => { useAyah = true; $('jp').value = ''; };
  const ok = () => { const p = +$('jp').value, s = +$('js').value, a = +$('ja').value; if ($('jp').value) { if (!(p >= 1 && p <= 604)) { toast('Page entre 1 et 604'); return; } closeLayer(); goTo(p); } else { closeLayer(); goTo(pageOf(s, a), s, a); } };
  const [x, y] = d.querySelectorAll('.acts button'); x.onclick = closeLayer; y.onclick = ok; $('jp').onkeydown = e => { if (e.key === 'Enter') ok(); };
}
function goTo(p, s, a) { if (view === 'reader') { go(p, true); if (a) { sel = { from: key(s, a), to: key(s, a) }; paintAll(); } } else open(p, s, a); }
function segs(box, vals, cur, fmt, fn) { box.className = 'seg'; box.replaceChildren(...vals.map(v => { const b = el('button', v === cur ? 'on' : '', fmt(v)); b.onclick = () => { [...box.children].forEach(c => c.classList.remove('on')); b.classList.add('on'); fn(v); }; return b; })); }
function audioSheet() {
  let from = active() ? [audio.s, audio.a] : sel ? un(sel.from) : view === 'reader' ? P[page - 1][0] : [1, 1], to = sel && sel.to !== sel.from ? un(sel.to) : endOf(from[0], from[1]); if (!to[0]) to = [114, 6];
  let rv = active() ? audio.rv : cfg.rv, rr = 0, sp = cfg.speed; clearSel();
  const d = layer(el('div', 'sheetb', `<h2>Options audio</h2><label class="lab">Écouter depuis</label><div class="fr"><select id="a1">${surahOpts(from[0])}</select><select id="a2">${ayahOpts(from[0], from[1])}</select></div><label class="lab">Jusqu’à</label><div class="fr"><select id="a3">${surahOpts(to[0])}</select><select id="a4">${ayahOpts(to[0], to[1])}</select></div><label class="lab">Répéter chaque aya</label><div id="s1"></div><label class="lab">Répéter la sélection</label><div id="s2"></div><label class="lab">Vitesse de lecture</label><div id="s3"></div><button class="big">Écouter</button>`));
  link($('a1'), $('a2')); link($('a3'), $('a4'), s => S[s - 1][2]); const o1 = $('a1').onchange; $('a1').onchange = () => { o1(); if (+$('a3').value < +$('a1').value) { $('a3').value = $('a1').value; $('a3').onchange(); } };
  const f = v => v < 0 ? '∞' : v ? v + ' ×' : 'Non'; segs($('s1'), RV, rv, f, v => rv = v); segs($('s2'), RV, rr, f, v => rr = v); segs($('s3'), SP, sp, v => String(v).replace('.', ','), v => sp = v);
  d.querySelector('.big').onclick = () => { const [s, a, s2, a2] = ['a1', 'a2', 'a3', 'a4'].map(i => +$(i).value); if (key(s2, a2) < key(s, a)) { toast('La fin doit venir après le début'); return; } cfg.speed = sp; cfg.rv = rv < 0 ? 0 : rv; save(); closeLayer(); play(s, a, s2, a2, { rv, rr, intro: true }); };
}
const mo = b => b >= 1e9 ? (b / 1e9).toFixed(2).replace('.', ',') + ' Go' : (b / 1e6).toFixed(b < 1e7 ? 1 : 0).replace('.', ',') + ' Mo';
function qariSheet() {
  const s = surahOfPage(page), has = files.has(s), d = layer(el('div', 'sheetb', `<h2>Cheikh Ahmed Rajab</h2><p style="color:var(--sub);line-height:1.5">Riwaya de Qalun ‘an Nâfi‘, récitation murattal (Libye).<br>L’écoute fonctionne en ligne ; ce qui est écouté reste sur l’appareil.</p><button class="ck tap" data-d>${ic(has ? 'check' : 'dl')}<div>${has ? S[s - 1][0] + ' est sur l’appareil' : 'Télécharger ' + sname(s)}<small>${mo(QA[s - 1][0])}</small></div></button><button class="ck tap" data-m>${ic('tune')}<div>Gestionnaire audio<small>${files.size} sourates sur 114 disponibles hors connexion</small></div></button>`));
  d.querySelector('[data-d]').onclick = () => { closeLayer(); if (!has) { N.download(JSON.stringify([s])); toast('Téléchargement lancé'); } }; d.querySelector('[data-m]').onclick = () => { closeLayer(); audioScreen(); };
}
function themeSheet() {
  const d = layer(el('div', 'sheetb', `<h2>Thème de la page</h2><div class="th">${[['light', 'Clair', '#fff', '#000'], ['sepia', 'Sépia', '#f8ebd5', '#000'], ['night', 'Nuit', '#000', '#ddd']].map(([k, l, b, c]) => `<button data-t="${k}" class="${pageTheme() === k ? 'on' : ''}"><i style="background:${b};color:${c}">نُور</i>${l}</button>`).join('')}</div><div id="nb"${pageTheme() === 'night' ? '' : ' hidden'}><label class="lab">Luminosité du texte la nuit</label><input type="range" min="35" max="100" value="${cfg.bright}"></div>`), true);
  d.querySelectorAll('[data-t]').forEach(b => b.onclick = () => { cfg.page = b.dataset.t; save(); applyTheme(); d.querySelectorAll('[data-t]').forEach(x => x.classList.toggle('on', x === b)); $('nb').hidden = cfg.page !== 'night'; });
  d.querySelector('input').oninput = e => { cfg.bright = +e.target.value; save(); applyTheme(); };
}
function fixSheet(s, a) {
  const id = s + ':' + a, d = layer(el('div', 'sheetb', `<h2>Début de l’aya ${a}</h2><p style="color:var(--sub);line-height:1.5">${sname(s)}. Si la lecture démarre trop tard, avancez le début (−) ; si l’on entend la fin de l’aya précédente, retardez-le (+).</p><div style="text-align:center;font-size:28px;margin:14px 0" id="fv"></div><div id="fb"></div><button class="big">Écouter</button><div class="acts" style="justify-content:center"><button>Réinitialiser</button><button>Terminé</button></div>`), true);
  const upd = () => { $('fv').textContent = fixes[id] ? sec(fixes[id]) : '0 s'; }, set = v => { v = clamp(v, -15000, 15000); if (v) fixes[id] = v; else delete fixes[id]; db.set('fixes', fixes); N.fixes(JSON.stringify(fixes), cfg.offset); upd(); }, listen = () => play(s, a, s, a, { rv: 0 });
  upd(); $('fb').className = 'seg'; [-1000, -200, 200, 1000].forEach(v => { const b = el('button', 'tap', sec(v)); b.onclick = () => { set((fixes[id] || 0) + v); listen(); }; $('fb').append(b); });
  d.querySelector('.big').onclick = listen; const [x, y] = d.querySelectorAll('.acts button'); x.onclick = () => set(0); y.onclick = closeLayer;
}

/* ---------- écrans : audio, réglages, à propos ---------- */
let from = 'home', refresh = null;
function screen(title, build) { if (view !== 'screen') from = view; view = 'screen'; $('screen').hidden = false; $('xTitle').textContent = title; $('xAct').hidden = true; $('xBody').replaceChildren(); $('xBody').scrollTop = 0; refresh = null; build($('xBody')); syncScreen(); bar(); }
function closeScreen() { $('screen').hidden = true; view = from; refresh = null; if (view === 'reader') { layout(); paintAll(); updateTop(); } else buildMarks(); syncScreen(); barKey = ''; bar(); }
$('xBack').onclick = closeScreen;
const status = s => files.has(s) ? 'Sur l’appareil' : dl[s] ? (dl[s].st === 'queued' ? 'En attente' : Math.floor(dl[s].got / QA[s - 1][0] * 100) + ' %') : '';
function audioScreen() {
  screen('Gestionnaire audio', body => {
    const top = el('div', 'set'), rows = []; body.append(top, head('Ahmed Rajab, Qalun'));
    S.forEach((d, i) => { const s = i + 1, r = row('', `<span class="n">${s}</span><span class="m"><div class="t">${sname(s)}</div><div class="d"></div><div class="dlp" hidden><i></i></div></span><span class="ic" style="margin:0"></span>`, () => {
      if (files.has(s)) ask('Supprimer l’audio ?', `${sname(s)} (${mo(QA[i][0])}) ne sera plus disponible hors connexion.`, 'Supprimer', () => { N.remove(s); files = new Set(JSON.parse(N.files())); refresh && refresh(); }); else if (!dl[s]) { dl[s] = { st: 'queued', got: 0 }; N.download(JSON.stringify([s])); refresh(); } }); rows.push(r); body.append(r); });
    refresh = only => {
      const busy = Object.keys(dl).length, tot = [...files].reduce((n, s) => n + QA[s - 1][0], 0), rest = QA.reduce((n, a, i) => n + (files.has(i + 1) ? 0 : a[0]), 0);
      top.innerHTML = `<div>${files.size} sourates sur 114<small>${mo(tot)} sur l’appareil${rest ? ', ' + mo(rest) + ' restants' : ''}</small></div><button class="ib" style="width:auto;padding:0 14px;color:var(--acc);font-weight:700;border-radius:24px">${busy ? 'Arrêter' : rest ? 'Tout télécharger' : ''}</button>`;
      top.querySelector('button').onclick = () => { if (busy) { N.cancelDownloads(); return; } if (!rest) return; ask('Tout télécharger ?', `${114 - files.size} sourates, ${mo(rest)}. De préférence en Wi-Fi.`, 'Télécharger', () => { const ids = S.map((_, i) => i + 1).filter(s => !files.has(s)); ids.forEach(s => dl[s] = { st: 'queued', got: 0 }); N.download(JSON.stringify(ids)); refresh(); }); };
      rows.forEach((r, i) => { const s = i + 1; if (only && only !== s) return; const w = dl[s] && dl[s].st === 'working'; r.querySelector('.d').textContent = mo(QA[i][0]) + (status(s) ? ' - ' + status(s) : ''); r.querySelector('.ic').innerHTML = files.has(s) ? ic('del') : dl[s] ? '' : ic('dl'); const b = r.querySelector('.dlp'); b.hidden = !w; if (w) b.firstChild.style.width = dl[s].got / QA[i][0] * 100 + '%'; });
    }; refresh();
  });
}
function settings() {
  screen('Paramètres', body => {
    const cat = t => body.append(el('div', 'cat', t));
    const tog = (k, t, d) => { const b = el('button', 'set' + (cfg[k] ? ' on' : ''), `<div>${t}<small>${d}</small></div><span class="tg"></span>`); b.setAttribute('role', 'switch'); b.setAttribute('aria-checked', cfg[k]); b.onclick = () => { cfg[k] = !cfg[k]; save(); b.classList.toggle('on', cfg[k]); b.setAttribute('aria-checked', cfg[k]); applyTheme(); }; body.append(b); };
    const pick = (k, t, o) => { const b = el('button', 'set', `<div>${t}<small>${o[cfg[k]]}</small></div>`); b.onclick = () => { const d = layer(el('div', 'dlg', `<h2>${t}</h2>`)); Object.entries(o).forEach(([v, l]) => { const c = el('button', 'mi tap', `<span>${l}</span>${cfg[k] === v ? ic('check') : ''}`); c.style.fontSize = '16px'; c.onclick = () => { cfg[k] = v; save(); b.querySelector('small').textContent = l; closeLayer(); applyTheme(); }; d.append(c); }); }; body.append(b); };
    cat('Affichage'); pick('theme', 'Thème de l’application', { auto: 'Selon le téléphone', light: 'Clair', dark: 'Sombre' }); pick('page', 'Thème de la page', { auto: 'Selon l’application', light: 'Clair', sepia: 'Sépia', night: 'Nuit' }); if (!window.WEB) pick('orient', 'Orientation', { auto: 'Automatique', portrait: 'Portrait', landscape: 'Paysage' });
    cat('Préférences de lecture'); tog('info', 'Afficher les infos', 'Numéro de page, nom de la sourate et juz’ pendant la lecture'); tog('pop', 'Afficher les repères', 'Un message signale le début d’un juz’, d’un hizb ou d’un quart'); tog('hl', 'Surligner les ayat favorites', 'En gris clair sur la page'); tog('awake', 'Garder l’écran allumé', 'Pendant la lecture du mushaf'); if (!window.WEB) tog('vol', 'Navigation avec les touches de son', 'Tourner les pages avec les boutons de volume');
    if (window.WEB) WEB.settings(body, cat);
    cat('Audio'); pick('end', 'Écouter jusqu’à la fin', { page: 'De la page', surah: 'De la sourate', juz: 'Du juz’', all: 'Du Coran (sans arrêt)' });
    const o = el('div', 'set', `<div>Décalage général des ayat<small id="ofl"></small><input type="range" min="-1000" max="1000" step="50" value="${cfg.offset}" aria-label="Décalage"></div>`); body.append(o); const l = () => { const v = cfg.offset; $('ofl').textContent = v ? (v > 0 ? '+' : '−') + (Math.abs(v) / 1000).toFixed(2).replace('.', ',') + ' s : chaque aya commence plus ' + (v < 0 ? 'tôt' : 'tard') : 'Aucun'; }; l(); o.querySelector('input').oninput = e => { cfg.offset = +e.target.value; l(); }; o.querySelector('input').onchange = () => { save(); N.fixes(JSON.stringify(fixes), cfg.offset); };
    const m = el('button', 'set', `<div>Gestionnaire audio<small>Télécharger ou supprimer des sourates</small></div>`); m.onclick = audioScreen; body.append(m);
  });
}
function about() {
  screen('À propos', body => {
    const d = el('div', 'about', `<p><b>Coran Qalun 1.3</b><br>Application privée, gratuite et sans publicité.</p><p><b>Mushaf</b><br>Riwaya de Qalun ‘an Nâfi‘, 604 pages du Complexe du Roi Fahd (Médine), version vectorielle de Quran.ws. Le tracé du texte coranique n’est pas modifié ; seuls les bandeaux de sourate et le cadre des deux premières pages sont ajoutés.</p><p><b>Récitation</b><br>Cheikh Ahmed Saleh Rajab (Libye). Audio et minutages : <button data-u="https://dhikr.ly/reciter/dhikr.ly-900012?moshafId=ahmed_saleh_rajab">dhikr.ly</button>, données sous licence CC BY-NC 4.0. Aussi disponible sur <button data-u="https://way2quran.com/ar/reciters/ahmad-rajab">Way2Quran</button>.</p><p><b>Traduction et tafsir</b><br>Traduction du sens des versets par Muhammad Hamidullah, texte de <button data-u="https://tanzil.net/trans/fr.hamidullah">tanzil.net</button>, non modifié. Tafsir Ibn Kathir en français : lien vers <button data-u="https://tafsir.be/">tafsir.be</button>, site indépendant de cette application.</p><p><b>Texte et police</b><br><button data-u="https://quranpedia.net">Quranpedia</button> et Complexe du Roi Fahd.</p><p><b>Interface</b><br>Inspirée de <button data-u="https://github.com/quran/quran_android">Quran for Android</button> (quran.com), dont elle reprend les couleurs et une partie des libellés. Cette application n’est pas affiliée à quran.com.</p>`);
    d.onclick = e => { const b = e.target.closest('[data-u]'); if (b) N.open(b.dataset.u); }; body.append(d);
  });
}
$('hLast').onclick = () => open(lastPage || 1);
$('hMore').onclick = () => menu([['Aller à', jump], ['Gestionnaire audio', audioScreen], ['Paramètres', settings], ['À propos', about]]);
$('rMore').onclick = () => { clearSel(); menu([['Aller à', jump], ['Rechercher', () => { closeReader(); openSearch(true); }], ['Gestionnaire audio', audioScreen], ['Paramètres', settings]]); };
$('rBack').onclick = closeReader; $('rTheme').onclick = () => { clearSel(); themeSheet(); }; $('rTitle').onclick = () => { clearSel(); jump(); };
$('rMark').onclick = () => { if (marks.p[page]) delete marks.p[page]; else marks.p[page] = 1; saveMarks(); toast(marks.p[page] ? 'Page ajoutée aux favoris' : 'Page retirée des favoris'); };

buildHome(); buildMarks(); applyTheme(); bar(); N.ready();
return {
  audio: onAudio, toast, ui: { el, layer, closeLayer, ask },
  back() { if (closeLayer()) return true; if (view === 'screen') { closeScreen(); return true; } if (view === 'reader') { if (sel) { clearSel(); return true; } if (!chrome) { setChrome(true); return true; } closeReader(); return true; } if (!$('searchBar').hidden) { openSearch(false); return true; } return false; },
  insets(t, r, b, l) { ins = [t, r, b, l]; ['--it', '--ir', '--ib', '--il'].forEach((n, i) => root.style.setProperty(n, ins[i] + 'px')); if (view === 'reader') layout(); },
  systemNight(v) { sysNight = v; applyTheme(); buildMarks(); },
  volumeKey(d) { if (view === 'reader') go(page + d, true); },
  follow() { if (active()) { if (view === 'screen') closeScreen(); const p = pageOf(audio.s, audio.a); if (view === 'reader') go(p, false); else open(p); } },
  download(id, got, size, st) { if (st === 'complete') { delete dl[id]; files.add(id); } else if (st === 'error' || st === 'space' || st === 'cancelled') { delete dl[id]; if (st === 'error') toast('Téléchargement interrompu, vérifiez la connexion'); if (st === 'space') toast('Espace insuffisant sur l’appareil'); } else dl[id] = { st, got }; if (refresh) refresh(st === 'working' ? id : 0); },
};
})();

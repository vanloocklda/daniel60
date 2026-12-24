/* Comportamento do site. Os textos estão em textos.js. */
(() => {
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const root = document.documentElement, body = document.body, F = window.FESTA, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const store = { get(k) { try { return JSON.parse(localStorage.getItem('d60-' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('d60-' + k, JSON.stringify(v)); } catch {} } };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
let T, lang, guest = null, extra = null;

/* ---------- convidado e língua ---------- */
function readLink() { // #g=ID~Nome~pt~chave
  const m = location.hash.match(/^#g=(.+)$/); if (!m) return store.get('guest');
  const [id, n, l, k] = m[1].split('~').map(s => { try { return decodeURIComponent(s); } catch { return s; } });
  const g = { id: (id || '').slice(0, 8).replace(/[^A-Za-z0-9]/g, ''), n: (n || '').slice(0, 60), l, k };
  store.set('guest', g); if (TEXTOS[l]) store.set('lang', l);
  try { history.replaceState(null, '', location.pathname + location.search); } catch {}
  return g;
}
const b64 = s => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0));
async function unlock(k) { // só quem tem a chave no link consegue ler
  if (!k || !window.COFRE || !crypto.subtle) return null;
  try { const key = await crypto.subtle.importKey('raw', b64(k), 'AES-GCM', false, ['decrypt']); const d = await crypto.subtle.decrypt({ name: 'AES-GCM', iv: b64(COFRE.iv) }, key, b64(COFRE.ct)); return JSON.parse(new TextDecoder().decode(d)); } catch { return null; }
}
async function setGuest(g) {
  guest = g; extra = g ? await unlock(g.k) : null;
  if (g?.n && !$('#name').value) $('#name').value = g.n;
  if (!extra) delete A.x;
  setLang(g && TEXTOS[g.l] && !store.get('lang') ? g.l : lang);
}

function setLang(l) {
  lang = TEXTOS[l] ? l : 'pt'; T = TEXTOS[lang]; root.lang = lang; store.set('lang', lang);
  $$('[data-t]').forEach(e => { const v = T[e.dataset.t]; if (typeof v === 'string') e.textContent = v; });
  $$('.langs button').forEach(b => b.setAttribute('aria-current', b.dataset.lang === lang));
  const h = $('#hello'); h.hidden = !guest?.n; if (guest?.n) h.textContent = T.hello.replace('{n}', guest.n);
  ROTAS.setText({ countries: T.countries }, { lis: { pt: 'Lisboa', en: 'Lisbon', de: 'Lissabon', it: 'Lisbona' }[lang], opo: 'Porto' });
  $('#mapLink').href = F.mapa; $('#hotelLink').href = F.hoteis;
  $('#photoLink').href = 'https://wa.me/?text=' + encodeURIComponent(T.photosMsg);
  $('#gcal').href = gcal('20270821', '20270822', T.calTitle, 'Leiria, Portugal', T.rows.map((r, i) => `${F.horas[i]} ${r}`).join('\n'));
  $('#diet').placeholder = T.fDietPh; ['s1', 's2', 's3'].forEach(i => $('#' + i).placeholder = T.fSongPh);
  $('#prev').ariaLabel = T.prev; $('#next').ariaLabel = T.next;
  board(); crate(); pile(); renderExtra(); picks(); syncPlay(); legNow = -1; update();
}
const gcal = (a, b, t, loc, more = '') => `https://calendar.google.com/calendar/render?action=TEMPLATE&dates=${a}/${b}&text=${encodeURIComponent(t)}&location=${encodeURIComponent(loc)}&details=${encodeURIComponent(more)}`;

/* ---------- painel de partidas ---------- */
const DRUM = ' ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789:-'; // a ordem das palhetas, como num painel Solari
class Flap { // uma palheta que vira
  constructor() { this.e = el('span', 'flap'); this.e.innerHTML = '<b class="t"></b><b class="u"></b><i class="ft"></i><i class="fu"></i>'; [this.t, this.u, this.ft, this.fu] = this.e.children; this.an = []; this.put(' '); }
  put(c) { this.an.forEach(a => a.cancel()); this.an = []; for (const x of [this.t, this.u, this.ft, this.fu]) x.dataset.c = c; this.c = c; }
  set(c, ms = 340) {
    if (c === this.c) return; const o = this.c; this.put(o); this.c = c; if (calm) return this.put(c); this.t.dataset.c = this.fu.dataset.c = c;
    const k = ms * .47, f = this.ft.animate([{ transform: 'rotateX(0)' }, { transform: 'rotateX(-90deg)' }], { duration: k, easing: 'ease-in', fill: 'forwards' }), g = this.fu.animate([{ transform: 'rotateX(90deg)' }, { transform: 'rotateX(0)' }], { duration: ms - k, delay: k, easing: 'ease-out', fill: 'both' });
    this.an = [f, g]; g.onfinish = () => { if (this.an[1] === g) this.put(c); };
  }
  roll(to, wait, steps) { // passa pelas letras vizinhas até parar na certa
    clearTimeout(this.h); if (calm) return this.put(to); const base = to.normalize('NFD')[0], n = DRUM.length, i = Math.max(0, DRUM.indexOf(base)), seq = []; for (let k = steps; k > 0; k--) seq.push(DRUM[((i - k) % n + n) % n]); seq.push(to);
    const step = () => { const c = seq.shift(); this.set(c, seq.length ? 78 : 170); if (seq.length) this.h = setTimeout(step, 80); }; this.h = setTimeout(step, wait);
  }
}
const cd = [['days', 3], ['hours', 2], ['mins', 2], ['secs', 2]].map(([k, n]) => { const d = el('div'), s = el('span'), sm = el('small'); const f = Array.from({ length: n }, () => { const x = new Flap(); s.append(x.e); return x; }); d.append(s, sm); $('#cd').append(d); return { k, n, f, sm }; });
// meia-noite de 21 de agosto em Portugal continental (UTC+1 no verão), ou a primeira hora marcada
const first = F.horas.find(h => /^\d\d:\d\d$/.test(h)) || '00:00', GOAL = Date.parse(`${F.dia}T${first}:00+01:00`);
function count() {
  const ms = Math.max(0, GOAL - Date.now()), s = Math.floor(ms / 1e3), v = [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60];
  cd.forEach((c, i) => String(v[i]).padStart(c.n, '0').slice(-c.n).split('').forEach((ch, j) => c.f[j].set(ch)));
  $('#cdlabel').textContent = ms ? T.left : Date.now() - GOAL < 864e5 ? T.today : T.over;
}
let boardSeen = false, boardOn = false; const rowEls = [];
function board() {
  cd.forEach(c => c.sm.textContent = T[c.k]);
  if (!rowEls.length) T.rows.forEach(() => { const li = el('li'), mk = (n, cls) => { const d = el('div', cls), f = Array.from({ length: n }, () => { const x = new Flap(); d.append(x.e); return x; }); li.append(d); return f; }; $('#rows').append(li); rowEls.push({ li, tm: mk(8, 'txt tm'), nm: mk(12, 'txt') }); });
  T.rows.forEach((r, i) => rowEls[i].li.setAttribute('aria-label', `${F.horas[i]}, ${r}`)); if (boardSeen) flip();
  $('.under').hidden = !T.news.length; $('#news').replaceChildren(...T.news.flatMap(([a, b]) => [el('dt', '', a), el('dd', '', b)])); count();
}
function flip() { T.rows.forEach((r, i) => { const e = rowEls[i], str = F.horas[i].padEnd(8) + r.padEnd(12); [...e.tm, ...e.nm].forEach((f, j) => f.roll(str[j] || ' ', i * 130 + j * 22, 6 + (j * 7 + i * 5) % 6)); }); }
new IntersectionObserver(e => { boardOn = e[0].isIntersecting; if (boardOn && !boardSeen) { boardSeen = true; T && flip(); } }, { threshold: .3 }).observe($('.panel'));
setInterval(() => { if (boardOn && !document.hidden && !calm) flip(); }, 15000); // o painel volta a virar de 15 em 15 segundos

/* ---------- parte reservada (só aparece a quem tem a chave) ---------- */
function renderExtra() {
  const x = $('#extra'), f = $('#extraField'); x.replaceChildren(); f.replaceChildren(); if (!extra) return;
  const t = extra.t[lang]; const s = el('section', 'letter'); s.append(el('h2', '', t.title));
  const env = el('div', 'env'), seal = el('button', 'seal'); seal.type = 'button'; seal.ariaLabel = t.btn;
  const p = el('div', 'paper'); p.append(el('h3', '', t.head), el('p', 'w', t.when), el('p', '', t.body));
  env.append(el('div', 'back'), p, el('div', 'front'), el('div', 'flp'), seal); s.append(env); x.append(s);
  const open = el('button', 'btn openb', t.btn); open.type = 'button'; s.append(open);
  const go = () => { env.style.setProperty('--up', p.offsetHeight - 14 + 'px'); env.classList.add('open'); store.set('open', 1); const a = el('a', 'btn openb', T.gcal); a.href = gcal(extra.d1, extra.d2, t.head, 'Leiria'); a.target = '_blank'; a.rel = 'noopener'; open.replaceWith(a); };
  seal.onclick = open.onclick = go; if (store.get('open')) go();
  const fs = el('fieldset', 'f'); fs.append(el('legend', '', t.q)); const pk = el('div', 'pick'); pk.dataset.g = 'x'; const er = el('p', 'err'); er.id = 'e-x'; er.hidden = true; const c = el('div', 'count'); c.dataset.c = 'x'; c.hidden = true; fs.append(pk, er, c); f.append(fs);
}

/* ---------- mapa ---------- */
const R = $('.routes'), odo = $('#odo'); let legNow = -1, mapOn = false;
for (let i = 0; i < 4; i++) { const s = el('span'), d = el('i', '', '0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0'); s.append(d); odo.append(s); }
ROTAS.init($('#mapa')); TAXI.init($('.hero'));
// Quando o mapa chega ao fim pela primeira vez, a página desce um pouco para mostrar que há mais.
let nudged = false, hands = 0; ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown'].forEach(k => addEventListener(k, () => hands = performance.now(), { passive: true }));
function nudge() { const r = R.getBoundingClientRect(); if (nudged || calm || performance.now() - hands < 3500 || Math.abs(r.top) > innerHeight * .3) return; nudged = true;
  const from = scrollY, to = from + r.bottom - innerHeight * .52, s = performance.now(), D = 1500; root.style.scrollBehavior = 'auto';
  (function step(n) { if (hands > s) { root.style.scrollBehavior = ''; return; } const k = Math.min(1, (n - s) / D), e = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; scrollTo(0, from + (to - from) * e); k < 1 ? requestAnimationFrame(step) : root.style.scrollBehavior = ''; })(s); }
let mt = 0; // o mapa anda sozinho quando está à vista e volta ao princípio no fim
new IntersectionObserver(e => mapOn = e[0].isIntersecting, { threshold: .3 }).observe(R);
function map(t, dt) {
  mt += dt; if (mt > 18) nudge(); if (mt > ROTAS.END + .7) mt = 0; $('#mapa').classList.toggle('off', !calm && mt > ROTAS.END);
  const p = calm ? ROTAS.END - 1 : Math.min(mt, ROTAS.END); ROTAS.frame(p, calm ? 0 : t); const l = ROTAS.leg(p); if (l !== legNow) { legNow = l; $('#leg').textContent = T.legs[l]; }
  const km = ROTAS.km(p); [...odo.children].forEach((s, i) => { const pw = 10 ** (3 - i), d = i === 3 ? km % 10 : Math.floor(km / pw) % 10; s.firstChild.style.transform = `translateY(${-d * 40}px)`; });
}

/* ---------- caixa de discos ---------- */
const c = { n: '#0a2733', t: '#17505f', m: '#dd8f12', r: '#d63d16', c: '#f7e6c6', o: '#83862f' };
const carSvg = (x, y, s, col) => `<g transform="translate(${x} ${y}) scale(${s})">${CARRO.map(([d, k]) => `<path d="${d}" fill="${{ body: col, low: c.n, glass: '#bfe0e2', lamp: '#ffe9a8', tail: '#c22a10', chrome: c.c, arch: '#07181f' }[k]}"/>`).join('')}${RODAS.map(r => `<circle cx="${r}" cy="50" r="11.5" fill="#07181f"/><circle cx="${r}" cy="50" r="6.6" fill="${c.c}"/>`).join('')}</g>`;
const yr = (y, x, yy, col, sz = 92) => `<text x="${x}" y="${yy}" font-family="Anton,Impact,sans-serif" font-size="${sz}" fill="${col}">${y}</text>`;
const COVERS = [
  () => `<rect width="300" height="300" fill="${c.t}"/><circle cx="205" cy="120" r="78" fill="${c.m}"/><path d="M0 214q75-26 150 0t150 0v86H0z" fill="${c.c}"/><path d="M0 236q75-24 150 0t150 0v64H0z" fill="${c.n}"/><g transform="translate(22 78) rotate(-9 130 50) scale(1.9)"><path d="M0 34H18" stroke="${c.c}" stroke-width="3"/><path d="M132 36Q127 28 114 27.500L46 27 26 8H17l7 19.500-7 1 0 8 26 5h72q14 0 17-5.500z" fill="${c.c}"/><path d="M60 38L38 62h12l34-22z" fill="${c.n}"/><path d="M50 32h62" stroke="${c.t}" stroke-width="3" stroke-dasharray="3 3"/><path d="M26 8H17l7 19.500h20z" fill="${c.r}"/></g>${yr(1967, 16, 288, c.c, 62)}`,
  () => `<rect width="300" height="300" fill="${c.n}"/>${[0, 1, 2, 3, 4].map(i => `<path d="M${-60 + i * 46} 300L${150 + i * 46} 0h24L${-36 + i * 46} 300z" fill="${[c.r, c.m, c.c, c.m, c.r][i]}"/>`).join('')}<g transform="translate(212 212)"><g fill="${c.c}">${Array.from({ length: 12 }, (_, i) => `<rect x="-9" y="-76" width="18" height="22" transform="rotate(${i * 30})"/>`).join('')}<circle r="62"/></g><circle r="40" fill="${c.n}"/><circle r="15" fill="${c.r}"/></g>${yr(1967, 16, 74, c.c, 62)}`,
  () => `<rect width="300" height="300" fill="${c.m}"/><path d="M110 30L150 74 196 22" fill="none" stroke="${c.n}" stroke-width="7" stroke-linecap="round"/><rect x="26" y="68" width="248" height="166" rx="22" fill="${c.n}"/><clipPath id="tv"><rect x="42" y="84" width="172" height="134" rx="26"/></clipPath><g clip-path="url(#tv)">${['#f7e6c6', '#f2b63a', '#3f9c9a', '#83a83a', '#c65a8b', '#d63d16', '#2b5b9a'].map((k, i) => `<rect x="${42 + i * 24.6}" y="84" width="25" height="134" fill="${k}"/>`).join('')}</g><circle cx="244" cy="116" r="15" fill="${c.r}"/><circle cx="244" cy="160" r="10" fill="${c.c}"/><path d="M232 190h24M232 200h24" stroke="${c.c}" stroke-width="4"/>${yr(1967, 26, 292, c.n, 54)}`,
  () => `<rect width="300" height="300" fill="${c.c}"/><circle cx="150" cy="150" r="104" fill="${c.r}"/><path d="M0 204h300v96H0z" fill="${c.n}"/><path d="M0 232h300" stroke="${c.c}" stroke-width="4" stroke-dasharray="26 18"/>${carSvg(28, 134, 1.29, c.t)}${yr(1984, 16, 72, c.n, 66)}`,
  () => `<rect width="300" height="300" fill="${c.r}"/><path d="M150 26L276 128V300H24V128z" fill="${c.n}"/>${[[96, 172], [204, 172], [96, 250], [204, 250]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="34" fill="${c.m}"/><circle cx="${x}" cy="${y}" r="23" fill="${c.n}"/><circle cx="${x}" cy="${y}" r="9" fill="${c.c}"/>`).join('')}<text x="150" y="122" text-anchor="middle" font-family="Anton,Impact" font-size="42" fill="${c.c}">1984</text>`,
  () => `<rect width="300" height="300" fill="#0b171c"/>${Array.from({ length: 64 }, (_, i) => { const x = i % 8, y = i / 8 | 0, on = [0b10001000, 0b00001000, 0b10101010, 0b00100101, 0b10001000, 0b01001001, 0b10101010, 0b00010110][y] >> (7 - x) & 1; return `<rect x="${18 + x * 33.5}" y="${18 + y * 25}" width="28" height="19" rx="3" fill="${on ? [c.r, c.m, c.c][(x + y) % 3] : '#1d333b'}"/>`; }).join('')}${yr(1988, 16, 288, c.c, 62)}`,
  () => `<rect width="300" height="300" fill="${c.n}"/><circle cx="150" cy="130" r="108" fill="#123f3a"/>${[36, 72, 108].map(r => `<circle cx="150" cy="130" r="${r}" fill="none" stroke="#8fc49a" stroke-width="2"/>`).join('')}<path d="M150 130L150 22A108 108 0 0 1 243 76z" fill="#8fc49a" opacity=".5"/><path d="M42 130h216M150 22v216" stroke="#8fc49a" stroke-width="1.500"/><g fill="${c.m}">${[[190, 80, 40], [96, 104, 120], [176, 186, 300], [110, 180, 70]].map(([x, y, a]) => `<path transform="translate(${x} ${y}) rotate(${a}) scale(.3)" d="${JATO}"/>`).join('')}</g>${yr(1998, 16, 288, c.c, 56)}`,
  () => `<rect width="300" height="300" fill="${c.o}"/><path d="M112 216C20 150 44 74 92 74c26 0 36 20 38 30 4-12 16-30 42-30 46 0 66 74-26 142l-17 13z" fill="${c.r}"/><path d="M172 226C80 160 104 96 146 96c24 0 34 18 36 28 4-11 15-28 40-28 44 0 62 66-26 130l-14 12z" fill="${c.c}" opacity=".9" style="mix-blend-mode:multiply"/>${yr(2017, 16, 60, c.c, 52)}`,
  () => `<rect width="300" height="300" fill="${c.c}"/><circle cx="150" cy="150" r="118" fill="${c.n}"/>${[104, 92, 80].map(r => `<circle cx="150" cy="150" r="${r}" fill="none" stroke="#24424d" stroke-width="3"/>`).join('')}<circle cx="150" cy="150" r="66" fill="${c.r}"/><text x="150" y="179" text-anchor="middle" font-family="Anton,Impact" font-size="78" fill="${c.c}">60</text><circle cx="262" cy="38" r="20" fill="${c.r}"/>`
];
const LAB = [c.m, c.r, c.t, c.r, c.m, c.r, c.o, c.r, c.m];
function crate() {
  const u = $('#sleeves'); if (!u.children.length) { COVERS.forEach((f, i) => { const li = el('li'), s = el('span', 'slv'), d = el('span', 'dsc'), cv = el('span', 'cover'); d.style.setProperty('--lab', LAB[i]); cv.innerHTML = `<svg viewBox="0 0 300 300" aria-hidden="true">${f()}</svg>`; s.append(d, cv); const t = el('div'); t.append(el('h3'), el('p')); li.append(s, t); li.onclick = () => centre(i); u.append(li); }); near(); }
  T.discs.forEach(([y, h, p], i) => { const d = u.children[i].lastChild; d.firstChild.textContent = y === '2027' ? h : `${h}, ${y}`; d.lastChild.textContent = p; });
}
let cur = 0; const S = $('#sleeves');
const centre = i => { const li = S.children[Math.max(0, Math.min(S.children.length - 1, i))]; S.scrollTo({ left: li.offsetLeft - (S.clientWidth - li.clientWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); };
function near() { const m = S.scrollLeft + S.clientWidth / 2; let b = 0, bd = 1e9; [...S.children].forEach((li, i) => { const d = Math.abs(li.offsetLeft + li.clientWidth / 2 - m); if (d < bd) { bd = d; b = i; } }); cur = b;[...S.children].forEach((li, i) => li.classList.toggle('on', i === b)); }
S.addEventListener('scroll', () => requestAnimationFrame(near), { passive: true }); $('#prev').onclick = () => centre(cur - 1); $('#next').onclick = () => centre(cur + 1);
S.onkeydown = e => { if (e.key === 'ArrowRight') { e.preventDefault(); centre(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); centre(cur - 1); } };

/* ---------- monte de fotografias ---------- */
const PICS = [
  `<rect width="200" height="170" fill="#8fb0a4"/><ellipse cx="100" cy="88" rx="46" ry="56" fill="#e9bd8c"/><path d="M52 76Q50 22 100 24q50-2 48 52-10-26-48-26T52 76z" fill="#3a2418"/><path d="M100 104q-14-12-30-2-10 8-18 2 4 18 24 16 16-1 24-8 8 7 24 8 20 2 24-16-8 6-18-2-16-10-30 2z" fill="#3a2418"/><circle cx="82" cy="80" r="4"/><circle cx="118" cy="80" r="4"/><path d="M40 170q10-34 60-34t60 34z" fill="#d63d16"/>`,
  `<rect width="200" height="170" fill="#c9a26a"/><path d="M52 170V92q0-52 48-52t48 52v78z" fill="#17505f"/><circle cx="100" cy="74" r="32" fill="#e9bd8c"/><path d="M34 110q66-46 132-30l4 26Q104 84 40 134z" fill="#efc79a"/><path d="M62 88h76" stroke="#efc79a" stroke-width="20" stroke-linecap="round"/>`,
  `<rect width="200" height="170" fill="#e9c98a"/><path d="M74 6h52l4 52 26 106H112L100 74 88 164H44L70 58z" fill="#17505f"/><path d="M74 6h52l1 14H73z" fill="#dd8f12"/><path d="M44 164h44l1 6H42zM112 164h44l2 6h-47z" fill="#d63d16"/>`,
  `<rect width="200" height="170" fill="#24424d"/><rect x="30" y="46" width="140" height="86" rx="9" fill="#f7e6c6"/><rect x="42" y="56" width="116" height="38" fill="#d63d16"/><rect x="62" y="66" width="76" height="20" rx="10" fill="#0a2733"/><circle cx="76" cy="76" r="7" fill="#f7e6c6"/><circle cx="124" cy="76" r="7" fill="#f7e6c6"/><path d="M60 132l8-24h64l8 24z" fill="#c9ab78"/>`,
  `<rect width="200" height="170" fill="#dd8f12"/><rect y="118" width="200" height="52" fill="#0a2733"/>${'CAR'}`
];
const POS = [[-.62, -.3, -9], [.55, -.42, 7], [-.18, .36, 4], [.72, .4, -6], [.04, -.02, -2]]; let zTop = 9;
function pile() {
  const b = $('#pile'); if (!b.children.length) PICS.forEach((p, i) => { const d = el('div', 'pol'); d.innerHTML = `<svg viewBox="0 0 200 170" aria-hidden="true">${p.replace('CAR', carSvg(17, 72, .87, c.r))}</svg>`; d.append(el('p')); const [x, y, r] = POS[i], w = Math.min(190, b.clientWidth * .3); d.style.cssText = `--x:${x * w}px;--y:${y * 105}px;--r:${r}deg`; b.append(d); drag(d); });
  T.photos.forEach((t, i) => b.children[i].lastChild.textContent = t);
}
function drag(d) { let sx, sy, ox, oy, vx = 0, lx; d.onpointerdown = e => { d.setPointerCapture(e.pointerId); d.classList.add('drag'); d.style.zIndex = ++zTop; sx = lx = e.clientX; sy = e.clientY; ox = parseFloat(d.style.getPropertyValue('--x')); oy = parseFloat(d.style.getPropertyValue('--y')); };
  d.onpointermove = e => { if (sx == null) return; vx = vx * .7 + (e.clientX - lx) * .3; lx = e.clientX; d.style.setProperty('--x', ox + e.clientX - sx + 'px'); d.style.setProperty('--y', oy + e.clientY - sy + 'px'); d.style.setProperty('--r', Math.max(-24, Math.min(24, vx * 1.6)) + 'deg'); };
  d.onpointerup = d.onpointercancel = () => { if (sx == null) return; sx = null; d.classList.remove('drag'); const W = d.parentNode.clientWidth / 2 - 60, x = parseFloat(d.style.getPropertyValue('--x')), y = parseFloat(d.style.getPropertyValue('--y')); d.style.setProperty('--x', Math.max(-W, Math.min(W, x + vx * 5)) + 'px'); d.style.setProperty('--y', Math.max(-150, Math.min(150, y)) + 'px'); d.style.setProperty('--r', (Math.random() * 16 - 8) + 'deg'); vx = 0; }; }

/* ---------- resposta ---------- */
const A = Object.assign({ satN: 1, xN: 1 }, store.get('draft')?.a); const IN = ['name', 'diet', 's1', 's2', 's3', 'msg'];
{ const d = store.get('draft')?.v; if (d) IN.forEach(i => { if (d[i]) $('#' + i).value = d[i]; }); }
function picks() {
  $$('.pick').forEach(p => { const g = p.dataset.g, opts = g === 'stay' ? [['S', T.sYes], ['N', T.sNo]] : [['S', T.yes], ['N', T.no], ['T', T.maybe]];
    p.replaceChildren(...opts.map(([v, t]) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', A[g] === v); b.onclick = () => { A[g] = v; $$('button', p).forEach(o => o.setAttribute('aria-pressed', o === b)); const er = $('#e-' + g); if (er) er.hidden = true; counts(); update(); }; return b; })); });
  $$('.count').forEach(d => { const g = d.dataset.c, o = el('output', '', A[g + 'N']); const mk = (s, l, k) => { const b = el('button', '', s); b.type = 'button'; b.ariaLabel = l; b.onclick = () => { A[g + 'N'] = Math.max(1, Math.min(8, A[g + 'N'] + k)); o.textContent = A[g + 'N']; update(); }; return b; }; d.replaceChildren(el('span', '', T.fCount), mk('−', T.less, -1), o, mk('+', T.more, 1)); }); counts();
}
const counts = () => $$('.count').forEach(d => d.hidden = !['S', 'T'].includes(A[d.dataset.c]));
const val = i => $('#' + i).value.trim(), cl = s => s.replace(/[|\n\r]+/g, ' ').trim();
function message() {
  const m = T.m, n = val('name') || '…', st = (g) => { const v = A[g], k = A[g + 'N']; return v === 'S' ? (k > 1 ? m.yes.replace('{c}', `${k} ${m.people}`) : m.yes1) : v === 'N' ? m.no : v === 'T' ? m.maybe : '…'; };
  const L = [m.hi.replace('{n}', n), `${m.sat}: ${st('sat')}`]; if (extra) L.push(`${extra.t[lang].line}: ${st('x')}`);
  if (A.stay === 'S') L.push(m.stay); if (val('diet')) L.push(`${m.diet}: ${val('diet')}`);
  const so = ['s1', 's2', 's3'].map(val).filter(Boolean); if (so.length) L.push(`${m.songs}: ${so.join(' / ')}`); if (val('msg')) L.push('', `“${val('msg')}”`);
  const num = g => ['S', 'T'].includes(A[g]) ? A[g + 'N'] : 0;
  const code = ['60', guest?.id || '-', cl(val('name')), A.sat || '-', num('sat'), extra ? A.x || '-' : '-', extra ? num('x') : 0, A.stay || '-', cl(val('diet')), ...['s1', 's2', 's3'].map(i => cl(val(i)))].join('|');
  return { text: L.join('\n'), code, tail: m.code };
}
function update() {
  if (!T) return; const m = message(), b = $('#bubble'); b.textContent = m.text; if (val('name') && A.sat) b.append(el('small', '', `${m.tail}\n${m.code}`));
  $('#send').href = 'https://wa.me/?text=' + encodeURIComponent(`${m.text}\n\n${m.tail}\n${m.code}`);
  store.set('draft', { a: A, v: Object.fromEntries(IN.map(i => [i, $('#' + i).value])) });
}
function check() {
  const bad = []; const f = (id, on, t) => { const e = $('#e-' + id); if (!e) return; e.hidden = !on; e.textContent = t; if (on) bad.push(e); };
  f('name', !val('name'), T.errName); f('sat', !A.sat, T.errSat); f('x', extra && !A.x, T.errX);
  if (bad.length) { const h = bad[0].closest('.f'); h.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); h.classList.remove('shake'); void h.offsetWidth; h.classList.add('shake'); if (bad[0].id === 'e-name') $('#name').focus({ preventScroll: true }); } return !bad.length;
}
IN.forEach(i => $('#' + i).addEventListener('input', () => { if (i === 'name') $('#e-name').hidden = true; update(); }));
$('#form').onsubmit = e => e.preventDefault();
$('#send').addEventListener('click', e => { update(); if (!check()) return e.preventDefault(); if (A.sat !== 'N') party(); });
$('#copy').onclick = async () => { if (!check()) return; const m = message(); try { await navigator.clipboard.writeText(`${m.text}\n\n${m.tail}\n${m.code}`); $('#copy').textContent = T.copied; setTimeout(() => $('#copy').textContent = T.copy, 2200); } catch { const r = document.createRange(); r.selectNodeContents($('#bubble')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } };

/* confettis: discos e papelinhos */
function party() {
  if (calm) return; const cv = $('#party'), x = cv.getContext('2d'), w = cv.width = innerWidth, h = cv.height = innerHeight, C = [c.r, c.m, c.c, '#3f9c9a', c.o];
  const P = Array.from({ length: 130 }, (_, i) => ({ x: w / 2 + (Math.random() - .5) * 80, y: h * .7, vx: (Math.random() - .5) * w * .022, vy: -Math.random() * h * .026 - 6, r: 5 + Math.random() * 9, a: Math.random() * 6, va: (Math.random() - .5) * .4, c: C[i % 5], d: i % 3 === 0 })); let n = 0;
  (function f() { x.clearRect(0, 0, w, h); if (++n > 210) return; P.forEach(p => { p.vy += .42; p.vx *= .985; p.x += p.vx; p.y += p.vy; p.a += p.va; x.save(); x.translate(p.x, p.y); if (p.d) { x.scale(1, Math.abs(Math.cos(p.a)) * .9 + .1); x.fillStyle = '#0b171c'; x.beginPath(); x.arc(0, 0, p.r * 1.5, 0, 7); x.fill(); x.fillStyle = p.c; x.beginPath(); x.arc(0, 0, p.r * .6, 0, 7); x.fill(); } else { x.rotate(p.a); x.fillStyle = p.c; x.fillRect(-p.r, -p.r * .4, p.r * 2, p.r * .8); } x.restore(); }); requestAnimationFrame(f); })();
}

/* ---------- gira-discos ---------- */
const rec = $('#record'), label = $('.label'), mini = $('.mini .dsc'), hero = $('.hero');
{ const g = $('.grooves').getContext('2d'), r = 450; g.translate(r, r); const f = (R, k) => { g.beginPath(); g.arc(0, 0, R, 0, 7); g.fillStyle = k; g.fill(); }; f(450, '#f3e2c0'); f(443, '#0c1c23'); let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  for (let i = 436; i > 216; i -= 1.7) { const gap = [382, 318, 262].some(k => Math.abs(i - k) < 4); g.beginPath(); g.arc(0, 0, i, 0, 7); g.lineWidth = gap ? 1.6 : .9; g.strokeStyle = gap ? '#06121a' : `rgba(${rnd() > .5 ? '70,120,135' : '150,170,165'},${.1 + rnd() * .3})`; g.stroke(); }
  g.strokeStyle = 'rgba(247,230,198,.75)'; for (let i = 0; i < 34; i++) { const R = 225 + rnd() * 208, a = rnd() * 6.3; g.beginPath(); g.arc(0, 0, R, a, a + .06 + rnd() * .42); g.lineWidth = .6 + rnd() * 1.3; g.stroke(); } f(204, '#0a171d'); }
let ang = 0, spin2 = 0, grab = null, scr = null, moved = false, wasOn = false;
function syncPlay() { const on = DISCO.on; body.classList.toggle('playing', on); hero.classList.toggle('night', on); hero.classList.toggle('eq', on); [rec, $('#mini')].forEach(b => { b.setAttribute('aria-pressed', on); b.ariaLabel = on ? T.stop : T.play; }); }
const toggle = () => { DISCO.on ? DISCO.stop() : DISCO.play().catch(() => { DISCO.stop(); syncPlay(); }); syncPlay(); };
rec.onclick = () => { if (moved) { moved = false; return; } toggle(); }; $('#mini').onclick = toggle;
const pAng = e => { const r = rec.getBoundingClientRect(); return Math.atan2((e.clientY - r.top - r.height / 2) * r.width / r.height, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
rec.onpointerdown = e => { grab = { a: pAng(e), t: performance.now(), v: 0, sum: 0 }; moved = false; };
addEventListener('pointermove', e => { if (!grab) return; const a = pAng(e), now = performance.now(); let d = a - grab.a; if (d > 180) d -= 360; if (d < -180) d += 360; grab.sum += Math.abs(d); if (grab.sum > 7) { moved = true; ang += d; grab.v = grab.v * .5 + d / Math.max(4, now - grab.t) * 500; spin2 = grab.v; } grab.a = a; grab.t = now; });
['pointerup', 'pointercancel'].forEach(k => addEventListener(k, () => { grab = null; setTimeout(() => moved = false, 60); }));
document.addEventListener('visibilitychange', () => { if (document.hidden) { wasOn = DISCO.on; if (wasOn) { DISCO.stop(); syncPlay(); } } });

/* bola de espelhos e luzes */
const bc = $('.ball').getContext('2d'), lc = $('.lights'), lx = lc.getContext('2d'); let heroOn = true;
new IntersectionObserver(e => heroOn = e[0].isIntersecting).observe(hero);
const COL = ['#f25a2b', '#f2a52b', '#3fb0b0', '#f7e6c6', '#c65a8b'];
function ball(t, b) {
  const x = bc, R = 118, o = 140; x.clearRect(0, 0, 280, 280); x.strokeStyle = '#cbb88e'; x.lineWidth = 2; x.beginPath(); x.moveTo(o, 0); x.lineTo(o, o - R); x.stroke();
  x.fillStyle = '#13242e'; x.beginPath(); x.arc(o, o, R, 0, 7); x.fill(); const N = 13;
  for (let i = 0; i < N; i++) { const p0 = -Math.PI / 2 + i * Math.PI / N, p1 = p0 + Math.PI / N * .88, m = Math.max(5, Math.round(Math.cos((p0 + p1) / 2) * 26)); for (let j = 0; j < m; j++) { const a0 = j / m * 2 * Math.PI + t * .55, a1 = a0 + 2 * Math.PI / m * .88, am = (a0 + a1) / 2; if (Math.cos(am) < .04) continue; const h = Math.sin(j * 12.9 + i * 78.2) * 43758.5, f = h - Math.floor(h), g = Math.max(0, Math.sin(am * 2 + p0 * 3 + t * 1.3 + f * 5)) ** 5; const X = (a, p) => o + R * Math.sin(a) * Math.cos(p), Y = p => o + R * Math.sin(p);
    x.fillStyle = g > .35 ? COL[(j + i) % 5] : `hsl(${198 + f * 20} ${22 + f * 16}% ${20 + f * 34 + Math.cos(am + .6) * 16 - p0 * 8 + b * 9}%)`; x.beginPath(); x.moveTo(X(a0, p0), Y(p0)); x.lineTo(X(a1, p0), Y(p0)); x.lineTo(X(a1, p1), Y(p1)); x.lineTo(X(a0, p1), Y(p1)); x.fill(); } }
}
function lights(t, b) {
  const w = lc.width = Math.round(lc.clientWidth / 2), h = lc.height = Math.round(lc.clientHeight / 2); const r = $('.ball').getBoundingClientRect(), q = lc.getBoundingClientRect(), bx = (r.left - q.left + r.width / 2) / 2, by = (r.top - q.top + r.height / 2) / 2;
  for (let i = 0; i < 6; i++) { const a = Math.PI * (.52 + .4 * Math.sin(t * .42 + i * 1.05) + i * .05), L = Math.max(w, h) * 1.2, s = .045; const g = lx.createLinearGradient(bx, by, bx + Math.cos(a) * L, by + Math.sin(a) * L); g.addColorStop(0, COL[i % 5]); g.addColorStop(1, '#0000'); lx.globalAlpha = .1 + b * .3; lx.fillStyle = g; lx.beginPath(); lx.moveTo(bx, by); lx.lineTo(bx + Math.cos(a - s) * L, by + Math.sin(a - s) * L); lx.lineTo(bx + Math.cos(a + s) * L, by + Math.sin(a + s) * L); lx.fill(); }
  for (let i = 0; i < 46; i++) { const f = i * 2.399, sp = .5 + (i % 7) * .09, x = ((Math.sin(f) * .5 + .5) * 1.3 * w + t * 24 * sp) % (w * 1.1) - w * .05, y = ((i * .618) % 1) * h * .78; lx.globalAlpha = (.12 + .32 * b) * (i % 3 ? .7 : 1); lx.fillStyle = COL[i % 5]; lx.beginPath(); lx.ellipse(x, y, 5 + i % 4 * 1.6, 3.6 + i % 4, .5, 0, 7); lx.fill(); }
}

/* ---------- ciclo principal ---------- */
let last = performance.now(), sy = scrollY, prog = $('#prog');
function loop(now) {
  const dt = Math.min(.05, (now - last) / 1e3), t = now / 1e3; last = now; if (document.hidden) return requestAnimationFrame(loop);
  const held = grab && moved; if (held && now - grab.t > 60) { grab.v *= .7; }
  const b = DISCO.tick(dt, held && DISCO.on ? Math.abs(grab.v) / 200 : null);
  const ds = scrollY - sy; sy = scrollY; if (!held) { const base = calm ? 0 : DISCO.on || DISCO.rate > .03 ? 200 * Math.max(DISCO.rate, .02) : 14; spin2 += ds * 2.2; spin2 += (base - spin2) * Math.min(1, dt * 3); ang += spin2 * dt; }
  if (heroOn) { TAXI.frame(dt, DISCO.on, calm); }
  if (heroOn) label.style.transform = `rotate(${ang}deg)`; mini.style.transform = `rotate(${ang}deg)`;
  if (heroOn && (DISCO.on || DISCO.rate > .03)) { hero.style.setProperty('--b', b.toFixed(3)); ball(t, b); lights(t, b); }
  prog.style.transform = `scaleX(${Math.min(1, scrollY / Math.max(1, root.scrollHeight - innerHeight))})`;
  if (mapOn && T) map(t, dt); requestAnimationFrame(loop);
}

/* ---------- arranque ---------- */
$$('.langs button').forEach(b => b.onclick = () => setLang(b.dataset.lang));
guest = readLink(); const pref = store.get('lang') || (navigator.languages || []).map(l => l.slice(0, 2)).find(l => TEXTOS[l]) || 'pt';
setLang(pref); setGuest(guest); addEventListener('hashchange', () => { if (/^#g=/.test(location.hash)) setGuest(readLink()); });
setInterval(count, 1000); requestAnimationFrame(loop);
window.D60 = { setGuest: g => { $('#name').value = ''; store.set('open', 0); return setGuest(g); } };
})();

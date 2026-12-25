/* Comportamento do site. Os textos estão em textos.js. */
(() => {
const $ = (s, e = document) => e.querySelector(s), $$ = (s, e = document) => [...e.querySelectorAll(s)];
const root = document.documentElement, body = document.body, F = window.FESTA, calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
const store = { get(k) { try { return JSON.parse(localStorage.getItem('d60-' + k)); } catch { return null; } }, set(k, v) { try { localStorage.setItem('d60-' + k, JSON.stringify(v)); } catch {} } };
const el = (t, c, x) => { const e = document.createElement(t); if (c) e.className = c; if (x != null) e.textContent = x; return e; };
let T, lang; try { ['guest', 'open', 'lang'].forEach(k => localStorage.removeItem('d60-' + k)); } catch {} // restos de uma versão antiga

/* ---------- língua ---------- */
function setLang(l) {
  lang = TEXTOS[l] ? l : 'pt'; T = TEXTOS[lang]; root.lang = lang;
  $$('[data-t]').forEach(e => { const v = T[e.dataset.t]; if (typeof v === 'string') e.textContent = v; });
  $$('.langs button').forEach(b => b.setAttribute('aria-current', b.dataset.lang === lang));
  ROTAS.setText({ countries: T.countries }, { lis: { pt: 'Lisboa', en: 'Lisbon', de: 'Lissabon', it: 'Lisbona' }[lang], opo: 'Porto' });
  keys();
  $('#photoLink').href = 'https://wa.me/?text=' + encodeURIComponent(T.photosMsg);
  $('#gcal').href = gcal('20270821', '20270822', T.calTitle, 'Leiria, Portugal', T.rows.map((r, i) => `${F.horas[i]} ${r}`).join('\n'));
  $('#diet').placeholder = T.fDietPh; ['s1', 's2', 's3'].forEach(i => $('#' + i).placeholder = T.fSongPh);
  $('#convite').replaceChildren(...[...T.press].map((ch, i) => { const s = document.createElementNS('http://www.w3.org/2000/svg', 'tspan'); s.textContent = ch; s.style.setProperty('--i', i); return s; })); $('#press').ariaLabel = T.press;
  $('#desce').ariaLabel = T.down;
  $('#prev').ariaLabel = T.prev; $('#next').ariaLabel = T.next;
  board(); crate(); pile(); picks(); syncPlay(); legNow = -1; update();
}
function keys() { // porta-chaves dos hotéis
  $('#keys').replaceChildren(...F.hoteis.map(h => { const a = el('a', 'key'); a.href = h.site; a.target = '_blank'; a.rel = 'noopener'; a.innerHTML = '<svg viewBox="0 0 76 40" aria-hidden="true"><path d="M30 14H6v7h4v5h5v-5h4v3h4v-3h7z" fill="#b98b3c"/><circle cx="37" cy="17.500" r="9.500" fill="none" stroke="#b98b3c" stroke-width="6"/><circle cx="58" cy="20" r="14" fill="none" stroke="#8d9a98" stroke-width="3"/></svg>';
    const b = el('span', 'tag'); b.append(el('b', '', h.nome), ...h.morada.map(m => el('span', '', m)), el('em', '', T.hotels)); a.append(b); return a; }));
}
new IntersectionObserver((e, o) => { if (e[0].isIntersecting) { $('#keys').classList.add('in-view'); o.disconnect(); } }, { threshold: .5 }).observe($('#keys'));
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
setInterval(() => { if (boardOn && !document.hidden && !calm) flip(); }, 5000); // o painel volta a virar de 5 em 5 segundos

/* ---------- mapa ---------- */
const R = $('.routes'), odo = $('#odo'); let legNow = -1, mapOn = false;
for (let i = 0; i < 4; i++) { const s = el('span'), d = el('i', '', '0\n1\n2\n3\n4\n5\n6\n7\n8\n9\n0'); s.append(d); odo.append(s); }
ROTAS.init($('#mapa')); TAXI.init($('.hero'));
// Quando o mapa chega ao fim pela primeira vez, a página desce um pouco para mostrar que há mais.
let nudged = false, hands = 0; ['wheel', 'touchstart', 'touchmove', 'keydown', 'pointerdown'].forEach(k => addEventListener(k, () => hands = performance.now(), { passive: true }));
function nudge() { const r = R.getBoundingClientRect(); if (nudged || calm || performance.now() - hands < 3500 || Math.abs(r.top) > innerHeight * .3) return; nudged = true;
  const from = scrollY, to = from + r.bottom - innerHeight * .52, s = performance.now(), D = 1500; root.style.scrollBehavior = 'auto';
  (function step(n) { if (hands > s) { root.style.scrollBehavior = ''; return; } const k = Math.min(1, (n - s) / D), e = k < .5 ? 4 * k ** 3 : 1 - (-2 * k + 2) ** 3 / 2; scrollTo(0, from + (to - from) * e); k < 1 ? requestAnimationFrame(step) : root.style.scrollBehavior = ''; })(s); }
// O mapa espera, com tudo parado, até encher o ecrã; depois anda sozinho e volta ao princípio no fim.
let mt = 0, went = false, still = 0, ly = 0;
new IntersectionObserver(e => { mapOn = e[0].isIntersecting; if (!mapOn) { mt = 0; went = false; } }).observe(R);
function map(t, dt) {
  const box = R.getBoundingClientRect(), vh = innerHeight, seen = (Math.min(vh, box.bottom) - Math.max(0, box.top)) / vh; still = scrollY === ly ? still + dt : 0; ly = scrollY;
  if (!went) went = (box.top <= vh * .05 && box.bottom >= vh * .82) || (seen > .62 && still > 2.5); // ou se a pessoa parar quase lá
  if (went && seen > .3) mt += dt; if (mt > 18) nudge(); if (mt > ROTAS.END + .7) mt = 0; $('#mapa').classList.toggle('off', !calm && mt > ROTAS.END);
  const p = calm ? ROTAS.END - 1 : Math.min(mt, ROTAS.END); ROTAS.frame(p, calm ? 0 : t); const l = ROTAS.leg(p); if (l !== legNow) { legNow = l; $('#leg').textContent = T.legs[l]; }
  const km = ROTAS.km(p); [...odo.children].forEach((s, i) => { const pw = 10 ** (3 - i), d = i === 3 ? km % 10 : Math.floor(km / pw) % 10; s.firstChild.style.transform = `translateY(${-d * 40}px)`; });
}

/* ---------- caixa de discos ---------- */
const c = { n: '#0a2733', t: '#17505f', m: '#dd8f12', r: '#d63d16', c: '#f7e6c6', o: '#83862f' };
const LAB = [c.m, c.r, c.t, c.r, c.m, c.r, c.o, c.r, c.m];
const CAIXA = DISCOS.map((d, i) => ({ d, i, ano: d.ano })).sort((p, q) => p.ano - q.ano || p.i - q.i); // por ordem de ano
const ERAS = [['e67', y => y < 1970], ['e70', y => y >= 1970 && y < 1980], ['e80', y => y >= 1980 && y < 1990], ['e90', y => y >= 1990 && y < 2000], ['e00', y => y >= 2000]].filter(([, f]) => CAIXA.some(x => f(x.ano)));
function crate() {
  const u = $('#sleeves'), arts = CAPAS;
  if (!u.children.length) {
    CAIXA.forEach((x, i) => { const li = el('li'), s = el('span', 'slv'), d = el('span', 'dsc'), cv = el('span', 'cover'), t = el('div'); d.style.setProperty('--lab', LAB[i % LAB.length]);
      cv.innerHTML = `<svg viewBox="0 0 300 300" aria-hidden="true">${arts[x.d.capa](x.ano)}</svg>`; s.append(d, cv); s.onclick = () => centre(i); li.append(s, t); u.append(li); });
    ERAS.forEach(([k, f]) => { const b = el('button'); b.type = 'button'; b.dataset.e = k; b.onclick = () => centre(CAIXA.findIndex(x => f(x.ano))); $('#eras').append(b); });
  }
  $$('#eras button').forEach(b => b.textContent = T[b.dataset.e]);
  CAIXA.forEach((x, i) => { const t = u.children[i].lastChild;
    const a = el('a', 'lnk', T.listen); a.href = 'https://open.spotify.com/search/' + encodeURIComponent(`${x.d.artista} ${x.d.titulo}`); a.target = '_blank'; a.rel = 'noopener'; a.ariaLabel = `${T.listen}: ${x.d.artista}, ${x.d.titulo}`;
    t.replaceChildren(el('h3', '', x.d.artista), el('p', 'alb', `${x.d.titulo}, ${x.ano}`), el('p', '', x.d[lang]), a); });
  near();
}
let cur = 0; const S = $('#sleeves');
const centre = i => { const li = S.children[Math.max(0, Math.min(S.children.length - 1, i))]; S.scrollTo({ left: li.offsetLeft - (S.clientWidth - li.clientWidth) / 2, behavior: calm ? 'auto' : 'smooth' }); };
function near() { const m = S.scrollLeft + S.clientWidth / 2; let b = 0, bd = 1e9; [...S.children].forEach((li, i) => { const d = Math.abs(li.offsetLeft + li.clientWidth / 2 - m); if (d < bd) { bd = d; b = i; } }); cur = b;[...S.children].forEach((li, i) => li.classList.toggle('on', i === b)); const e = ERAS.find(([, f]) => f(CAIXA[b]?.ano)); $$('#eras button').forEach(x => x.setAttribute('aria-pressed', x.dataset.e === e?.[0])); }
S.addEventListener('scroll', () => requestAnimationFrame(near), { passive: true }); $('#prev').onclick = () => centre(cur - 1); $('#next').onclick = () => centre(cur + 1);
S.onkeydown = e => { if (e.key === 'ArrowRight') { e.preventDefault(); centre(cur + 1); } if (e.key === 'ArrowLeft') { e.preventDefault(); centre(cur - 1); } };

/* ---------- monte de fotografias ---------- */
const POS = [[-.62, -.3, -9], [.55, -.42, 7], [-.18, .36, 4], [.72, .4, -6], [.04, -.02, -2]]; let zTop = 9;
function pile() {
  const b = $('#pile'); if (b.children.length) return;
  F.fotos.forEach((f, i) => { const d = el('div', 'pol'), a = el('div', 'foto'); if (f.foto) { const m = el('img'); m.src = f.foto; m.alt = f.legenda || ''; m.loading = 'lazy'; m.draggable = false; a.append(m); }
    d.append(a, el('p', '', f.legenda)); const [x, y, r] = POS[i % POS.length], w = Math.min(190, b.clientWidth * .3); d.style.cssText = `--x:${x * w}px;--y:${y * 105}px;--r:${r}deg`; b.append(d); drag(d); });
}
function drag(d) { let sx, sy, ox, oy, vx = 0, lx; d.onpointerdown = e => { d.setPointerCapture(e.pointerId); d.classList.add('drag'); d.style.zIndex = ++zTop; sx = lx = e.clientX; sy = e.clientY; ox = parseFloat(d.style.getPropertyValue('--x')); oy = parseFloat(d.style.getPropertyValue('--y')); };
  d.onpointermove = e => { if (sx == null) return; vx = vx * .7 + (e.clientX - lx) * .3; lx = e.clientX; d.style.setProperty('--x', ox + e.clientX - sx + 'px'); d.style.setProperty('--y', oy + e.clientY - sy + 'px'); d.style.setProperty('--r', Math.max(-24, Math.min(24, vx * 1.6)) + 'deg'); };
  d.onpointerup = d.onpointercancel = () => { if (sx == null) return; sx = null; d.classList.remove('drag'); const W = d.parentNode.clientWidth / 2 - 60, x = parseFloat(d.style.getPropertyValue('--x')), y = parseFloat(d.style.getPropertyValue('--y')); d.style.setProperty('--x', Math.max(-W, Math.min(W, x + vx * 5)) + 'px'); d.style.setProperty('--y', Math.max(-150, Math.min(150, y)) + 'px'); d.style.setProperty('--r', (Math.random() * 16 - 8) + 'deg'); vx = 0; }; }

/* ---------- resposta ---------- */
const A = Object.assign({}, store.get('draft')?.a); delete A.x; delete A.xN; delete A.satN; if (A.v !== 3) { A.v = 3; A.names = []; } A.com ||= 0; /* com: quantas pessoas vêm com quem responde */ const IN = ['name', 'diet', 's1', 's2', 's3', 'msg'];
{ const d = store.get('draft')?.v; if (d) IN.forEach(i => { if (d[i]) $('#' + i).value = d[i]; }); }
function picks() {
  $$('.pick').forEach(p => { const g = p.dataset.g, opts = g === 'stay' ? [['S', T.sYes], ['N', T.sNo]] : [['S', T.yes], ['N', T.no], ['T', T.maybe]];
    p.replaceChildren(...opts.map(([v, t]) => { const b = el('button', '', t); b.type = 'button'; b.setAttribute('aria-pressed', A[g] === v); b.onclick = () => { A[g] = v; $$('button', p).forEach(o => o.setAttribute('aria-pressed', o === b)); const er = $('#e-' + g); if (er) er.hidden = true; counts(); update(); }; return b; })); });
  $$('.count').forEach(d => { const g = d.dataset.c, o = el('output', '', A.com); const mk = (s, l, k) => { const b = el('button', '', s); b.type = 'button'; b.ariaLabel = l; b.onclick = () => { A.com = Math.max(0, Math.min(7, A.com + k)); o.textContent = A.com; comp(); update(); }; return b; }; d.replaceChildren(el('span', '', T.fCount), mk('−', T.less, -1), o, mk('+', T.more, 1)); }); counts();
}
const going = () => ['S', 'T'].includes(A.sat), extras = () => going() ? A.com : 0;
const counts = () => { $$('.count').forEach(d => d.hidden = !going()); if (!going()) $('#e-songs').hidden = true; comp(); };
function comp() { // um campo de nome por cada pessoa a mais
  const w = $('#comp'), n = extras(); w.hidden = !n; while (w.children.length > n) w.lastChild.remove();
  for (let i = w.children.length; i < n; i++) { const d = el('div'), l = el('label'), f = el('input'), e = el('p', 'err'); f.id = l.htmlFor = 'c' + (i + 1); f.maxLength = 80; f.autocomplete = 'off'; f.value = A.names[i] || ''; f.setAttribute('aria-required', 'true'); e.id = 'e-c' + (i + 1); e.hidden = true; f.oninput = () => { A.names[i] = f.value; e.hidden = true; update(); }; d.append(l, f, e); w.append(d); }
  [...w.children].forEach((d, i) => d.firstChild.textContent = T.fWith.replace('{i}', i + 1));
}
const mates = () => Array.from({ length: extras() }, (_, i) => (A.names[i] || '').trim());
const val = i => $('#' + i).value.trim();
function message() {
  const m = T.m, n = val('name') || '…', st = (g) => { const v = A[g], k = A.com + 1; return v === 'S' ? (k > 1 ? m.yes.replace('{c}', `${k} ${m.people}`) : m.yes1) : v === 'N' ? m.no : v === 'T' ? m.maybe + (k > 1 ? ` (${k} ${m.people})` : '') : '…'; };
  const L = [m.hi.replace('{n}', n), `${m.sat}: ${st('sat')}`];
  const ma = mates().filter(Boolean); if (ma.length) L.push(`${m.with}: ${ma.join(', ')}`);
  if (A.stay === 'S') L.push(m.stay); if (val('diet')) L.push(`${m.diet}: ${val('diet')}`);
  const so = ['s1', 's2', 's3'].map(val).filter(Boolean); if (so.length) L.push(`${m.songs}: ${so.join(' / ')}`); if (val('msg')) L.push('', `“${val('msg')}”`);
  return L.join('\n');
}
function update() {
  if (!T) return; const m = message(); $('#bubble').textContent = m;
  $('#send').href = gaps().length ? '#resposta' : 'https://wa.me/?text=' + encodeURIComponent(m); // só abre o WhatsApp com tudo preenchido
  store.set('draft', { a: A, v: Object.fromEntries(IN.map(i => [i, $('#' + i).value])) });
}
function gaps() { // o que falta: [aviso, texto, campo]
  const g = []; if (!val('name')) g.push(['name', T.errName, 'name']); if (!A.sat) g.push(['sat', T.errSat]);
  if (going()) { mates().forEach((n, i) => { if (!n) g.push(['c' + (i + 1), T.errWith, 'c' + (i + 1)]); }); if (!['s1', 's2', 's3'].some(val)) g.push(['songs', T.errSongs, 's1']); }
  return g;
}
function check() {
  $$('#form .err').forEach(e => e.hidden = true); const bad = gaps(); bad.forEach(([id, t]) => { const e = $('#e-' + id); e.textContent = t; e.hidden = false; }); if (!bad.length) return true;
  const e = $('#e-' + bad[0][0]), h = e.closest('.comp > div') || e.closest('.f'); h.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); h.classList.remove('shake'); void h.offsetWidth; h.classList.add('shake'); if (bad[0][2]) $('#' + bad[0][2]).focus({ preventScroll: true }); return false;
}
IN.forEach(i => $('#' + i).addEventListener('input', () => { if (i === 'name') $('#e-name').hidden = true; if (/^s\d/.test(i)) $('#e-songs').hidden = true; update(); }));
$('#form').onsubmit = e => e.preventDefault();
$('#send').addEventListener('click', e => { update(); if (!check()) return e.preventDefault(); if (A.sat !== 'N') party(); });
$('#copy').onclick = async () => { if (!check()) return; const m = message(); try { await navigator.clipboard.writeText(m); $('#copy').textContent = T.copied; setTimeout(() => $('#copy').textContent = T.copy, 2200); } catch { const r = document.createRange(); r.selectNodeContents($('#bubble')); const s = getSelection(); s.removeAllRanges(); s.addRange(r); } };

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
rec.onclick = () => { if (moved) { moved = false; return; } toggle(); }; $('#mini').onclick = $('#press').onclick = toggle;
const pAng = e => { const r = rec.getBoundingClientRect(); return Math.atan2((e.clientY - r.top - r.height / 2) * r.width / r.height, e.clientX - r.left - r.width / 2) * 180 / Math.PI; };
rec.onpointerdown = e => { grab = { a: pAng(e), t: performance.now(), v: 0, sum: 0 }; moved = false; };
addEventListener('pointermove', e => { if (!grab) return; const a = pAng(e), now = performance.now(); let d = a - grab.a; if (d > 180) d -= 360; if (d < -180) d += 360; grab.sum += Math.abs(d); if (grab.sum > 7) { moved = true; ang += d; grab.v = grab.v * .5 + d / Math.max(4, now - grab.t) * 500; spin2 = grab.v; } grab.a = a; grab.t = now; });
['pointerup', 'pointercancel'].forEach(k => addEventListener(k, () => { grab = null; setTimeout(() => moved = false, 60); }));
document.addEventListener('visibilitychange', () => { if (document.hidden) { wasOn = DISCO.on; if (wasOn) { DISCO.stop(); syncPlay(); } } });

/* bola de espelhos e luzes */
const bc = $('.ball canvas').getContext('2d'), lc = $('.lights'), lx = lc.getContext('2d'); let heroOn = true;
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
$$('.langs button').forEach(b => b.onclick = () => { store.set('lingua', b.dataset.lang); setLang(b.dataset.lang); });
// Língua: 1) a que a pessoa escolheu, 2) a do telemóvel, 3) a do país onde está (pelo fuso horário), 4) inglês
const zona = (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch { return ''; } })();
const terra = /^(Europe\/Lisbon|Atlantic\/(Madeira|Azores)|America\/(Sao_Paulo|Bahia|Fortaleza|Recife|Manaus|Belem|Cuiaba|Maceio))$/.test(zona) ? 'pt' : /^Europe\/(Berlin|Busingen|Vienna)$/.test(zona) ? 'de' : /^Europe\/(Rome|Vatican|San_Marino)$/.test(zona) ? 'it' : 'en';
const fala = (navigator.languages?.[0] || navigator.language || '').slice(0, 2).toLowerCase(), pref = TEXTOS[store.get('lingua')] ? store.get('lingua') : TEXTOS[fala] ? fala : terra;
setLang(pref);
const some = () => { if (body.classList.toggle('desceu', scrollY > 60)) body.classList.add('visto'); }; addEventListener('scroll', some, { passive: true }); some();
$('#desce').onclick = () => $(innerWidth < 760 ? '#partidas' : '.deck').scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: innerWidth < 760 ? 'start' : 'center' });
setTimeout(() => body.classList.add('pronto'), 5600); setInterval(count, 1000); requestAnimationFrame(loop);
})();

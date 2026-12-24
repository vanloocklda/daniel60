/* O táxi bege sai do túnel na muralha, desce a estrada e passa à frente do castelo, sem parar.
   Atrás dele vêm W201, W126, W124, S210 e W211, e no fim um homem a suar numa bicicleta elétrica.
   A ordem, as cores e as distâncias estão em FILA, mais abaixo.
   As medidas da estrada são frações da largura do desenho do castelo. */
window.TAXI = (() => {
  // x, y, comprimento do carro nesse ponto (à escala do castelo), meia largura da estrada em carros
  const PTS = [[.2500, .4250, 0.0512, 0.428], [.2500, .4350, 0.0525, 0.428], [.2498, .4455, 0.0550, 0.437], [.2462, .4560, 0.0563, 0.490], [.2440, .4680, 0.0589, 0.520], [.2530, .4805, 0.0614, 0.550], [.2770, .4915, 0.0640, 0.570], [.3170, .5035, 0.0666, 0.590], [.3700, .5170, 0.0691, 0.610], [.4300, .5285, 0.0717, 0.620], [.5000, .5365, 0.0742, 0.630], [.5800, .5400, 0.0768, 0.640], [.6800, .5400, 0.0781, 0.640], [.8000, .5405, 0.0794, 0.640], [.9200, .5430, 0.0806, 0.640], [1.05, .547, 0.0819, 0.640], [1.3, .555, 0.0845, 0.640], [1.9, .568, 0.0883, 0.640]];
  const GATE = { x: .2500, w: .0258, base: .4445, spring: .4268 }; // o arco do túnel, na muralha à esquerda
  const SE = Math.sin(.30), CE = Math.cos(.30), mix = (a, b, t) => a + (b - a) * t;
  const L = []; // linha suave: x, y, tamanho, distância "real" em carros
  { const N = 22, cr = (a, b, c, d, t) => .5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3);
    for (let i = 0; i < PTS.length - 1; i++) for (let k = 0; k < N; k++) { const p = [PTS[Math.max(0, i - 1)], PTS[i], PTS[i + 1], PTS[Math.min(PTS.length - 1, i + 2)]], q = [0, 1, 2, 3].map(j => cr(p[0][j], p[1][j], p[2][j], p[3][j], k / N)); q.i = i + k / N; L.push(q); }
    let d = 0; L.forEach((q, i) => { if (i) { const r = L[i - 1]; d += Math.hypot(q[0] - r[0], (q[1] - r[1]) / SE) / q[2]; } q.d = d; }); }
  const END = L[L.length - 1].d;
  const find = d => { let a = 0, b = L.length - 1; while (b - a > 1) { const m = a + b >> 1; L[m].d < d ? a = m : b = m; } const t = (d - L[a].d) / (L[b].d - L[a].d || 1), p = L[a], q = L[b]; return { x: mix(p[0], q[0], t), y: mix(p[1], q[1], t), s: mix(p[2], q[2], t), w: mix(p[3], q[3], t), i: mix(p.i, q.i, t) }; };

  let hero, scene, road, cv, x, W = 0, big = 1, wait = 0, vis = [0, 1], dpr = 1, d = 0, ox = 0, oy = 0, puffs = [], pt = 0, dark = 0, cd = 1, top = 0, drops = [], dr = 0, clock = 0, bd = null, cad = 0, tired = 0, rode = false;

  /* ----- estrada (desenhada uma vez) ----- */
  function layout() {
    const h = hero.getBoundingClientRect(), s = scene.getBoundingClientRect(); if (!s.width) return;
    W = s.width; ox = s.left - h.left; oy = s.top - h.top; vis = [-ox / W, (h.width - ox) / W]; dpr = Math.min(2, devicePixelRatio || 1);
    big = h.width < 760 ? Math.min(1.32, Math.max(1.12, 1.74 * h.width / W)) : 1; const y0 = .36, y1 = .64; road.style.cssText = `left:0;top:${oy + y0 * W}px;width:${h.width}px;height:${(y1 - y0) * W}px`;
    road.width = h.width * dpr; road.height = (y1 - y0) * W * dpr; const g = road.getContext('2d'); const T = () => g.setTransform(dpr * W, 0, 0, dpr * W, dpr * ox, -dpr * y0 * W);
    T(); gate(g, 0); g.save(); g.beginPath(); opening(g); g.rect(-9, GATE.base, 20, 2); g.clip(); strip(g, L); g.restore(); shade(g); gate(g, 1); stones(g);
    top = oy + y0 * W; const ch = (y1 - y0) * W; cd = Math.min(dpr, Math.sqrt(3.4e6 / (h.width * ch))); cv.width = h.width * cd; cv.height = ch * cd; cv.style.cssText = road.style.cssText; space();
  }
  function edge(P, k) { return P.map((q, i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(P.length - 1, i + 1)], dx = b[0] - a[0], dz = (b[1] - a[1]) / SE, l = Math.hypot(dx, dz) || 1; return [q[0] - dz / l * k * q[3] * q[2], q[1] + dx / l * k * q[3] * q[2] * SE]; }); }
  function opening(g, k = 1) { const w = GATE.w * k; g.moveTo(GATE.x - w, GATE.base); g.lineTo(GATE.x - w, GATE.spring); g.arc(GATE.x, GATE.spring, w, Math.PI, 0); g.lineTo(GATE.x + w, GATE.base); g.closePath(); }
  function shade(g) { const d = g.createLinearGradient(0, GATE.spring - .002, 0, GATE.base + .004); d.addColorStop(0, 'rgba(5,12,15,.97)'); d.addColorStop(.45, 'rgba(5,12,15,.72)'); d.addColorStop(1, 'rgba(5,12,15,0)'); g.fillStyle = d; g.beginPath(); opening(g); g.rect(GATE.x - GATE.w, GATE.base, GATE.w * 2, .004); g.fill(); }
  function gate(g, front) {
    const { x: X, w, base, spring } = GATE;
    if (!front) { // o interior escuro, com a abóbada a perder-se lá dentro
      g.beginPath(); opening(g); const d = g.createLinearGradient(0, spring - w, 0, base); d.addColorStop(0, '#0a1418'); d.addColorStop(1, '#22302f'); g.fillStyle = d; g.fill();
      [[.80, '#101d21'], [.60, '#0a1519'], [.42, '#050c0f']].forEach(([k, c]) => { g.save(); g.translate(X, base - .006); g.scale(k, k); g.translate(-X, -(base - .006)); g.beginPath(); opening(g); g.fillStyle = c; g.fill(); g.restore(); }); return;
    }
    const t = .0085, st = ['#f0b06a', '#d9824a', '#f4c98c', '#c96a3a', '#eba25c'], edge = 'rgba(48,22,12,.85)'; g.lineWidth = .0011; g.strokeStyle = edge; g.lineJoin = 'round';
    const n = 9; for (let i = 0; i < n; i++) { const a = Math.PI + i / n * Math.PI, b = Math.PI + (i + 1) / n * Math.PI, o = i === 4 ? t * 1.45 : t; g.beginPath(); g.arc(X, spring, w, a, b); g.arc(X, spring, w + o, b, a, true); g.closePath(); g.fillStyle = i === 4 ? '#f7dcae' : st[i % 5]; g.fill(); g.stroke(); }
    const m = 3, h = (base - spring) / m; for (const k of [-1, 1]) for (let i = 0; i < m; i++) { const u = i % 2 ? t * 1.25 : t; g.beginPath(); g.rect(k < 0 ? X - w - u : X + w, spring + i * h, u, h); g.fillStyle = st[(i * 2 + (k > 0 ? 1 : 0)) % 5]; g.fill(); g.stroke(); }
    // grade levantada, com os bicos à vista
    g.save(); g.beginPath(); opening(g); g.clip(); g.fillStyle = '#6b4a2c'; for (let i = -3; i <= 3; i++) { const px = X + i * w * .29, py = spring - w * .42; g.fillRect(px - .0009, spring - w - .01, .0018, py - spring + w + .01); g.beginPath(); g.moveTo(px - .0019, py); g.lineTo(px + .0019, py); g.lineTo(px, py + .0055); g.fill(); } g.fillRect(X - w, spring - w * .62, 2 * w, .0016); g.restore();
  }
  function strip(g, P) {
    if (P.length < 2) return; const poly = (k, f) => { const a = edge(P, k), b = edge(P, -k).reverse(); g.beginPath(); [...a, ...b].forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0], q[1])); g.closePath(); g.fillStyle = f; g.fill(); };
    poly(1.12, '#c9a872'); poly(1, '#33484f'); poly(.88, '#3b525a');
    g.strokeStyle = '#f2c878'; for (let e = 1.6; e < P[P.length - 1].d; e += 1.1) { const S = P.filter(q => q.d >= e && q.d <= e + .5); if (S.length < 2) { const a = find(Math.max(P[0].d, e)), b = find(e + .5); if (e < P[0].d) continue; S.splice(0, 9, [a.x, a.y, a.s], [b.x, b.y, b.s]); } g.lineWidth = S[0][2] * .03; g.beginPath(); S.forEach((q, i) => g[i ? 'lineTo' : 'moveTo'](q[0], q[1])); g.stroke(); }
  }
  function stones(g) { // marcos de pedra na berma
    const E = edge(L, 1.32); let n = -1; L.forEach((q, i) => { if (q.i < 6) return; const m = Math.floor(q.d / 2.6); if (m === n) return; n = m; const [a, b] = E[i], w = q[2] * .05, h = q[2] * .15; g.fillStyle = '#f7e6c6'; g.fillRect(a - w / 2, b - h, w, h); g.fillStyle = '#d63d16'; g.fillRect(a - w / 2, b - h, w, h * .34); });
  }

  /* ----- o carro: berlina alemã dos anos 70, bege, em 3D simples (metros) ----- */
  const C = { body: [243, 218, 164], dk: [216, 188, 132], glass: [42, 74, 86], chrome: [246, 240, 224], grille: [52, 58, 58], lamp: [255, 243, 200], tail: [196, 44, 18], amber: [236, 142, 24], tyre: [17, 25, 28], sign: [250, 196, 28], line: [150, 124, 78] };
  const F = []; // faces: pontos [frente, lado, altura], cor
  const quad = (p, c, o = {}) => F.push({ p, c, ...o }), both = f => { f(1); f(-1); };
  both(s => {
    const w = .86 * s; quad([[2.2, w, .3], [2.24, w, .55], [2.18, w, .8], [.82, w, .92], [-1.6, w, .94], [-2.46, w, .87], [-2.52, w, .56], [-2.44, w, .3]], 'body');
    quad([[2.26, w * 1.015, .52], [-2.54, w * 1.015, .54], [-2.54, w * 1.015, .6], [2.26, w * 1.015, .58]], 'chrome', { b: 1 });
    [1.4, -1.38].forEach(f => { const a = []; for (let i = 0; i <= 10; i++) { const t = Math.PI * i / 10; a.push([f + Math.cos(t) * .4, w * 1.005, .3 + Math.sin(t) * .36]); } quad(a, 'tyre', { b: 1 }); });
    [.74, -.28, -1.2].forEach(f => quad([[f, w * 1.01, .36], [f + .025, w * 1.01, .36], [f + .025, w * 1.01, .91], [f, w * 1.01, .91]], 'line', { b: 1 }));
    [.52, -.5].forEach(f => quad([[f - .3, w * 1.02, .76], [f - .1, w * 1.02, .76], [f - .1, w * 1.02, .8], [f - .3, w * 1.02, .8]], 'chrome', { b: 1 }));
    // cabina
    const g0 = .8 * s, g1 = .6 * s; quad([[.82, g0, .92], [.1, g1, 1.43], [-1.0, g1, 1.43], [-1.62, g0, .94]], 'body');
    const inn = (f0, f1, t0, t1) => { const lat = u => mix(g0, g1, u) * 1.012, up = u => mix(.93, 1.43, u); return [[f0, lat(.1), up(.1)], [t0, lat(.86), up(.86)], [t1, lat(.86), up(.86)], [f1, lat(.1), up(.1)]]; };
    quad(inn(.6, -.26, .1, -.26), 'glass', { b: 2 }); quad(inn(-.33, -1.12, -.33, -.88), 'glass', { b: 2 }); quad(inn(-1.18, -1.42, -.94, -1.03), 'glass', { b: 2 });
    // luzes
    quad([[2.235, .8 * s, .55], [2.21, .8 * s, .76], [2.21, .42 * s, .76], [2.235, .42 * s, .55]], 'lamp', { b: 2, n: [1, 0, 0] }); quad([[2.24, .86 * s, .55], [2.215, .86 * s, .76], [2.215, .81 * s, .76], [2.24, .81 * s, .55]], 'amber', { b: 2, n: [1, 0, 0] });
    quad([[-2.53, .84 * s, .6], [-2.5, .84 * s, .8], [-2.5, .46 * s, .8], [-2.53, .46 * s, .6]], 'tail', { b: 2, n: [-1, 0, 0] });
  });
  quad([[2.24, .86, .3], [2.24, .86, .55], [2.18, .86, .8], [2.18, -.86, .8], [2.24, -.86, .55], [2.24, -.86, .3]], 'dk', { n: [1, 0, 0] });
  quad([[2.25, .3, .5], [2.2, .3, .84], [2.2, -.3, .84], [2.25, -.3, .5]], 'chrome', { b: 1, n: [1, 0, 0] }); quad([[2.26, .25, .53], [2.21, .25, .79], [2.21, -.25, .79], [2.26, -.25, .53]], 'grille', { b: 2, n: [1, 0, 0] });
  quad([[2.36, .9, .36], [2.36, .9, .48], [2.36, -.9, .48], [2.36, -.9, .36]], 'chrome', { b: 3, n: [1, 0, 0] }); quad([[-2.62, .9, .38], [-2.62, .9, .5], [-2.62, -.9, .5], [-2.62, -.9, .38]], 'chrome', { b: 3, n: [-1, 0, 0] });
  quad([[-2.44, .86, .3], [-2.52, .86, .56], [-2.46, .86, .87], [-2.46, -.86, .87], [-2.52, -.86, .56], [-2.44, -.86, .3]], 'dk', { n: [-1, 0, 0] });
  quad([[2.18, .86, .8], [.82, .86, .92], [.82, -.86, .92], [2.18, -.86, .8]], 'body', { n: [0, 0, 1] }); quad([[-1.6, .86, .94], [-2.46, .86, .87], [-2.46, -.86, .87], [-1.6, -.86, .94]], 'body', { n: [0, 0, 1] });
  quad([[.82, .8, .92], [.1, .6, 1.43], [.1, -.6, 1.43], [.82, -.8, .92]], 'body', { n: [.6, 0, .8] }); quad([[.75, .7, .965], [.14, .53, 1.4], [.14, -.53, 1.4], [.75, -.7, .965]], 'glass', { b: 2, n: [.6, 0, .8] });
  quad([[-1.62, .8, .94], [-1.0, .6, 1.43], [-1.0, -.6, 1.43], [-1.62, -.8, .94]], 'body', { n: [-.6, 0, .8] }); quad([[-1.55, .7, .985], [-1.04, .53, 1.4], [-1.04, -.53, 1.4], [-1.55, -.7, .985]], 'glass', { b: 2, n: [-.6, 0, .8] });
  quad([[.1, .6, 1.43], [-1.0, .6, 1.43], [-1.0, -.6, 1.43], [.1, -.6, 1.43]], 'body', { n: [0, 0, 1], roof: 1 });
  { const a = -.32, b = -.62, z0 = 1.44, z1 = 1.68, s = .34; quad([[a, s, z0], [a, s, z1], [a, -s, z1], [a, -s, z0]], 'sign', { b: 6, n: [1, 0, 0], t: 1 }); quad([[b, -s, z0], [b, -s, z1], [b, s, z1], [b, s, z0]], 'sign', { b: 6, n: [-1, 0, 0], t: 1 }); both(k => quad([[a, s * k, z0], [a, s * k, z1], [b, s * k, z1], [b, s * k, z0]], 'sign', { b: 6, n: [0, k, 0], side: 1 })); quad([[a, s, z1], [b, s, z1], [b, -s, z1], [a, -s, z1]], 'sign', { b: 6, n: [0, 0, 1] }); }
  F.forEach(f => { if (!f.n) f.n = [0, Math.sign(f.p[0][1]), f.c === 'body' && f.p[1][2] > 1.4 ? .35 : 0]; });

  const TX = { F, C, wh: [1.4, -1.38], r: .33, rim: 'hub', edge: ['74,56,28,.75', '8,16,24,.8'], len: 4.98 };

  /* ----- os outros Mercedes: perfil de lado [frente, altura], em metros, e o resto sai daí ----- */
  const up = (P, f) => { if (f >= P[0][0]) return P[0][1]; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; if (f <= a[0] && f >= b[0]) return mix(a[1], b[1], (a[0] - f) / (a[0] - b[0] || 1)); } return P[P.length - 1][1]; };
  const fwd = (P, u) => { if (u <= P[0][1]) return P[0][0]; for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1]; if (u >= a[1] && u <= b[1]) return mix(a[0], b[0], (u - a[1]) / (b[1] - a[1] || 1)); } return P[P.length - 1][0]; };
  function build(o) {
    const F = [], w = o.w, put = (z, p, c, n, e) => F.push({ z, p, c, n, b: 1, ...e }), body = [...o.nose, o.cowl, ...o.deck, ...o.tail], tailUp = [...o.tail].reverse();
    const f0 = o.nose[0][0], r0 = o.tail[o.tail.length - 1][0], hood = [...o.nose, o.cowl], deck = [...o.deck, ...o.tail];
    const lat = f => { const a = (f - o.wh[0]) / (f0 - o.wh[0]), b = (o.wh[1] - f) / (o.wh[1] - r0); return w * (1 - (o.nip || .07) * Math.max(0, a) ** 2 - .05 * Math.max(0, b) ** 2); };
    const strip = (z, P, L, c, e) => { for (let i = 0; i < P.length - 1; i++) { const a = P[i], b = P[i + 1], x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y) || 1; put(z, [[a[0], L(a), a[1]], [b[0], L(b), b[1]], [b[0], -L(b), b[1]], [a[0], -L(a), a[1]]], c, [y / l, 0, -x / l], { edge: 1, ...e }); } };
    const side = (z, P, c, off = .008, e) => both(s => put(z, P.map(([f, u]) => [f, s * (lat(f) + off), u]), c, [0, s, 0], e));
    const front = (z, P, c, off = .02, e) => put(z, P.map(([l, u]) => [fwd(o.nose, u) + off, l, u]), c, [1, 0, .12], e), back = (z, P, c, off = .02) => put(z, P.map(([l, u]) => [fwd(tailUp, u) - off, l, u]), c, [-1, 0, .1]);
    const box = (l0, l1, u0, u1) => [[l0, u0], [l0, u1], [l1, u1], [l1, u0]], oval = (l, u, a, b, k = 0) => Array.from({ length: 14 }, (_, i) => { const t = i / 14 * 6.2832; return [l + Math.cos(t) * a + Math.sin(t) * k, u + Math.sin(t) * b]; });
    strip(0, body, p => lat(p[0]), 'body'); side(1, body, 'body', 0, { edge: 1 });
    // embaladeiras, para-choques, friso, cavas das rodas
    const [cu0, cu1] = o.clad; side(2, [[o.wh[0], cu0], [o.wh[0], cu1], [o.wh[1], cu1], [o.wh[1], cu0]], 'clad'); side(2, [[fwd(o.nose, .33) + .07, .33], [fwd(o.nose, .5) + .07, .5], [o.wh[0] + .3, .5], [o.wh[0] + .3, .33]], 'clad', .02); side(2, [[o.wh[1] - .3, .33], [o.wh[1] - .3, .52], [r0 - .1, .52], [r0 - .05, .33]], 'clad', .02);
    if (o.strip) side(2, [[o.wh[0] - .4, .56], [o.wh[0] - .4, .6], [o.wh[1] + .4, .6], [o.wh[1] + .4, .56]], o.strip, .015);
    front(2, box(w * .94, -w * .94, .33, .5), 'clad', .07); front(3, box(w * .94, -w * .94, .47, .505), o.trim, .072); back(2, box(w * .94, -w * .94, .33, .52), 'clad', .09); front(4, box(.26, -.26, .37, .47), 'plate', .085); back(4, box(.26, -.26, .56, .67), 'plate', .03);
    { const hi = []; for (let f = f0 - .1; f > r0 + .1; f -= .15) hi.push([f, (f > o.cowl[0] ? up(hood, f) : f < o.deck[0][0] ? up(deck, f) : mix(o.cowl[1], o.deck[0][1], (o.cowl[0] - f) / (o.cowl[0] - o.deck[0][0]))) - .05]); side(2, [...hi, ...hi.map(([f, u]) => [f, u - .045]).reverse()], 'hi', .006); }
    o.wh.forEach(f => { const R = o.r + .07; side(3, Array.from({ length: 13 }, (_, i) => { const t = Math.PI * i / 12; return [f + Math.cos(t) * R, .29 + Math.sin(t) * R]; }), 'tyre', .012); });
    // portas e puxadores
    o.doors.forEach(f => side(3, [[f, .36], [f - .025, .36], [f - .025, .9], [f, .9]], 'line', .012)); o.grab.forEach(f => side(4, [[f, .775], [f, .815], [f - .2, .815], [f - .2, .775]], o.trim, .022));
    // frente: grelha e faróis
    front(3, [[.3, .53], [.27, o.gr], [-.27, o.gr], [-.3, .53]], 'chrome', .02); front(4, [[.25, .555], [.225, o.gr - .03], [-.225, o.gr - .03], [-.25, .555]], 'grille', .03);
    both(s => {
      if (o.oval) { const k = o.oval; front(3, oval(s * (w - .3), .64, .16, .115, s * k), 'lamp', .03, { rimc: 1 }); front(3, oval(s * (w - .55), .6, .115, .085, s * k), 'lamp', .03, { rimc: 1 }); }
      else { front(3, box(s * (w - .14), s * .36, .55, .72), 'lamp', .02, { rimc: 1 }); front(3, box(s * (w - .02), s * (w - .14), .55, .72), 'amber', .02); }
      back(3, o.tl === 'v' ? [[s * (w - .02), .55], [s * (w - .02), .92], [s * (w - .2), .92], [s * (w - .24), .55]] : [[s * (w - .02), .58], [s * (w - .02), .84], [s * (o.tl === 't' ? .56 : .42), .84], [s * (o.tl === 't' ? .44 : .42), .58]], 'tail');
    });
    if (o.oval) side(3, oval(f0 - .17, .66, .13, .085, .05), 'lamp', .012, { rimc: 1 }); else side(3, [[f0 + .04, .55], [f0 - .01, .72], [f0 - .2, .72], [f0 - .16, .55]], 'amber', .012);
    { const t = fwd(tailUp, .7), k = o.tl === 'v' ? .94 : .84; side(3, [[t - .03, .58], [t + .02, k], [t + .24, k], [t + .3, .58]], 'tail', .012); }
    // cabina
    const cab = o.cab, H = Math.max(...cab.map(p => p[1])), bl = (cab[0][1] + cab[cab.length - 1][1]) / 2, g0 = w - .05, cl = p => mix(g0, o.g1, Math.max(0, (p[1] - bl) / (H - bl))), n = cab.length - 1;
    strip(5, cab, cl, 'body'); both(s => put(5, cab.map(p => [p[0], s * cl(p), p[1]]), 'body', [0, s * .94, .34], { edge: 1 }));
    const pane = (a, b, last) => { const x = b[0] - a[0], y = b[1] - a[1], l = Math.hypot(x, y), t0 = .06, t1 = last ? .92 : 1, P = [t0, t1].map(t => [a[0] + x * t, a[1] + y * t]); put(6, [[P[0][0], cl(P[0]) - .09, P[0][1] + .012], [P[1][0], cl(P[1]) - .08, P[1][1] + .012], [P[1][0], .08 - cl(P[1]), P[1][1] + .012], [P[0][0], .09 - cl(P[0]), P[0][1] + .012]], 'glass', [y / l, 0, -x / l]); };
    for (let i = 0; i < o.ws; i++) pane(cab[i], cab[i + 1], i === o.ws - 1); for (let i = 0; i < o.rw; i++) pane(cab[n - i], cab[n - i - 1], i === o.rw - 1), F[F.length - 1].n = F[F.length - 1].n.map(v => -v);
    o.win.forEach(([a, b]) => { const T = [], B = [], N = 14; for (let i = 0; i <= N; i++) { const f = mix(a, b, i / N), t = Math.min(up(cab, f + .09), up(cab, f - .09)) - .06, u = mix(cab[0][1], cab[n][1], (cab[0][0] - f) / (cab[0][0] - cab[n][0])) + .045; if (t > u) { T.push([f, t]); B.unshift([f, u]); } } const P = [...T, ...B]; if (P.length > 3) both(s => put(6, P.map(p => [p[0], s * (cl(p) + .012), p[1]]), 'glass', [0, s * .94, .34], { rimc: o.trim === 'chrome' ? 1 : 2 })); });
    if (o.rails) both(s => { const P = cab.slice(1, -1).map(p => [p[0], s * (o.g1 - .03), p[1] + .06]); put(8, [...P, ...P.map(p => [p[0], p[1], p[2] - .035]).reverse()], 'chrome', [0, s * .5, .8]); });
    both(s => { const f = cab[0][0] - .22, l = lat(f); put(8, [[f, s * (l + .02), .97], [f + .05, s * (l + .16), 1.0], [f + .02, s * (l + .16), 1.13], [f - .08, s * (l + .02), 1.12]], 'body', [.5, s * .8, .2], { edge: 1 }); });
    const [cr, cg, cb] = o.col, sh = k => [cr + k, cg + k, cb + k];
    return { F, C: { ...C, body: o.col, hi: sh(o.hi), clad: o.cladc, plate: [240, 240, 232], line: sh(o.line), hole: sh(-8), rimd: [30, 36, 40], glass: [44, 66, 78], chrome: [222, 228, 230] }, wh: o.wh, r: o.r, rim: o.rim, edge: o.edge, sp: o.sp, len: f0 - r0 + .2, z: 1 };
  }
  const BLK = { edge: ['150,168,178,.5', '120,146,168,.42'], hi: 44, line: 42, sp: 40 }, GRY = { edge: ['22,30,36,.7', '8,14,20,.8'], hi: 34, line: -44, sp: 24 };
  const W201 = build({ ...BLK, col: [27, 30, 35], cladc: [50, 54, 59], w: .84, g1: .57, wh: [1.33, -1.335], r: .31, nose: [[2.06, .3], [2.13, .5], [2.07, .76]], cowl: [.8, .91], deck: [[-1.42, .99], [-2.2, .97]], tail: [[-2.29, .64], [-2.2, .32]], cab: [[.82, .91], [.14, 1.38], [-.82, 1.38], [-1.5, .99]], ws: 1, rw: 1, win: [[.7, -.2], [-.27, -1.02]], doors: [.72, -.24, -1.08], grab: [-.02, -.86], clad: [.3, .38], strip: 'clad', trim: 'clad', gr: .74, tl: 'w', rim: 'holes' });
  const W126 = build({ ...GRY, col: [70, 75, 81], cladc: [112, 117, 121], w: .91, g1: .62, wh: [1.5, -1.435], r: .32, nose: [[2.3, .28], [2.38, .5], [2.31, .78]], cowl: [.93, .92], deck: [[-1.62, .97], [-2.56, .9]], tail: [[-2.65, .62], [-2.55, .3]], cab: [[.96, .92], [.2, 1.43], [-1.0, 1.43], [-1.78, .97]], ws: 1, rw: 1, win: [[.84, -.24], [-.31, -1.24], [-1.29, -1.62]], doors: [.86, -.28, -1.28], grab: [-.04, -1.04], clad: [.28, .56], strip: 'chrome', trim: 'chrome', gr: .79, tl: 'w', rim: 'holes' });
  const W124 = build({ ...GRY, col: [84, 88, 92], cladc: [62, 66, 70], w: .87, g1: .57, wh: [1.42, -1.38], r: .315, nip: .1, nose: [[2.15, .28], [2.24, .5], [2.15, .75]], cowl: [.86, .92], deck: [[-1.52, 1.0], [-2.4, .97]], tail: [[-2.5, .64], [-2.4, .32]], cab: [[.9, .92], [.16, 1.43], [-.92, 1.43], [-1.66, 1.0]], ws: 1, rw: 1, win: [[.78, -.22], [-.29, -1.14], [-1.19, -1.5]], doors: [.8, -.26, -1.18], grab: [-.02, -.94], clad: [.28, .38], strip: 'clad', trim: 'chrome', gr: .76, tl: 't', rim: 'eight' });
  const S210 = build({ ...GRY, edge: ['58,66,74,.75', '8,14,20,.8'], col: [172, 178, 183], cladc: [140, 146, 151], hi: 40, line: -62, sp: 26, w: .9, g1: .66, wh: [1.42, -1.41], r: .325, nip: .15, nose: [[2.16, .26], [2.27, .48], [2.2, .7], [1.95, .81]], cowl: [.92, .95], deck: [[-2.44, .99]], tail: [[-2.54, .64], [-2.44, .3]], cab: [[.96, .95], [.2, 1.43], [-.5, 1.49], [-1.5, 1.47], [-2.05, 1.42], [-2.46, .99]], ws: 1, rw: 1, win: [[.84, -.2], [-.27, -1.16], [-1.24, -2.14]], doors: [.84, -.24, -1.2], grab: [-.02, -.98], clad: [.27, .36], strip: 'clad', trim: 'chrome', gr: .74, tl: 'v', oval: .02, rails: 1, rim: 'five' });
  const W211 = build({ ...BLK, col: [24, 27, 33], cladc: [36, 40, 46], w: .91, g1: .6, wh: [1.45, -1.4], r: .34, nip: .17, nose: [[2.14, .25], [2.29, .46], [2.24, .66], [1.95, .82]], cowl: [1.0, .96], deck: [[-1.72, 1.03], [-2.42, 1.0]], tail: [[-2.52, .68], [-2.42, .3]], cab: [[1.06, .96], [.42, 1.31], [0, 1.43], [-.5, 1.46], [-1.0, 1.41], [-1.42, 1.25], [-1.94, 1.03]], ws: 2, rw: 2, win: [[.86, -.2], [-.27, -1.2], [-1.26, -1.6]], doors: [.86, -.24, -1.22], grab: [-.02, -1.0], clad: [.26, .34], trim: 'chrome', gr: .74, tl: 'v', oval: .05, rim: 'five' });

  function car(g, M, th, m, roll, night, bob) { // g já está centrado no ponto de contacto com o chão
    const F = M.F, C = M.C, a0 = M.F === TX.F ? 2.5 : M.len / 2 - .1, a1 = a0 + .15;
    const c = Math.cos(th), s = Math.sin(th), pr = ([f, l, u]) => [(f * c - l * s) * m, ((f * s + l * c) * SE - (u + bob) * CE) * m], dep = ([f, l, u]) => (f * s + l * c) * CE + u * SE;
    const ground = (P, col) => { g.beginPath(); P.forEach((p, i) => { const q = pr([p[0], p[1], -bob]); g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.fillStyle = col; g.fill(); };
    if (night > .05) [.6, -.6].forEach(l => { const a = pr([2.3, l, .6]), b = pr([9.5, l * 1.6, 0]); const gr = g.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, `rgba(255,232,160,${.62 * night})`); gr.addColorStop(1, 'rgba(255,232,160,0)'); ground([[2.2, l - .2], [9.5, l * 1.6 - 1.3], [9.5, l * 1.6 + 1.3], [2.2, l + .2]], gr); });
    ground([[a0, .98], [a0, -.98], [-a1, -.98], [-a1, .98]], 'rgba(3,14,20,.5)');
    const draw = [];
    for (const f of F) { const nz = (f.n[0] * s + f.n[1] * c) * CE + f.n[2] * SE; if (nz <= .02) continue; if (M.z) { draw.push([f.z, f, nz]); continue; } let k = 0; f.p.forEach(p => k += dep(p)); draw.push([k / f.p.length + (f.b || 0) * .12 + (f.roof ? .1 : 0), f, nz]); }
    // rodas
    M.wh.forEach(w => [1, -1].forEach(l => { if (l * c <= 0.02 && Math.abs(c) > .25) return; draw.push([M.z ? (l * c > 0 ? 4.5 : -1) : dep([w, l * .86, .3]) + (l * c > 0 ? .5 : -1), { w, l }]); }));
    draw.sort((a, b) => a[0] - b[0]); g.lineJoin = 'round';
    for (const [, f, nz] of draw) {
      if (f.w != null) { const ring = (r, col, l) => { g.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.2832, q = pr([f.w + Math.cos(a) * r, f.l * l, .32 + Math.sin(a) * r - bob]); g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } g.closePath(); g.fillStyle = col; g.fill(); };
        const sh = 1 - night * .55, rgb = a => `rgb(${a.map(v => v * sh | 0)})`; const R = M.r; ring(R, rgb(C.tyre), .8); ring(R, rgb(C.tyre), .885);
        if (M.rim !== 'hub') { const at = (a, r) => pr([f.w + Math.cos(a) * r, f.l * .9, .32 + Math.sin(a) * r - bob]), five = M.rim === 'five'; ring(R * .74, rgb(C.chrome), .89); ring(R * .66, rgb(five ? C.rimd : [198, 204, 207]), .895);
          if (five) { g.strokeStyle = rgb(C.chrome); g.lineWidth = Math.max(.7, m * .062); g.lineCap = 'round'; for (let i = 0; i < 5; i++) { const a = roll + i * 1.2566, p = at(a, 0), q = at(a, R * .64); g.beginPath(); g.moveTo(...p); g.lineTo(...q); g.stroke(); } }
          else { const n = M.rim === 'eight' ? 8 : 12, k = n === 8 ? .026 : .017; g.fillStyle = rgb(C.rimd); for (let i = 0; i < n; i++) { const q = at(roll + i * 6.2832 / n, R * .5); g.beginPath(); g.arc(q[0], q[1], Math.max(.35, m * k), 0, 7); g.fill(); } } ring(R * .16, rgb(C.chrome), .9); continue; }
        ring(.21, rgb(C.chrome), .89); ring(.17, rgb(C.body), .895);
        g.fillStyle = rgb(C.line); for (let i = 0; i < 6; i++) { const a = roll + i * 1.0472, q = pr([f.w + Math.cos(a) * .125, f.l * .9, .32 + Math.sin(a) * .125 - bob]); g.beginPath(); g.arc(q[0], q[1], Math.max(.5, m * .026), 0, 7); g.fill(); } continue; }
      const lx = (f.n[0] * c - f.n[1] * s), li = f.c === 'glass' || f.c === 'tyre' ? 1 : .86 + .13 * f.n[2] + .13 * lx + .08 * nz; let sh = li * (1 - night * .56), col = C[f.c]; if (night > .3 && ['lamp', 'sign', 'tail', 'amber'].includes(f.c)) sh = 1.05;
      const sp = (M.sp || 0) * (Math.max(0, f.n[2]) + .4 * Math.max(0, lx * f.n[0])) * (1 - night * .7) * (['body', 'clad'].includes(f.c) ? 1 : 0); const q = f.p.map(pr); g.beginPath(); q.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); g.fillStyle = `rgb(${col.map((v, i) => Math.min(255, (v + sp) * sh * (night > .05 && sh < 1 && i === 2 ? 1 + .25 * night : 1)) | 0)})`; g.fill();
      if (!f.b || f.edge) { g.strokeStyle = `rgba(${M.edge[night > .5 ? 1 : 0]})`; g.lineWidth = Math.max(.6, m * .018); g.stroke(); }
      if (f.rimc) { g.strokeStyle = f.rimc === 1 ? `rgba(214,222,226,${.9 - night * .5})` : 'rgba(4,8,12,.8)'; g.lineWidth = Math.max(.5, m * .022); g.stroke(); }
      if (f.c === 'glass' && !M.z) { g.strokeStyle = 'rgba(200,226,228,.5)'; g.lineWidth = Math.max(.5, m * .02); g.beginPath(); g.moveTo(mix(q[0][0], q[1][0], .2), mix(q[0][1], q[1][1], .2)); g.lineTo(mix(q[0][0], q[2][0], .8), mix(q[0][1], q[2][1], .8)); g.stroke(); }
      if (f.t && m > 12) { const e = [q[1], q[2], q[0]]; g.save(); g.transform((e[1][0] - e[0][0]) / 100, (e[1][1] - e[0][1]) / 100, (e[2][0] - e[0][0]) / 36, (e[2][1] - e[0][1]) / 36, e[0][0], e[0][1]); g.fillStyle = '#14181a'; g.font = '700 33px Barlow, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TAXI', 50, 20); g.restore(); }
      if (f.side && m > 12) { const e = q; g.save(); const a = e[1][0] < e[2][0] ? [e[1], e[2], e[0]] : [e[2], e[1], e[3]]; g.transform((a[1][0] - a[0][0]) / 46, (a[1][1] - a[0][1]) / 46, (a[2][0] - a[0][0]) / 36, (a[2][1] - a[0][1]) / 36, a[0][0], a[0][1]); g.fillStyle = '#14181a'; g.font = '700 17px Barlow, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TAXI', 23, 19); g.restore(); }
    }
    if (night > .3) [.61, -.61].forEach(l => { const nzf = s * CE; if (nzf < .02 && Math.abs(c) < .2) return; const p = pr([a0 - .26, l, .66]), r = m * .8, gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); gr.addColorStop(0, `rgba(255,238,180,${.75 * night})`); gr.addColorStop(1, 'rgba(255,238,180,0)'); g.fillStyle = gr; g.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); });
  }

  /* ----- o homem da bicicleta elétrica ----- */
  const BK = 1.42; // um pouco maior do que a realidade, para se ver a aflição
  function bike(g, th, m, roll, night, t, cad = t * 13, tired = 0) {
    const c = Math.cos(th), s = Math.sin(th), k = m * BK, pr = ([f, l, u]) => [(f * c - l * s) * k, ((f * s + l * c) * SE - u * CE) * k], sh = 1 - night * .5, rgb = (r, a, b) => `rgb(${r * sh | 0},${a * sh | 0},${b * sh | 0})`;
    const ln = (P, w, col) => { g.beginPath(); P.forEach((p, i) => { const q = pr(p); g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.lineWidth = Math.max(.7, w * k); g.strokeStyle = col; g.stroke(); }, dot = (p, r, col) => { const q = pr(p); g.beginPath(); g.arc(q[0], q[1], Math.max(.6, r * k), 0, 7); g.fillStyle = col; g.fill(); return q; };
    g.save(); g.lineCap = g.lineJoin = 'round'; const n = c >= 0 ? 1 : -1, sway = Math.sin(cad) * (.035 + .06 * tired), bob = Math.abs(Math.sin(cad)) * .03;
    g.beginPath(); [[.95, .2], [.95, -.2], [-.95, -.2], [-.95, .2]].forEach((p, i) => { const q = pr([...p, 0]); g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.fillStyle = 'rgba(3,14,20,.5)'; g.fill();
    for (const f of [-.55, .57]) { ln(Array.from({ length: 21 }, (_, i) => [f + Math.cos(i * .31416) * .32, 0, .34 + Math.sin(i * .31416) * .32]), .055, rgb(12, 18, 21)); for (let i = 0; i < 3; i++) { const a = roll + i * 1.047; ln([[f + Math.cos(a) * .29, 0, .34 + Math.sin(a) * .29], [f - Math.cos(a) * .29, 0, .34 - Math.sin(a) * .29]], .012, `rgba(226,232,232,${.7 * sh})`); } dot([f, 0, .34], f < 0 ? .1 : .04, rgb(190, 198, 200)); }
    const H = [-.2, sway * .6, 1.0 + bob], S = [.2, sway, 1.42 + bob], hd = [.34, sway * 1.4, 1.63 + bob * 1.6], bb = [-.02, 0, .32], skin = rgb(236, 122, 88), dk = rgb(23, 33, 40), kit = rgb(250, 208, 54);
    const leg = (l, a, tone) => { const P = [bb[0] + Math.cos(a) * .17, l, bb[2] + Math.sin(a) * .17], h = [H[0], l * .8, H[2] - .04], x = P[0] - h[0], y = P[2] - h[2], D = Math.min(.9, Math.hypot(x, y)), up = Math.sqrt(Math.max(0, .46 * .46 - D * D / 4)), K = [h[0] + x / 2 - y / D * up, l, h[2] + y / 2 + x / D * up]; ln([bb, [P[0], l, P[2]]], .035, dk); ln([h, K], .16, tone ? dk : rgb(14, 22, 28)); ln([K, P], .1, tone ? skin : rgb(196, 92, 64)); ln([[P[0] - .07, l, P[2]], [P[0] + .13, l, P[2] - .01]], .085, rgb(247, 240, 224)); };
    leg(-.11 * n, -cad + Math.PI, 0);
    const fr = rgb(214, 61, 22); ln([[-.55, 0, .34], bb, [-.2, 0, .9], [-.55, 0, .34]], .045, fr); ln([[-.17, 0, .82], [.4, 0, .86]], .05, fr); ln([bb, [.42, 0, .78]], .13, rgb(26, 34, 40)); ln([[.38, 0, .96], [.57, 0, .34]], .05, fr); ln([[-.32, 0, .95], [-.08, 0, .94]], .07, dk); ln([[.36, 0, .92], [.34, 0, 1.06], [.45, .2, 1.06]], .04, dk); ln([[.34, 0, 1.06], [.45, -.2, 1.06]], .04, dk);
    if (Math.sin(t * 9) > 0) dot([.24, .07 * n, .64], .035, '#ff3b1f'); // bateria no vermelho
    ln([S, [.3, -.2 * n, 1.16], [.45, -.2 * n, 1.08]], .075, rgb(196, 92, 64));
    leg(.11 * n, -cad, 1); ln([H, [.02, sway, 1.24 + bob], S], .27, kit); ln([[-.13, sway, 1.13 + bob], [.03, sway, 1.27 + bob]], .13, rgb(214, 160, 30)); ln([S, [.33, .2 * n, 1.15]], .11, kit); ln([[.33, .2 * n, 1.15], [.45, .2 * n, 1.08]], .075, skin);
    ln([S, hd], .1, skin); const q = dot(hd, .135, skin), hx = pr([hd[0] + .1, hd[1], hd[2] - .05]); const a = pr([hd[0] - .17, hd[1], hd[2] + .05]), b = pr([hd[0] + .16, hd[1], hd[2] + .07]); g.beginPath(); g.moveTo(...a); g.quadraticCurveTo(q[0] - (b[1] - a[1]) * .2, q[1] - .32 * k, ...b); g.closePath(); g.fillStyle = rgb(247, 240, 224); g.fill(); g.lineWidth = Math.max(.6, .03 * k); g.strokeStyle = fr; g.stroke();
    g.beginPath(); g.ellipse(hx[0], hx[1] + .02 * k, .032 * k, (.03 + .025 * Math.abs(Math.sin(t * 7))) * k, 0, 0, 7); g.fillStyle = rgb(96, 24, 20); g.fill(); // de boca aberta
    if (night > .3) { const p = pr([.46, 0, .98]), R = k * .55, gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], R); gr.addColorStop(0, `rgba(255,244,205,${.8 * night})`); gr.addColorStop(1, 'rgba(255,244,205,0)'); g.fillStyle = gr; g.fillRect(p[0] - R, p[1] - R, 2 * R, 2 * R); dot([-.4, 0, .9], .05, '#ff3b1f'); }
    g.restore(); return q;
  }

  /* ----- a fila: quem vem atrás de quem, e com que espaço (em metros) ----- */
  const FILA = [[TX, 0], [W201, 7.8], [W126, 7.8], [W124, 7.8], [S210, 7.8], [W211, 7.8], [null, 7.8]]; let gaps = [];
  function space() { let g = 0; gaps = FILA.map(([M, e], i) => { if (i) g += ((FILA[i - 1][0].len + (M ? M.len : 1.8 * BK)) / 2 + e) / 4.9 * big; return g; }); }
  const first = L[0].d;
  function start() { d = first; puffs = []; drops = []; wait = 0; bd = null; cad = 0; tired = 0; rode = false; }
  function spot(e) { // onde está, no ecrã, quem vai na distância e
    const q = find(e), a = find(Math.max(first, e - .25)), b = find(Math.min(Math.max(END, e), e + .25)), gx = b.x - a.x, gz = (b.y - a.y) / SE, gl = Math.hypot(gx, gz) || 1, lane = q.w * q.s * .40 * Math.min(1, Math.max(0, (e - first - 1.2) / 2));
    return { e, q, sz: q.s * big, th: Math.atan2(gz, gx), m: q.s * big * W / 4.9, X: (q.x - gz / gl * lane) * W + ox, Y: (q.y + gx / gl * lane * SE) * W + oy };
  }
  function frame(dt, night, still) {
    if (!W) return; dark += ((night ? 1 : 0) - dark) * Math.min(1, dt * 1.6); clock += dt;
    if (still) d = L.find(q => q.i > 10 && q[0] >= mix(vis[0], vis[1], .86)).d; else if (wait > 0) { if ((wait -= dt) <= 0) start(); return; } else d += dt * mix(.75, 1.7, Math.min(1, (d - first) / 3.2));
    x.setTransform(1, 0, 0, 1, 0, 0); x.clearRect(0, 0, cv.width, cv.height); x.setTransform(cd, 0, 0, cd, 0, -cd * top);
    const V = []; let left = false, sp = 1.7, end = 0; const nb = FILA.length - 1;
    // o ciclista sai do túnel ao ritmo dos carros e vai ficando cansado
    if (still) bd = d - gaps[nb]; else if (bd === null) { if (!rode && d - gaps[nb] > first) { bd = d - gaps[nb]; rode = true; } }
    else { const k = Math.min(1, Math.max(0, (find(bd).x - .27) / (vis[1] - .12 - .27))); end = k; tired = k * k * (3 - 2 * k); sp = mix(1.7, .825, tired); bd += dt * sp; cad += dt * mix(13, 6.5, tired); }
    for (let i = FILA.length - 1; i >= 0; i--) { const bk = !FILA[i][0], e = bk ? bd ?? first : d - gaps[i]; if (e <= first) { if (!bk) left = true; continue; } const p = spot(e); if (p.q.i > 11 && p.q.x - p.sz > vis[1]) { if (bk) bd = null; continue; } if (!bk) left = true; p.M = FILA[i][0]; V.push(p); }
    if (!left && !still && rode && (bd === null || end > .66)) { d = first; rode = false; } // a volta seguinte começa com o ciclista ainda na reta final
    // fumo do diesel do táxi
    const tx = V.find(p => p.M === TX); pt -= dt; if (tx && pt < 0 && !still) { pt = .16; puffs.push({ x: tx.X - Math.cos(tx.th) * tx.m * 2.7, y: tx.Y - Math.sin(tx.th) * SE * tx.m * 2.7 - tx.m * .3, r: tx.m * .13, m: tx.m, t: 0, vx: -Math.cos(tx.th) * tx.m * .5 }); }
    puffs = puffs.filter(p => (p.t += dt) < 1.1); const smoke = () => { for (const p of puffs) { x.beginPath(); x.arc(p.x + p.vx * p.t, p.y - p.m * .8 * p.t, p.r * (1 + p.t * 2.8), 0, 7); x.fillStyle = `rgba(${dark > .5 ? '150,160,175' : '92,84,74'},${.3 * (1 - p.t / 1.1)})`; x.fill(); } };
    const one = p => { if (p.M === TX) smoke(); x.save(); x.translate(p.X, p.Y); if (p.M) car(x, p.M, p.th, p.m, p.e * 14.5, dark, still ? 0 : Math.sin(p.e * 31) * .008); else { const q = bike(x, p.th, p.m, p.e * 10.4, dark, still ? .4 : clock, still ? 5.2 : cad, tired); p.head = [p.X + q[0], p.Y + q[1]]; } x.restore(); };
    const inn = V.filter(p => p.q.i < 5), out = V.filter(p => p.q.i >= 5);
    if (inn.length) { x.save(); x.save(); x.translate(ox, oy); x.scale(W, W); x.beginPath(); x.rect(GATE.x - GATE.w, GATE.spring - .003, GATE.w * 2, .3); x.rect(-9, GATE.base, 20, 2); x.restore(); x.clip(); inn.forEach(one); x.restore(); x.save(); x.globalCompositeOperation = 'destination-out'; x.translate(ox, oy); x.scale(W, W); const k = x.createLinearGradient(0, GATE.spring - .003, 0, GATE.base + .003); k.addColorStop(0, '#000'); k.addColorStop(.3, '#000'); k.addColorStop(.5, 'rgba(0,0,0,.9)'); k.addColorStop(1, 'rgba(0,0,0,0)'); x.fillStyle = k; x.fillRect(GATE.x - GATE.w - .002, GATE.spring - .008, GATE.w * 2 + .004, GATE.base - GATE.spring + .011); x.restore(); }
    out.forEach(one); if (!tx) smoke();
    // suor: gotas a voar para trás
    const by = V.find(p => !p.M); if (by && by.q.i > 4.6) { const k = by.m * BK; dr -= dt; while (dr < 0) { dr += mix(.055, .026, tired); const a = Math.random(), f = Math.cos(by.th) >= 0 ? 1 : -1; drops.push({ x: by.head[0] + (Math.random() - .5) * k * .2, y: by.head[1] - k * .08, vx: f * k * (3.47 * sp - 2 - a * 3 + tired * 1.4), vy: -k * (.9 + Math.random() * 1.5), k, t: 0, r: .055 + Math.random() * .04 }); } }
    drops = drops.filter(p => (p.t += dt) < .62); for (const p of still ? [] : drops) { p.vy += p.k * 7.5 * dt; p.x += p.vx * dt; p.y += p.vy * dt; const r = Math.max(1, p.r * p.k), l = Math.hypot(p.vx, p.vy) || 1; x.globalAlpha = Math.min(1, (.62 - p.t) * 5); x.fillStyle = '#9be4fa'; x.beginPath(); x.moveTo(p.x - p.vx / l * r * 2.6, p.y - p.vy / l * r * 2.6); x.arc(p.x, p.y, r, Math.atan2(p.vy, p.vx) - 1.5, Math.atan2(p.vy, p.vx) + 1.5); x.closePath(); x.fill(); x.lineWidth = .5; x.strokeStyle = 'rgba(16,66,92,.75)'; x.stroke(); } x.globalAlpha = 1;
  }
  return {
    init(h) { hero = h; scene = h.querySelector('.scene'); road = h.querySelector('.road'); cv = h.querySelector('.taxi'); x = cv.getContext('2d'); layout(); start(); new ResizeObserver(() => { const w = W; layout(); if (Math.abs(w - W) > 40) start(); }).observe(h); },
    frame, seek(i, n = 0) { wait = 0; d = L.find(q => q.i >= i).d + gaps[n]; bd = d - gaps[FILA.length - 1] > first ? d - gaps[FILA.length - 1] : null; rode = bd !== null; }, /* para testes */ draw: (i, g, th, m, night = 0) => FILA[i][0] ? car(g, FILA[i][0], th, m, .3, night, 0) : bike(g, th, m, .3, night, 1.13)
  };
})();

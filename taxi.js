/* O táxi bege sai do túnel na muralha, desce a estrada e passa à frente do castelo, sem parar.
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

  let hero, scene, road, cv, x, W = 0, big = 1, wait = 0, vis = [0, 1], dpr = 1, d = 0, ox = 0, oy = 0, puffs = [], pt = 0, dark = 0;

  /* ----- estrada (desenhada uma vez) ----- */
  function layout() {
    const h = hero.getBoundingClientRect(), s = scene.getBoundingClientRect(); if (!s.width) return;
    W = s.width; ox = s.left - h.left; oy = s.top - h.top; vis = [-ox / W, (h.width - ox) / W]; dpr = Math.min(2, devicePixelRatio || 1);
    big = h.width < 760 ? 1.12 : 1; const y0 = .36, y1 = .64; road.style.cssText = `left:0;top:${oy + y0 * W}px;width:${h.width}px;height:${(y1 - y0) * W}px`;
    road.width = h.width * dpr; road.height = (y1 - y0) * W * dpr; const g = road.getContext('2d'); const T = () => g.setTransform(dpr * W, 0, 0, dpr * W, dpr * ox, -dpr * y0 * W);
    T(); gate(g, 0); g.save(); g.beginPath(); opening(g); g.rect(-9, GATE.base, 20, 2); g.clip(); strip(g, L); g.restore(); shade(g); gate(g, 1); stones(g);
    const c = Math.ceil(.33 * W * big); cv.width = c * dpr; cv.height = c * dpr; cv.style.width = cv.style.height = c + 'px';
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

  function car(g, th, m, roll, night, bob) { // g já está centrado no ponto de contacto com o chão
    const c = Math.cos(th), s = Math.sin(th), pr = ([f, l, u]) => [(f * c - l * s) * m, ((f * s + l * c) * SE - (u + bob) * CE) * m], dep = ([f, l, u]) => (f * s + l * c) * CE + u * SE;
    const ground = (P, col) => { g.beginPath(); P.forEach((p, i) => { const q = pr([p[0], p[1], -bob]); g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); }); g.fillStyle = col; g.fill(); };
    if (night > .05) [.6, -.6].forEach(l => { const a = pr([2.3, l, .6]), b = pr([9.5, l * 1.6, 0]); const gr = g.createLinearGradient(a[0], a[1], b[0], b[1]); gr.addColorStop(0, `rgba(255,232,160,${.62 * night})`); gr.addColorStop(1, 'rgba(255,232,160,0)'); ground([[2.2, l - .2], [9.5, l * 1.6 - 1.3], [9.5, l * 1.6 + 1.3], [2.2, l + .2]], gr); });
    ground([[2.5, .95], [2.5, -.95], [-2.75, -.95], [-2.75, .95]], 'rgba(3,14,20,.5)');
    const draw = [];
    for (const f of F) { const nz = (f.n[0] * s + f.n[1] * c) * CE + f.n[2] * SE; if (nz <= .02) continue; let k = 0; f.p.forEach(p => k += dep(p)); draw.push([k / f.p.length + (f.b || 0) * .12 + (f.roof ? .1 : 0), f, nz]); }
    // rodas
    [1.4, -1.38].forEach(w => [1, -1].forEach(l => { if (l * c <= 0.02 && Math.abs(c) > .25) return; draw.push([dep([w, l * .86, .3]) + (l * c > 0 ? .5 : -1), { w, l }]); }));
    draw.sort((a, b) => a[0] - b[0]); g.lineJoin = 'round';
    for (const [, f, nz] of draw) {
      if (f.w != null) { const ring = (r, col, l) => { g.beginPath(); for (let i = 0; i < 18; i++) { const a = i / 18 * 6.2832, q = pr([f.w + Math.cos(a) * r, f.l * l, .32 + Math.sin(a) * r - bob]); g[i ? 'lineTo' : 'moveTo'](q[0], q[1]); } g.closePath(); g.fillStyle = col; g.fill(); };
        const sh = 1 - night * .55, rgb = a => `rgb(${a.map(v => v * sh | 0)})`; ring(.33, rgb(C.tyre), .8); ring(.33, rgb(C.tyre), .885); ring(.21, rgb(C.chrome), .89); ring(.17, rgb(C.body), .895);
        g.fillStyle = rgb(C.line); for (let i = 0; i < 6; i++) { const a = roll + i * 1.0472, q = pr([f.w + Math.cos(a) * .125, f.l * .9, .32 + Math.sin(a) * .125 - bob]); g.beginPath(); g.arc(q[0], q[1], Math.max(.5, m * .026), 0, 7); g.fill(); } continue; }
      const lx = (f.n[0] * c - f.n[1] * s), li = f.c === 'glass' || f.c === 'tyre' ? 1 : .86 + .13 * f.n[2] + .13 * lx + .08 * nz; let sh = li * (1 - night * .56), col = C[f.c]; if (night > .3 && ['lamp', 'sign', 'tail', 'amber'].includes(f.c)) sh = 1.05;
      const q = f.p.map(pr); g.beginPath(); q.forEach((p, i) => g[i ? 'lineTo' : 'moveTo'](p[0], p[1])); g.closePath(); g.fillStyle = `rgb(${col.map((v, i) => Math.min(255, v * sh * (night > .05 && sh < 1 && i === 2 ? 1 + .25 * night : 1)) | 0)})`; g.fill();
      if (!f.b) { g.strokeStyle = night > .5 ? 'rgba(8,16,24,.8)' : 'rgba(74,56,28,.75)'; g.lineWidth = Math.max(.6, m * .018); g.stroke(); }
      if (f.c === 'glass') { g.strokeStyle = 'rgba(200,226,228,.5)'; g.lineWidth = Math.max(.5, m * .02); g.beginPath(); g.moveTo(mix(q[0][0], q[1][0], .2), mix(q[0][1], q[1][1], .2)); g.lineTo(mix(q[0][0], q[2][0], .8), mix(q[0][1], q[2][1], .8)); g.stroke(); }
      if (f.t && m > 12) { const e = [q[1], q[2], q[0]]; g.save(); g.transform((e[1][0] - e[0][0]) / 100, (e[1][1] - e[0][1]) / 100, (e[2][0] - e[0][0]) / 36, (e[2][1] - e[0][1]) / 36, e[0][0], e[0][1]); g.fillStyle = '#14181a'; g.font = '700 33px Barlow, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TAXI', 50, 20); g.restore(); }
      if (f.side && m > 12) { const e = q; g.save(); const a = e[1][0] < e[2][0] ? [e[1], e[2], e[0]] : [e[2], e[1], e[3]]; g.transform((a[1][0] - a[0][0]) / 46, (a[1][1] - a[0][1]) / 46, (a[2][0] - a[0][0]) / 36, (a[2][1] - a[0][1]) / 36, a[0][0], a[0][1]); g.fillStyle = '#14181a'; g.font = '700 17px Barlow, Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('TAXI', 23, 19); g.restore(); }
    }
    if (night > .3) [.61, -.61].forEach(l => { const nzf = s * CE; if (nzf < .02 && Math.abs(c) < .2) return; const p = pr([2.24, l, .66]), r = m * .8, gr = g.createRadialGradient(p[0], p[1], 0, p[0], p[1], r); gr.addColorStop(0, `rgba(255,238,180,${.75 * night})`); gr.addColorStop(1, 'rgba(255,238,180,0)'); g.fillStyle = gr; g.fillRect(p[0] - r, p[1] - r, 2 * r, 2 * r); });
  }

  const first = L[0].d;
  function start() { d = first; puffs = []; wait = 0; }
  function frame(dt, night, still) {
    if (!W) return; dark += ((night ? 1 : 0) - dark) * Math.min(1, dt * 1.6);
    if (still) d = L.find(q => q.i > 10 && q[0] >= mix(vis[0], vis[1], .5)).d; else if (wait > 0) { if ((wait -= dt) <= 0) start(); return; } else d += dt * mix(.75, 1.7, Math.min(1, (d - first) / 3.2));
    const q = find(d), sz = q.s * big; if (!still && q.i > 11 && q.x - sz > vis[1]) { wait = 1.4; x.clearRect(0, 0, cv.width, cv.height); return; }
    const t0 = find(Math.max(first, d - .15)), t1 = find(Math.min(END, d + .15)), gx = t1.x - t0.x, gz = (t1.y - t0.y) / SE, gl = Math.hypot(gx, gz) || 1, lane = q.w * q.s * .40 * Math.min(1, Math.max(0, (d - first - 1.2) / 2));
    const c = cv.width / dpr, m = sz * W / 4.9, X = (q.x - gz / gl * lane) * W + ox, Y = (q.y + gx / gl * lane * SE) * W + oy; cv.style.transform = `translate(${X - c / 2}px,${Y - c * .62}px)`;
    x.setTransform(dpr, 0, 0, dpr, 0, 0); x.clearRect(0, 0, c, c); x.translate(c / 2, c * .62); const inside = q.i < 5; x.save();
    if (inside) { x.save(); x.translate(ox - X, oy - Y); x.scale(W, W); x.beginPath(); opening(x); x.rect(-9, GATE.base, 20, 2); x.restore(); x.clip(); x.globalAlpha = Math.min(1, (d - first) / .55); }
    const a = find(Math.max(first, d - .25)), b = find(Math.min(END, d + .25)), th = Math.atan2((b.y - a.y) / SE, b.x - a.x);
    // fumo do diesel
    pt -= dt; if (pt < 0 && !still) { pt = .16; puffs.push({ x: X - Math.cos(th) * m * 2.7, y: Y - Math.sin(th) * SE * m * 2.7 - m * .3, r: m * .13, t: 0, vx: -Math.cos(th) * m * .5 }); }
    puffs = puffs.filter(p => (p.t += dt) < 1.1); for (const p of puffs) { x.beginPath(); x.arc(p.x - X + p.vx * p.t, p.y - Y - m * .8 * p.t, p.r * (1 + p.t * 2.8), 0, 7); x.fillStyle = `rgba(${dark > .5 ? '150,160,175' : '92,84,74'},${.3 * (1 - p.t / 1.1)})`; x.fill(); }
    car(x, th, m, d * 14.5, dark, still ? 0 : Math.sin(d * 31) * .008); if (inside) { x.globalCompositeOperation = 'source-atop'; x.globalAlpha = 1 - dark * .6; x.translate(ox - X, oy - Y); x.scale(W, W); shade(x); } x.restore();
  }
  return {
    init(h) { hero = h; scene = h.querySelector('.scene'); road = h.querySelector('.road'); cv = h.querySelector('.taxi'); x = cv.getContext('2d'); layout(); start(); new ResizeObserver(() => { const w = W; layout(); if (Math.abs(w - W) > 40) start(); }).observe(h); },
    frame, seek(i) { wait = 0; d = L.find(q => q.i >= i).d; }
  };
})();

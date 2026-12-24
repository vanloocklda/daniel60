/* "Todos os caminhos vão dar a Leiria": o mapa anda sozinho, em ciclo. */
window.CARRO = [ // berlina dos anos 80, de lado, virada para a direita (190 x 60)
  ['M5 44 L6 27 Q7 22 14 21 L44 19 L64 5.5 Q67 3.5 72 3.5 L108 3.5 Q113 3.5 117 6.5 L138 20 L176 24 Q184 25 186 30 L188 45 Q188 49 184 49 L10 49 Q5 49 5 44Z', 'body'],
  ['M5 38 L187.5 38 L188 45 Q188 49 184 49 L10 49 Q5 49 5 44Z', 'low'],
  ['M52 19 L68 8 L84 8 L84 19Z M88 8 L107 8 Q110 8 112.5 9.8 L126 19 L88 19Z', 'glass'],
  ['M179 26 L186 28.5 L187.4 34 L179 34Z', 'lamp'], ['M6 25 L13 25 L13 34 L5.6 34Z', 'tail'],
  ['M5 35.6 L187 35.6 L187.3 37.4 L5 37.4Z M74 24 L81 24 L81 25.6 L74 25.6Z M112 24 L119 24 L119 25.6 L112 25.6Z', 'chrome'],
  ['M21 50 A13.5 13.5 0 0 1 48 50Z M132 50 A13.5 13.5 0 0 1 159 50Z', 'arch']
];
window.RODAS = [34.5, 145.5];
window.JATO = 'M46 0 Q44 -3.6 36 -3.8 L12 -3.8 L-10 -34 L-17 -34 L-6 -3.8 L-28 -3.2 L-37 -13 L-42 -13 L-37 0 L-42 13 L-37 13 L-28 3.2 L-6 3.8 L-17 34 L-10 34 L12 3.8 L36 3.8 Q44 3.6 46 0Z';

window.ROTAS = (() => {
  const M = window.MAPA, P = s => new Path2D(s), C = { sea: '#17505f', land: '#efdab2', far: '#e4c88f', pt: '#d63d16', es: '#e9cd97', navy: '#0a2733', cream: '#f7e6c6', mustard: '#dd8f12', red: '#d63d16' };
  const HI = ['us', 'uy', 'uk', 'nl', 'de', 'hu', 'it'];
  let cv, ctx, W, H, dpr, shapes, T, lens, lastP = -1, sp = 0;
  const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), ease = t => t < .5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2, seg = (p, a, b) => clamp((p - a) / (b - a)), mix = (a, b, t) => a + (b - a) * t;
  const plen = pts => { let L = [0]; for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return L; };
  const at = (pts, L, t) => { const d = t * L[L.length - 1]; let i = 1; while (i < L.length - 1 && L[i] < d) i++; const k = (d - L[i - 1]) / (L[i] - L[i - 1] || 1), a = pts[i - 1], b = pts[i]; return [mix(a[0], b[0], k), mix(a[1], b[1], k), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
  const carP = window.CARRO.map(([d, k]) => [P(d), k]), jet = P(window.JATO);
  const PAINT = [{ body: '#0f4a5b', low: '#0b3644' }, { body: '#dd8f12', low: '#9a5f0c' }, { body: '#f7e6c6', low: '#c9ab78' }, { body: '#16262b', low: '#0b1417', roof: '#2f8f6b' }];

  function car(x, y, w, paint, dir, spin, bob) {
    const s = w / 190; ctx.save(); ctx.translate(x, y - 26 * s + bob); ctx.scale(dir * s, s); ctx.translate(-95, -34);
    const col = { body: paint.body, low: paint.low, glass: '#bfe0e2', lamp: '#ffe9a8', tail: '#c22a10', chrome: '#e9e2d0', arch: '#07181f' };
    ctx.lineJoin = 'round'; ctx.lineWidth = 5; ctx.strokeStyle = C.cream; ctx.stroke(carP[0][0]);
    for (const [p, k] of carP) { ctx.fillStyle = col[k]; ctx.fill(p); }
    if (paint.roof) { ctx.fillStyle = paint.roof; ctx.beginPath(); ctx.moveTo(62, 7); ctx.lineTo(68, 3.4); ctx.lineTo(110, 3.4); ctx.lineTo(117, 7.6); ctx.closePath(); ctx.fill(); }
    for (const rx of window.RODAS) { ctx.save(); ctx.translate(rx, 50); ctx.rotate(spin); ctx.fillStyle = '#0b1a20'; ctx.beginPath(); ctx.arc(0, 0, 11.5, 0, 7); ctx.fill(); ctx.fillStyle = '#d9d2bf'; ctx.beginPath(); ctx.arc(0, 0, 6.8, 0, 7); ctx.fill(); ctx.fillStyle = '#0b1a20'; for (let i = 0; i < 5; i++) { ctx.rotate(Math.PI * .4); ctx.fillRect(-1, 2, 2, 4); } ctx.restore(); }
    ctx.restore();
  }
  function text(s, x, y, size, col, al = 'center', halo = C.sea) { ctx.font = `400 ${size}px Anton, Impact, sans-serif`; ctx.textAlign = al; ctx.textBaseline = 'middle'; ctx.lineJoin = 'round'; ctx.lineWidth = size * .28; ctx.strokeStyle = halo; ctx.strokeText(s, x, y); ctx.fillStyle = col; ctx.fillText(s, x, y); }

  function size() { const r = cv.getBoundingClientRect(); dpr = Math.min(2, devicePixelRatio || 1); W = r.width; H = r.height; cv.width = W * dpr; cv.height = H * dpr; lastP = -1; }
  function init(canvas) { cv = canvas; ctx = cv.getContext('2d'); shapes = { mundo: P(M.mundo), pt: P(M.pt), es: P(M.es) }; HI.forEach(k => shapes[k] = P(M[k])); lens = { L: plen(M.roadL), P: plen(M.roadP) }; M.flights.forEach(f => f.L = plen(f.p)); size(); new ResizeObserver(size).observe(cv); }

  /* Guião, em segundos: descolar (0) -> Europa (3.4) -> aterrar (9) -> Portugal (10) -> estrada (11.6) -> festa (16) */
  const TIME = { eu: [3.4, 5.6], pt: [9.7, 11.5], road: [11.6, 16], pin: [15.2, 16.2], end: 20 };
  //            Uruguai    EUA        R. Unido               P. Baixos  Alemanha             Hungria    Itália
  const FLY = [[.5, 9.3], [1.5, 8.7], [5.6, 9.1], [6.3, 9.4], [5.9, 8.9], [5.5, 9.0], [6.1, 9.6], [5.2, 9.5], [5.4, 9.2]];
  function cams(wide) { // três enquadramentos: Atlântico, Europa, Portugal
    const hd = wide ? 150 : 165, ft = wide ? 90 : 150, fit = (x0, y0, x1, y1) => { const s = Math.min(W / (x1 - x0), (H - hd - ft) / (y1 - y0)); return { s, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 - (hd - ft) / 2 / s }; };
    const c = fit(-22, -190, 22, 128); c.s = Math.min(c.s, W / 245); c.cx = wide ? 40 : -4; c.cy = -31 - (hd - ft) / 2 / c.s;
    return [fit(-6500, -2700, 2700, 8250), fit(wide ? -1500 : -900, -2050, 2700, 650), c];
  }
  const zoom = (a, b, z) => { if (z <= 0) return a; if (z >= 1) return b; const s = Math.exp(mix(Math.log(a.s), Math.log(b.s), z)), k = (1 / a.s - 1 / s) / (1 / a.s - 1 / b.s); return { s, cx: mix(a.cx, b.cx, k), cy: mix(a.cy, b.cy, k) }; };

  function draw(p, time) {
    if (!W) return; const wide = W > H, ze = ease(seg(p, ...TIME.eu)), z = ease(seg(p, ...TIME.pt)), K = cams(wide), cam = z > 0 ? zoom(K[1], K[2], z) : zoom(K[0], K[1], ze), { s, cx, cy } = cam;
    const X = x => (x - cx) * s + W / 2, Y = y => (y - cy) * s + H / 2;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0); ctx.fillStyle = C.sea; ctx.fillRect(0, 0, W, H);
    // anéis de radar, de 1000 em 1000 km (e de 50 em 50 no fim)
    ctx.lineWidth = 1; ctx.strokeStyle = 'rgba(247,230,198,.2)';
    for (let r = 1; r < 12; r++) { ctx.beginPath(); ctx.arc(X(0), Y(0), r * 1000 * s, 0, 7); ctx.globalAlpha = 1 - z; ctx.stroke(); if (z > 0) { ctx.beginPath(); ctx.arc(X(0), Y(0), r * 50 * s, 0, 7); ctx.globalAlpha = z; ctx.stroke(); } } ctx.globalAlpha = 1;
    ctx.save(); ctx.transform(s, 0, 0, s, W / 2 - cx * s, H / 2 - cy * s);
    ctx.fillStyle = C.land; ctx.fill(shapes.mundo); ctx.fillStyle = C.es; ctx.fill(shapes.es);
    ctx.fillStyle = C.mustard; for (const k of HI) ctx.fill(shapes[k]);
    ctx.strokeStyle = 'rgba(10,39,51,.35)'; ctx.lineWidth = .7 / s; ctx.stroke(shapes.mundo); ctx.stroke(shapes.es); for (const k of HI) ctx.stroke(shapes[k]);
    ctx.fillStyle = C.pt; ctx.fill(shapes.pt); ctx.restore();
    // varrimento do radar
    if (z < 1) { const a = time * .5; const g = ctx.createConicGradient(a, X(0), Y(0)); g.addColorStop(0, 'rgba(247,230,198,0)'); g.addColorStop(.93, 'rgba(247,230,198,0)'); g.addColorStop(1, 'rgba(247,230,198,.2)'); ctx.globalAlpha = 1 - z; ctx.fillStyle = g; ctx.fillRect(0, 0, W, H); ctx.globalAlpha = 1; }
    // estradas
    if (z > .3) {
      ctx.globalAlpha = seg(z, .3, .9); ctx.lineJoin = ctx.lineCap = 'round';
      for (const r of [M.roadL, M.roadP]) { const path = () => { ctx.beginPath(); r.forEach((q, i) => ctx[i ? 'lineTo' : 'moveTo'](X(q[0]), Y(q[1]))); }; path(); ctx.strokeStyle = C.navy; ctx.lineWidth = 13; ctx.stroke(); path(); ctx.strokeStyle = C.cream; ctx.lineWidth = 1.8; ctx.setLineDash([9, 9]); ctx.stroke(); ctx.setLineDash([]); }
      ctx.globalAlpha = 1;
    }
    // voos
    const n = M.flights.length, js = clamp(W / 1150, .46, .95) * mix(1, .92, ze);
    M.flights.forEach((f, i) => {
      const [st, en] = FLY[i], raw = seg(p, st, en), t = i < 2 ? raw : ease(raw); const L = f.L[f.L.length - 1];
      const bow = (i % 2 ? -1 : 1) * L * .045, pt = k => { const q = at(f.p, f.L, k), b = Math.sin(k * Math.PI) * bow; return [q[0] - Math.sin(q[2]) * b, q[1] + Math.cos(q[2]) * b]; };
      const fade = (1 - z) * (i < 2 ? 1 : seg(p, TIME.eu[0] + .6, TIME.eu[1])); if (fade > 0) {
        ctx.globalAlpha = fade * .35; ctx.strokeStyle = C.cream; ctx.lineWidth = 1.2; ctx.setLineDash([2, 6]); ctx.beginPath(); for (let k = 0; k <= 1.001; k += .04) { const q = pt(Math.min(1, k)); ctx[k ? 'lineTo' : 'moveTo'](X(q[0]), Y(q[1])); } ctx.stroke(); ctx.setLineDash([]);
        if (t > 0) { ctx.globalAlpha = fade; ctx.strokeStyle = C.cream; ctx.lineWidth = 2.4; ctx.beginPath(); for (let k = 0; k <= 20; k++) { const q = pt(t * k / 20); ctx[k ? 'lineTo' : 'moveTo'](X(q[0]), Y(q[1])); } ctx.stroke(); }
        if (t < 1) { const q = pt(t), r = pt(Math.min(1, t + .01)), q0 = pt(Math.max(0, t - .01)); const a = Math.atan2(r[1] - q0[1], r[0] - q0[0]); const lift = Math.sin(t * Math.PI), k = js * (.62 + .38 * lift);
          ctx.save(); ctx.globalAlpha = fade * .3; ctx.translate(X(q[0]) + 9 * lift, Y(q[1]) + 15 * lift); ctx.rotate(a); ctx.scale(k, k); ctx.fillStyle = '#04141b'; ctx.fill(jet); ctx.restore();
          ctx.save(); ctx.globalAlpha = fade; ctx.translate(X(q[0]), Y(q[1]) + Math.sin(time * 2 + i) * 1.2 * lift); ctx.rotate(a); ctx.scale(k, k); ctx.lineWidth = 5; ctx.lineJoin = 'round'; ctx.strokeStyle = C.navy; ctx.stroke(jet); ctx.fillStyle = C.cream; ctx.fill(jet); ctx.fillStyle = C.red; ctx.beginPath(); ctx.moveTo(-28, -3.2); ctx.lineTo(-37, -13); ctx.lineTo(-42, -13); ctx.lineTo(-37, 0); ctx.lineTo(-42, 13); ctx.lineTo(-37, 13); ctx.lineTo(-28, 3.2); ctx.fill(); ctx.restore(); }
        const land = seg(p, en, en + .8); if (land > 0 && land < 1) { const q = f.p[f.p.length - 1]; ctx.globalAlpha = fade * (1 - land); ctx.strokeStyle = C.cream; ctx.lineWidth = 3; ctx.beginPath(); ctx.arc(X(q[0]), Y(q[1]), 6 + land * 34, 0, 7); ctx.stroke(); }
        ctx.globalAlpha = 1;
      }
    });
    // países
    if (z < 1) {
      const k = clamp(W / 1200, .62, 1), fs = 25 * k, lab = (id, x, y, dx, dy, al, a) => { a = clamp(a); if (!a) return; ctx.globalAlpha = a; const n = T.countries[id].toUpperCase(); ctx.font = `400 ${fs}px Anton, Impact, sans-serif`; const tw = ctx.measureText(n).width, lo = al === 'left' ? 14 : al === 'right' ? tw + 14 : tw / 2 + 14, hi = al === 'left' ? W - tw - 14 : al === 'right' ? W - 14 : W - tw / 2 - 14; text(n, clamp(X(x) + dx * k, lo, hi), Y(y) + dy * k, fs, C.cream, al, C.navy); };
      const far = 1 - ze * 2, eu = (ze - .55) * 3 * (1 - z * 2.5);
      lab('uy', -5800, 7500, 34, 34, 'left', far); lab('us', -4950, -2127, 0, 52, 'center', far);
      if (far > 0) { ctx.globalAlpha = clamp(far); ctx.strokeStyle = C.red; ctx.lineWidth = 3; const q = (time * .8) % 1; ctx.beginPath(); ctx.arc(X(0), Y(0), 5 + q * 26, 0, 7); ctx.globalAlpha *= 1 - q; ctx.stroke(); ctx.globalAlpha = clamp(far); text('LEIRIA', X(0) - 14, Y(0) + 26 * k, fs, C.cream, 'right', C.navy); }
      lab('uk', 380, -1700, -14, 0, 'right', eu); lab('nl', 960, -1640, wide ? 0 : -4, wide ? -26 : -52, 'center', eu); lab('de', 1500, -1560, wide ? 26 : 20, wide ? -14 : -16, 'left', eu); lab('hu', 2080, -1130, wide ? 0 : 60, wide ? 34 : 26, wide ? 'center' : 'right', eu); lab('it', 1750, -380, wide ? 30 : 60, wide ? 30 : 46, wide ? 'left' : 'right', eu); ctx.globalAlpha = 1;
    }
    // Portugal
    const c = seg(z, .55, 1); if (c > 0) {
      ctx.globalAlpha = c; const fs = clamp(W / 26, 21, 34);
      [['LIS', T.lis, -1, 10], ['OPO', T.opo, 1, -6]].forEach(([k, name, sd, dy]) => { const [x, y] = M.xy[k]; ctx.fillStyle = C.cream; ctx.strokeStyle = C.navy; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(X(x), Y(y), 10, 0, 7); ctx.fill(); ctx.stroke(); text(name.toUpperCase(), X(x) + (wide ? 26 : 24), Y(y) + dy, fs, C.cream, 'left', C.navy); }); ctx.globalAlpha = 1;
      const go = seg(p, ...TIME.road), cw = clamp(W * .2, 84, 150); sp = go * 160;
      [[M.roadL, lens.L, 0, 0], [M.roadP, lens.P, .02, 1], [M.roadL, lens.L, .16, 2], [M.roadP, lens.P, .18, 3]].forEach(([r, L, d, i]) => { const t = ease(clamp((go - d) / (1 - d) * 1)) * (1 - [.05, .13, .23, .27][i]); const q = at(r, L, t); const nx = at(r, L, Math.min(1, t + .05)); ctx.globalAlpha = c; car(X(q[0]), Y(q[1]), cw, PAINT[i], nx[0] >= q[0] ? 1 : -1, sp + i, go > 0 && go < 1 ? Math.sin(time * 22 + i) * .8 : 0); ctx.globalAlpha = 1; });
      const a = seg(p, ...TIME.pin), pop = a < 1 ? 1 - (1 - a) ** 3 * Math.cos(a * 9) : 1, R = clamp(W * .11, 40, 74); const x = X(0), y = Y(0) - R * .1;
      ctx.save(); ctx.translate(x + (wide ? R * 2.6 : R * 2), y); ctx.scale(.55 + .45 * pop, .55 + .45 * pop);
      if (a > 0) { ctx.save(); ctx.rotate(time * .25); ctx.fillStyle = C.mustard; for (let i = 0; i < 16; i++) { ctx.rotate(Math.PI / 8); ctx.beginPath(); ctx.moveTo(-R * .09, -R * 1.08); ctx.lineTo(R * .09, -R * 1.08); ctx.lineTo(0, -R * (1.2 + .22 * a)); ctx.fill(); } ctx.restore(); }
      ctx.fillStyle = C.mustard; ctx.strokeStyle = C.navy; ctx.lineWidth = 5; ctx.beginPath(); ctx.arc(0, 0, R, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, R - 2, 0, 7); ctx.clip();
      const u = R / 50; ctx.fillStyle = C.navy; ctx.beginPath(); const cs = [[-34, 50], [-34, -2], [-29, -2], [-29, -7], [-25, -7], [-25, -2], [-20, -2], [-20, -7], [-16, -7], [-16, -2], [-12, -2], [-12, -24], [-8, -24], [-8, -29], [-4, -29], [-4, -24], [1, -24], [1, -29], [5, -29], [5, -24], [10, -24], [10, 4], [16, 4], [16, -5], [20, -5], [20, -10], [24, -10], [24, -5], [29, -5], [29, -10], [33, -10], [33, -5], [35, -5], [35, 50]]; cs.forEach(([a, b], i) => ctx[i ? 'lineTo' : 'moveTo'](a * u, b * u)); ctx.fill(); ctx.fillStyle = '#ffd98a'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc((-25 + i * 10) * u, 16 * u, 2.9 * u, Math.PI, 0); ctx.rect((-27.9 + i * 10) * u, 16 * u, 5.8 * u, 7 * u); ctx.fill(); } ctx.restore();
      text('LEIRIA', x + (wide ? R * 2.6 : R * 2), y + R * 1.36, fs * 1.25, C.cream, 'center', C.navy);
    }
  }
  const TOTAL = M.kmUY + 150;
  return { init, END: TIME.end, setText(t, cities) { T = Object.assign({}, t, cities); },
    frame(p, time) { draw(p, time); }, leg: p => p < 6 ? 0 : p < TIME.pt[0] + .9 ? 1 : p < TIME.pin[0] ? 2 : 3,
    km: p => Math.max(0, Math.round(TOTAL - M.kmUY * seg(p, ...FLY[0]) - 150 * ease(seg(p, ...TIME.road)))) };
})();

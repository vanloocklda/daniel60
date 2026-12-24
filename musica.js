/* O disco: uma faixa original de house filtrado, com voz de robô, feita para esta festa (disco.mp3), por isso
   não há direitos de autor a pagar. O ficheiro tem 0,25 s de folga no início e
   no fim para a volta do disco não dar um salto. */
window.DISCO = (() => {
  const BPM = 124, BEAT = 60 / BPM, BARS = 32, LEN = BARS * 4 * BEAT, PAD = .25;
  let ctx, src, buf, file, pos = 0, last = 0, rate = 0, target = 0, on = false;
  const load = () => file ||= fetch('disco.mp3').then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).catch(e => { file = null; throw e; });
  addEventListener('load', () => setTimeout(() => { if (!navigator.connection?.saveData) load().catch(() => {}); }, 2500));
  function begin() {
    src = ctx.createBufferSource(); src.buffer = buf; src.loop = true; src.loopStart = PAD; src.loopEnd = PAD + LEN; src.playbackRate.value = .01;
    const g = ctx.createGain(); g.gain.value = .9; src.connect(g).connect(ctx.destination); src.start(0, PAD + pos % LEN); rate = .01; last = ctx.currentTime;
  }
  return {
    get on() { return on }, get rate() { return rate },
    async play() {
      if (on) return; on = true; target = 1;
      ctx ||= new (window.AudioContext || window.webkitAudioContext)(); ctx.resume();
      if (!buf) { const b = await load(); buf ||= await ctx.decodeAudioData(b.slice(0)); }
      if (on && !src) begin();
    },
    stop() { on = false; target = 0; },
    // chamado a cada imagem: faz o disco acelerar, abrandar ou raspar, e devolve a energia da batida (0 a 1)
    tick(dt, scratch) {
      if (!src) return 0;
      const goal = scratch != null ? Math.min(2.6, Math.max(.02, scratch)) : target;
      rate += (goal - rate) * Math.min(1, dt * (scratch != null ? 22 : on ? 5 : 3.2)); src.playbackRate.value = Math.max(.01, rate);
      const now = ctx.currentTime; pos += (now - last) * Math.max(.01, rate); last = now;
      if (!on && scratch == null && rate < .03) { src.stop(); src = null; rate = 0; ctx.suspend(); return 0; }
      const ph = (pos / BEAT) % 1, bar = Math.floor(pos / BEAT / 4) % BARS;
      return (bar >= 24 && bar < 28 ? .22 : 1) * Math.exp(-ph * 4.2) * Math.min(1, rate);
    }
  };
})();

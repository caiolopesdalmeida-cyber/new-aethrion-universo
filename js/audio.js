/* Engine de som ambiente sintetizado — zero arquivos, zero licenciamento.
   Drone grave + vento + batimento cardíaco (o Coração de Pedra) + travessia. */
const Coracao = (() => {
  let ctx, master, droneGain, hbTimer, ligado = false;

  function noiseBuffer(dur = 2) {
    const buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate);
    const d = buf.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    return buf;
  }

  function thump(t) { // batida dupla do coração
    [[0, .5], [.22, .28]].forEach(([off, g]) => {
      const o = ctx.createOscillator(), gn = ctx.createGain();
      o.type = 'sine'; o.frequency.setValueAtTime(58, t + off);
      o.frequency.exponentialRampToValueAtTime(28, t + off + .22);
      gn.gain.setValueAtTime(0.0001, t + off);
      gn.gain.exponentialRampToValueAtTime(g * .5, t + off + .02);
      gn.gain.exponentialRampToValueAtTime(0.0001, t + off + .3);
      o.connect(gn).connect(master); o.start(t + off); o.stop(t + off + .35);
    });
  }

  function iniciar() {
    if (ctx) return;
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    master = ctx.createGain(); master.gain.value = 0; master.connect(ctx.destination);

    // drone (o salão subterrâneo)
    const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 320; lp.connect(master);
    [[55, .16], [82.5, .06]].forEach(([f, g]) => {
      const o = ctx.createOscillator(), gn = ctx.createGain();
      o.type = 'sine'; o.frequency.value = f; gn.gain.value = g;
      o.connect(gn).connect(lp); o.start();
    });

    // vento
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(3); src.loop = true;
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.frequency.value = 420; bp.Q.value = .4;
    const vg = ctx.createGain(); vg.gain.value = .05;
    const lfo = ctx.createOscillator(), lg = ctx.createGain();
    lfo.frequency.value = .07; lg.gain.value = .03;
    lfo.connect(lg).connect(vg.gain); lfo.start();
    src.connect(bp).connect(vg).connect(master); src.start();

    // coração pulsante
    hbTimer = setInterval(() => thump(ctx.currentTime), 2400);
    thump(ctx.currentTime);

    master.gain.linearRampToValueAtTime(.6, ctx.currentTime + 3);
    ligado = true;
  }

  function travessia() { // whoosh + sino grave ao cruzar
    if (!ctx) return;
    const t = ctx.currentTime;
    const src = ctx.createBufferSource(); src.buffer = noiseBuffer(1.5);
    const bp = ctx.createBiquadFilter(); bp.type = 'bandpass'; bp.Q.value = 1.2;
    bp.frequency.setValueAtTime(180, t); bp.frequency.exponentialRampToValueAtTime(4200, t + 1.4);
    const g = ctx.createGain();
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(.5, t + .9);
    g.gain.exponentialRampToValueAtTime(.0001, t + 1.5);
    src.connect(bp).connect(g).connect(ctx.destination); src.start(t); src.stop(t + 1.5);
    [660, 990].forEach((f, i) => {
      const o = ctx.createOscillator(), og = ctx.createGain();
      o.type = 'triangle'; o.frequency.value = f;
      og.gain.setValueAtTime(.0001, t + 1.2); og.gain.exponentialRampToValueAtTime(.12 / (i + 1), t + 1.25);
      og.gain.exponentialRampToValueAtTime(.0001, t + 4.5);
      o.connect(og).connect(ctx.destination); o.start(t + 1.2); o.stop(t + 4.6);
    });
  }

  function alternar() {
    if (!ctx) { iniciar(); return true; }
    ligado = !ligado;
    master.gain.linearRampToValueAtTime(ligado ? .6 : 0, ctx.currentTime + .6);
    return ligado;
  }

  return { iniciar, travessia, alternar };
})();
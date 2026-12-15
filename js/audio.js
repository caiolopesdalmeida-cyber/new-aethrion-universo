/* Áudio procedural — Web Audio API, sem arquivos externos. */
window.Coracao = (() => {
  let ctx, master, heartbeatTimer, ambientNodes = [], enabled = false, initialized = false;

  const noiseBuffer = duration => {
    const buffer = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * duration), ctx.sampleRate);
    const channel = buffer.getChannelData(0);
    for (let i = 0; i < channel.length; i++) channel[i] = Math.random() * 2 - 1;
    return buffer;
  };

  const heartbeat = time => {
    if (!ctx || !master) return;
    [[0, .36], [.2, .22]].forEach(([offset, volume]) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(56, time + offset);
      osc.frequency.exponentialRampToValueAtTime(27, time + offset + .2);
      gain.gain.setValueAtTime(.0001, time + offset);
      gain.gain.exponentialRampToValueAtTime(volume, time + offset + .02);
      gain.gain.exponentialRampToValueAtTime(.0001, time + offset + .28);
      osc.connect(gain).connect(master);
      osc.start(time + offset);
      osc.stop(time + offset + .31);
    });
  };

  const build = () => {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return false;
    ctx = new AudioContext();
    master = ctx.createGain();
    master.gain.value = 0;
    master.connect(ctx.destination);

    const lowpass = ctx.createBiquadFilter();
    lowpass.type = "lowpass";
    lowpass.frequency.value = 300;
    lowpass.connect(master);
    [[55, .13], [82.4, .045]].forEach(([frequency, volume]) => {
      const oscillator = ctx.createOscillator();
      const gain = ctx.createGain();
      oscillator.type = "sine";
      oscillator.frequency.value = frequency;
      gain.gain.value = volume;
      oscillator.connect(gain).connect(lowpass);
      oscillator.start();
      ambientNodes.push(oscillator, gain);
    });

    const wind = ctx.createBufferSource();
    wind.buffer = noiseBuffer(3);
    wind.loop = true;
    const band = ctx.createBiquadFilter();
    band.type = "bandpass";
    band.frequency.value = 380;
    band.Q.value = .45;
    const windGain = ctx.createGain();
    windGain.gain.value = .035;
    wind.connect(band).connect(windGain).connect(master);
    wind.start();
    ambientNodes.push(wind, band, windGain);

    heartbeatTimer = window.setInterval(() => heartbeat(ctx.currentTime), 2600);
    heartbeat(ctx.currentTime);
    initialized = true;
    return true;
  };

  const fade = (target, duration = 1) => {
    if (!ctx || !master) return Promise.resolve();
    const now = ctx.currentTime;
    master.gain.cancelScheduledValues(now);
    master.gain.setValueAtTime(master.gain.value, now);
    master.gain.linearRampToValueAtTime(target, now + duration);
    return new Promise(resolve => window.setTimeout(resolve, duration * 1000 + 40));
  };

  const start = async () => {
    if (!initialized && !build()) return false;
    if (ctx.state === "suspended") await ctx.resume();
    enabled = true;
    await fade(.48, 1.4);
    return true;
  };

  const stop = async () => {
    if (!ctx || !initialized) { enabled = false; return false; }
    enabled = false;
    await fade(0, .8);
    if (heartbeatTimer) window.clearInterval(heartbeatTimer);
    heartbeatTimer = null;
    return false;
  };

  const toggle = async () => enabled ? stop() : start();

  const traversal = async () => {
    if (!ctx || ctx.state === "closed") return;
    if (ctx.state === "suspended") await ctx.resume();
    const time = ctx.currentTime;
    const source = ctx.createBufferSource();
    source.buffer = noiseBuffer(1.4);
    const filter = ctx.createBiquadFilter();
    filter.type = "bandpass";
    filter.frequency.setValueAtTime(160, time);
    filter.frequency.exponentialRampToValueAtTime(3800, time + 1.2);
    const gain = ctx.createGain();
    gain.gain.setValueAtTime(.0001, time);
    gain.gain.exponentialRampToValueAtTime(.38, time + .75);
    gain.gain.exponentialRampToValueAtTime(.0001, time + 1.4);
    source.connect(filter).connect(gain).connect(ctx.destination);
    source.start(time);
    source.stop(time + 1.45);
    [587.33, 880].forEach((frequency, index) => {
      const bell = ctx.createOscillator();
      const envelope = ctx.createGain();
      bell.type = "sine";
      bell.frequency.value = frequency;
      envelope.gain.setValueAtTime(.0001, time + 1.05);
      envelope.gain.exponentialRampToValueAtTime(.09 / (index + 1), time + 1.1);
      envelope.gain.exponentialRampToValueAtTime(.0001, time + 4);
      bell.connect(envelope).connect(ctx.destination);
      bell.start(time + 1.05);
      bell.stop(time + 4.1);
    });
  };

  return { iniciar: start, parar: stop, alternar: toggle, travessia: traversal };
})();
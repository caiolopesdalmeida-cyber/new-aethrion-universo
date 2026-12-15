/* Paisagem sonora procedural com encerramento confiável do portal. */
window.Coracao = (() => {
  let ctx=null, master=null, heartbeatTimer=null, enabled=false, initialized=false, fadeTimer=null, fadeToken=0;
  const noiseBuffer = duration => {
    const buffer=ctx.createBuffer(1,Math.ceil(ctx.sampleRate*duration),ctx.sampleRate);
    const channel=buffer.getChannelData(0);
    for(let i=0;i<channel.length;i++) channel[i]=Math.random()*2-1;
    return buffer;
  };
  const heartbeat = time => {
    if(!ctx||!master||ctx.state==="closed") return;
    [[0,.19],[.2,.12]].forEach(([offset,volume])=>{
      const osc=ctx.createOscillator(),gain=ctx.createGain();
      osc.type="sine";osc.frequency.setValueAtTime(56,time+offset);
      osc.frequency.exponentialRampToValueAtTime(27,time+offset+.2);
      gain.gain.setValueAtTime(.0001,time+offset);
      gain.gain.exponentialRampToValueAtTime(volume,time+offset+.02);
      gain.gain.exponentialRampToValueAtTime(.0001,time+offset+.28);
      osc.connect(gain).connect(master);osc.start(time+offset);osc.stop(time+offset+.31);
    });
  };
  const build=()=>{
    const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return false;
    ctx=new AC();master=ctx.createGain();master.gain.value=0;master.connect(ctx.destination);
    const lp=ctx.createBiquadFilter();lp.type="lowpass";lp.frequency.value=300;lp.connect(master);
    [[55,.13],[82.4,.045]].forEach(([frequency,volume])=>{
      const osc=ctx.createOscillator(),gain=ctx.createGain();osc.type="sine";
      osc.frequency.value=frequency;gain.gain.value=volume;osc.connect(gain).connect(lp);osc.start();
    });
    const wind=ctx.createBufferSource(),band=ctx.createBiquadFilter(),wg=ctx.createGain();
    wind.buffer=noiseBuffer(3);wind.loop=true;band.type="bandpass";band.frequency.value=380;
    band.Q.value=.45;wg.gain.value=.035;wind.connect(band).connect(wg).connect(master);wind.start();
    initialized=true;return true;
  };
  const clearBeat=()=>{if(heartbeatTimer)clearInterval(heartbeatTimer);heartbeatTimer=null;};
  const ramp=(target,duration)=>{
    if(!ctx||!master||ctx.state==="closed")return Promise.resolve();
    if(fadeTimer)clearTimeout(fadeTimer);
    const token=++fadeToken,now=ctx.currentTime;
    master.gain.cancelScheduledValues(now);master.gain.setValueAtTime(master.gain.value,now);
    master.gain.linearRampToValueAtTime(target,now+duration);
    return new Promise(resolve=>{fadeTimer=setTimeout(()=>{if(token===fadeToken)fadeTimer=null;resolve();},duration*1000+60);});
  };
  const start=async()=>{
    if(!initialized&&!build())return false;
    if(ctx.state==="suspended")await ctx.resume();
    enabled=true;clearBeat();heartbeatTimer=setInterval(()=>heartbeat(ctx.currentTime),2600);
    heartbeat(ctx.currentTime);await ramp(.42,.75);return enabled;
  };
  const stop=async()=>{
    enabled=false;clearBeat();await ramp(0,.5);
    if(ctx&&master&&ctx.state!=="closed"){const now=ctx.currentTime;master.gain.cancelScheduledValues(now);master.gain.setValueAtTime(0,now);}
    return false;
  };
  const toggle=async()=>enabled?stop():start();
  const traversal=async()=>{
    if(!ctx||ctx.state==="closed")return;
    if(ctx.state==="suspended")await ctx.resume();
    const t=ctx.currentTime,source=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain();
    source.buffer=noiseBuffer(1.4);filter.type="bandpass";filter.frequency.setValueAtTime(160,t);
    filter.frequency.exponentialRampToValueAtTime(3800,t+1.2);gain.gain.setValueAtTime(.0001,t);
    gain.gain.exponentialRampToValueAtTime(.32,t+.75);gain.gain.exponentialRampToValueAtTime(.0001,t+1.4);
    source.connect(filter).connect(gain).connect(ctx.destination);source.start(t);source.stop(t+1.45);
    [587.33,880].forEach((hz,i)=>{const bell=ctx.createOscillator(),env=ctx.createGain();
      bell.type="sine";bell.frequency.value=hz;env.gain.setValueAtTime(.0001,t+1.05);
      env.gain.exponentialRampToValueAtTime(.07/(i+1),t+1.1);
      env.gain.exponentialRampToValueAtTime(.0001,t+3.8);bell.connect(env).connect(ctx.destination);
      bell.start(t+1.05);bell.stop(t+3.9);
    });
  };
  return {iniciar:start,parar:stop,alternar:toggle,travessia:traversal,estado:()=>enabled};
})();
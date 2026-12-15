(() => {
  const gate=document.getElementById("limiar");if(!gate)return;
  const seal=document.getElementById("faseSelo"),stage=document.getElementById("palco");
  const arrival=document.getElementById("faseChegada"),flash=document.getElementById("flash");
  const frames=[...document.querySelectorAll(".fase")];
  const reduced=window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const force=new URLSearchParams(location.search).has("limiar");
  let timers=[],finished=false;
  const cancel=()=>{timers.forEach(clearTimeout);timers=[];};
  const stopSound=()=>{if(window.Coracao)Coracao.parar();};
  const showContent=instant=>{
    if(finished)return;finished=true;cancel();stopSound();
    seal.hidden=stage.hidden=arrival.hidden=true;
    document.body.classList.remove("portal-bloqueado");gate.classList.add("cruzou");
    document.getElementById("conteudo").classList.add("visivel");
    try{sessionStorage.setItem("aethrion-cruzou","1");}catch(_){}
    if(instant)gate.remove();else setTimeout(()=>gate.remove(),1600);
  };
  const showArrival=()=>{
    if(finished)return;stopSound();seal.hidden=stage.hidden=true;arrival.hidden=false;
    document.getElementById("btnCruzar").addEventListener("click",async()=>{
      await Coracao.travessia();showContent(false);
    },{once:true});
  };
  let crossed=false;try{crossed=sessionStorage.getItem("aethrion-cruzou")==="1";}catch(_){}
  if((crossed&&!force)||(reduced&&!force)){showContent(true);return;}
  document.body.classList.add("portal-bloqueado");
  document.getElementById("btnPular").addEventListener("click",showArrival);
  document.getElementById("btnSelo").addEventListener("click",async event=>{
    event.currentTarget.disabled=true;
    const started=await Coracao.iniciar();seal.hidden=true;stage.hidden=false;
    if(reduced||!started){showArrival();return;}
    const durations=[2500,2500,3000,3200];let offset=0;
    durations.forEach((duration,index)=>{
      timers.push(setTimeout(()=>{
        frames.forEach(frame=>frame.classList.remove("ativa"));frames[index].classList.add("ativa");
        if(index===1||index===2){flash.classList.remove("piscar");void flash.offsetWidth;flash.classList.add("piscar");}
        if(index===3)stage.classList.add("tremer");
        if(index===3)stopSound();
      },offset));offset+=duration;
    });
    timers.push(setTimeout(showArrival,offset+350));
  },{once:true});
  if(force)history.replaceState({},"","index.html");
})();
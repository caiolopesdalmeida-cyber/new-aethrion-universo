(() => {
  const gate = document.getElementById("limiar");
  if (!gate) return;
  const seal = document.getElementById("faseSelo");
  const stage = document.getElementById("palco");
  const arrival = document.getElementById("faseChegada");
  const flash = document.getElementById("flash");
  const frames = [...document.querySelectorAll(".fase")];
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const forceGate = new URLSearchParams(location.search).has("limiar");
  let timers = [];
  let finished = false;

  const enterContent = instant => {
    if (finished) return;
    finished = true;
    timers.forEach(clearTimeout);
    if (window.Coracao) Coracao.parar();
    seal.hidden = true;
    stage.hidden = true;
    arrival.hidden = true;
    document.body.classList.remove("portal-bloqueado");
    gate.classList.add("cruzou");
    document.getElementById("conteudo").classList.add("visivel");
    sessionStorage.setItem("aethrion-cruzou", "1");
    if (instant) gate.remove();
    else window.setTimeout(() => gate.remove(), 1650);
  };

  const showArrival = () => {
    if (window.Coracao) Coracao.parar();
    seal.hidden = true;
    stage.hidden = true;
    arrival.hidden = false;
    document.getElementById("btnCruzar").addEventListener("click", async () => {
      await Coracao.travessia();
      enterContent(false);
    }, { once: true });
  };

  if ((sessionStorage.getItem("aethrion-cruzou") && !forceGate) || reduced && !forceGate) {
    enterContent(true);
    return;
  }

  document.body.classList.add("portal-bloqueado");
  document.getElementById("btnPular").addEventListener("click", () => showArrival());
  document.getElementById("btnSelo").addEventListener("click", async () => {
    await Coracao.iniciar();
    seal.hidden = true;
    stage.hidden = false;
    if (reduced) { showArrival(); return; }
    const sequence = [2600, 2600, 3200, 3400];
    let offset = 0;
    sequence.forEach((duration, index) => {
      timers.push(window.setTimeout(() => {
        frames.forEach(frame => frame.classList.remove("ativa"));
        frames[index].classList.add("ativa");
        if (index === 1 || index === 2) {
          flash.classList.remove("piscar");
          void flash.offsetWidth;
          flash.classList.add("piscar");
        }
        if (index === 3) stage.classList.add("tremer");
      }, offset));
      offset += duration;
    });
    timers.push(window.setTimeout(showArrival, offset + 800));
  }, { once: true });

  if (forceGate) history.replaceState({}, "", "index.html");
})();
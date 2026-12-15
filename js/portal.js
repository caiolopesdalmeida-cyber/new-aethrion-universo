(() => {
  const limiar = document.getElementById('limiar');
  const selo = document.getElementById('faseSelo');
  const palco = document.getElementById('palco');
  const chegada = document.getElementById('faseChegada');
  const flash = document.getElementById('flash');
  const fases = [...document.querySelectorAll('.fase')];
  let timeouts = [];

  // já cruzou nesta sessão? pula direto
  if (sessionStorage.getItem('aethrion-cruzou')) { finalizar(true); return; }

  document.getElementById('btnSelo').addEventListener('click', () => {
    Coracao.iniciar();
    selo.style.display = 'none';
    palco.hidden = false;
    rodar();
  });
  document.getElementById('btnPular').addEventListener('click', () => finalizar());

  function rodar() {
    // [fase, duração, efeito extra]
    const roteiro = [[0, 2600], [1, 2600, 'flash'], [2, 3200, 'flash'], [3, 3400, 'tremer']];
    let t = 0;
    roteiro.forEach(([i, dur, fx], idx) => {
      timeouts.push(setTimeout(() => {
        fases.forEach(f => f.classList.remove('ativa'));
        fases[i].classList.add('ativa');
        if (fx === 'flash') { flash.classList.remove('piscar'); void flash.offsetWidth; flash.classList.add('piscar'); }
        if (fx === 'tremer') { palco.classList.add('tremer'); }
        if (idx === roteiro.length - 1) timeouts.push(setTimeout(() => finalizar(), 1200));
      }, t));
      t += dur;
    });
  }

  function finalizar(instantaneo) {
    timeouts.forEach(clearTimeout);
    selo.style.display = 'none';
    palco.hidden = true;
    chegada.hidden = false;
    document.getElementById('btnCruzar').addEventListener('click', cruzar, { once: true });
    if (instantaneo) cruzar();
  }

  function cruzar() {
    Coracao.travessia();
    sessionStorage.setItem('aethrion-cruzou', '1');
    document.body.style.overflow = '';
    limiar.classList.add('cruzou');
    document.getElementById('conteudo').classList.add('visivel');
    setTimeout(() => limiar.remove(), 1800);
  }

  document.body.style.overflow = 'hidden'; // trava a rolagem até cruzar
})();
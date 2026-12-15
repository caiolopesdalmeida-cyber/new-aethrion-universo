/* ── DADOS DO MUNDO (cresce com a saga) ── */
const LORE = [
  ["Arkhavel", "Há doze séculos, um farol de magia onde cidades flutuavam entre nuvens — e a noite em que tudo caiu."],
  ["Mortis Aurea", "Um império feito de gente que não tinha para onde ir. Negro e ouro, raízes e eternidade."],
  ["Valthera", "Um reino em ruínas que aprendeu que reconstruir não é devolver o passado — é escolher o futuro."],
  ["O Norte", "Casas independentes sob a sombra de uma ambição. A paz ainda permanece. Já não tem a mesma firmeza."],
  ["Os Corvos", "Dourados: os olhos públicos do Império. Negros: as sombras sem rosto que servem apenas ao Trono."],
  ["Povos Antigos", "Florestas e vales que observam os reinos humanos há séculos — e agora decidem seu próprio destino."],
];
const ESTARTES = [
  ["Kai Mortis", "O Imperador do Negro e do Dourado. Aquele que não se curva à morte."],
  ["Althea Valtheris", "A governante que não foi escolhida por conveniência — escolheu ficar."],
  ["Valerius Noxus", "Não pretende ser lembrado como o homem que veio depois de Kai."],
  ["Aldren Lathar", "Despertou um dragão que não precisa de asas para alcançá-lo."],
  ["Elyra Valemyr", "A herdeira da Floresta, que escolhe seus próprios momentos."],
  ["Nythera Nocthar", "Os Vales permitem desaparecer. Ela sabe o valor disso."],
  ["Maeryn Brannor", "Não entrega a chave junto com a porta."],
  ["Mirialis Selevim", "O mar também tem donos. Ela descobriu quais."],
];

document.getElementById('lore').innerHTML = LORE.map(([t, d]) =>
  `<div class="lore__card revelar"><h3>${t}</h3><p>${d}</p></div>`).join('');
document.getElementById('personagens').innerHTML = ESTARTES.map(([n, d]) =>
  `<div class="personagem revelar"><h3>${n}</h3><p>"${d}"</p></div>`).join('');

/* ── revelação ao rolar ── */
const io = new IntersectionObserver(es => es.forEach(e =>
  e.isIntersecting && (e.target.classList.add('visivel'), io.unobserve(e.target))),
  { threshold: .12 });
document.querySelectorAll('.revelar').forEach(el => io.observe(el));

/* ── botão de som ── */
const btnSom = document.getElementById('btnSom');
btnSom.addEventListener('click', () => btnSom.classList.toggle('ativo', Coracao.alternar()));

/* ── Corvos (placeholder — plugar endpoint do Kit aqui) ── */
document.getElementById('form-corvos').addEventListener('submit', e => {
  e.preventDefault();
  const msg = document.getElementById('corvos-msg');
  const email = document.getElementById('email-corvo').value.trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) {
    msg.textContent = "Um despacho precisa de um endereço que os Corvos reconheçam."; return;
  }
  // TODO: fetch('SEU_ENDPOINT_KIT', { method:'POST', body: JSON.stringify({ email }) })
  msg.textContent = "O corvo partiu. Aguarde às portas — o primeiro despacho chegará em breve.";
  msg.classList.add('ok'); e.target.reset();
});

/* ── extras ── */
document.getElementById('ano').textContent = new Date().getFullYear();
document.getElementById('revisitar').addEventListener('click', e => {
  e.preventDefault(); sessionStorage.removeItem('aethrion-cruzou'); location.reload();
});
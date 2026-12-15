# SETUP AETHRION — v1.0
## Documento mestre de setup para o Code Qwen
**Projeto:** Site oficial do universo Aethrion / Crônicas do Negro e do Dourado
**Repositório:** github.com/caiolopesdalmeida-cyber/new-aethrion-universo
**Deploy:** GitHub Pages (branch `main`, pasta `/` raiz)
**Stack:** HTML + CSS + JS puro (sem build, sem Node, sem templates)

---

## INSTRUÇÃO CRÍTICA DE EXECUÇÃO

**Leia este arquivo inteiro antes de começar.**
Execute as tarefas na ordem exata das seções.
**NÃO pule para a Seção 7 (imagens) até que o usuário confirme que subiu as imagens.**

---

## SEÇÃO 1 — CRIAR A ESTRUTURA DE PASTAS

Execute os comandos abaixo (ou crie as pastas manualmente):

```
mkdir -p css
mkdir -p js
mkdir -p assets
mkdir -p assets/img
```

A estrutura final deve ficar assim:

```
/
├── index.html
├── SETUP_AETHRION.md
├── README.md
├── css/
│   └── aethrion.css
├── js/
│   ├── audio.js
│   ├── portal.js
│   └── main.js
└── assets/
    ├── favicon.svg
    └── img/
        ├── portal-1.png   ← usuário subirá depois
        ├── portal-2.png   ← usuário subirá depois
        ├── portal-3.png   ← usuário subirá depois
        ├── portal-4.png   ← usuário subirá depois
        ├── capa-1.jpg     ← usuário subirá depois
        └── capa-2.jpg     ← usuário subirá depois
```

---

## SEÇÃO 2 — CRIAR `index.html`

Crie o arquivo `index.html` na raiz com o conteúdo abaixo:

```html
<!DOCTYPE html>
<html lang="pt-BR">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Aethrion — Crônicas do Negro e do Dourado</title>
  <meta name="description" content="O portal para o universo de Crônicas do Negro e do Dourado, de Caio Almeida. Quando Arkhavel caiu, o mundo aprendeu a temer a magia.">
  <meta property="og:title" content="Aethrion — Crônicas do Negro e do Dourado">
  <meta property="og:description" content="Cruze o limiar. Entre no universo de Mortis Aurea.">
  <meta property="og:type" content="website">
  <link rel="icon" type="image/svg+xml" href="assets/favicon.svg">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Cinzel:wght@400;500;600;700&family=EB+Garamond:ital,wght@0,400;0,500;1,400&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="css/aethrion.css">
</head>
<body class="grao-global">

<!-- ═══════════════ O LIMIAR (travessia) ═══════════════ -->
<div id="limiar" aria-label="Portal de entrada">
  <div class="limiar__grao"></div>

  <!-- Fase 1: o selo a ser ativado -->
  <div class="limiar__selo" id="faseSelo">
    <svg class="selo" viewBox="0 0 120 120" aria-hidden="true">
      <g fill="none" stroke="var(--ouro)" stroke-width="1.4" stroke-linecap="round">
        <circle cx="60" cy="60" r="46"/>
        <path d="M60 78 V50"/>
        <path d="M60 56 C54 50 50 48 46 42"/>
        <path d="M60 56 C66 50 70 48 74 42"/>
        <path d="M60 64 C56 60 53 58 51 55"/>
        <path d="M60 64 C64 60 67 58 69 55"/>
        <path d="M60 78 C54 84 50 87 46 93"/>
        <path d="M60 78 C66 84 70 87 74 93"/>
        <path d="M60 78 C58 86 57 91 56 97"/>
        <path d="M60 78 C62 86 63 91 64 97"/>
        <path d="M53 36 L55 29 L58 34 L60 26 L62 34 L65 29 L67 36"/>
      </g>
      <circle cx="60" cy="14" r="2.2" fill="var(--ouro)"/>
    </svg>
    <p class="selo__convite">O selo espera uma mão.</p>
    <button id="btnSelo" class="btn-ouro">Tocar o Selo</button>
    <button id="btnPular" class="selo__pular">Já conheço este caminho</button>
  </div>

  <!-- Fase 2: a travessia (as 4 imagens) -->
  <div class="limiar__palco" id="palco" hidden>
    <img class="fase" data-fase="1" src="assets/img/portal-1.png" alt="">
    <img class="fase" data-fase="2" src="assets/img/portal-2.png" alt="">
    <img class="fase" data-fase="3" src="assets/img/portal-3.png" alt="">
    <img class="fase" data-fase="4" src="assets/img/portal-4.png" alt="">
    <div class="palco__flash" id="flash"></div>
    <div class="limiar__grao"></div>
  </div>

  <!-- Fase 3: chegada -->
  <div class="limiar__chegada" id="faseChegada" hidden>
    <p class="chegada__mundo">Aethrion</p>
    <h1 class="chegada__titulo"><span class="t-negro">Crônicas do Negro</span> <span class="t-dourado">e do Dourado</span></h1>
    <p class="chegada__lema">Quando Arkhavel caiu, o mundo aprendeu a temer a magia.</p>
    <button id="btnCruzar" class="btn-ouro">Cruzar o limiar</button>
  </div>
</div>

<!-- ═══════════════ O MUNDO ═══════════════ -->
<header class="topo">
  <a href="#capital" class="topo__marca">
    <svg viewBox="0 0 120 120" aria-hidden="true"><use href="#glifo-mini"/></svg>
    Aethrion
  </a>
  <nav>
    <a href="#trono">O Trono</a>
    <a href="#coracao">O Coração</a>
    <a href="#estandartes">Estandartes</a>
    <a href="#cantos">Cânticos</a>
    <a href="#porto">O Porto</a>
  </nav>
</header>

<button id="btnSom" class="btn-som" aria-label="Ativar som ambiente" title="Som do Coração de Pedra">◈</button>

<main id="conteudo">

  <!-- CAPITAL -->
  <section id="capital" class="capital">
    <div class="capital__conteudo revelar">
      <p class="eyebrow">O universo de Caio Almeida</p>
      <h1>Um império erguido<br><em>das cinzas de um mundo.</em></h1>
      <p class="capital__sub">Negro e dourado. Pedra e sangue. A história de Kai Mortis — o homem que não se curva à morte — e do império que nasceu quando ninguém mais acreditava em amanhecer.</p>
      <div class="capital__acoes">
        <a href="#trono" class="btn-ouro">Conhecer o Império</a>
        <a href="#" class="btn-fantasma" id="link-amazon">Comprar Livro I</a>
      </div>
    </div>
    <div class="capital__bandeira" aria-hidden="true"></div>
  </section>

  <!-- O TRONO -->
  <section id="trono" class="secao">
    <h2 class="secao__titulo revelar">O Trono</h2>
    <p class="secao__intro revelar">As Crônicas. Duas coroas, um continente, uma guerra que ainda não ousou dizer seu nome.</p>

    <div class="livros">
      <article class="livro revelar">
        <div class="livro__capa"><img src="assets/img/capa-1.jpg" alt="Capa de Crônicas do Negro e do Dourado I"></div>
        <div class="livro__info">
          <p class="livro__volume">Volume I · Publicado</p>
          <h3>Cinzas do Passado,<br>a Semente de um Novo Império</h3>
          <p class="livro__sinopse">Quando Arkhavel caiu, o mundo aprendeu a temer a magia. Kai sobreviveu ao colapso — e atravessou os séculos carregando o preço disso. Agora, nas terras queimadas onde a antiga cidade existiu, um homem sem sobrenome ergue casas com as próprias mãos e reúne aldeias esquecidas sob um único estandarte: o negro e o dourado. Não por um trono, mas porque não havia mais ninguém. Assim nasce Mortis Aurea, um império feito de gente que não tinha para onde ir.</p>
          <div class="livro__acoes">
            <a href="#" class="btn-ouro" id="link-amazon-2">Levar este mundo comigo</a>
          </div>
        </div>
      </article>

      <article class="livro livro--futuro revelar">
        <div class="livro__capa"><img src="assets/img/capa-2.jpg" alt="Capa de Crônicas do Negro e do Dourado II"></div>
        <div class="livro__info">
          <p class="livro__volume">Volume II · Em construção</p>
          <h3>O Peso da Eternidade,<br>a Coroa Entre Tempestades</h3>
          <p class="livro__sinopse">A paz ainda permanece entre as fronteiras. Mas já não tem a mesma firmeza de antes. Enquanto o Norte reúne forças sob uma vontade própria, algo antigo desperta sob as pedras — e, muito ao sul, duas vozes aguardam sob a coroa.</p>
          <p class="livro__aviso">Os portões fecham ao meio-dia. Para todos.</p>
          <div class="livro__acoes">
            <a href="#porto" class="btn-ouro">Aguardar às portas</a>
          </div>
        </div>
      </article>
    </div>
  </section>

  <!-- O CORAÇÃO DE PEDRA -->
  <section id="coracao" class="secao secao--pedra">
    <h2 class="secao__titulo revelar">O Coração de Pedra</h2>
    <p class="secao__intro revelar">As pedras guardam aquilo que os homens tentam esquecer.</p>
    <div class="lore" id="lore"></div>
  </section>

  <!-- ESTANDARTES -->
  <section id="estandartes" class="secao">
    <h2 class="secao__titulo revelar">Os Estandartes</h2>
    <p class="secao__intro revelar">Quem carrega o peso — e quem o deseja.</p>
    <div class="personagens" id="personagens"></div>
  </section>

  <!-- CÂNTICOS -->
  <section id="cantos" class="secao secao--pedra">
    <h2 class="secao__titulo revelar">Os Cânticos</h2>
    <div class="canto revelar">
      <blockquote>
        <p>"Das pedras nuas erguemos destino,<br>do pó fizemos muralha e lar.</p>
        <p>Nenhuma coroa caiu do céu —<br>foi braço e suor que nos fez reinar.</p>
        <p>Da sombra nasce o Império,<br>do suor nasce a nação."</p>
      </blockquote>
      <cite>— Hino Imperial de Mortis Aurea</cite>
    </div>
  </section>

  <!-- O PORTO -->
  <section id="porto" class="secao">
    <h2 class="secao__titulo revelar">O Porto</h2>
    <p class="secao__intro revelar">Há um preço para chegar tarde. Os Corvos recebem primeiro aquilo que não chega aos registros.</p>
    <form id="form-corvos" class="corvos revelar" novalidate>
      <input type="email" id="email-corvo" placeholder="Seu endereço — como um despacho ao palácio" required aria-label="Seu e-mail">
      <button type="submit" class="btn-ouro">Juntar-me aos Corvos</button>
      <p class="corvos__nota" id="corvos-msg" role="status"></p>
    </form>
  </section>

</main>

<footer class="rodape">
  <p class="rodape__lema">Mortis Aurea · Ex Tenebris, Aeternitas</p>
  <p>© <span id="ano"></span> Caio Almeida — O Universo de Aethrion</p>
  <a href="#" id="revisitar" class="rodape__link">Revisitar o limiar</a>
</footer>

<!-- glifo reutilizável -->
<svg width="0" height="0" style="position:absolute">
  <symbol id="glifo-mini" viewBox="0 0 120 120">
    <g fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round">
      <circle cx="60" cy="60" r="46"/>
      <path d="M60 78 V50"/>
      <path d="M60 56 C54 50 50 48 46 42"/><path d="M60 56 C66 50 70 48 74 42"/>
      <path d="M60 78 C54 84 50 87 46 93"/><path d="M60 78 C66 84 70 87 74 93"/>
      <path d="M53 36 L55 29 L58 34 L60 26 L62 34 L65 29 L67 36"/>
    </g>
  </symbol>
</svg>

<script src="js/audio.js"></script>
<script src="js/portal.js"></script>
<script src="js/main.js"></script>
</body>
</html>
```

---

## SEÇÃO 3 — CRIAR `css/aethrion.css`

Crie o arquivo `css/aethrion.css` com o conteúdo abaixo:

```css
/* ═══ DESIGN SYSTEM — AETHRION ═══ */
:root{
  --obsidiana:#07080b; --pedra:#0f1116; --pedra-2:#181b22;
  --ouro:#c9a24b; --ouro-claro:#f2d488; --ouro-escuro:#8a6a26;
  --prata:#c4c8d0; --prata-fria:#9aa0ac; --bordo:#6e1420;
  --serif:'EB Garamond',Georgia,serif; --marca:'Cinzel',serif;
  --grad-ouro:linear-gradient(180deg,#f2d488,#c9a24b 55%,#8a6a26);
}
*{margin:0;padding:0;box-sizing:border-box}
html{scroll-behavior:smooth}
body{background:var(--obsidiana);color:var(--prata);font-family:var(--serif);
  font-size:1.05rem;line-height:1.75;overflow-x:hidden}
img{max-width:100%;display:block}
a{color:inherit;text-decoration:none}
h1,h2,h3,.btn-ouro,.btn-fantasma,.eyebrow,.topo,.selo__convite{font-family:var(--marca)}

/* grão de filme sobre tudo */
.grao-global::after{content:"";position:fixed;inset:0;pointer-events:none;z-index:9999;opacity:.05;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}

/* ═══ BOTÕES ═══ */
.btn-ouro,.btn-fantasma{display:inline-block;padding:15px 38px;font-size:.78rem;
  letter-spacing:.3em;text-transform:uppercase;cursor:pointer;border-radius:2px;
  transition:all .5s cubic-bezier(.2,.8,.2,1)}
.btn-ouro{color:var(--ouro-claro);background:transparent;border:1px solid var(--ouro)}
.btn-ouro:hover{background:rgba(201,162,75,.12);box-shadow:0 0 34px rgba(201,162,75,.3);
  letter-spacing:.36em;text-shadow:0 0 12px rgba(242,212,136,.6)}
.btn-fantasma{color:var(--prata);border:1px solid #333845}
.btn-fantasma:hover{border-color:var(--prata);color:#fff}

/* ═══ O LIMIAR ═══ */
#limiar{position:fixed;inset:0;z-index:1000;background:var(--obsidiana);
  display:flex;align-items:center;justify-content:center;transition:opacity 1.6s ease}
#limiar.cruzou{opacity:0;pointer-events:none}
.limiar__grao{position:absolute;inset:0;pointer-events:none;opacity:.07;
  background-image:url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}

.limiar__selo{text-align:center;animation:surgir 2s ease both}
.selo{width:150px;height:150px;margin-bottom:30px;filter:drop-shadow(0 0 22px rgba(201,162,75,.35));
  animation:respirar 4.5s ease-in-out infinite}
.selo__convite{color:#6a6f7a;font-style:italic;margin-bottom:26px;letter-spacing:.05em}
.selo__pular{display:block;margin:22px auto 0;background:none;border:none;color:#4a4e57;
  font-size:.72rem;letter-spacing:.2em;text-transform:uppercase;cursor:pointer;font-family:var(--marca)}
.selo__pular:hover{color:var(--prata)}

/* a travessia */
.limiar__palco{position:absolute;inset:0;overflow:hidden}
.fase{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;
  transform:scale(1.04);transition:opacity 1.4s ease,transform .1s linear;
  -webkit-mask-image:radial-gradient(circle at 50% 50%,#000 42%,transparent 74%);
          mask-image:radial-gradient(circle at 50% 50%,#000 42%,transparent 74%);
  filter:contrast(1.08) saturate(1.15)}
.fase.ativa{opacity:1;animation:deriva 3.2s ease-out forwards}
.limiar__palco.tremer{animation:tremer .5s ease-in-out 4}
.palco__flash{position:absolute;inset:0;background:radial-gradient(circle,#fff4c2,#c9a24b 60%,transparent);
  opacity:0;pointer-events:none}
.palco__flash.piscar{animation:piscar .9s ease}

.limiar__chegada{text-align:center;animation:surgir 2.4s ease both}
.chegada__mundo{letter-spacing:.7em;text-transform:uppercase;color:#5c6068;font-size:.8rem;
  font-family:var(--marca);margin-bottom:14px}
.chegada__titulo{font-size:clamp(1.6rem,4.5vw,3rem);letter-spacing:.12em;font-weight:500;line-height:1.4}
.t-negro{color:var(--prata)} .t-dourado{background:var(--grad-ouro);-webkit-background-clip:text;
  background-clip:text;-webkit-text-fill-color:transparent}
.chegada__lema{font-style:italic;color:#7d818a;margin:20px 0 40px}

@keyframes respirar{0%,100%{transform:scale(1);filter:drop-shadow(0 0 18px rgba(201,162,75,.2))}
  50%{transform:scale(1.03);filter:drop-shadow(0 0 40px rgba(201,162,75,.5))}}
@keyframes surgir{from{opacity:0;transform:translateY(24px);filter:blur(8px)}to{opacity:1;transform:none;filter:blur(0)}}
@keyframes deriva{from{transform:scale(1.02)}to{transform:scale(1.16)}}
@keyframes piscar{0%{opacity:0}25%{opacity:.9}100%{opacity:0}}
@keyframes tremer{0%,100%{transform:translate(0)}25%{transform:translate(-6px,3px)}
  50%{transform:translate(5px,-4px)}75%{transform:translate(-3px,5px)}}

/* ═══ TOPO ═══ */
.topo{position:fixed;top:0;left:0;right:0;z-index:900;display:flex;justify-content:space-between;
  align-items:center;padding:18px 40px;background:linear-gradient(180deg,rgba(7,8,11,.92),transparent);
  transition:opacity .6s}
.topo__marca{display:flex;align-items:center;gap:10px;font-size:.8rem;letter-spacing:.35em;
  text-transform:uppercase;color:var(--ouro-claro)}
.topo__marca svg{width:22px;height:22px;color:var(--ouro)}
.topo nav{display:flex;gap:28px}
.topo nav a{font-family:var(--marca);font-size:.68rem;letter-spacing:.22em;text-transform:uppercase;
  color:#7d818a;transition:color .4s,text-shadow .4s}
.topo nav a:hover{color:var(--ouro-claro);text-shadow:0 0 14px rgba(201,162,75,.5)}

/* botão de som */
.btn-som{position:fixed;bottom:26px;right:26px;z-index:950;width:46px;height:46px;border-radius:50%;
  background:rgba(15,17,22,.85);border:1px solid #333845;color:#5c6068;font-size:1.1rem;cursor:pointer;
  transition:all .4s}
.btn-som.ativo{color:var(--ouro-claro);border-color:var(--ouro);box-shadow:0 0 20px rgba(201,162,75,.35);
  animation:respirar 4.5s ease-in-out infinite}

/* ═══ SEÇÕES ═══ */
main{opacity:0;transition:opacity 1.8s ease .4s}
main.visivel{opacity:1}
section{padding:110px 40px;max-width:1180px;margin:0 auto}
.secao__titulo{font-size:clamp(1.4rem,3vw,2.1rem);letter-spacing:.28em;text-transform:uppercase;
  background:var(--grad-ouro);-webkit-background-clip:text;background-clip:text;
  -webkit-text-fill-color:transparent;margin-bottom:10px}
.secao__intro{color:#7d818a;font-style:italic;margin-bottom:56px;font-size:1.15rem}
.secao--pedra{background:linear-gradient(180deg,transparent,var(--pedra) 18%,var(--pedra) 82%,transparent);
  max-width:none}
.secao--pedra>*{max-width:1180px;margin-left:auto;margin-right:auto}

/* CAPITAL */
.capital{min-height:92vh;display:flex;align-items:center;position:relative;padding-top:140px}
.capital h1{font-size:clamp(2.2rem,6vw,4.4rem);font-weight:600;letter-spacing:.06em;line-height:1.25;
  color:var(--prata)}
.capital h1 em{font-style:normal;background:var(--grad-ouro);-webkit-background-clip:text;
  background-clip:text;-webkit-text-fill-color:transparent}
.eyebrow{font-size:.72rem;letter-spacing:.5em;text-transform:uppercase;color:var(--ouro);margin-bottom:22px}
.capital__sub{max-width:560px;margin:26px 0 44px;color:#9aa0ac;font-size:1.15rem}
.capital__acoes{display:flex;gap:18px;flex-wrap:wrap}
.capital__bandeira{position:absolute;right:-60px;top:0;bottom:0;width:46%;pointer-events:none;opacity:.5;
  background:repeating-linear-gradient(115deg,transparent 0 46px,rgba(201,162,75,.05) 46px 48px);
  -webkit-mask-image:linear-gradient(90deg,transparent,#000);mask-image:linear-gradient(90deg,transparent,#000)}

/* LIVROS */
.livros{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:44px}
.livro{background:var(--pedra);border:1px solid #23262d;border-radius:6px;overflow:hidden;
  display:flex;flex-direction:column;transition:transform .6s,box-shadow .6s,border-color .6s}
.livro:hover{transform:translateY(-6px);border-color:rgba(201,162,75,.4);
  box-shadow:0 24px 60px rgba(0,0,0,.55),0 0 30px rgba(201,162,75,.08)}
.livro__capa img{width:100%;aspect-ratio:3/4;object-fit:cover}
.livro__info{padding:30px;display:flex;flex-direction:column;gap:16px;flex:1}
.livro__volume{font-family:var(--marca);font-size:.68rem;letter-spacing:.3em;text-transform:uppercase;color:var(--ouro)}
.livro--futuro .livro__volume{color:var(--prata-fria)}
.livro h3{font-size:1.25rem;letter-spacing:.05em;line-height:1.5;color:#e8eaee}
.livro__sinopse{color:#9aa0ac;font-size:1rem;flex:1}
.livro__aviso{font-style:italic;color:var(--bordo);filter:brightness(1.6);font-size:.95rem}
.livro__acoes{margin-top:8px}

/* LORE */
.lore{display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:22px}
.lore__card{padding:28px;border:1px solid #23262d;border-radius:4px;background:rgba(7,8,11,.55);
  transition:border-color .5s,transform .5s}
.lore__card:hover{border-color:rgba(201,162,75,.35);transform:translateY(-4px)}
.lore__card h3{font-size:.85rem;letter-spacing:.25em;text-transform:uppercase;color:var(--ouro-claro);margin-bottom:12px}
.lore__card p{color:#8b8f98;font-size:.98rem;font-style:italic}

/* PERSONAGENS */
.personagens{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:20px}
.personagem{padding:24px;border-left:2px solid var(--ouro-escuro);background:linear-gradient(90deg,rgba(201,162,75,.05),transparent);
  transition:border-color .5s}
.personagem:hover{border-left-color:var(--ouro-claro)}
.personagem h3{font-size:1rem;letter-spacing:.12em;color:#e8eaee;margin-bottom:8px}
.personagem p{color:#8b8f98;font-size:.95rem;font-style:italic}

/* CÂNTICO */
.canto{text-align:center;padding:20px 0}
.canto blockquote p{font-size:1.35rem;color:var(--prata);margin-bottom:18px;font-style:italic}
.canto cite{display:block;margin-top:26px;font-family:var(--marca);font-size:.7rem;letter-spacing:.3em;
  text-transform:uppercase;color:var(--ouro);font-style:normal}

/* CORVOS */
.corvos{display:flex;gap:14px;flex-wrap:wrap;align-items:stretch}
.corvos input{flex:1;min-width:260px;background:var(--pedra);border:1px solid #333845;border-radius:2px;
  padding:15px 20px;color:var(--prata);font-family:var(--serif);font-size:1rem}
.corvos input:focus{outline:none;border-color:var(--ouro);box-shadow:0 0 18px rgba(201,162,75,.2)}
.corvos__nota{width:100%;font-style:italic;color:#7d818a;min-height:1.4em}
.corvos__nota.ok{color:var(--ouro-claro)}

/* RODAPÉ */
.rodape{text-align:center;padding:70px 40px;border-top:1px solid #1c1f26}
.rodape__lema{font-family:var(--marca);letter-spacing:.3em;font-size:.75rem;text-transform:uppercase;
  color:var(--ouro);margin-bottom:14px}
.rodape p{color:#5c6068;font-size:.9rem}
.rodape__link{display:inline-block;margin-top:16px;color:#4a4e57;font-size:.75rem;letter-spacing:.2em;
  text-transform:uppercase;font-family:var(--marca)}
.rodape__link:hover{color:var(--prata)}

/* REVELAÇÃO AO SCROLL */
.revelar{opacity:0;transform:translateY(30px);transition:opacity 1s ease,transform 1s ease}
.revelar.visivel{opacity:1;transform:none}

@media (max-width:760px){
  .topo nav{display:none}
  section{padding:80px 22px}
  .capital{padding-top:120px}
}
@media (prefers-reduced-motion:reduce){
  *{animation:none!important;transition:none!important}
  .revelar{opacity:1;transform:none}
}
```

---

## SEÇÃO 4 — CRIAR `js/audio.js`

Crie o arquivo `js/audio.js` com o conteúdo abaixo:

```js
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
```

---

## SEÇÃO 5 — CRIAR `js/portal.js`

Crie o arquivo `js/portal.js` com o conteúdo abaixo:

```js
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
```

---

## SEÇÃO 6 — CRIAR `js/main.js`

Crie o arquivo `js/main.js` com o conteúdo abaixo:

```js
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
```

---

## SEÇÃO 7 — CRIAR `assets/favicon.svg`

Crie o arquivo `assets/favicon.svg` com o conteúdo abaixo:

```svg
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120">
  <rect width="120" height="120" fill="#07080b"/>
  <g fill="none" stroke="#c9a24b" stroke-width="3" stroke-linecap="round">
    <circle cx="60" cy="60" r="44"/>
    <path d="M60 80V52"/><path d="M60 58C54 52 50 50 46 44"/><path d="M60 58C66 52 70 48 74 42"/>
    <path d="M60 80C54 86 50 89 46 95"/><path d="M60 78C66 84 70 87 74 95"/>
    <path d="M53 38L55 31L58 36L60 28L62 36L65 31L67 38"/>
  </g>
</svg>
```

---

## SEÇÃO 8 — CRIAR `README.md`

Crie o arquivo `README.md` na raiz com o conteúdo abaixo:

```markdown
# Aethrion — O Portal para Crônicas do Negro e do Dourado

Site oficial do universo de **Aethrion**, de Caio Almeida.

> Quando Arkhavel caiu, o mundo aprendeu a temer a magia.

## 🚀 Deploy (GitHub Pages)

1. Vá em **Settings → Pages** do repositório.
2. Em **Build and deployment → Source**, escolha **Deploy from a branch**.
3. Branch: `main` / Pasta: `/ (root)`.
4. Salve. Em ~1 minuto o site estará em:
   `https://caiolopesdalmeida-cyber.github.io/new-aethrion-universo/`

## 📁 Estrutura

```
/
├── index.html          (portal + home)
├── css/aethrion.css    (design system artesanal)
├── js/                 (audio, portal, main)
├── assets/
│   ├── favicon.svg
│   └── img/            (usuário fornece)
└── README.md
```

## 🖼 Assets que o autor deve fornecer

Coloque em `assets/img/`:

- `portal-1.png` — fissura (fase 1 da travessia)
- `portal-2.png` — ruptura (fase 2)
- `portal-3.png` — Arkhavel em glória (fase 3)
- `portal-4.png` — o colapso (fase 4)
- `capa-1.jpg` — capa do Livro I
- `capa-2.jpg` — capa do Livro II

As 4 imagens do portal têm fundo branco → o CSS aplica máscara radial automática para dissolver as bordas no negro.

## 🔧 Ajustes obrigatórios antes do deploy

1. **Link da Amazon** — substitua os `href="#"` marcados com `id="link-amazon"` e `id="link-amazon-2"` pelo link real do Livro I.
2. **Lista de Corvos** — quando criar a conta no Kit (ConvertKit), substitua o `TODO` em `js/main.js` pelo endpoint do formulário.

## 🎨 Stack

- HTML + CSS + JS puro (sem build)
- Google Fonts: Cinzel + EB Garamond
- Som procedural via Web Audio API (zero arquivos de áudio)
- GitHub Pages (estático)

## 📜 Lema

*Mortis Aurea · Ex Tenebris, Aeternitas*
```

---

## SEÇÃO 9 — ⚠️ PAUSA OBRIGATÓRIA PARA CONFIRMAÇÃO DO USUÁRIO

**PARE AQUI. NÃO PROSSIGA.**

Você (Code Qwen) acabou de criar toda a estrutura de pastas e arquivos do projeto.
Agora o usuário precisa subir as 6 imagens para a pasta `assets/img/`:

- `portal-1.png`
- `portal-2.png`
- `portal-3.png`
- `portal-4.png`
- `capa-1.jpg`
- `capa-2.jpg`

**Aguarde o usuário confirmar que subiu as imagens antes de prosseguir.**
Não execute nenhuma outra tarefa até receber essa confirmação.

Quando o usuário confirmar, execute a Seção 10 (Checklist Final).

---

## SEÇÃO 10 — CHECKLIST FINAL (executar APÓS confirmação do usuário)

- [ ] Todos os 7 arquivos foram criados com os nomes exatos.
- [ ] As 6 imagens estão em `assets/img/` com os nomes corretos.
- [ ] GitHub Pages ativado (Settings → Pages → main/root).
- [ ] Testar a URL: o portal deve abrir com o selo pulsante.
- [ ] Clicar "Tocar o Selo" → as 4 imagens devem aparecer em sequência.
- [ ] Clicar "Cruzar o limiar" → a home deve aparecer.
- [ ] Botão ◈ no canto inferior direito liga/desliga o som.
- [ ] Rolar a página revela as seções com animação suave.
- [ ] Formulário dos Corvos valida e-mail e mostra mensagem de sucesso.

---

## SEÇÃO 11 — ROADMAP PÓS-V1 (não executar agora)

- [ ] `livro-1.html` — página dedicada ao Livro I com trecho.
- [ ] `livro-2.html` — pré-venda + lista de espera ("O Intervalo Entre as Tempestades").
- [ ] `coracao.html`, `estandartes.html`, `cantos.html` — páginas internas.
- [ ] OG images por página (1200×630).
- [ ] Micro-interações (veios dourados pulsando em hover).
- [ ] Divisores de seção com rosa e lírio (SVG sutil).
- [ ] Transições entre páginas (fade dourado).
- [ ] Performance: total < 200KB de JS/CSS.

---

*Documento gerado para o Code Qwen executar. Última atualização: v1.0.*
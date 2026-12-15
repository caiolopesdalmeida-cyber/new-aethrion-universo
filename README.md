# Aethrion — Crônicas do Negro e do Dourado

Portal narrativo oficial do universo literário Aethrion, criado por Caio Almeida.

> Quando Arkhavel caiu, o mundo aprendeu a temer a magia.

## Estrutura

```
/
├── index.html              # Portal de entrada + A Capital
├── livro-1.html            # O Trono — Livro I
├── coracao.html            # O Coração de Pedra — registros do mundo
├── estandartes.html        # Personagens
├── cantos.html             # Cânticos
├── porto.html              # Lista de espera dos Corvos
├── css/aethrion.css        # Design system responsivo compartilhado
├── js/audio.js             # Áudio procedural via Web Audio API
├── js/portal.js            # Travessia em quatro atos
├── js/main.js              # Interações e renderização
├── js/data.js              # Conteúdo estruturado
└── assets/img/             # Quatro fases, capa I e capa II (arquivo futuro)
```

## Tecnologias

HTML, CSS e JavaScript puros; Web Audio API; IntersectionObserver; Google Fonts (Cinzel e EB Garamond). Sem framework, build, Node ou dependências npm. Publicação direta por GitHub Pages em `main / (root)`.

## Páginas

- `index.html`: portal e A Capital.
- `livro-1.html`: exclusivamente o primeiro volume. Amazon: https://www.amazon.com.br/dp/B0HV6X9HLR
- `coracao.html`: verbetes e lugares de Aethrion.
- `estandartes.html`: personagens.
- `cantos.html`: cânticos em acordeões.
- `porto.html`: formulário dos Corvos (endpoint externo ainda não conectado).

## Cânone e pendências

O conteúdo de `js/data.js` foi estruturado somente com os textos e fragmentos presentes no briefing v2.0. Não foram inventadas letras completas, trechos do Capítulo IV, epítetos ou citações para preencher lacunas. Os registros incompletos estão identificados como pendentes de conferência no manuscrito.

## Áudio e acessibilidade

O som é gerado localmente por Web Audio API. O áudio da abertura é interrompido ao encerrar a sequência e não fica tocando por trás do conteúdo. O botão ◈ controla o ambiente; a experiência respeita `prefers-reduced-motion`. A navegação móvel usa botão expansível acessível.

## Imagens

- `assets/img/portal-1.png` a `portal-4.png`: sequência do limiar.
- `assets/img/capa-1.png`: Livro I.
- `assets/img/capa-2.png`: mantida no repositório exclusivamente para uso futuro; não é exibida em páginas públicas.

As imagens enviadas foram mantidas em PNG, sem renomear extensões artificialmente.

## TODOs

1. Ligar o formulário do Porto a um endpoint seguro do Kit / ConvertKit. Até lá, o formulário não simula uma inscrição realizada.
2. Inserir letras completas dos cinco cânticos diretamente dos textos canônicos.
3. Inserir o trecho integral do Capítulo IV, muralha e cântico popular.
4. Conferir e completar epítetos/citações dos personagens e verbetes ainda pendentes.
5. Confirmar a implantação do GitHub Pages e testar os arquivos pelo domínio publicado.

## Lema

**Mortis Aurea · Ex Tenebris, Aeternitas**

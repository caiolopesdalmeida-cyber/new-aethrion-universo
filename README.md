# Aethrion — Portal oficial de Crônicas do Negro e do Dourado

Site oficial do universo de **Aethrion**, criado por Caio Almeida.

> Quando Arkhavel caiu, o mundo aprendeu a temer a magia.

## Visão geral

Experiência narrativa em página única, com portal de entrada animado, trilha ambiente sintetizada, apresentação dos volumes, conteúdo de universo, personagens, cântico imperial e área de contato dos Corvos.

## Acessar o site

Quando o GitHub Pages estiver publicado, o endereço será:

https://caiolopesdalmeida-cyber.github.io/new-aethrion-universo/

## Tecnologias

- HTML5 semântico
- CSS3 responsivo e animações
- JavaScript puro (sem framework, build ou dependências npm)
- Web Audio API para áudio ambiente gerado no navegador
- Google Fonts: Cinzel e EB Garamond
- Hospedagem estática pelo GitHub Pages

## Estrutura do repositório

```text
/
├── index.html
├── README.md
├── SETUP_AETHRION.md
├── .nojekyll
├── assets/
│   ├── favicon.svg
│   └── img/
│       ├── portal-1.png
│       ├── portal-2.png
│       ├── portal-3.png
│       ├── portal-4.png
│       ├── capa-1.png
│       └── capa-2.png
├── css/
│   └── aethrion.css
└── js/
    ├── audio.js
    ├── portal.js
    └── main.js
```

## Imagens

Todas as imagens do projeto ficam em `assets/img/`. Os nomes são sensíveis a maiúsculas/minúsculas e devem ser mantidos exatamente como listados na estrutura.

- `portal-1.png` a `portal-4.png`: quadros sequenciais da travessia.
- `capa-1.png`: capa do Livro I.
- `capa-2.png`: capa do Livro II.

As capas foram mantidas em PNG, conforme os arquivos efetivamente enviados ao repositório. Não basta alterar a extensão de um arquivo para convertê-lo para outro formato.

## Publicação pelo GitHub Pages

1. Abra **Settings → Pages** no repositório.
2. Em **Build and deployment**, escolha **Deploy from a branch**.
3. Selecione a branch `main` e a pasta `/ (root)`.
4. Salve e aguarde a conclusão da publicação.
5. Confira o endereço indicado pelo próprio GitHub em Settings → Pages.

O arquivo `.nojekyll` informa ao GitHub Pages que o conteúdo deve ser servido como site estático sem processamento Jekyll.

## Funcionalidades

### Portal de entrada
- Selo interativo com opção de pular a animação.
- Sequência de quatro imagens.
- Travessia e chegada ao conteúdo principal.
- A escolha de já ter cruzado é mantida na sessão do navegador.

### Áudio
- Som ambiente sintetizado localmente pelo navegador.
- Não utiliza arquivos de áudio externos.
- O áudio só começa após interação do visitante, conforme as restrições dos navegadores.

### Conteúdo
- Apresentação dos Livros I e II.
- Cartões de lore e personagens gerados a partir dos dados em `js/main.js`.
- Animações de revelação durante a rolagem.

### Livro I
Os dois botões de compra direcionam para a página oficial do livro na Amazon:
https://www.amazon.com.br/dp/B0HV6X9HLR

### Os Corvos
O formulário, neste momento, apenas valida o formato do e-mail no navegador e informa que a integração ainda não está ativa. **Nenhum endereço é enviado ou armazenado.** Para habilitar inscrições reais, será necessário conectar um provedor de mailing (por exemplo, Kit) e configurar um endpoint seguro ou formulário hospedado.

## Manutenção

- Atualize textos e dados do universo em `js/main.js` e `index.html`.
- Ajuste identidade visual, layout e responsividade em `css/aethrion.css`.
- Ajuste a sequência de entrada em `js/portal.js`.
- Ajuste áudio ambiente em `js/audio.js`.
- Mantenha as imagens em `assets/img/` e preserve os nomes usados no HTML.
- Não coloque chaves de API, tokens, senhas ou segredos em arquivos publicados neste repositório.

## Verificações antes de considerar a publicação concluída

- [ ] GitHub Pages habilitado em `main / root`.
- [ ] Site abre no endereço publicado.
- [ ] As quatro imagens do portal carregam na ordem correta.
- [ ] As duas capas aparecem sem erro.
- [ ] Os dois botões do Livro I abrem a página correta da Amazon.
- [ ] O selo, o botão de pular e a travessia funcionam.
- [ ] O áudio liga e desliga após interação.
- [ ] Conteúdo e animações funcionam em celular e desktop.
- [ ] Formulário dos Corvos permanece identificado como não integrado até a configuração do serviço de mailing.

## Lema

*Mortis Aurea · Ex Tenebris, Aeternitas*

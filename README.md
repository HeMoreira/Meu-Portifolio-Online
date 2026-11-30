# Meu Portfólio Online

Portfólio profissional: uma página inicial e **quatro currículos** especializados, cada um com a sua cor, a sua seleção de competências, projetos e certificações. Feito com HTML5, CSS3 e JavaScript puro: **sem frameworks, sem build, sem dependências e sem requisições a fontes externas** (a fonte pixel é local; os vídeos são links do YouTube).

> Para entender como o código está organizado e como as peças se conectam, leia o [`ARQUITETURA.md`](ARQUITETURA.md).

## O que o site tem

### Página inicial (`index.html`)

- **Apresentação** com texto e uma foto. A foto é a porta de entrada de um easter egg (veja [Modo secreto](#modo-secreto-easter-egg)).
- **Uma seção para cada currículo** (Técnico de Informática, Front-End, Engenharia de IA e Desenvolvimento de Sistemas), com texto, uma mídia 16:9 de movimento sutil e um botão para a página do currículo. As mídias alternam entre esquerda e direita.
- Menu com *Apresentação* e *Currículos*, e botão de tema.

### Currículos

| Página | Identidade de cor |
|---|---|
| `suporte-de-ti.html` | turquesa |
| `desenvolvedor-frontend.html` | magenta |
| `domador-de-ias.html` (Engenharia de IA) | ciano |
| `desenvolvedor-versatil.html` (Desenvolvimento de Sistemas) | laranja |

A página inicial usa azul. Todas as páginas têm as mesmas quatro seções:

- **Sobre** — foto, nome, função, parágrafos e botões de contato (e-mail, LinkedIn, GitHub). Contato não informado vira botão desabilitado, nunca um link falso.
- **Competências** — cards com imagem, título e "ver detalhes"; ao clicar, o card vira e mostra a descrição. Competências são ocultadas para não ocupar espaço demais com opção "Ver mais competências" para revelar mais opções.
- **Projetos e Experiência** — uma **linha do tempo por ano** (o ano ativo fica no centro, com o dobro do tamanho) sobre um **carrossel** com os itens do ano. Cada card mostra título, descrição, repositório, quatro métricas em barras e, quando existir, um vídeo do YouTube que pode ser ampliado sobre o card (telas largas). O botão "Ver detalhes" abre um modal com resumo, tecnologias e etapas.
  - 2 ou mais itens no ano: carrossel infinito (botões, pontos e clique nos cards laterais); 1 item: card único; nenhum: estado vazio.
  - Todos os cards do ano têm a altura do maior. Em celulares só o card central aparece.
  - Links como `página.html#projeto-meu-projeto` abrem o ano certo e rolam até o card.
- **Certificações** — cards com a imagem inteira do certificado e um modal com organização, carga horária, datas, código e link de verificação da credencial.

### Recursos em todas as páginas

- **Tema claro/escuro**: segue o sistema na primeira visita, depois lembra a escolha (entre páginas e abas). Sem "piscada" de tema errado ao carregar.
- **Identidade de cor por currículo** com contraste WCAG validado automaticamente (texto sobre cor de destaque e cor de destaque sobre os fundos, ≥ 4,5:1, nos dois temas).
- **Responsivo** (sem rolagem horizontal a partir de 360 px) e com menu mobile.
- **Acessibilidade**: HTML semântico, link "Pular para o conteúdo", foco visível, seção atual marcada no menu, modal em `<dialog>` nativo, roadmap como abas navegáveis por teclado, carrossel com região `aria-live` e respeito a `prefers-reduced-motion`.
- **Segurança de conteúdo**: os dados nunca viram HTML (não há `innerHTML` com conteúdo), links externos abrem com `rel="noopener noreferrer"` e só `http(s)`/`mailto:` são aceitos nos dados.

### Modo secreto (easter egg)

Disponível na página inicial em telas **acima de 1024 px**. O jogo só é baixado quando é ativado.

1. Clique (ou Enter/Espaço) na foto da apresentação: as quatro setas aparecem.
2. Clique nas setas na ordem **↑ ↑ ↓ ↓ ← → ← →**. Um erro zera a sequência.
3. Digite o código de duas letras no campo "Faça!" (`Esc` volta às setas).
4. A tela pulsa na cor do site e a página vira um jogo de plataforma em pixel art: **as mídias viram plataformas**.

No jogo:

- **Mover:** `←` `→` ou `A` `D` · **Pular:** `↑`, `W` ou `Espaço` (salto duplo no ar) · **Começar:** `Enter` ou `Espaço`.
- Pousar em uma plataforma coleta o orbe dela (4 no total). Dois inimigos aparecem nas laterais e disparam feixes: são 3 vidas.
- Chegar à luz sobre o **rodapé** encerra a partida. O modal mostra vidas, pontos e tempo, com "Jogar novamente" e "Retornar à página inicial".
- **Sair:** botão "Sair" ou `Esc`, a qualquer momento. Encolher a janela para 1024 px ou menos também desfaz tudo.
- Durante o jogo os links da página ficam travados.

### Guia de componentes (`/styleguide/`)

Página interna com dados de exemplo que exibe todos os estados dos componentes (0, 1, 2, 3, 4 e 6 itens no carrossel, certificações com e sem detalhes etc.) e permite trocar a identidade de cor ao vivo. É usada pelos testes e pode ser removida na publicação.

## Como rodar o site

Os módulos JavaScript exigem um servidor HTTP (abrir o arquivo com duplo clique não funciona). Na raiz do projeto:

```bash
python3 -m http.server 8000     # depois abra http://localhost:8000/
# ou: npm start
# ou: npx serve .
```

Para publicar basta enviar a pasta (por exemplo, GitHub Pages). Os caminhos são resolvidos a partir dos próprios arquivos, então funciona em subcaminhos como `usuario.github.io/repositorio/`.

## Como editar o conteúdo

Todo o conteúdo está em `assets/data/`. Os textos e imagens não ficam nos componentes.

| Quero alterar… | Arquivo |
|---|---|
| Nome, foto, e-mail, LinkedIn, GitHub (`href: null` = indisponível) | `assets/data/perfil.js` |
| Texto da home e as áreas de cada currículo | `assets/data/inicio.js` |
| Um projeto ou experiência (título, descrição, métricas, vídeo, detalhes) | `assets/data/projetos.js` (catálogo) |
| Uma certificação | `assets/data/certificacoes.js` (catálogo) |
| Uma competência | `assets/data/competencias.js` (catálogo) |
| Quais itens aparecem em um currículo, em que ordem e em que ano | `assets/data/curriculos/{slug}.js` (só ids) |
| `<title>`, descrição e meta tags de compartilhamento |  `og:url`, `og:image`, JSON-LD, `robots.txt` e `sitemap.xml` |
| Cores de um currículo | `assets/css/accents.css` |

Regras importantes:

- **Cada item é escrito uma única vez** no catálogo; os currículos só citam o **id**. Para um texto diferente em outro currículo, crie outro item com id próprio.
- **Imagens por categoria**, em `assets/images/{perfil,competencias,projetos,certificacoes,inicio,exibicao_anos,site,game}/`; nos dados escreva só o caminho dentro da categoria (`"projetos/foto.webp"`). Nunca copie o mesmo arquivo para várias pastas.
- **Vídeos de projetos** são links do YouTube (`https://youtu.be/ID`). Vídeos da home ficam em `assets/videos/inicio/`.
- O ano inicial do roadmap é sempre o último da lista. Para estender a linha do tempo, ajuste `ANOS_PADRAO` em `projetos.js` (ou passe `{ de, ate }` ao `criarAnos` do currículo).
- Os campos de cada tipo de item estão documentados no topo de cada catálogo; `assets/data/curriculos/exemplo.js` mostra todos em uso.

### Conteúdo pendente

Alguns itens do catálogo ainda têm links de vídeo `COLE_O_ID…` e algumas competências apontam para ids que não existem mais. O site continua funcionando (botão "Indisponível"), e os testes listam tudo isso como **aviso** (linhas `WARN`) até que seja corrigido.

## Testes

Os testes rodam em um Chromium de verdade e usam as páginas reais do site. Não há dependências no site: o Playwright existe só para os testes.

**Primeira vez** (precisa de Node 18+):

```bash
npm install
npx playwright install chromium
```

**Rodar:**

```bash
npm test                            # todos (cerca de 2 minutos)
npm test -- --grep "integridade"    # só os testes cujo nome contém o texto
npm test -- --grep "reinício"
```

A saída mostra `PASS`/`FAIL`/`WARN` por teste e termina com código diferente de zero se algo falhar (serve para CI). `WARN` é conteúdo pendente e não reprova.

**Sem Playwright:** sirva a raiz (`python3 -m http.server 8000`) e abra `http://localhost:8000/tests/` no navegador. O filtro é `?grep=texto`.

**O que é verificado:**

| Área | O que protege |
|---|---|
| Integridade | currículo sem página/dados/cor, id inexistente em currículo, imagem ou arquivo ausente, import de JS com caminho errado, CSS não importado, contraste das cores |
| Páginas | todas as páginas montam sem erro, estrutura, âncoras e links, menu mobile, scroll-spy, tema, modal, sem rolagem horizontal |
| Projetos, certificações e competências | catálogos, roadmap, carrossel, cards, modal, vídeos |
| Easter egg e modo secreto | máquina de estados, sequência, código, ativação, partida, reinício, saída e todas as saídas forçadas, sem sobrar nada na página |
| Jogo | física e colisão, feixe, teclado, trava de links e coerência de `config.js` |

Para saber onde fica cada suíte e como escrever novos testes, veja a seção "Testes" do [`ARQUITETURA.md`](ARQUITETURA.md).

## Licenças

Fonte Press Start 2P: SIL Open Font License 1.1 (`assets/fonts/PRESS-START-2P-OFL.txt`).

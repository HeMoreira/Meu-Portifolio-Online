# Arquitetura do projeto

Guia para quem vai mexer no código: o que cada arquivo faz, como os dados viram páginas e como funcionam os fluxos mais delicados (tema, projetos, easter egg e modo secreto). Para as funcionalidades vistas pelo usuário, veja o [`README.md`](README.md).

**Como manter este documento:** ele descreve responsabilidades e fluxos, não linhas de código. Só precisa mudar quando um arquivo é criado, removido ou muda de papel, ou quando um fluxo muda. Os detalhes finos (campos, números, tempos) vivem nos comentários de cabeçalho de cada arquivo e em `config.js`; não os repita aqui.

## 1. Princípios

1. **Sem build e sem dependências no site.** São módulos ES (`<script type="module">`) servidos como estão. Por isso precisa de servidor HTTP.
2. **Dados separados de componentes.** Textos, ids, anos e caminhos de imagem ficam em `assets/data/`. Componentes só desenham.
3. **Catálogo central + currículos só com ids.** Cada projeto, certificação e competência é escrito uma vez; os currículos escolhem ids e ordem.
4. **Nada de HTML vindo de dados.** Os elementos são criados com `h()` (`core.js`), que usa `textContent`/atributos. Não há `innerHTML` com conteúdo.
5. **Caminhos nunca são escritos à mão.** `assetUrl()`, `pageUrl()` e `HOME_URL` (`core.js`) resolvem a partir da localização do próprio arquivo, então o site funciona em qualquer subcaminho.
6. **Sem links fictícios.** Destino ausente vira botão desabilitado ("Indisponível"), nunca `href="#"`.
7. **O modo secreto é isolado e sob demanda.** O resto do site conhece o easter egg por uma linha (`initEasterEggs(main)` em `home-page.js`) e o jogo só é baixado quando ativado. Tudo o que o jogo cria é removido ao sair.

## 2. Mapa de arquivos

```
/
├── index.html                   home (só o casco: <head> + <body data-page="inicio">)
├── suporte-de-ti.html  desenvolvedor-frontend.html
├── domador-de-ias.html desenvolvedor-versatil.html      um casco por currículo
├── package.json                 só para rodar os testes (Playwright)
├── assets/
│   ├── css/                     main.css importa os demais, na ordem da cascata
│   │   ├── tokens.css           cores neutras, tipografia, espaçamento (claro e escuro)
│   │   ├── accents.css          as 4 cores de destaque de cada identidade (data-accent)
│   │   ├── base.css  layout.css reset/tipografia/foco · seções, header, menu, rodapé
│   │   ├── components/          um arquivo por componente (cards, roadmap, carrossel, modal,
│   │   │                        inicio, easter-egg…)
│   │   └── game/                estilos do modo secreto (carregados só quando ele ativa)
│   ├── js/
│   │   ├── theme.js             tema claro/escuro (script clássico, no <head>)
│   │   ├── config.js            SECTIONS, HOME_SECTIONS e a lista CURRICULOS
│   │   ├── core.js              h(), assetUrl(), pageUrl(), anchorId(), videoEmbed()…
│   │   ├── icons.js             ícones SVG inline
│   │   ├── page-shell.js        monta header, rodapé, skip link e scroll-spy
│   │   ├── resume-page.js       entrada de TODOS os currículos
│   │   ├── home-page.js         entrada da home
│   │   ├── components/          um módulo por componente (ver §4)
│   │   ├── easter-egg/          máquina de estados da foto + ativação do modo secreto (§6)
│   │   └── game/                o jogo (§7)
│   ├── data/
│   │   ├── perfil.js            nome, foto, contatos
│   │   ├── inicio.js            conteúdo da home
│   │   ├── projetos.js          CATÁLOGO de projetos/experiências + criarAnos()
│   │   ├── certificacoes.js     CATÁLOGO de certificações + criarCertificacoes()
│   │   ├── competencias.js      CATÁLOGO de competências + criarCompetencias()
│   │   └── curriculos/          {slug}.js por currículo (só ids) + exemplo.js (styleguide)
│   ├── images/  videos/  fonts/ mídia por categoria (nunca por página)
├── styleguide/                  página interna de componentes (usa curriculos/exemplo.js)
├── tools/                       scripts Python (Pillow) que geram os spritesheets do jogo
└── tests/                       suíte de testes no navegador (§8)
```

## 3. O slug amarra tudo

O **slug** de um currículo (`suporte-de-ti`, `desenvolvedor-frontend`, `domador-de-ias`, `desenvolvedor-versatil`) é, ao mesmo tempo:

- a página: `{slug}.html` (na raiz);
- os dados: `assets/data/curriculos/{slug}.js`;
- a cor: `<html data-accent="{slug}">` e um bloco `:root[data-accent="{slug}"]` em `accents.css`;
- um item em `CURRICULOS` (`assets/js/config.js`) e uma área em `assets/data/inicio.js`.

Os testes de integridade conferem esse vínculo para todos os slugs de `CURRICULOS`.

## 4. Fluxos principais

### 4.1 Abrir um currículo

```
{slug}.html
  ├─ <head>: main.css, theme.js (bloqueante), resume-page.js (module)
  └─ <body data-curriculo="{slug}">
resume-page.js
  1. valida o slug (/^[a-z0-9-]+$/) e faz import("../data/curriculos/{slug}.js")
  2. calcula os "destinos": âncoras que existem nesta página (projetos e certificações)
  3. monta <main> com createSobre, createSection(competências), createSection(projetos), createSection(certificações)
  4. mountPage() (page-shell.js): skip link, header, <main>, rodapé, rótulo do tema, scroll-spy, rolagem até o #hash
  5. qualquer erro → mensagem [role="alert"] na página (renderError)
```

`resume-page.js` é o único ponto de entrada dos currículos, inclusive do styleguide (`data-curriculo="exemplo"`).

### 4.2 Abrir a home

`home-page.js` lê `data/inicio.js`, monta a apresentação (com a foto do easter egg, `createEggMarkup`) e uma seção por currículo (`createAreaCurriculo`, mídia alternando de lado), chama `mountPage()` com `HOME_SECTIONS` e por fim `initEasterEggs(main)`.

### 4.3 De onde vêm os dados de um currículo

```
projetos.js        CATALOGO { id → item }          criarAnos({ ano: { itens: [ids] } }) → [{ ano, itens: [item completo] }]
certificacoes.js   CATALOGO_CERTIFICACOES          criarCertificacoes([ids]) → [certificação]
competencias.js    CATALOGO_COMPETENCIAS           criarCompetencias([ids]) → [competência]
curriculos/{slug}.js   usa as três funções acima e exporta { perfil, sobre, competencias, projetos, certificacoes }
```

Pontos de atenção:

- Um **id inexistente é ignorado** pelas funções `criar…` (com `console.warn`): o item some em silêncio. O teste de integridade lê o código-fonte do currículo para pegar isso.
- Anos fora do intervalo (`ANOS_PADRAO` ou `{ de, ate }`) também são descartados.
- Uma competência tem `relacao: { tipo, id }`. O botão do card só vira link se o destino existe **naquela página**; senão vira "Indisponível".
- Os componentes recebem objetos prontos; nenhum componente importa um catálogo.

### 4.4 Projetos e Experiência

`projetos-experiencia.js` é o orquestrador da seção:

- `roadmap.js` desenha a linha do tempo (abas `tablist`/`tab`, setas, teclado, arraste e rolagem lateral) e avisa o ano escolhido.
- Para o ano ativo, `projetos-experiencia.js` escolhe: **0 itens** → estado vazio; **1** → um `projeto.js` (card único); **2+** → `carrossel.js`.
- `carrossel.js` mantém só ±3 posições no DOM, marca cada uma com `data-o` (distância do centro), deixa `inert` o que não está no centro e mede uma "régua" invisível com cópias dos cards para definir `--card-h` (altura igual para todos).
- `projeto.js` monta o card (mídia imagem ou iframe do YouTube via `videoEmbed()`, métricas, botões) e os blocos do modal.
- O ano inicial é o último da lista, ou o do item citado em `#projeto-{id}` (`localizar()`); links internos trocam de ano, centralizam o item e rolam até ele.
- Ids de âncora vêm de `anchorId(tipo, id)`: `projeto-{id}` (também para experiências) e `certificacao-{id}`.

### 4.5 Modal único

`modal.js` mantém **um** `<dialog>` reaproveitado. `openModal({ titulo, rotulo, blocos }, botaoOrigem)` recebe uma lista de blocos (`texto`, `etapas`, `badges`, `dados`, `lista`, `acoes`) renderizados por um dicionário `BLOCOS`; para um bloco novo basta registrar uma função. O modal fecha pelo botão, pelo fundo e por `Esc`; ao fechar devolve o foco ao botão de origem e destrava a rolagem (`html.has-modal`). Só URLs `http(s)` viram link. Projetos (`blocosDoProjeto`) e certificações (`blocosDaCertificacao`) apenas traduzem seus dados em blocos.

### 4.6 Tema

`theme.js` é a única implementação e roda no `<head>`, antes da primeira pintura:

1. tema inicial = valor salvo em `localStorage["portfolio-theme"]` (só `light`/`dark` valem) ou, sem ele, `prefers-color-scheme`;
2. aplica em `<html data-theme>` e dispara o evento `themechange`;
3. qualquer `[data-theme-toggle]` alterna (delegação de eventos), salva e atualiza o `aria-label` (descreve a ação, não o estado);
4. o evento `storage` sincroniza outras abas; sem escolha salva, acompanha o sistema;
5. `localStorage` bloqueado não gera erro (o tema vale só para a página).

API pública: `window.PortfolioTheme { get, set, toggle, sync }`. O header chama `sync()` depois que o botão existe.

### 4.7 CSS e cores

`main.css` só tem `@import`, na ordem: tokens → accents → base → layout → componentes → home/easter egg. Os estilos do jogo (`css/game/*`) **não** estão ali: o `loader.js` do jogo os anexa ao `<head>` na ativação e os remove na saída.

Cada identidade define 4 valores em `accents.css` (`--accent-{light|dark}-{fill|detail}`); `tokens.css` os traduz para os papéis que os componentes usam (`--accent-fill`, `--accent-detail`, `--on-accent-fill`, `--on-accent-detail`). No claro, `fill` é a cor clara e `detail` a escura; no escuro os papéis se invertem. Ao mudar uma cor, rode os testes: o de contraste valida todas as identidades nos dois temas.

## 5. Componentes (`assets/js/components/`)

| Arquivo | Papel |
|---|---|
| `header.js` | cabeçalho, navegação, menu mobile (`aria-expanded`, `Esc`, clique fora) e `initScrollSpy` (`aria-current="location"`) |
| `footer.js` | rodapé |
| `section.js` | invólucro `<section>` com título e introdução (`bleed` = largura total) |
| `sobre.js` | seção Sobre (foto, nome, parágrafos, botões de contato) |
| `competencia.js` | grid de cards viráveis (frente: imagem, título, "ver detalhes"; verso: texto, voltar, link), com revelação progressiva "Ver mais competências" |
| `projetos-experiencia.js` | orquestra roadmap + carrossel/card único e o `#hash` |
| `roadmap.js` | linha do tempo por ano |
| `carrossel.js` | carrossel infinito |
| `projeto.js` | card de projeto/experiência, mídia, métricas, ampliar vídeo |
| `certificacao.js` | cards de certificação, datas em português, blocos do modal |
| `modal.js` | `<dialog>` único e blocos de conteúdo |
| `inicio.js` | apresentação e áreas da home |
| `midia.js` | mídia 16:9 da home (imagem ou vídeo) com a camada de interação do jogo |

## 6. Easter egg (`assets/js/easter-egg/`)

| Arquivo | Papel |
|---|---|
| `config.js` | sequência, código, breakpoint (> 1024 px), estados, transições permitidas, tempos e nomes de eventos |
| `sequence.js`, `code.js` | funções puras: reconhecedor de sequência; filtro/normalização/validação do código |
| `markup.js` | estrutura DOM da foto, setas, campo e camada de interação (sem comportamento) |
| `index.js` | **máquina de estados** do egg: `initEasterEggs(scope)` |
| `secret-mode.js` | orquestra entrada, reinício e saída do modo secreto |
| `transition.js` | pulsos de transição (Web Animations) e tela de carregamento |

**Estados** (`.egg[data-egg-state]`): `disabled` (tela ≤ 1024 px) · `idle` · `active` (setas) · `code` (campo) · `secret`. As transições permitidas ficam em `TRANSITIONS` (`config.js`); qualquer outra é ignorada.

**Fluxo de entrada:**

```
clique na foto ─► active ─► sequência completa ─► code ─► código aceito ─► secret
  (cada seta anima a foto por NUDGE.duration e trava novos cliques; erro zera a sequência)
secret: egg:secret-entering ─► feedback verde ─► import("./transition.js")
        ─► pulso 1 ─► pulso 2 ─► pulso 3 (tela coberta)
              ├─ carga:   import("../game/index.js") + loadGame()   (estilos, fontes, módulos, sprites)
              └─ coberto: mountGame()  ─► <html data-secret-mode="on">, egg:secret-activated
        ─► pulso retorna ─► jogo visível
```

**Saída** (`deactivateSecretMode`): imediata quando a tela encolhe; animada (pulso curto) pelo botão "Sair"/`Esc`; pulso longo pelo modal de fim. É segura em **qualquer fase** (durante o feedback, os pulsos, a carga, a partida ou o reinício): cancela com um `AbortController`, desmonta tudo, remove os estilos do jogo e devolve a foto original. O egg volta a `idle` (ou `disabled`).

**Eventos** (CustomEvent, `bubbles`, a partir do `.egg`): `egg:statechange`, `egg:sequence`, `egg:secret-entering`, `egg:secret-activated`, `egg:secret-deactivated`. Estado global em `<html data-secret-mode>` (`entering` | `on` | ausente).

Para trocar a sequência ou o código, edite só `config.js`.

## 7. O jogo (`assets/js/game/`)

Ponto de entrada: `game/index.js`, com **duas fases** exportadas:

- `loadGame({ signal })` → `loader.js`: baixa estilos, fontes, módulos (`MANIFEST.modules`) e sprites. Não toca no DOM da página (além dos `<link>` de estilo, rastreados para remoção).
- `mountGame(resources, { onExitRequest, onRestartRequest, onHomeRequest })`: com a tela coberta, liga tudo e devolve `{ destroy, reset, focusIntro, setLives, … }`.

**Fases** (`state.js`, `PHASES`): `INTRO` → (Enter/Espaço) `EMERGING` → (saiu do bloco) `PLAYING` → (meta ou morte) `ENDED`; "Jogar novamente" faz `reset()` sob o pulso longo e volta a `INTRO`. O laço (`renderer.js`, **único** `requestAnimationFrame`) só existe durante a partida: na introdução e no modal não há física rodando.

| Módulo | Responsabilidade |
|---|---|
| `config.js` | **todos** os números ajustáveis: física, câmera, sprites, teclas, vidas, inimigos, ataque, pontuação, região final |
| `state.js` | store observável (fase, vidas, pontos, tutorial, resultado); espelha a fase em `<html data-game-phase>` |
| `events.js` | emissor de eventos entre sistemas (`land`, `fall`, `player:*`, `platforms:change`…) |
| `renderer.js` | laço único; sistemas `{ update(dt, now) }` entram com `add()` |
| `input.js` | teclado → ações (modos `off`/`intro`/`play`/`locked`); ignora campos de texto e atalhos com Ctrl |
| `physics.js` | mundo: gravidade, **passo fixo** (`PHYSICS.step`), colisão de mão única, corpos genéricos |
| `platforms.js` | hitboxes dos blocos (retângulos em px do documento, atualizados quando o layout muda) |
| `player.js` | personagem: saltos (coyote, buffer, duplo, variável), dano, morte, reaparecimento |
| `animator.js` | animação de spritesheet 32×32 |
| `camera.js` | câmera vertical por mola amortecida (rola a própria página) |
| `view.js` | zoom direcional visual; a física nunca enxerga o zoom (`rectOf`, `project`) |
| `enemies.js` | dois inimigos: aparição, movimento cíclico, mira, feixe (dados) e `segmentHitsRect` |
| `fx.js` | um canvas para feixes e luzes de coleta |
| `match.js` | regras: dano e vidas, pontuação, relógio, aparição dos inimigos, término |
| `endzone.js` | região luminosa sobre o rodapé que encerra a partida |
| `ui/*` | `hud` (Sair), `popup` (instruções), `lives`, `end-modal`, `links-lock` (trava links) |
| `world/*` | troca reversível das mídias por blocos SVG (`media-blocks.js`) e arte pixel (`svg/*`) |

**Como o jogo enxerga a página:** `media-blocks.js` troca cada `[data-media]` por um bloco SVG (guardando o original) e marca `data-media-role="intro"|"platform"`; `platforms.js` mede esses blocos e `physics.js` os trata como plataformas. A foto do easter egg é a plataforma inicial. Por isso **a pontuação máxima (`SCORE.max`) deve ser igual ao número de áreas da home**, e um teste confere isso.

**Desfazer:** `destroy()` remove camadas, estilos (`link[data-game-style]`), atributos (`data-secret-mode`, `data-game-phase`, `inert`, `aria-disabled`…), devolve as mídias originais e cancela listeners/animações. O teste `assertPageClean` (`tests/harness.js`) lista tudo o que não pode sobrar.

## 8. Testes (`tests/`)

Os testes rodam **no navegador**, sem framework: `harness.js` oferece `suite`, `test`, `warn`, `assert.*`, `waitFor`, `sleep`, `openPage` (home com atalhos do easter egg) e `openSite` (qualquer página, em um `<iframe>`). Cada teste abre a página **nova**, então nenhum estado vaza entre eles, e o harness fecha todos os iframes ao fim de cada teste. `run.mjs` serve a raiz com um servidor estático, abre `tests/index.html` no Chromium (Playwright), imprime `PASS`/`FAIL`/`WARN` e define o código de saída.

Como rodar: veja a seção "Testes" do [`README.md`](README.md).

| Arquivo | Cobre |
|---|---|
| `integridade.test.js` | catálogos (campos, métricas, vídeos, datas), ids usados pelos currículos, arquivos de imagem/CSS/fonte/sprite, grafo de imports do JS, vínculo slug ↔ página ↔ dados ↔ cor, contraste, conteúdo pendente (`warn`) |
| `paginas.test.js` | montagem das 5 páginas sem erro, estrutura, ids únicos, âncoras, menu mobile, scroll-spy, tema, modal, rolagem horizontal, `core.js` |
| `projetos.test.js` | `criarAnos`, roadmap, carrossel (infinito, altura igual, celular), vídeo, link de competência |
| `certificacoes.test.js` | catálogo, datas, cards, modal, imagem inteira |
| `competencias.test.js` | catálogo e relações com projetos/certificações |
| `unit.test.js` | lógica pura: sequência, código, configuração do egg, estado e eventos |
| `easter-egg.test.js` | estados, sequência, animação e trava das setas, campo de código |
| `jogo.test.js` | física, colisão do feixe, teclado, trava de links, coerência de `config.js` |
| `secret-mode.test.js` | ativação, partida, reinício, saída e saídas forçadas (tela encolhe, falha de carga…) |
| `visual-rules.test.js` | regras visuais por estilo computado (pulsos, blocos, HUD, luz final) |

**Escrevendo um teste novo**

1. Coloque em um arquivo `*.test.js` existente (ou crie um e importe-o em `tests/index.html`).
2. Use `suite("área")` e `test("o que deve acontecer", async () => { … })`.
3. Para uma página real: `const pg = await openSite("../suporte-de-ti.html", { ready: "#certificacoes .certificacao" })`; use `pg.q`, `pg.qa`, `pg.win`, `pg.doc` e `pg.close()`. Para o easter egg, `openPage()` (tem `activate()`, `openCode()`, `enterSecret()`, `startMatch()`…).
4. Espere condições com `waitFor`, nunca com `sleep` fixo (exceto para animações de duração conhecida).
5. Use `warn(...)` em vez de `test(...)` para conteúdo pendente que o site já trata com elegância.
6. Testes que alteram `localStorage` devem limpar no fim (veja `comTema` em `paginas.test.js`).
7. Cada teste tem limite de 25 s; falhas de montagem aparecem como timeout do seletor `ready`.

## 9. Receitas

**Adicionar um projeto/experiência:** crie o item em `projetos.js` (`CATALOGO`, id em minúsculas com hífens), coloque a imagem em `assets/images/projetos/` e cite o id no ano certo de `curriculos/{slug}.js`. Se quiser um texto diferente em outro currículo, crie outro item com outro id.

**Adicionar uma certificação ou competência:** item no catálogo respectivo + id na lista do currículo. Competência com `relacao` só vira link se o item existir naquela página.

**Adicionar um currículo novo:**

1. copie uma página `{slug}.html` e troque `<title>`, descrição, `data-accent` e `data-curriculo`;
2. crie `assets/data/curriculos/{slug}.js` (modelo: `exemplo.js`);
3. acrescente o slug em `CURRICULOS` (`assets/js/config.js`);
4. defina as 4 cores em `accents.css`;
5. acrescente a área em `assets/data/inicio.js` e imagens em `assets/images/inicio/`;
6. aumente `SCORE.max` em `game/config.js` (uma plataforma pontuável por área);
7. rode `npm test`: os testes de integridade, páginas e jogo conferem cada passo.

**Novo bloco de modal:** registre uma função em `BLOCOS` (`modal.js`) e documente o formato no cabeçalho do arquivo.

**Ajustar o jogo:** números em `game/config.js` (cada grupo está comentado); regras em `match.js`; um sistema novo implementa `update(dt, now)` e entra no laço por `renderer.add()` em `game/index.js`. Todo recurso novo do jogo (CSS, módulo, imagem) deve entrar no `MANIFEST` de `loader.js`.

**Mudar a sequência ou o código do easter egg:** `easter-egg/config.js`.

## 10. Convenções de manutenção

- Comentários explicam o **porquê** (uma restrição, uma armadilha, uma decisão), não repetem o que o código já diz. Cabeçalhos de arquivo descrevem responsabilidade e fluxo; apague notas que citem "etapas" ou "futuro" quando deixarem de ser verdade.
- Ao mudar um fluxo descrito aqui, atualize este arquivo; ao mudar uma funcionalidade visível, atualize o `README.md`.
- Antes de publicar: `npm test` sem `FAIL`, e as linhas `WARN` revisadas (links `COLE_O_ID`, competências sem destino).

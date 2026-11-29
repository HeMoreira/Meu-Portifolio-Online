/* Modo secreto — regras do jogo que não dependem de uma página aberta:
   física, colisão do feixe, entrada de teclado, trava de links e coerência dos números em config.js.
   (O fluxo completo — ativar, jogar, reiniciar, sair — está em secret-mode.test.js.) */
import { suite, test, assert } from "./harness.js";
import { createEmitter } from "../assets/js/game/events.js";
import { createWorld, overlaps } from "../assets/js/game/physics.js";
import { segmentHitsRect } from "../assets/js/game/enemies.js";
import { createInput } from "../assets/js/game/input.js";
import { lockLinks } from "../assets/js/game/ui/links-lock.js";
import { formatTime } from "../assets/js/game/ui/end-modal.js";
import {
  SPRITESHEET, ANIMATIONS, BODY, PHYSICS, ENEMY_SHEET, ENEMY_ANIMATIONS, ENEMIES, ATTACK, SCORE, LIVES, KEYS,
  EMERGE, DAMAGE, END_ZONE,
} from "../assets/js/game/config.js";
import inicio from "../assets/data/inicio.js";

suite("jogo: física");

/** Mundo com uma plataforma de 200×24 no topo y = 500 e passo fixo de PHYSICS.step. */
function mundo() {
  const emitter = createEmitter();
  const eventos = [];
  emitter.on("land", (d) => eventos.push(["land", Math.round(d.speed)]));
  emitter.on("fall", () => eventos.push(["fall"]));
  const world = createWorld({ emitter });
  world.bounds.right = 400;
  world.bounds.bottom = 900;
  world.setPlatforms([{ x: 100, y: 500, width: 200, height: 24 }]);
  const rodar = (segundos) => {
    for (let t = 0; t < segundos; t += PHYSICS.step) world.step(PHYSICS.step);
  };
  return { world, eventos, rodar };
}

test("um corpo que cai sobre a plataforma pousa nela, para e avisa uma única vez", () => {
  const { world, eventos, rodar } = mundo();
  const corpo = world.addBody({ x: 150, y: 300, width: 14, height: 22 });
  rodar(1.5);
  assert.ok(corpo.grounded, "deveria estar no chão");
  assert.near(corpo.y + corpo.height, 500, 0.01, "base do corpo deveria estar no topo da plataforma:");
  assert.equal(corpo.vy, 0);
  assert.equal(eventos.filter((e) => e[0] === "land").length, 1, "land deveria disparar uma vez só");
  assert.ok(eventos[0][1] > 0, "o evento deveria trazer a velocidade do impacto");
});

test("colisão é de mão única: dá para subir através da plataforma por baixo", () => {
  const { world, rodar } = mundo();
  const corpo = world.addBody({ x: 150, y: 540, width: 14, height: 22, vy: -PHYSICS.jumpSpeed });
  rodar(0.3);
  assert.ok(corpo.y + corpo.height < 500, "o corpo deveria ter atravessado a plataforma subindo");
  rodar(2);
  assert.ok(corpo.grounded && Math.abs(corpo.y + corpo.height - 500) < 0.01, "e pousado por cima ao descer");
});

test("corpo fora da largura da plataforma continua caindo e dispara 'fall' uma única vez", () => {
  const { world, eventos, rodar } = mundo();
  const corpo = world.addBody({ x: 20, y: 300, width: 14, height: 22 });
  rodar(2.5);
  assert.ok(!corpo.grounded);
  assert.equal(eventos.filter((e) => e[0] === "fall").length, 1);
  assert.ok(corpo.y > 900);
});

test("as paredes laterais seguram o corpo e a velocidade nunca passa de maxFallSpeed", () => {
  const { world, rodar } = mundo();
  const corpo = world.addBody({ x: 50, y: 0, width: 14, height: 22, vx: -500, platformCollision: false });
  rodar(0.5);
  assert.equal(corpo.x, 0, "parede esquerda");
  corpo.vx = 900;
  rodar(1);
  assert.equal(corpo.x, 400 - 14, "parede direita");
  assert.ok(corpo.vy <= PHYSICS.maxFallSpeed);
});

test("corpos inativos são ignorados e query() devolve só os ativos que intersectam", () => {
  const { world, rodar } = mundo();
  const parado = world.addBody({ x: 150, y: 100, width: 14, height: 22, active: false });
  const ativo = world.addBody({ x: 150, y: 100, width: 14, height: 22 });
  rodar(0.2);
  assert.equal(parado.y, 100, "corpo inativo não pode se mover");
  assert.ok(ativo.y > 100);
  const alvo = { x: 0, y: ativo.y - 5, width: 400, height: 40 };
  assert.deepEqual(world.query(alvo), [ativo]);
  assert.ok(overlaps(ativo, alvo) && !overlaps(ativo, { x: 0, y: 5000, width: 1, height: 1 }));
});

suite("jogo: feixe dos inimigos");

test("segmentHitsRect: atravessa, encosta, fica de fora, nasce dentro e é vertical/horizontal", () => {
  const r = { x: 100, y: 100, width: 50, height: 50 };
  assert.ok(segmentHitsRect(0, 125, 300, 125, r), "atravessa de lado a lado");
  assert.ok(segmentHitsRect(0, 0, 300, 300, r), "diagonal pelo centro");
  assert.ok(segmentHitsRect(120, 120, 130, 130, r), "segmento totalmente dentro");
  assert.ok(segmentHitsRect(125, 0, 125, 300, r), "vertical");
  assert.ok(!segmentHitsRect(0, 0, 90, 300, r), "passa pela esquerda");
  assert.ok(!segmentHitsRect(0, 0, 300, 90, r), "passa por cima");
  assert.ok(!segmentHitsRect(0, 125, 99, 125, r), "para antes de chegar");
  assert.ok(!segmentHitsRect(200, 125, 300, 125, r), "começa depois");
});

suite("jogo: teclado");

const tecla = (type, key, init = {}) => window.dispatchEvent(new KeyboardEvent(type, { key, bubbles: true, cancelable: true, ...init }));

test("introdução: Enter e Espaço iniciam uma vez; o resto é ignorado; modo off não reage", () => {
  const input = createInput();
  let inicios = 0;
  input.onStart(() => inicios++);
  tecla("keydown", "Enter");
  assert.equal(inicios, 0, "no modo off nada acontece");
  input.setMode("intro");
  tecla("keydown", "Enter");
  tecla("keydown", "Enter", { repeat: true });
  tecla("keydown", " ");
  tecla("keydown", "a");
  assert.equal(inicios, 2, "Enter e Espaço contam; repetição e outras teclas não");
  input.destroy();
});

test("jogo: eixo horizontal, a última direção vence e o salto é consumido uma única vez", () => {
  const input = createInput();
  input.setMode("play");
  tecla("keydown", "ArrowLeft");
  assert.equal(input.axis(), -1);
  tecla("keydown", "d");
  assert.equal(input.axis(), 1, "a tecla pressionada por último deve vencer");
  tecla("keyup", "d");
  assert.equal(input.axis(), -1);
  tecla("keyup", "ArrowLeft");
  assert.equal(input.axis(), 0);

  tecla("keydown", "w");
  assert.ok(input.consume("jump"));
  assert.ok(!input.consume("jump"), "o mesmo pressionamento não vale duas vezes");
  tecla("keydown", "w", { repeat: true });
  assert.ok(!input.consume("jump"), "tecla segurada não repete o salto");

  tecla("keydown", "ArrowRight");
  input.setMode("locked");
  assert.equal(input.axis(), 0, "sair do modo play solta todas as teclas");
  tecla("keydown", "d", { ctrlKey: true });
  input.setMode("play");
  assert.equal(input.axis(), 0, "atalhos com Ctrl não são do jogo");
  input.destroy();
  tecla("keydown", "a");
  assert.equal(input.axis(), 0, "depois de destroy() nada reage");
});

test("campos de texto não disparam ações do jogo", () => {
  const input = createInput();
  input.setMode("play");
  const campo = document.createElement("input");
  document.body.append(campo);
  campo.dispatchEvent(new KeyboardEvent("keydown", { key: "a", bubbles: true, cancelable: true }));
  assert.equal(input.axis(), 0);
  campo.remove();
  input.destroy();
});

suite("jogo: trava de links");

test("lockLinks bloqueia clique e foco, preserva [data-game-keep] e unlock() restaura tudo", () => {
  const raiz = document.createElement("div");
  raiz.innerHTML = '<a id="a" href="#x" tabindex="3">a</a><a id="b" href="#y" data-game-keep>b</a><button data-theme-toggle>t</button>';
  document.body.append(raiz);
  const trava = lockLinks(raiz);
  const a = raiz.querySelector("#a");
  const b = raiz.querySelector("#b");
  assert.equal(a.getAttribute("aria-disabled"), "true");
  assert.equal(a.getAttribute("tabindex"), "-1");
  assert.equal(b.getAttribute("aria-disabled"), null, "data-game-keep não é travado");

  const bloqueado = new MouseEvent("click", { bubbles: true, cancelable: true });
  a.dispatchEvent(bloqueado);
  assert.ok(bloqueado.defaultPrevented, "o clique no link deveria ser cancelado");
  const livre = new MouseEvent("click", { bubbles: true, cancelable: true });
  b.dispatchEvent(livre);
  assert.ok(!livre.defaultPrevented);

  trava.unlock();
  assert.equal(a.getAttribute("aria-disabled"), null);
  assert.equal(a.getAttribute("tabindex"), "3", "o tabindex original deve voltar");
  const depois = new MouseEvent("click", { bubbles: true, cancelable: true });
  a.dispatchEvent(depois);
  assert.ok(!depois.defaultPrevented, "depois de unlock() o link volta a funcionar");
  raiz.remove();
  location.hash = "";
});

test("formatTime mostra segundos com 2 casas", () => {
  assert.equal(formatTime(42.376), "42.38 s");
  assert.equal(formatTime(0), "0.00 s");
});

suite("jogo: coerência da configuração");

test("animações do personagem e dos inimigos cabem nas folhas de sprite", () => {
  for (const [nome, anim] of Object.entries(ANIMATIONS)) {
    assert.ok(anim.row >= 0 && anim.row < SPRITESHEET.rows, `${nome}: linha fora da folha`);
    assert.ok(anim.frames.every((f) => f >= 0 && f < SPRITESHEET.columns), `${nome}: quadro fora da folha`);
    assert.ok(anim.interval > 0, `${nome}: intervalo inválido`);
  }
  for (const nome of ["idle", "run", "jump", "doubleJump", "damage"]) assert.ok(ANIMATIONS[nome], `falta a animação "${nome}"`);
  for (const [nome, anim] of Object.entries(ENEMY_ANIMATIONS)) {
    assert.ok(anim.row < ENEMY_SHEET.rows && anim.frames.every((f) => f < ENEMY_SHEET.columns), `inimigo ${nome}: fora da folha`);
  }
  assert.ok(ATTACK.strikeFrame < ENEMY_ANIMATIONS.attack.frames.length, "strikeFrame precisa existir na animação attack");
});

test("hitboxes ficam dentro do quadro e a escala dos sprites é inteira (pixels nítidos)", () => {
  assert.ok(BODY.x + BODY.width <= SPRITESHEET.frame && BODY.y + BODY.height <= SPRITESHEET.frame, "BODY maior que o quadro");
  const corpo = ENEMIES.body;
  assert.ok(corpo.x + corpo.width <= ENEMY_SHEET.frame && corpo.y + corpo.height <= ENEMY_SHEET.frame, "ENEMIES.body maior que o quadro");
  assert.ok(Number.isInteger(SPRITESHEET.scale) && Number.isInteger(ENEMY_SHEET.scale), "escala não inteira borra o pixel art");
  assert.equal(ENEMIES.sheets.length, ENEMIES.sides.length, "um lado inicial por inimigo");
});

test("regras do jogo: vidas, pontuação, teclas, saltos e tempos fazem sentido", () => {
  assert.ok(LIVES.initial >= 1 && LIVES.initial <= LIVES.max);
  assert.equal(SCORE.max, inicio.curriculos.length, "SCORE.max deve ser igual ao número de áreas (uma plataforma pontuável por área)");
  for (const acao of ["left", "right", "jump", "start"]) assert.ok(KEYS[acao]?.length > 0, `sem teclas para "${acao}"`);
  assert.ok(PHYSICS.step > 0 && PHYSICS.maxSteps >= 1 && PHYSICS.maxJumps >= 1 && PHYSICS.gravity > 0);
  assert.ok(PHYSICS.jumpSpeed > 0 && PHYSICS.doubleJumpSpeed > 0, "velocidades de salto devem ser positivas (o código aplica o sinal)");
  assert.ok(EMERGE.hideInside > 0 && EMERGE.hideInside < 1);
  assert.ok(DAMAGE.invulnerable >= DAMAGE.duration, "a invulnerabilidade deve cobrir o atordoamento");
  assert.ok(END_ZONE.height >= END_ZONE.minHeight && END_ZONE.enterDepth > 0 && END_ZONE.enterDepth <= 1);
  assert.ok(ATTACK.interval >= ATTACK.stagger * ENEMIES.sheets.length, "ataques dos dois inimigos não podem se sobrepor");
});

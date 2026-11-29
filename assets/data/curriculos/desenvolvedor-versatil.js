/* Currículo: Desenvolvedor Versátil (desenvolvimento de sistemas em geral) — só conteúdo. */
import { PERFIL, contatos } from "../perfil.js";
import { criarAnos } from "../projetos.js";
import { criarCertificacoes } from "../certificacoes.js";
import { criarCompetencias } from "../competencias.js";

export default {
  perfil: { ...PERFIL, funcao: "Desenvolvedor Versátil" },

  sobre: {
    paragrafos: [
      "Estudante do 3º semestre da graduação em Análise e Desenvolvimento de Sistemas, sou formado como técnico em informática na Fundação Oswaldo Cruz e estou aberto a oportunidades como estagiário ou Júnior na área de Desenvolvimento de Sistemas, em funções de back-end, front-end ou full stack.",
      "Possuo conhecimento variado na área de desenvolvimento, o que inclui lógica de programação e algoritmos; Programação orientada a objetos; Python (Django e Flask) e C# (ASP.NET); Bancos de dados e SQL; HTML5, CSS3 e Javascript; Segurança de aplicações; Testes automatizados; Versionamento de código e trabalho em equipe com Git/Github; Prompt Engineering e uso de LLMs no fluxo de trabalho e muito mais.",
      "Possuo ainda uma grande bagagem como operador de agentes de IA generativa e suporte de TI, além de estar sempre disposto a usar meu repertório para aprender algo novo, o que me permite transitar entre diferentes partes de um sistema e entregar com eficiência.",
    ],
    links: contatos("email", "linkedin", "github"),
  },

  competencias: {
    intro: "Competências relacionadas ao meu trabalho com desenvolvimento de sistemas em geral.",
    // Só ids do catálogo (assets/data/competencias.js), na ordem de exibição.
    itens: criarCompetencias([
      "engenharia-de-software",
      "desenvolvimento-web-desenvolvedor",
      "banco-de-dados-desenvolvedor",
      "seguranca-e-qualidade-desenvolvedor",
      "versionamento-e-colaboracao",
      "automacao-e-integracoes-desenvolvedor",
      "ferramentas-de-desenvolvimento",
      "pesquisa-informacao-desenvolvedor",
      "performance-manutencao-desenvolvedor",
      "prompt-engineering-desenvolvedor",
      "desenvolvimento-assistido-por-ia-desenvolvedor",
      "agentes-multiagente-desenvolvedor",
      "avaliacao-ia-desenvolvedor",
      "analise-dados-desenvolvedor",

      "hardware-diagnostico",
      "sistemas-redes-seguranca",
      "agentes-multiagente",
      "devops-agil",
      "ferramentas-escritorio",
      "ingles-intermediario",
    ]),
  },

  projetos: {
    intro: "Sistemas completos, automações e jogos que mostram minha versatilidade na prática.",
    // Cada ano lista só os ids do catálogo (assets/data/projetos.js), na ordem de exibição.
    anos: criarAnos({
      2023: {
        imagem: "exibicao_anos/fiocruz.jpeg",
        itens: ["formacao-tecnico-em-informatica-desenvolvedor"],
      },
      2024: {
        imagem: "exibicao_anos/fiocruz.jpeg",
        itens: ["formacao-tecnico-em-informatica-desenvolvedor"],
      },
      2025: {
        imagem: "exibicao_anos/fiocruz.jpeg",
        itens: [
          "formacao-tecnico-em-informatica-desenvolvedor", 
          "consultation-station", 
          "django-mango", 
          "flask-task", 
          "crazy-chess"
        ],
      },
      2026: {
        itens: [
          "formacao-analise-e-desenvolvimento-de-sistemas-desenvolvedor",
          "meu-portifolio-online-desenvolvedor",
          "rede-enois",
          "exam-flow-automation-desenvolvedor",
          "imaginaria-imobiliaria-desenvolvedor",
          "brawl-stars-brawler-picker-desenvolvedor",
          "uni-eletronics",
          "crazy-chess-2.0",
        ],
      },
    }),
  },

  certificacoes: {
    intro: "Formações e certificados relevantes para a área.",
    // Só ids do catálogo (assets/data/certificacoes.js), na ordem de exibição.
    itens: criarCertificacoes([
      "fundamentos-de-ti",
      "tecnico-de-informatica",
      "devops-e-agile-culture",
      "agentes-autonomos",
      "ef-set-ingles",
      "cursa-excel",
    ]),
  },
};

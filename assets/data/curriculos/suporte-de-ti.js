/* Currículo: Suporte de TI — só conteúdo. Marcadores [Exemplo] = substituir. */
import { PERFIL, contatos } from "../perfil.js";
import { criarAnos } from "../projetos.js";
import { criarCertificacoes } from "../certificacoes.js";
import { criarCompetencias } from "../competencias.js";

export default {
  perfil: { ...PERFIL, funcao: "Técnico de Informática" },

  sobre: {
    paragrafos: [
      "Estudante do 3º semestre da graduação em Análise e Desenvolvimento de Sistemas e com previsão de formação em 06/2028, sou formado como técnico em informática na Fundação Oswaldo Cruz e estou aberto a oportunidades como estagiário na área de Tecnologia da Informação (Suporte, Help-Desk, etc).",
      "Possuo conhecimento variado na área de informática, o que inclui operação e instalação de hardware e software; Instalação, atualização e configuração de sistemas operacionais (Windows/Linux); Arquitetura de redes; Segurança digital; Aplicações de uso variado (Excel, Word, Powerpoint, Canva, etc.) e muito mais.",
      "Possuo ainda uma grande bagagem como desenvolvedor e operador de agentes de IA generativa, fazendo de mim um profissional muito versátil.",
    ],
    links: contatos("email", "linkedin", "github"),
  },

  competencias: {
    intro: "Capacidades relacionadas ao meu trabalho como Técnico de Informática.",
    // Só ids do catálogo (assets/data/competencias.js), na ordem de exibição.
    itens: criarCompetencias([
      "versionamento-e-colaboracao-suporte-de-ti",
      "automacao-e-integracoes-suporte-de-ti",
      "comunicacao-didatica-suporte-de-ti",
      "suporte-usuario-suporte-de-ti",

      "hardware-diagnostico",
      "sistemas-redes-seguranca",
      "agentes-multiagente",
      "devops-agil",
      "ferramentas-escritorio",
      "ingles-intermediario",
    ]),
  },

  projetos: {
    intro: "Projetos diversos que demonstram minhas capacidades na prática.",
    // Cada ano lista só os ids do catálogo (assets/data/projetos.js), na ordem de exibição.
    anos: criarAnos({
      2023: {
        imagem: "exibicao_anos/fiocruz.jpeg",
        itens: ["formacao-tecnico-em-informatica-suporte-de-ti"],
      },
      2024: {
        imagem: "exibicao_anos/fiocruz.jpeg",
        itens: ["formacao-tecnico-em-informatica-suporte-de-ti"],
      },
      2025: {
        imagem: "exibicao_anos/ai-tests.jpeg",
        itens: [
          "formacao-tecnico-em-informatica-suporte-de-ti",
          "professor-de-python-suporte-de-ti",
          "ai-tests",
          "tabela-de-brawlers-excel",
        ],
      },
      2026: {
        itens: [
          "formacao-analise-e-desenvolvimento-de-sistemas-suporte-de-ti",
          "exam-flow-automation-suporte-de-ti",
          "meu-portifolio-online-suporte-de-ti",
          "uni-eletronics",
          "professor-de-python-suporte-de-ti",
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

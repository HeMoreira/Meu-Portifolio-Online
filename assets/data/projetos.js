/* ==========================================================================
   Catálogo CENTRAL de projetos e experiências: TODAS as informações de cada item
   ficam aqui. Os currículos (assets/data/curriculos/{slug}.js → projetos.anos) só
   dizem QUAIS ids exibir em cada ano e em que ordem. O mesmo id pode aparecer em
   vários anos e em vários currículos.

   Campos de um item (a chave do objeto é o id e vira a âncora #projeto-{id}):
     tipo        "projeto" (padrão) | "experiencia"  → prefixo "Projeto: " / "Experiência: "
     titulo, descricao, repositorio?, media?, metricas (4), detalhes?
     media       { tipo: "imagem", src: "projetos/arquivo.webp" }   → assets/images/projetos/
                 { tipo: "video",  src: VIDEOS.chave }              → link do YouTube, exibido em iframe

   Precisa de um texto diferente em outro currículo? Crie outro item com id próprio
   (ex.: "meu-portifolio-online-suporte-de-ti") e referencie esse id no currículo.
   ========================================================================== */

/** Intervalo padrão do roadmap. Cada currículo pode informar o seu em criarAnos(…, { de, ate }). */
export const ANOS_PADRAO = { de: 2023, ate: 2026 };

const VIDEOS = {
  meuPortifolioOnline: "https://youtu.be/COLE_O_ID_MEUPORTIFOLIOONLINE", // TODO: colocar o ID real
  examflowAutomation: "https://youtu.be/QbmaNfXAEBA",
  uniEletronics: "https://youtu.be/N3SIoyP6tAk",
  newsletterLinkedin: "https://youtu.be/JgssIQpqyv8",
  imaginariaImobiliaria: "https://youtu.be/Lhgud_nmj8E",
  brawlerPicker: "https://youtu.be/zVK575CxKmc",
  professorPython: "https://youtu.be/a0H85c0e9Y0",
  aiTests: "https://youtu.be/EDgC-W2cxNM",
  consultationStation: "https://youtu.be/COLE_O_ID_CONSULTATIONSTATION", // TODO: colocar o ID real
  crazyChess: "https://youtu.be/COLE_O_ID_CRAZYCHESS", // TODO: colocar o ID real (serve para as versões 1 e 2)
  djangoMango: "https://youtu.be/COLE_O_ID_DJANGOMANGO", // TODO: colocar o ID real
  flaskTask: "https://youtu.be/COLE_O_ID_FLASKTASK", // TODO: colocar o ID real
  tabelaDeBrawlersExcel: "https://youtu.be/COLE_O_ID_TABELADEBRAWLERSexcel", // TODO: colocar o ID real
};

// 2026

// Formação em ADS (em andamento) - 4 variantes
 
const formacaoAdsBase = {
  tipo: "experiencia",
  titulo: "Formação em andamento - ADS",
  media: { tipo: "imagem", src: "projetos/formacao_ads.jpg" },
};
 
const formacaoAnaliseDesenvolvimentoSistemasDesenvolvedor = {
  ...formacaoAdsBase,
  descricao: "Graduação em Análise e Desenvolvimento de Sistemas (em andamento), com base sólida em algoritmos, estruturas de dados, programação orientada a objetos, engenharia de software e desenvolvimento web completo.",
  metricas: [
    { rotulo: "Desenvolvimento de Sistemas", valor: 95 },
    { rotulo: "Programação Orientada a Objetos", valor: 90 },
    { rotulo: "Banco de Dados", valor: 80 },
    { rotulo: "Trabalho em Equipe", valor: 95 },
  ],
  detalhes: {
    resumo: "A grade do curso une a base teórica (algoritmos, estruturas de dados, matemática aplicada) à prática de construir software de ponta a ponta: levantamento de requisitos, modelagem com UML, programação orientada a objetos, back-end e front-end, testes automatizados, bancos de dados, segurança e noções de nuvem e DevOps. Os projetos em grupo, como o UniElectronics, mostram essa base aplicada em entregas reais com prazo.",
    tecnologias: ["Algoritmos e Lógica de Programação", "Estrutura de Dados", "Programação Orientada a Objetos", "Engenharia de Software", "Qualidade e Testes de Software", "Desenvolvimento Front-End", "Desenvolvimento Back-End", "Banco de Dados e SQL", "Metodologias Ágeis", "Segurança da Informação"],
  },
};
 
const formacaoAnaliseDesenvolvimentoSistemasDesenvolvedorFrontend = {
  ...formacaoAdsBase,
  descricao: "Graduação em Análise e Desenvolvimento de Sistemas (em andamento), com matérias que unem desenvolvimento front-end, interação humano-computador, usabilidade e acessibilidade.",
  metricas: [
    { rotulo: "Desenvolvimento Front-End", valor: 95 },
    { rotulo: "UX/UI e Usabilidade", valor: 90 },
    { rotulo: "Acessibilidade", valor: 90 },
    { rotulo: "Trabalho em Equipe", valor: 95 },
  ],
  detalhes: {
    resumo: "Para quem constrói interfaces, o curso soma à parte técnica (HTML, CSS, JavaScript e frameworks modernos) uma base de Interação Humano-Computador, UX/UI, usabilidade e acessibilidade. Isso é reforçado por matérias de programação orientada a objetos, desenvolvimento mobile e metodologias ágeis, que ajudam a trabalhar bem com times de design e back-end.",
    tecnologias: ["Desenvolvimento Front-End", "HTML5", "CSS3", "JavaScript", "Interação Humano-Computador", "UX/UI", "Acessibilidade", "Usabilidade", "Desenvolvimento Mobile", "Programação Orientada a Objetos", "Metodologias Ágeis"],
  },
};
 
const formacaoAnaliseDesenvolvimentoSistemasDesenvolvedorDeIA = {
  ...formacaoAdsBase,
  descricao: "Graduação em Análise e Desenvolvimento de Sistemas (em andamento). Os fundamentos que o curso reforça (algoritmos, matemática, testes, bancos de dados e segurança) são os mesmos que permitem usar IA com critério e revisar o que ela gera.",
  metricas: [
    { rotulo: "Algoritmos e Lógica", valor: 90 },
    { rotulo: "Matemática Aplicada", valor: 80 },
    { rotulo: "Qualidade e Testes de Software", valor: 85 },
    { rotulo: "Trabalho em Equipe", valor: 95 },
  ],
  detalhes: {
    resumo: "Trabalhar bem com IA depende de entender o que ela entrega. O curso reforça justamente essa base: algoritmos e estrutura de dados para avaliar a lógica, matemática e estatística para modelar problemas, testes e QA para validar resultados, banco de dados e segurança (OWASP, LGPD) para não aceitar código inseguro. Nos meus projetos, essa base é o que me permite planejar antes de pedir e revisar depois de receber.",
    tecnologias: ["Algoritmos e Lógica de Programação", "Estrutura de Dados", "Matemática Aplicada e Estatística", "Qualidade e Testes de Software", "Engenharia de Software", "Banco de Dados e SQL", "Segurança da Informação", "Computação em Nuvem e DevOps"],
  },
};
 
const formacaoAnaliseDesenvolvimentoSistemasSuporteDeTI = {
  ...formacaoAdsBase,
  descricao: "Graduação em Análise e Desenvolvimento de Sistemas (em andamento), com matérias de arquitetura de computadores, sistemas operacionais, redes, segurança e infraestrutura que sustentam o trabalho de suporte e operação.",
  metricas: [
    { rotulo: "Operação de Hardware e Software", valor: 70 },
    { rotulo: "Redes e Segurança Digital", valor: 85 },
    { rotulo: "Sistemas Operacionais", valor: 80 },
    { rotulo: "Trabalho em Equipe", valor: 95 },
  ],
  detalhes: {
    resumo: "Para suporte e infraestrutura, o curso entrega a base de como tudo funciona por baixo: arquitetura de computadores, gerenciamento de memória e processos em Linux e Windows, arquitetura de redes, Internet das Coisas, segurança da informação (criptografia, autenticação, LGPD) e noções de nuvem e contêineres. A governança de TI completa a visão de como a tecnologia atende o negócio.",
    tecnologias: ["Arquitetura de Computadores", "Sistemas Operacionais (Linux e Windows)", "Arquitetura de Redes", "Internet das Coisas", "Segurança da Informação", "Cybersegurança", "Computação em Nuvem", "Governança de TI"],
  },
};
 
// Meu Portfólio Online - 4 variantes

const meuPortifolioOnlineBase = {
  tipo: "projeto",
  titulo: "Meu Portfólio Online",
  repositorio: "https://github.com/HeMoreira/Meu-Portifolio-Online",
  media: { tipo: "video", src: VIDEOS.meuPortifolioOnline },
};
 
const meuPortifolioOnlineDesenvolvedor = {
  ...meuPortifolioOnlineBase,
  descricao: "Site completo que apresenta meu portfólio (esse em que você está agora), feito com HTML5, CSS3 e JavaScript e planejado para crescer: novos projetos e perfis de leitor entram como dados organizados, sem reescrever a estrutura.",
  metricas: [
    { rotulo: "Organização", valor: 90 },
    { rotulo: "Escalabilidade", valor: 95 },
    { rotulo: "Revisão e correção de código", valor: 85 },
    { rotulo: "Design de Interfaces", valor: 85 },
  ],
  detalhes: {
    resumo: "Antes de qualquer linha de código, defini a estrutura: como organizar o conteúdo, como o site se adapta a leitores com interesses diferentes e como ele resiste a atualizações futuras. A implementação contou com Claude, ChatGPT e Gemini, mas as decisões de arquitetura, a revisão e a correção do código foram minhas.",
    etapas: [
      {
        titulo: "Definição dos requisitos",
        descricao: "O site precisava funcionar independentemente de currículo, mostrando minhas capacidades para grupos de pessoas interessadas em habilidades diferentes. Toda a estrutura e o design foram pensados a partir disso.",
      },
      {
        titulo: "Estrutura pensada para crescer",
        descricao: "Planejei a organização do conteúdo e do código antes de escrever qualquer linha, para que adicionar um projeto ou um novo perfil de leitor não exija refazer o que já existe.",
      },
      {
        titulo: "Implementação com apoio de IA",
        descricao: "Com a base definida, usei Claude, ChatGPT e Gemini para o trabalho braçal. Algumas horas refinando os prompts garantiram que o resultado cumprisse os requisitos.",
      },
      {
        titulo: "Revisão, segurança básica e ajustes",
        descricao: "Sempre sobra algum ponto fora da curva. Com minha bagagem nas tecnologias usadas, identifiquei e corrigi cada imprecisão, além de aplicar a segurança básica de HTML e JavaScript: cuidado com links para sites externos e tratamento de inputs.",
      },
    ],
    tecnologias: ["HTML5", "CSS3", "JavaScript", "Git", "Github", "UX", "UI", "Claude", "ChatGPT", "Gemini", "Prompt Engineering"],
  },
};
 
const meuPortifolioOnlineDesenvolvedorFrontend = {
  ...meuPortifolioOnlineBase,
  descricao: "Site completo com identidade visual própria, layout responsivo com CSS Grid e Flexbox, animações e acessibilidade robusta. O portfólio em que você está agora.",
  metricas: [
    { rotulo: "Design de Interfaces", valor: 85 },
    { rotulo: "Responsividade", valor: 90 },
    { rotulo: "Acessibilidade", valor: 90 },
    { rotulo: "Animações e interações", valor: 85 },
  ],
  detalhes: {
    resumo: "O foco aqui foi construir uma interface com identidade própria que funcione bem em qualquer tela e para qualquer pessoa. Layouts com CSS Grid e Flexbox, animações pensadas para dar vida sem atrapalhar e uma preocupação real com acessibilidade guiaram as decisões. A IA ajudou na escrita do código, mas o desenho da experiência e a revisão final foram minhas.",
    etapas: [
      {
        titulo: "Requisitos e identidade visual",
        descricao: "O site precisava servir leitores com interesses diferentes sem parecer um template genérico. Defini uma identidade visual única e a hierarquia de informação antes de construir qualquer tela.",
      },
      {
        titulo: "Layout responsivo",
        descricao: "CSS Grid e Flexbox estruturam as páginas para que o conteúdo se reorganize bem do celular ao desktop, sem quebrar o design.",
      },
      {
        titulo: "Animações e acessibilidade",
        descricao: "As animações reforçam a navegação sem prejudicar a leitura, e a acessibilidade foi tratada como requisito desde o começo, não como ajuste final.",
      },
      {
        titulo: "Implementação com IA e revisão",
        descricao: "Usei Claude, ChatGPT e Gemini para acelerar o código a partir de prompts refinados. Depois, revisei cada detalhe visual e corrigi o que fugia do que eu havia planejado.",
      },
    ],
    tecnologias: ["HTML5", "CSS3", "CSS Grid", "Flexbox", "JavaScript", "Design Responsivo", "Acessibilidade Web", "Animações", "UX", "UI", "Claude", "ChatGPT", "Gemini", "Git", "Github"],
  },
};
 
const meuPortifolioOnlineDesenvolvedorDeIA = {
  ...meuPortifolioOnlineBase,
  descricao: "Portfólio completo escrito quase inteiramente por IA (Claude, ChatGPT e Gemini), mas só depois de um planejamento detalhado de requisitos, estrutura e identidade visual feito antes do primeiro prompt.",
  metricas: [
    { rotulo: "Planejamento antes dos prompts", valor: 90 },
    { rotulo: "Vibe Coding consciente", valor: 85 },
    { rotulo: "Refinamento de prompts", valor: 85 },
    { rotulo: "Revisão do código gerado", valor: 90 },
  ],
  detalhes: {
    resumo: "Quase todo o código deste site foi escrito por modelos de IA. O que eu fiz foi o que a IA não faz sozinha: definir o que precisava existir, planejar escalabilidade e resistência a atualizações, refinar prompts por horas e revisar tudo com conhecimento técnico para corrigir o que saía fora do esperado.",
    etapas: [
      {
        titulo: "Planejamento antes dos prompts",
        descricao: "Defini os requisitos, a estrutura e a identidade visual antes de abrir qualquer chat. Prompt sem plano gera resultado genérico; com plano, a IA vira uma ferramenta de execução.",
      },
      {
        titulo: "Vibe Coding consciente",
        descricao: "Com a base definida, usei Claude, ChatGPT e Gemini para fazer o trabalho braçal. Algumas horas refinando os prompts garantiram que o resultado cumprisse os requisitos.",
      },
      {
        titulo: "Revisão técnica do que foi gerado",
        descricao: "Mesmo com cuidado, sempre sobra algum ponto fora da curva. Como domino as tecnologias usadas, identifiquei e corrigi cada imprecisão em vez de aceitar o resultado como veio.",
      },
    ],
    tecnologias: ["Prompt Engineering", "Claude", "ChatGPT", "Gemini", "HTML5", "CSS3", "JavaScript", "Git", "Github"],
  },
};
 
const meuPortifolioOnlineSuporteDeTI = {
  ...meuPortifolioOnlineBase,
  descricao: "Site de apresentação pensado para leitores de perfis diferentes, inclusive não técnicos: navegação simples, conteúdo organizado e fácil de manter, feito com HTML5, CSS3 e JavaScript.",
  metricas: [
    { rotulo: "Organização", valor: 90 },
    { rotulo: "Simplificação de processos", valor: 85 },
    { rotulo: "Foco no usuário", valor: 90 },
    { rotulo: "Cobertura da documentação", valor: 70 },
  ],
  detalhes: {
    resumo: "O desenvolvimento do site foi, antes de tudo, um exercício de resolver um problema: apresentar minhas capacidades para pessoas com necessidades diferentes sem sobrecarregar ninguém. Isso envolveu mapear quem usaria a página, simplificar a navegação e deixar o conteúdo fácil de atualizar.",
    etapas: [
      {
        titulo: "Mapeamento do problema",
        descricao: "Considerei os tipos de visitantes que consumiriam a página e busquei o equilíbrio entre oferecer várias informações e manter tudo simples de navegar e de manter.",
      },
      {
        titulo: "Desenvolvimento com apoio de IA",
        descricao: "Com a base definida, usei Claude, ChatGPT e Gemini para fazer o trabalho braçal, sempre seguindo os requisitos que eu havia mapeado.",
      },
      {
        titulo: "Testes e correções",
        descricao: "Para garantir que o resultado funcionasse bem, apliquei múltiplos testes e correções, e usei Git e Github para versionar as alterações.",
      },
    ],
    tecnologias: ["HTML5", "CSS3", "JavaScript", "Git", "Github", "Claude", "ChatGPT", "Gemini", "Documentação"],
  },
};

// Exam Flow Automation - 3 variantes
 
const examFlowAutomationBase = {
  tipo: "projeto",
  titulo: "Exam Flow Automation",
  repositorio: "https://github.com/HeMoreira/Examflow-automation",
  media: { tipo: "video", src: VIDEOS.examflowAutomation },
};
 
const examFlowAutomationDesenvolvedor = {
  ...examFlowAutomationBase,
  descricao: "Automação em Python que gera provas completas com três agentes de IA (planejamento, geração e correção), com tratamento de erros, testes automatizados e comandos de CLI. Reduziu a produção de mais de 30 horas por prova para menos de 4.",
  metricas: [
    { rotulo: "Poupança de tempo", valor: 95 },
    { rotulo: "Automação de processos", valor: 80 },
    { rotulo: "Qualidade do código", valor: 90 },
    { rotulo: "Testes e robustez", valor: 90 },
  ],
  detalhes: {
    resumo: "Criar as provas da minha newsletter consumia tempo demais. Em vez de depender de agentes de IA para tudo, projetei um sistema em Python onde a IA cuida das partes criativas e o código cuida do que é previsível: JSON quase correto, formatação quebrada, interrupções e outros problemas comuns são tratados por código, não por mais chamadas de IA.",
    etapas: [
      {
        titulo: "Identificação do problema",
        descricao: "Cada prova levava mais de 30 horas. A primeira leva de provas (HTML5, duas provas) custou cerca de 90 horas, e a de CSS3 (duas provas), cerca de 70. Mesmo ganhando tempo com a experiência, vi que o processo podia ser automatizado.",
      },
      {
        titulo: "Arquitetura do sistema",
        descricao: "Três agentes com papéis separados: Claude planeja a prova (conteúdo, abordagem de cada questão e o que não deve aparecer, sem criar questões), ChatGPT cria as questões no formato exigido e Gemini verifica se cada questão segue o plano, se a formatação está correta e se o conteúdo é verdadeiro. As respostas são sempre em JSON, tratado antes de seguir para o próximo agente.",
      },
      {
        titulo: "Robustez e testes",
        descricao: "A maior parte dos problemas previsíveis (formatação quebrada, JSON quase correto, entre outros) é tratada por código determinístico. Vários testes com Pytest e comandos definidos em cli.py garantem que o sistema resista a interrupções e a questões inesperadas.",
      },
      {
        titulo: "Entrega",
        descricao: "Sem conhecimento prévio em automações, estudei e usei IA para arquitetar o plano. A primeira entrega satisfatória saiu em menos de 7 dias, indo do planejamento das questões até a inclusão automática no Google Forms. O processo passou a levar menos de 4 horas (1h30 de geração e 2h de verificação manual), mais de 7 vezes mais rápido que antes.",
      },
    ],
    tecnologias: ["Python", "Langgraph", "Pytest", "CLI", "JSON", "SQLite", "API Google Forms", "API Google Drive", "Claude", "ChatGPT", "Gemini"],
  },
};
 
const examFlowAutomationDesenvolvedorDeIA = {
  ...examFlowAutomationBase,
  descricao: "Sistema multiagente com Langgraph em que Claude, ChatGPT e Gemini têm papéis distintos (planejar, gerar e verificar provas), com saídas estruturadas em JSON e verificação humana no final. Reduziu o processo de mais de 30 horas por prova para menos de 4.",
  metricas: [
    { rotulo: "Orquestração de agentes", valor: 85 },
    { rotulo: "Saídas estruturadas (JSON)", valor: 85 },
    { rotulo: "Validação de saídas de IA", valor: 90 },
    { rotulo: "Poupança de tempo", valor: 95 },
  ],
  detalhes: {
    resumo: "O projeto separa responsabilidades como um time: um agente planeja, outro gera e outro confere. Nenhum modelo corrige o próprio trabalho, e tudo que cada agente devolve passa por tratamento antes de ir para o próximo. Código determinístico cobre as falhas mais comuns, de modo que a IA não é usada para tudo, e uma revisão humana final garante a qualidade.",
    etapas: [
      {
        titulo: "Um agente para cada papel",
        descricao: "O planejador (Claude) define o conteúdo, como cada questão deve ser trabalhada e o que a prova não deve conter, sem criar questões. O gerador (ChatGPT) cria cada questão seguindo o plano e as formatações exigidas. O corretor (Gemini) confere se a questão segue o plano, se a formatação está correta e se o conteúdo é verdadeiro.",
      },
      {
        titulo: "Orquestração e saídas estruturadas",
        descricao: "O fluxo foi montado com Langgraph. Os agentes respondem em JSON, e essa saída é tratada antes de passar adiante, inclusive quando vem quase correta ou com formatação quebrada.",
      },
      {
        titulo: "IA onde faz sentido, código onde é previsível",
        descricao: "Em vez de pedir à IA para consertar tudo, usei código para os problemas mais comuns. Isso reduz custo, aumenta a previsibilidade e deixa os agentes focados no que só eles fazem.",
      },
      {
        titulo: "Humano no ciclo",
        descricao: "O processo passou de mais de 30 horas por prova para menos de 4: 1h30 de geração e 2h de verificação manual. A revisão humana ficou onde ela mais importa.",
      },
    ],
    tecnologias: ["Langgraph", "Python", "Claude", "ChatGPT", "Gemini", "Prompt Engineering", "JSON", "Pytest", "API Google Forms", "API Google Drive"],
  },
};
 
const examFlowAutomationSuporteDeTI = {
  ...examFlowAutomationBase,
  descricao: "Automação de um processo manual caro: criar provas passou de mais de 30 horas para menos de 4 horas, com sistema robusto a interrupções, comandos de linha de comando e documentação.",
  metricas: [
    { rotulo: "Poupança de tempo", valor: 95 },
    { rotulo: "Automação de processos", valor: 80 },
    { rotulo: "Tratamento de falhas", valor: 85 },
    { rotulo: "Cobertura da documentação", valor: 95 },
  ],
  detalhes: {
    resumo: "Identifiquei um processo manual que consumia horas da minha rotina, mapeei suas etapas e automatizei o que era repetitivo, mantendo a verificação humana onde ela importa. O sistema foi construído para lidar com falhas e interrupções, com comandos de CLI para operá-lo e documentação para que qualquer pessoa consiga usá-lo.",
    etapas: [
      {
        titulo: "Identificação do gargalo",
        descricao: "Cada prova levava mais de 30 horas. A primeira leva (HTML5, duas provas) custou cerca de 90 horas e a segunda (CSS3, duas provas), cerca de 70. Era um processo longo, repetitivo e com grande potencial de automação.",
      },
      {
        titulo: "Solução",
        descricao: "Automatizei do planejamento das questões até a inclusão no Google Forms, usando três agentes de IA (Claude, ChatGPT e Gemini) com papéis distintos e código Python para tratar os problemas previsíveis.",
      },
      {
        titulo: "Confiabilidade e operação",
        descricao: "Testes com Pytest e comandos em cli.py ajudam a identificar interrupções e questões inesperadas, tornando o sistema resistente a erros e simples de operar.",
      },
      {
        titulo: "Resultado",
        descricao: "O processo caiu de mais de 30 horas para menos de 4 por prova (1h30 de geração e 2h de verificação manual). A primeira entrega satisfatória saiu em menos de 7 dias.",
      },
    ],
    tecnologias: ["Python", "Pytest", "CLI", "JSON", "SQLite", "API Google Forms", "API Google Drive", "Documentação", "Claude", "ChatGPT", "Gemini"],
  },
};

// UniElectronics Projeto Uninove - 4 variantes
// (projeto em grupo de 7 pessoas, desenvolvido inteiramente com IA)
 
const uniEletronicsBase = {
  tipo: "projeto",
  titulo: "UniElectronics Projeto Uninove",
  repositorio: "https://github.com/HeMoreira/UniEletronicsProjetoUninove",
  media: { tipo: "video", src: VIDEOS.uniEletronics },
};
 
const uniEletronicsDesenvolvedor = {
  ...uniEletronicsBase,
  descricao: "CRUD de produtos de uma loja de eletrônicos em ASP.NET com Razor Pages, desenvolvido por um grupo de 7 pessoas. Fui responsável pelo sistema de cadastro e leitura dos produtos.",
  metricas: [
    { rotulo: "Trabalho em equipe", valor: 90 },
    { rotulo: "Adaptação a nova tecnologia", valor: 85 },
    { rotulo: "Separação de tarefas", valor: 95 },
    { rotulo: "Cumprimento de prazos", valor: 95 },
  ],
  detalhes: {
    resumo: "Ninguém do grupo conhecia ASP.NET, então o projeto foi desenvolvido com apoio de IA (Claude, Gemini e Copilot). O maior aprendizado foi organizar sete pessoas para entregar um sistema funcional em pouco tempo, dividindo o trabalho de forma que cada parte se encaixasse no todo.",
    etapas: [
      {
        titulo: "Definição do escopo",
        descricao: "Como projeto de fim de semestre, havia prazo fixo. Precisamos de um escopo que coubesse no tempo disponível, para não acabar com um sistema impossível de finalizar.",
      },
      {
        titulo: "Divisão de tarefas",
        descricao: "Partimos de um projeto já desenvolvido no Visual Studio Code, convertido para o modelo ASP.NET, e definimos páginas e processos para cada membro. Eu fiquei com o cadastro e a leitura dos produtos.",
      },
      {
        titulo: "Entrega",
        descricao: "Mesmo com prazo curto e horários limitados, entregamos um sistema funcional dentro do prazo.",
      },
    ],
    tecnologias: ["ASP.NET", "Razor Pages", "C#", "SQLite", "HTML5", "CSS3", "JavaScript", "Trabalho em equipe", "Claude", "Gemini", "Copilot"],
  },
};
 
const uniEletronicsDesenvolvedorFrontend = {
  ...uniEletronicsBase,
  descricao: "CRUD de produtos de uma loja de eletrônicos em ASP.NET com Razor Pages (HTML5, CSS3 e JavaScript), feito por um grupo de 7 pessoas que dividiu o sistema em páginas por responsável. Fui responsável pelas telas de cadastro e leitura dos produtos.",
  metricas: [
    { rotulo: "Trabalho em equipe", valor: 90 },
    { rotulo: "Planejamento", valor: 85 },
    { rotulo: "Separação de tarefas", valor: 95 },
    { rotulo: "Cumprimento de prazos", valor: 95 },
  ],
  detalhes: {
    resumo: "O sistema foi dividido em páginas, cada uma sob a responsabilidade de um integrante. Isso exige alinhamento para que as telas conversem entre si e funcionem como um único produto. O projeto foi desenvolvido com apoio de IA, porque ninguém do grupo conhecia ASP.NET, e o aprendizado principal foi trabalhar em equipe sobre uma base comum com prazo curto.",
    etapas: [
      {
        titulo: "Definição do escopo",
        descricao: "Com prazo fixo e pouco tempo de desenvolvimento, limitamos o escopo ao que seria possível entregar com qualidade em um CRUD de produtos.",
      },
      {
        titulo: "Páginas por responsável",
        descricao: "Convertemos um projeto-base do Visual Studio Code para ASP.NET com Razor Pages e atribuímos páginas e processos a cada membro. Fiquei com as páginas de cadastro e leitura dos produtos.",
      },
      {
        titulo: "Entrega",
        descricao: "Apesar das limitações de horário, o grupo entregou o sistema dentro do prazo.",
      },
    ],
    tecnologias: ["Razor Pages", "ASP.NET", "HTML5", "CSS3", "JavaScript", "C#", "Trabalho em equipe", "Claude", "Gemini", "Copilot"],
  },
};
 
const uniEletronicsDesenvolvedorDeIA = {
  ...uniEletronicsBase,
  descricao: "CRUD de uma loja de eletrônicos em ASP.NET feito por 7 pessoas sem experiência prévia na tecnologia, desenvolvido inteiramente com apoio de IA (Claude, Gemini e Copilot) e entregue dentro do prazo.",
  metricas: [
    { rotulo: "Aprendizado de nova tecnologia com IA", valor: 85 },
    { rotulo: "Trabalho em equipe", valor: 90 },
    { rotulo: "Delimitação de escopo", valor: 85 },
    { rotulo: "Cumprimento de prazos", valor: 95 },
  ],
  detalhes: {
    resumo: "Nenhum dos sete integrantes tinha conhecimento específico em ASP.NET. A IA foi o que tornou o projeto viável no prazo, mas o resultado só saiu porque o escopo foi bem delimitado e o trabalho dividido para que cada pessoa conduzisse sua parte com os modelos de IA. Fui responsável pelo cadastro e pela leitura dos produtos.",
    etapas: [
      {
        titulo: "Escopo realista",
        descricao: "Sabendo que o grupo aprenderia a tecnologia durante o projeto, definimos um escopo que a IA e o tempo disponível conseguissem sustentar.",
      },
      {
        titulo: "Cada um conduz a sua parte",
        descricao: "Dividimos páginas e processos entre os membros, e cada um usou Claude, Gemini e Copilot para desenvolver o que lhe cabia sobre um projeto-base comum.",
      },
      {
        titulo: "Entrega",
        descricao: "O sistema foi entregue funcional dentro do prazo, mostrando que IA com planejamento e divisão de trabalho viabiliza projetos em tecnologias novas.",
      },
    ],
    tecnologias: ["Claude", "Gemini", "Copilot", "ASP.NET", "Razor Pages", "C#", "SQLite", "Trabalho em equipe"],
  },
};
 
const uniEletronicsSuporteDeTI = {
  ...uniEletronicsBase,
  descricao: "CRUD de uma loja de eletrônicos em ASP.NET feito por 7 pessoas com limitações de hardware e de horário. A organização do grupo e a adaptação do fluxo de trabalho foram o que permitiu entregar no prazo.",
  metricas: [
    { rotulo: "Trabalho em equipe", valor: 90 },
    { rotulo: "Adaptação a limitações", valor: 90 },
    { rotulo: "Separação de tarefas", valor: 95 },
    { rotulo: "Cumprimento de prazos", valor: 95 },
  ],
  detalhes: {
    resumo: "O principal desafio foi de recursos e de organização, não só de código: vários integrantes não tinham computador capaz de rodar o Visual Studio, e o desenvolvimento era limitado ao horário de aula. Adaptamos o fluxo de trabalho, dividimos as tarefas e entregamos dentro do prazo, com apoio de IA, já que ninguém do grupo conhecia ASP.NET.",
    etapas: [
      {
        titulo: "Mapeamento das limitações",
        descricao: "Identificamos as restrições do grupo: prazo fixo, tempo de desenvolvimento limitado ao horário de aula e computadores sem capacidade para o Visual Studio. O escopo foi ajustado a essa realidade.",
      },
      {
        titulo: "Adaptação do fluxo de trabalho",
        descricao: "Partimos de um projeto já desenvolvido no Visual Studio Code, convertido para ASP.NET, e distribuímos páginas e processos entre os membros. Fiquei com o cadastro e a leitura dos produtos.",
      },
      {
        titulo: "Entrega",
        descricao: "Mesmo com as restrições, entregamos um sistema funcional dentro do prazo.",
      },
    ],
    tecnologias: ["Trabalho em equipe", "Organização de tarefas", "Adaptação a limitações", "ASP.NET", "C#", "SQLite", "Visual Studio Code", "Claude", "Gemini", "Copilot"],
  },
};

// Newsletter "Torne-se um Programador Melhor" - geral
 
const torneSeUmProgramadorMelhorNewsletter = {
  tipo: "projeto",
  titulo: "Torne-se um Programador Melhor - Newsletter",
  descricao: "Newsletter quinzenal no LinkedIn, com cerca de 250 assinantes, que ensina de forma profunda o que os cursos convencionais raramente abordam, com provas de revisão para fixar os fundamentos.",
  media: { tipo: "video", src: VIDEOS.newsletterLinkedin },
  metricas: [
    { rotulo: "Criação de conteúdo", valor: 90 },
    { rotulo: "Profundidade técnica", valor: 85 },
    { rotulo: "Criação de provas de revisão", valor: 90 },
    { rotulo: "Pesquisa e aprendizado contínuo", valor: 90 },
  ],
  detalhes: {
    resumo: "'Porque o mundo já está cheio de cursos de 'Programação Básica com Python', então vamos fazer algo diferente...'",
    etapas: [
      {
        titulo: "Surgimento e propósito",
        descricao: "A newsletter nasceu da minha vontade de compartilhar conhecimento de forma gratuita e da frustração com a quantidade de conteúdo básico já existente. O foco é ensinar de forma profunda assuntos que raramente aparecem em cursos convencionais, mas que fazem diferença no dia a dia de quem desenvolve.",
      },
      {
        titulo: "Temas e rotina",
        descricao: "Com publicação quinzenal e mais de cinco edições, já abordei HTML5, CSS3, Modelagem Matemática, Uso inteligente de LLMs, Prompt Engineering e acessibilidade no desenvolvimento web, sempre buscando explicar de forma simples e completa.",
      },
      {
        titulo: "Provas de revisão",
        descricao: "Cada leva de conteúdo vem com provas focadas em revisão, para que os fundamentos não sejam esquecidos enquanto avançamos para assuntos mais complexos. Para dar conta desse trabalho, criei o Exam Flow Automation.",
      },
      {
        titulo: "Desafios do conteúdo",
        descricao: "Identificar conteúdo que vive nas trincheiras dos assuntos convencionais não é fácil. Sigo estudando para fortalecer meus conhecimentos e descobrir formas cada vez mais simples e completas de explicá-lo.",
      },
    ],
    tecnologias: ["Criação de Conteúdo", "LinkedIn", "Canva", "Google Forms", "HTML5", "CSS3", "Modelagem Matemática", "Prompt Engineering", "Acessibilidade Web", "Pesquisa e aprendizado contínuo"],
  },
};

// Imaginaria-Imobiliária - 3 variantes
 
const imaginariaImobiliariaBase = {
  tipo: "projeto",
  titulo: "Imaginaria-Imobiliária",
  repositorio: "https://github.com/HeMoreira/imaginaria-imobiliaria",
  media: {
    tipo: "video",
    src: VIDEOS.imaginariaImobiliaria,
    alt: "Vídeo ilustrativo do projeto",
  },
};
 
const imaginariaImobiliariaDesenvolvedor = {
  ...imaginariaImobiliariaBase,
  descricao: "Site completo de anúncio e venda de imóveis em Flask, com CRUD para administradores, autenticação, mapas com Leaflet e camadas de segurança baseadas no OWASP Top 10. Desenvolvido em 1 mês.",
  metricas: [
    { rotulo: "Integração com backend", valor: 95 },
    { rotulo: "Segurança", valor: 90 },
    { rotulo: "Processo de testagem", valor: 80 },
    { rotulo: "Documentação de processos", valor: 65 },
  ],
  detalhes: {
    resumo: "Um sistema real, não só uma interface: autenticação de administradores, CRUD completo de imóveis, validação de endereços com mapa, e uma camada de segurança que inclui hash de senhas, proteção CSRF, rate limit com banimento temporário por IP, logs e validação de todos os formulários, com base no OWASP Top 10 completo. Cada decisão foi tomada pensando em escopo, prazo e quem usaria o sistema.",
    etapas: [
      {
        titulo: "Escolhas técnicas conscientes",
        descricao: "Escolhi o Flask pelo prazo de 1 mês, sabendo que o Django traria mais recursos nativos de segurança, e compensei com extensões: Flask-Login (autenticação), Flask-WTF (formulários e CSRF), Flask-Talisman (cabeçalhos de segurança), Flask-Limiter (rate limit) e Werkzeug (hash de senhas).",
      },
      {
        titulo: "Banco de dados e migrações",
        descricao: "Modelagem com SQLAlchemy (Flask-SQLAlchemy) e controle de versão do esquema com Flask-Migrate (Alembic).",
      },
      {
        titulo: "Funcionalidades do administrador",
        descricao: "CRUD completo de imóveis, com endereço (ou coordenadas) validado pelo Leaflet e informações como o metrô mais próximo em até 1 km. O cadastro de administradores é feito só pelo terminal, evitando uma tela a mais para algo que poucas pessoas usariam.",
      },
      {
        titulo: "Mapas sem custo",
        descricao: "Usei o Leaflet em vez da API do Google Maps, pois as necessidades (pontos e ícones personalizados) eram simples e não justificavam um custo desnecessário.",
      },
      {
        titulo: "Revisão e ajustes",
        descricao: "Revisei o código gerado com apoio de IA para corrigir imprecisões e garantir que as medidas de segurança estivessem de fato aplicadas.",
      },
    ],
    tecnologias: ["Python", "Flask", "SQLAlchemy", "Flask-SQLAlchemy", "Flask-Migrate", "Flask-Login", "Flask-WTF", "WTForms", "Flask-Talisman", "Flask-Limiter", "Werkzeug", "Jinja2", "Leaflet", "Segurança (OWASP)", "Sistema de Logs", "Git"],
  },
};
 
const imaginariaImobiliariaDesenvolvedorFrontend = {
  ...imaginariaImobiliariaBase,
  descricao: "Site de anúncio e venda de imóveis com interface pensada para um público mais velho: contraste cuidadoso, design simples e mapas interativos com Leaflet. Decisões de design baseadas na análise de sites semelhantes.",
  metricas: [
    { rotulo: "Design de Interfaces", valor: 80 },
    { rotulo: "Pesquisa de design", valor: 85 },
    { rotulo: "Acessibilidade e contraste", valor: 80 },
    { rotulo: "Mapas interativos (Leaflet)", valor: 85 },
  ],
  detalhes: {
    resumo: "O público-alvo definiu o design. Antes de abrir o editor, analisei sites de venda de imóveis para entender quais propriedades de objetos e escolhas de design funcionam para pessoas mais velhas, e apliquei cuidados de contraste e simplicidade. O resultado é uma interface limpa e responsiva, integrada a um sistema real em Flask com templates Jinja2.",
    etapas: [
      {
        titulo: "Pesquisa de design",
        descricao: "Analisei com calma cada detalhe de sites semelhantes para identificar propriedades de objetos e escolhas de design que combinam com o público-alvo.",
      },
      {
        titulo: "Design para um público mais velho",
        descricao: "Defini contraste, hierarquia e navegação pensando em conforto visual e facilidade de uso, antes de qualquer decisão estética.",
      },
      {
        titulo: "Mapas com Leaflet",
        descricao: "Os mapas mostram os imóveis e pontos de interesse, como o metrô mais próximo em até 1 km, com ícones personalizados para cada tipo de ponto. Escolhi o Leaflet para evitar os custos da API do Google Maps em tarefas simples.",
      },
      {
        titulo: "Implementação com IA e revisão",
        descricao: "Com a base definida, usei Claude e Gemini para o trabalho braçal, refinando os prompts por algumas horas. Depois, revisei e corrigi cada ponto fora do planejado.",
      },
    ],
    tecnologias: ["UX", "UI", "HTML5", "CSS3", "JavaScript", "Jinja2", "Leaflet", "Design Responsivo", "Acessibilidade e contraste", "Pesquisa de design", "Claude", "Gemini", "Git"],
  },
};
 
const imaginariaImobiliariaDesenvolvedorDeIA = {
  ...imaginariaImobiliariaBase,
  descricao: "Site completo de anúncio e venda de imóveis desenvolvido em 1 mês com apoio de IA (Claude e Gemini): segurança em camadas, código organizado e design limpo, com as decisões de arquitetura tomadas por mim.",
  metricas: [
    { rotulo: "Integração com backend", valor: 95 },
    { rotulo: "Segurança", valor: 90 },
    { rotulo: "Revisão do código gerado", valor: 85 },
    { rotulo: "Design de Interfaces", valor: 80 },
  ],
  detalhes: {
    resumo: "A IA escreveu a maior parte do código, mas as decisões que moldaram o sistema foram minhas: escolher o Flask pelo prazo, usar o Leaflet para evitar o custo do Google Maps, cadastrar administradores apenas pelo terminal e exigir uma segurança em camadas baseada no OWASP Top 10. O trabalho foi planejar, pedir com precisão e revisar o que voltou.",
    etapas: [
      {
        titulo: "Pesquisa e requisitos",
        descricao: "Antes de abrir qualquer chat, analisei sites semelhantes e defini o que o produto e o público-alvo exigiam: usabilidade para pessoas mais velhas, gestão de imóveis por administradores e segurança.",
      },
      {
        titulo: "Decisões de arquitetura",
        descricao: "Escolhi Flask pelo prazo de 1 mês, Leaflet para os mapas, cadastro de admins só pelo terminal e uma pilha de segurança com Flask-Login, Flask-WTF, Flask-Talisman e Flask-Limiter.",
      },
      {
        titulo: "Vibe Coding consciente",
        descricao: "Com a base definida, usei Claude e Gemini para fazer o trabalho braçal. Algumas horas refinando os prompts garantiram que o resultado cumprisse os requisitos.",
      },
      {
        titulo: "Revisão do que foi gerado",
        descricao: "Sempre sobra algum ponto fora da curva. Como domino as tecnologias usadas, identifiquei e corrigi cada imprecisão, inclusive conferindo se as medidas de segurança estavam realmente aplicadas.",
      },
    ],
    tecnologias: ["Claude", "Gemini", "Prompt Engineering", "Python", "Flask", "SQLAlchemy", "Flask-Migrate", "Flask-Login", "Flask-WTF", "Flask-Talisman", "Flask-Limiter", "Jinja2", "Leaflet", "Segurança (OWASP)", "Git"],
  },
};

// Brawl Stars Brawler Picker - 3 variantes
 
const brawlStarsBrawlerPickerBase = {
  tipo: "projeto",
  titulo: "Brawl Stars Brawler Picker",
  repositorio: "https://github.com/HeMoreira/Brawl-Stars-Brawler-Picker",
  media: { tipo: "video", src: VIDEOS.brawlerPicker },
};
 
const brawlStarsBrawlerPickerDesenvolvedor = {
  ...brawlStarsBrawlerPickerBase,
  descricao: "Site em Django que compara personagens de 'Brawl Stars' e indica as melhores combinações de acordo com o mapa, aliados e inimigos, a partir de um modelo matemático baseado em características reais do jogo e dados mantidos em Excel.",
  metricas: [
    { rotulo: "Solução de problemas", valor: 95 },
    { rotulo: "Modelagem matemática", valor: 85 },
    { rotulo: "Integração com Excel", valor: 85 },
    { rotulo: "Escalabilidade", valor: 70 },
  ],
  detalhes: {
    resumo: "Cada brawler (e seus acessórios, poderes-estrela e hipercarga) é descrito por características numeradas de 0 a 10. O sistema compara as proficiências de aliados, inimigos e mapa para chegar à qualidade final de cada escolha. As definições são mantidas em Excel e um script atualiza o banco de dados a partir da planilha.",
    etapas: [
      {
        titulo: "Modelo de cálculo",
        descricao: "Os cálculos incluem agrupamento de características para simplificar contas, sinergia entre características, fraquezas contra outras e pontos especialmente úteis contra determinadas características. As classes dos brawlers servem apenas para pesquisa, e a qualidade final vem das proficiências em cada característica.",
      },
      {
        titulo: "Dados confiáveis",
        descricao: "Os dados vêm de características reais do jogo. Poucos detalhes foram presumidos para equilibrar o modelo, como a facilidade de acerto de projéteis considerando hitboxes maiores ou menores.",
      },
      {
        titulo: "Excel como fonte de dados",
        descricao: "O Excel define brawlers e seus componentes, já com alguns cálculos simples. O pandas lê a planilha e um script atualiza o banco, mantendo o banco apenas como acompanhamento e permitindo editar tudo no Excel.",
      },
      {
        titulo: "Backend e revisão",
        descricao: "O backend em Django integra o modelo à interface. Usei IA para acelerar o código e revisei o que saiu fora do esperado, em especial a lógica, que é onde modelos de linguagem mais falham em problemas específicos.",
      },
    ],
    tecnologias: ["Python", "Django", "SQLite", "pandas", "Excel", "Modelagem Matemática", "HTML5", "CSS3", "JavaScript", "Claude", "ChatGPT", "Gemini", "Git", "Github"],
  },
};
 
const brawlStarsBrawlerPickerDesenvolvedorFrontend = {
  ...brawlStarsBrawlerPickerBase,
  descricao: "Site que apresenta dados complexos de 'Brawl Stars' de forma clara e com estética própria, que conversa com o jogo: simples para quem quer só o resultado e detalhado para quem quer entender os números.",
  metricas: [
    { rotulo: "Design de Interfaces", valor: 95 },
    { rotulo: "Coesão visual com o tema", valor: 90 },
    { rotulo: "Organização da informação", valor: 85 },
    { rotulo: "Solução de problemas", valor: 95 },
  ],
  detalhes: {
    resumo: "O desafio de front-end foi mostrar muita informação sem poluir a tela e com uma estética coerente com o jogo. A IA gera bons designs modernos para problemas comuns, mas aqui o design moderno genérico não combinava com as imagens coloridas e cartunescas dos brawlers. Refiz o estilo para que tudo seguisse uma única identidade.",
    etapas: [
      {
        titulo: "Informação sem poluição",
        descricao: "O site apresenta múltiplos dados sobre os brawlers. Era preciso dar opções de detalhe para quem quer entender os números sem poluir a tela de quem só quer o resultado simples e rápido.",
      },
      {
        titulo: "O problema do design moderno genérico",
        descricao: "O código gerado trouxe os elementos de sempre do design moderno. Ao ver isso ao lado das imagens dos brawlers e dos seus seletores, com estética colorida e cartunesca, ficou claro que não funcionava: inputs, cards e status não conversavam com as imagens.",
      },
      {
        titulo: "Redesenho coeso",
        descricao: "Refiz o estilo de vários elementos para seguir uma única estética que remetesse ao jogo, gerando familiaridade com o público-alvo e coesão entre todos os componentes da página.",
      },
      {
        titulo: "Implementação com IA",
        descricao: "Claude, ChatGPT e Gemini aceleraram o código, com prompts refinados por algumas horas. As decisões de design e a revisão final foram minhas.",
      },
    ],
    tecnologias: ["UX", "UI", "HTML5", "CSS3", "JavaScript", "Design coeso com o tema", "Organização da informação", "Claude", "ChatGPT", "Gemini", "Git", "Github"],
  },
};
 
const brawlStarsBrawlerPickerDesenvolvedorDeIA = {
  ...brawlStarsBrawlerPickerBase,
  descricao: "Site em Django que combina um modelo matemático próprio e dados em Excel para sugerir combinações de 'Brawl Stars'. Um projeto em que a IA ajudou na execução, mas a lógica, o equilíbrio das fórmulas e a estética exigiram decisões minhas.",
  metricas: [
    { rotulo: "Solução de problemas", valor: 95 },
    { rotulo: "Modelagem matemática", valor: 85 },
    { rotulo: "Integração com Excel", valor: 85 },
    { rotulo: "Design de Interfaces", valor: 95 },
  ],
  detalhes: {
    resumo: "Modelos de linguagem são ótimos para sites convencionais, mas deixam a desejar com problemas específicos. Este projeto mostra onde a IA ajudou (estrutura, código repetitivo) e onde precisei assumir: equilibrar fórmulas para que os resultados fizessem sentido e redesenhar a interface quando o resultado padrão não servia.",
    etapas: [
      {
        titulo: "Definição dos requisitos",
        descricao: "O site usa um modelo matemático para comparar brawlers com base em proficiências de 0 a 10 em cada característica, considerando aliados, inimigos e mapa. Balancear as fórmulas e manter o design acessível foi desafio tanto de backend quanto de front-end.",
      },
      {
        titulo: "Vibe Coding consciente",
        descricao: "Com a base definida, usei Claude, ChatGPT e Gemini para o trabalho braçal. Algumas horas refinando os prompts ajudaram a garantir que o resultado cumprisse os requisitos.",
      },
      {
        titulo: "O que a IA não resolveu sozinha",
        descricao: "O design entregue era o moderno genérico de sempre e não combinava com a estética cartunesca do jogo. A lógica das fórmulas também precisou de ajuste fino. Tive que identificar esses problemas e propor as soluções.",
      },
      {
        titulo: "Revisão e ajustes",
        descricao: "Refiz o estilo de vários elementos para uma estética única e conferi os resultados do modelo para garantir que fizessem sentido dentro do jogo.",
      },
    ],
    tecnologias: ["Django", "Python", "SQLite", "pandas", "Excel", "Modelagem Matemática", "Prompt Engineering", "Claude", "ChatGPT", "Gemini", "HTML5", "CSS3", "JavaScript", "Git", "Github"],
  },
};

// Professor de Python - geral e SuporteDeTI
 
const professorPythonBase = {
  tipo: "experiencia",
  titulo: "Professor de Python",
  media: { tipo: "video", src: VIDEOS.professorPython },
};
 
const professorPython = {
  ...professorPythonBase,
  descricao: "Entre agosto de 2025 e fevereiro de 2026, fui professor particular de Python para amigos e conhecidos, com aulas pensadas para quem estava começando, o que me deu experiência real com comunicação clara e didática.",
  metricas: [
    { rotulo: "Organização", valor: 90 },
    { rotulo: "Preparo de apresentações", valor: 90 },
    { rotulo: "Didática e Comunicação", valor: 95 },
    { rotulo: "Experiência Real", valor: 90 },
  ],
  detalhes: {
    resumo: "Já tinha o hábito de ensinar programação para meu pai e amigos de forma casual. A partir de agosto de 2025, isso evoluiu para aulas pagas para conhecidos e pais de amigos, a maioria com mais de 40 anos.",
    etapas: [
      {
        titulo: "Slides estruturados em PBL",
        descricao: "Antes de cada aula, preparei apresentações no Canva e no PowerPoint, estruturadas com base em PBL (Problem-Based Learning), partindo de problemas práticos para ensinar cada conceito.",
      },
      {
        titulo: "Didática e paciência",
        descricao: "Como a maioria dos alunos tinha mais de 40 anos, me esforcei para explicar de forma clara, parando para entender cada dúvida assim que surgia, com calma e empatia.",
      },
      {
        titulo: "Aprendizado contínuo",
        descricao: "Analisando o perfil dos alunos, fui adaptando o material para ligar problemas novos aos já vistos e facilitar o aprendizado.",
      },
    ],
    tecnologias: ["Python", "PBL (Problem-Based Learning)", "PowerPoint", "Canva", "Documentação", "Didática e comunicação"],
  },
};
 
const professorPythonSuporteDeTI = {
  ...professorPythonBase,
  descricao: "Entre agosto de 2025 e fevereiro de 2026, dei aulas particulares de Python para conhecidos, a maioria acima de 40 anos, incluindo a orientação de como instalar e configurar os softwares usados no curso.",
  metricas: [
    { rotulo: "Paciência e empatia", valor: 95 },
    { rotulo: "Comunicação com público leigo", valor: 95 },
    { rotulo: "Orientação de instalação de software", valor: 90 },
    { rotulo: "Material de apoio", valor: 90 },
  ],
  detalhes: {
    resumo: "Ensinar adultos mais velhos exige a mesma paciência e clareza de um bom suporte: explicar sem jargão, guiar passo a passo e não deixar ninguém para trás. Além do conteúdo, orientei os alunos a instalar e configurar os softwares usados ao longo do curso.",
    etapas: [
      {
        titulo: "Orientação de instalação",
        descricao: "Guiei os alunos na instalação dos programas usados no curso, adaptando a explicação ao nível de familiaridade de cada um, inclusive de pessoas mais velhas com pouca experiência com tecnologia.",
      },
      {
        titulo: "Material de apoio",
        descricao: "Preparei slides no Canva e no PowerPoint, estruturados com base em PBL (Problem-Based Learning), para apoiar cada aula com exemplos práticos e passo a passo.",
      },
      {
        titulo: "Paciência e empatia",
        descricao: "Quando uma dúvida surgia, eu parava para entendê-la com calma antes de seguir, e ia adaptando o material conforme o perfil dos alunos.",
      },
    ],
    tecnologias: ["Orientação de instalação de software", "Python", "PBL (Problem-Based Learning)", "PowerPoint", "Canva", "Comunicação com público leigo", "Documentação"],
  },
};

// Crazy Chess 2.0 (refatoração da versão de 2025, que aparece mais abaixo)
 
const crazyChessBase = {
  tipo: "projeto",
  repositorio: "https://github.com/HeMoreira/Crazy-Chess",
  media: { tipo: "video", src: VIDEOS.crazyChess },
};
 
const crazyChess2 = {
  ...crazyChessBase,
  titulo: "Crazy Chess 2.0",
  descricao: "Refatoração completa do meu jogo de xadrez em Python no console, com foco em legibilidade, organização, escalabilidade e otimização, aplicando princípios S.O.L.I.D, orientação a objetos e algoritmos mais eficientes.",
  metricas: [
    { rotulo: "Lógica de Programação", valor: 95 },
    { rotulo: "Limpeza de Código", valor: 95 },
    { rotulo: "Orientação a Objetos e SOLID", valor: 85 },
    { rotulo: "Algoritmos", valor: 80 },
  ],
  detalhes: {
    resumo: "A segunda versão não muda o que o jogo faz, mas muda como ele é construído: o código foi reorganizado para ser mais legível, fácil de manter e rápido, aplicando os princípios S.O.L.I.D e conhecimento de algoritmos.",
    etapas: [
      {
        titulo: "Objetivo da refatoração",
        descricao: "No início de 2025 criei um jogo de xadrez em Python, mas o código estava desorganizado e com problemas de performance. A atualização teve como objetivo deixá-lo mais limpo e otimizado.",
      },
      {
        titulo: "Refatoração do código",
        descricao: "Reestruturei o código para melhorar a legibilidade e a manutenção, aplicando orientação a objetos, os princípios S.O.L.I.D e boas práticas de codificação.",
      },
      {
        titulo: "Otimização e escalabilidade",
        descricao: "Revisei os processos do jogo com conhecimento de algoritmos para ganhar desempenho e deixar o projeto pronto para evoluir sem que cada mudança quebre o que já existe.",
      },
    ],
    tecnologias: ["Python", "Lógica de Programação", "Algoritmos", "Orientação a Objetos", "Princípios SOLID", "Limpeza de Código", "Documentação", "Git", "Github"],
  },
};

// 2025
 
// Formação Técnico em Informática (FIOCRUZ) - 4 variantes
 
const formacaoTecnicoEmInformaticaBase = {
  tipo: "experiencia",
  titulo: "Formação Técnico em Informática",
  media: { tipo: "imagem", src: "projetos/formacao_tecnico_informatica.webp" },
};
 
const formacaoTecnicoEmInformaticaDesenvolvedor = {
  ...formacaoTecnicoEmInformaticaBase,
  descricao: "Curso técnico de informática na FIOCRUZ, com formação em lógica de programação e algoritmos (Python), desenvolvimento web (HTML, CSS e JavaScript), banco de dados com SQL e análise de sistemas.",
  metricas: [
    { rotulo: "Desenvolvimento de Sistemas", valor: 95 },
    { rotulo: "Lógica de Programação", valor: 90 },
    { rotulo: "Banco de Dados e SQL", valor: 80 },
    { rotulo: "Trabalho em Equipe", valor: 95 },
  ],
  detalhes: {
    resumo: "Aqui comecei a construir minha base como desenvolvedor: lógica de programação e algoritmos com Python, programação orientada a objetos, criação de sites e aplicações com HTML, CSS e JavaScript, modelagem de dados e consultas SQL. Aprendi também a levantar requisitos e planejar soluções, o que ajuda a entender o problema antes de escrever código.",
    tecnologias: ["Lógica de Programação e Algoritmos", "Python", "Programação Orientada a Objetos", "HTML5", "CSS3", "JavaScript", "Banco de Dados e SQL", "Modelagem de Dados", "Análise de Sistemas", "Levantamento de requisitos"],
  },
};
 
const formacaoTecnicoEmInformaticaDesenvolvedorFrontend = {
  ...formacaoTecnicoEmInformaticaBase,
  descricao: "Curso técnico de informática na FIOCRUZ, com formação em desenvolvimento web e interfaces gráficas (HTML, CSS e JavaScript), apoiada por lógica de programação e análise de requisitos.",
  metricas: [
    { rotulo: "Desenvolvimento Web", valor: 90 },
    { rotulo: "Lógica de Programação", valor: 90 },
    { rotulo: "Análise de Requisitos", valor: 80 },
    { rotulo: "Trabalho em Equipe", valor: 95 },
  ],
  detalhes: {
    resumo: "Foi neste curso que comecei a criar sites e aplicações com HTML, CSS e JavaScript e interfaces gráficas. A lógica de programação e a análise de sistemas completaram a formação, ensinando a transformar a necessidade de um cliente em uma tela que funcione.",
    tecnologias: ["Desenvolvimento Web", "HTML5", "CSS3", "JavaScript", "Interfaces gráficas", "Lógica de Programação e Algoritmos", "Análise de Sistemas", "Levantamento de requisitos"],
  },
};
 
const formacaoTecnicoEmInformaticaDesenvolvedorDeIA = {
  ...formacaoTecnicoEmInformaticaBase,
  descricao: "Curso técnico de informática na FIOCRUZ que me deu a base de lógica, algoritmos, banco de dados e segurança que hoje uso para planejar o trabalho com IA e revisar o que ela gera.",
  metricas: [
    { rotulo: "Lógica de Programação", valor: 90 },
    { rotulo: "Banco de Dados e SQL", valor: 80 },
    { rotulo: "Análise de Sistemas", valor: 80 },
    { rotulo: "Trabalho em Equipe", valor: 95 },
  ],
  detalhes: {
    resumo: "Usar IA com qualidade depende de saber o que pedir e como avaliar a resposta. O curso me deu essa base: lógica e algoritmos em Python para avaliar o raciocínio do código, banco de dados e SQL, levantamento de requisitos para dar contexto aos prompts e noções de segurança da informação para não aceitar resultados inseguros.",
    tecnologias: ["Lógica de Programação e Algoritmos", "Python", "Banco de Dados e SQL", "Análise de Sistemas", "Levantamento de requisitos", "Segurança da Informação"],
  },
};
 
const formacaoTecnicoEmInformaticaSuporteDeTI = {
  ...formacaoTecnicoEmInformaticaBase,
  descricao: "Curso técnico de informática na FIOCRUZ com foco em montagem e manutenção de computadores, sistemas operacionais Windows e Linux, redes, segurança da informação e atendimento ao cliente.",
  metricas: [
    { rotulo: "Operação de Hardware e Software", valor: 90 },
    { rotulo: "Sistemas Operacionais (Windows e Linux)", valor: 85 },
    { rotulo: "Redes e Segurança Digital", valor: 80 },
    { rotulo: "Trabalho em Equipe", valor: 95 },
  ],
  detalhes: {
    resumo: "A formação cobre tudo que um técnico precisa no dia a dia: identificar componentes e diagnosticar falhas, instalar, configurar e particionar sistemas Windows e Linux, montar redes com cabeamento estruturado e TCP/IP, configurar redes locais e sem fio, e proteger usuários contra phishing, senhas fracas e ataques de força bruta. Também inclui o Pacote Office, a LGPD e o atendimento ao cliente.",
    tecnologias: ["Montagem e Manutenção de Computadores", "Diagnóstico de falhas", "Windows e Linux", "Cabeamento estruturado", "TCP/IP", "Redes locais e Wireless (LAN, WAN)", "Segurança da Informação", "2FA e senhas fortes", "Pacote Office", "LGPD", "Atendimento ao cliente"],
  },
};

// Projetos pequenos de 2025 (apenas versão geral)
 
const consultationStation = {
  tipo: "projeto",
  titulo: "Consultation Station",
  descricao: "Sistema web de agendamento de consultas em Django, feito em 2025. Clientes marcam consultas e administradores gerenciam e visualizam todos os agendamentos.",
  repositorio: "https://github.com/HeMoreira/Consultation-Station",
  media: { tipo: "video", src: VIDEOS.consultationStation },
  metricas: [
    { rotulo: "Integração com Backend", valor: 85 },
    { rotulo: "Modelagem de dados", valor: 75 },
    { rotulo: "Escalabilidade", valor: 60 },
    { rotulo: "Design de Interfaces", valor: 55 },
  ],
  detalhes: {
    resumo: "Projeto de aprendizado do framework Django que separa o que o cliente pode fazer (agendar consultas) do que o administrador pode fazer (gerenciar e visualizar todos os agendamentos). Reúne front-end, back-end e banco de dados em um sistema completo.",
    tecnologias: ["Django", "Python", "SQLite", "HTML5", "CSS3", "Git", "Github"],
  },
};
 
const aiTests = {
  tipo: "projeto",
  titulo: "AI-Tests",
  descricao: "Avaliação de 2025 que comparou Claude, Gemini, Copilot, ChatGPT e DeepSeek com critérios padronizados e resultados documentados. O valor está na iniciativa e no método, já que os dados de hoje estão desatualizados.",
  repositorio: "https://github.com/HeMoreira/AI-Tests",
  media: { tipo: "video", src: VIDEOS.aiTests, alt: "Vídeo ilustrativo do projeto" },
  metricas: [
    { rotulo: "Documentação de processos", valor: 95 },
    { rotulo: "Padronização dos testes", valor: 85 },
    { rotulo: "Processo de testagem", valor: 80 },
    { rotulo: "Design de apresentações", valor: 65 },
  ],
  detalhes: {
    resumo: "Em 2025, decidi comparar as principais plataformas de IA de forma organizada, com critérios iguais para todas e tudo documentado. Os resultados envelheceram, porque as plataformas mudam rápido, mas o método (testes padronizados, uma segunda chance justa e registro de cada dificuldade) continua válido.",
    etapas: [
      {
        titulo: "Critérios de avaliação",
        descricao: "Cada IA teve de resolver 3 problemas simples (sintaxe, erro de lógica e explicação com solução de um problema), escrever um guia de instalação do framework Django e desenvolver um e-commerce.",
      },
      {
        titulo: "Teste justo",
        descricao: "No e-commerce, todas as IAs receberam o mesmo prompt. Se uma não entendesse, o texto era retrabalhado uma única vez com base nas dificuldades, como última chance de fazer o projeto funcionar. As duas tentativas e as dificuldades foram documentadas.",
      },
      {
        titulo: "Pontos fortes e fracos",
        descricao: "Para cada critério, apontei os pontos fortes e fracos de cada plataforma. As anotações foram organizadas com Trello e Word.",
      },
      {
        titulo: "Apresentação",
        descricao: "Para tornar o resultado acessível ao público geral, os documentos foram reorganizados em uma apresentação curta no Canva e no PowerPoint, focada no essencial.",
      },
    ],
    tecnologias: ["Claude", "Gemini", "ChatGPT", "Copilot", "DeepSeek", "Django", "Trello", "Word", "PowerPoint", "Canva", "Documentação"],
  },
};
 
const djangoMango = {
  tipo: "projeto",
  titulo: "Django Mango",
  descricao: "Pequeno site de 2025 em Django em que clicar em uma manga aumenta um contador de cliques. Um projeto simples, feito para aprender o framework com foco em testes e integração com back-end.",
  repositorio: "https://github.com/HeMoreira/Django-Mango",
  media: { tipo: "video", src: VIDEOS.djangoMango },
  metricas: [
    { rotulo: "Integração com Backend", valor: 85 },
    { rotulo: "Desenvolvimento de Testes", valor: 90 },
    { rotulo: "Escalabilidade", valor: 50 },
    { rotulo: "Design de Interfaces", valor: 55 },
  ],
  detalhes: {
    resumo: "Teste de integração com o Django, com foco em desenvolver testes e integrar o back-end com a página, usando um projeto simples para focar em aprender o framework.",
    tecnologias: ["Django", "Python", "SQLite", "HTML5", "CSS3", "Testes", "Git", "Github"],
  },
};
 
const crazyChess1 = {
  ...crazyChessBase,
  titulo: "Crazy Chess",
  descricao: "Jogo de xadrez em Python no console, com movimentação de peças, xeque, xeque-mate, empate, afogamento, promoção de peão e roque. Um projeto de 2025 para treinar lógica de programação, algoritmos e orientação a objetos.",
  metricas: [
    { rotulo: "Lógica de Programação", valor: 85 },
    { rotulo: "Modelagem de regras", valor: 80 },
    { rotulo: "Algoritmos", valor: 50 },
    { rotulo: "Limpeza de Código", valor: 45 },
  ],
  detalhes: {
    resumo: "Projeto em que levei meus conhecimentos de Python no console a um nível mais complexo, implementando as regras do xadrez completas. Funcionou, mas o código ficou desorganizado, o que motivou a refatoração que deu origem ao Crazy Chess 2.0.",
    etapas: [
      {
        titulo: "Objetivo do projeto",
        descricao: "Já tinha feito projetos em Python no console, mas queria algo mais complexo e desafiador. Decidi criar um jogo de xadrez com todas as regras: movimentação, xeque, xeque-mate, empate, afogamento, promoção de peão e roque.",
      },
      {
        titulo: "Dificuldades",
        descricao: "O projeto exigiu implementar regras complexas, a lógica de movimentação das peças e a verificação das condições de vitória e empate. Até mecânicas que parecem simples, como o roque e o afogamento, exigiram atenção e estudo para funcionar corretamente.",
      },
      {
        titulo: "Aprendizado",
        descricao: "Aprendi bastante sobre lógica de programação, algoritmos e orientação a objetos, e a importância de planejar e organizar o código para facilitar a manutenção.",
      },
      {
        titulo: "O que ficou para melhorar",
        descricao: "A gestão de estados do jogo e a lógica das regras ficaram complexas e desorganizadas. Isso foi corrigido na refatoração posterior (Crazy Chess 2.0), que resultou em um código mais limpo e eficiente.",
      },
    ],
    tecnologias: ["Python", "Lógica de Programação", "Orientação a Objetos", "Documentação", "Git", "Github"],
  },
};
 
const flaskTask = {
  tipo: "projeto",
  titulo: "Flask Task",
  descricao: "Pequeno site de 2025 em Flask em que você adiciona produtos a uma lista de compras e vê o valor total no final. Feito para aprender o framework e a integração com banco de dados.",
  repositorio: "https://github.com/HeMoreira/Flask-Task",
  media: { tipo: "video", src: VIDEOS.flaskTask },
  metricas: [
    { rotulo: "Integração com Backend", valor: 85 },
    { rotulo: "Persistência de dados", valor: 75 },
    { rotulo: "Escalabilidade", valor: 60 },
    { rotulo: "Design de Interfaces", valor: 55 },
  ],
  detalhes: {
    resumo: "Teste de integração com o Flask, usando um projeto simples (uma lista de compras com cálculo do total) para aprender o framework, os templates e a persistência dos dados.",
    tecnologias: ["Flask", "Jinja2", "Python", "SQLAlchemy", "HTML5", "CSS3", "Git", "Github"],
  },
};
 
const tabelaDeBrawlersExcel = {
  tipo: "projeto",
  titulo: "Tabela de Brawlers no Excel",
  descricao: "Planilha de 2025 com todos os brawlers de 'Brawl Stars' que calcula a melhor combinação para cada mapa, considerando as habilidades de cada personagem e as características do mapa.",
  media: { tipo: "video", src: VIDEOS.tabelaDeBrawlersExcel },
  metricas: [
    { rotulo: "Análise de Dados", valor: 85 },
    { rotulo: "Excel", valor: 85 },
    { rotulo: "Cálculo de Combinações", valor: 70 },
    { rotulo: "Matemática", valor: 75 },
  ],
  detalhes: {
    resumo: "Projeto para praticar análise de dados e cálculos matemáticos no Excel, usando fórmulas e funções para calcular a melhor combinação de brawlers por mapa.",
    tecnologias: ["Excel", "Análise de Dados", "Matemática", "Cálculo de Combinações"],
  },
};


export const CATALOGO = {
  "formacao-analise-e-desenvolvimento-de-sistemas-desenvolvedor": formacaoAnaliseDesenvolvimentoSistemasDesenvolvedor,
  "formacao-analise-e-desenvolvimento-de-sistemas-desenvolvedor-frontend": formacaoAnaliseDesenvolvimentoSistemasDesenvolvedorFrontend,
  "formacao-analise-e-desenvolvimento-de-sistemas-de-ia": formacaoAnaliseDesenvolvimentoSistemasDesenvolvedorDeIA,
  "formacao-analise-e-desenvolvimento-de-sistemas-suporte-de-ti": formacaoAnaliseDesenvolvimentoSistemasSuporteDeTI,

  "meu-portifolio-online": meuPortifolioOnlineDesenvolvedor,
  "meu-portifolio-online-desenvolvedor-frontend": meuPortifolioOnlineDesenvolvedorFrontend,
  "meu-portifolio-online-desenvolvedor-de-ia": meuPortifolioOnlineDesenvolvedorDeIA,
  "meu-portifolio-online-suporte-de-ti": meuPortifolioOnlineSuporteDeTI,

  "exam-flow-automation": examFlowAutomationDesenvolvedor,
  "exam-flow-automation-desenvolvedor-de-ia": examFlowAutomationDesenvolvedorDeIA,
  "exam-flow-automation-suporte-de-ti": examFlowAutomationSuporteDeTI,

  "uni-eletronics": uniEletronicsDesenvolvedor,
  "uni-eletronics-desenvolvedor-frontend": uniEletronicsDesenvolvedorFrontend,
  "uni-eletronics-desenvolvedor-de-ia": uniEletronicsDesenvolvedorDeIA,
  "uni-eletronics-suporte-de-ti": uniEletronicsSuporteDeTI,

  "torne-se-um-programador-melhor-newsletter": torneSeUmProgramadorMelhorNewsletter,

  "imaginaria-imobiliaria-desenvolvedor": imaginariaImobiliariaDesenvolvedor,
  "imaginaria-imobiliaria-desenvolvedor-frontend": imaginariaImobiliariaDesenvolvedorFrontend,
  "imaginaria-imobiliaria-desenvolvedor-de-ia": imaginariaImobiliariaDesenvolvedorDeIA,

  "brawl-stars-brawler-picker-desenvolvedor": brawlStarsBrawlerPickerDesenvolvedor,
  "brawl-stars-brawler-picker-desenvolvedor-frontend": brawlStarsBrawlerPickerDesenvolvedorFrontend,
  "brawl-stars-brawler-picker-desenvolvedor-de-ia": brawlStarsBrawlerPickerDesenvolvedorDeIA,

  "professor-de-python": professorPython,
  "professor-de-python-suporte-de-ti": professorPythonSuporteDeTI,

  "crazy-chess-2.0": crazyChess2,

  "formacao-tecnico-em-informatica-desenvolvedor": formacaoTecnicoEmInformaticaDesenvolvedor,
  "formacao-tecnico-em-informatica-desenvolvedor-frontend": formacaoTecnicoEmInformaticaDesenvolvedorFrontend,
  "formacao-tecnico-em-informatica-desenvolvedor-de-ia": formacaoTecnicoEmInformaticaDesenvolvedorDeIA,
  "formacao-tecnico-em-informatica-suporte-de-ti": formacaoTecnicoEmInformaticaSuporteDeTI,

  "consultation-station": consultationStation,
  "ai-tests": aiTests,
  "django-mango": djangoMango,
  "crazy-chess": crazyChess1,
  "flask-task": flaskTask,
  "tabela-de-brawlers-excel": tabelaDeBrawlersExcel,
};

/**
 * Devolve o item do catálogo (ou null, com aviso, se o id não existir).
 * @param {string} id
 * @param {Record<string, object>} [catalogo]
 */
export function resolverItem(id, catalogo = CATALOGO) {
  const base = typeof id === "string" ? catalogo[id] : null;
  if (!base) {
    console.warn(`Projeto/experiência "${id}" não existe no catálogo (assets/data/projetos.js).`);
    return null;
  }
  return { tipo: "projeto", ...base, id };
}

/**
 * Monta a lista de anos de um currículo, em ordem crescente (o último é o ano inicial do roadmap).
 *   criarAnos({ 2025: { imagem?, imagemAlt?, itens: ["id-a", "id-b"] } }, { de: 2020, ate: 2026 })
 * Anos sem entrada ficam na linha do tempo, vazios. `catalogo` só é trocado no styleguide.
 * @returns {{ano: number, imagem?: string, imagemAlt?: string, itens: object[]}[]}
 */
export function criarAnos(porAno = {}, { de, ate, catalogo = CATALOGO } = ANOS_PADRAO) {
  de ??= ANOS_PADRAO.de;
  ate ??= ANOS_PADRAO.ate;
  for (const ano of Object.keys(porAno)) {
    if (Number(ano) < de || Number(ano) > ate) console.warn(`Ano ${ano} fora do intervalo ${de}–${ate}: ignorado.`);
  }
  return Array.from({ length: ate - de + 1 }, (_, i) => {
    const ano = de + i;
    const { itens = [], ...resto } = porAno[ano] ?? {};
    return { ano, ...resto, itens: itens.map((id) => resolverItem(id, catalogo)).filter(Boolean) };
  });
}

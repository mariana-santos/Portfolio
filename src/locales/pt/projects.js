export const projects = {
  title: "Projetos",
  heading: "Coisas que eu construí",
  featured: "Destaque",
  personal: "Pessoal",
  academic: "Acadêmico",
  professional: "Profissional",
  "coming-soon": "Em breve",
  "filter-by": "Filtrar projetos por habilidade",
  all: "Todos",
  "more-info": "Mais informações",
  test: "Testar",
  "watch-demo": "Assistir à demonstração",
  "video-thumbnail-alt": "Thumbnail do vídeo demonstrando o projeto",
  "image-alt": "Imagem do projeto",
  "tech-logo-alt": "Logo da tecnologia",
  "figma-logo-alt": "Logo do Figma",

  "meta-role": "Função",
  "meta-year": "Ano",
  "meta-type": "Tipo",
  "year-tbd": "a confirmar",
  "role-solo": "Projeto solo",
  "role-developer": "Desenvolvedora",
  "role-frontend": "Desenvolvedora Frontend",
  "role-frontend-design": "Front End e Web Design",

  "story-context-label": "// contexto",
  "story-build-label": "// o que construímos",
  "story-outcome-label": "// resultado",
  "story-credits-label": "// feito com",

  list: {
    dzero: {
      subtitle: "Biblioteca de componentes internos",
      context: "FTD Educação",
      "context-long": "Feito na FTD Educação",
      story: {
        context:
          "Os times da empresa viviam recriando os mesmos padrões de interface em cada projeto, sem um padrão compartilhado de código ou design.",
        build:
          "Uma biblioteca de componentes interna baseada em Atomic Design, além de um template para projetos futuros que define padrões de dados e opções de interface robustas e customizáveis.",
        credits: "Time digital da FTD",
      },
    },
    buyit: {
      subtitle:
        "Automação de compras para pequenos negócios, com preços e fornecedores sugeridos por IA",
      context: "FIAP × Level Group",
      "context-long": "Feito na FIAP × Level Group",
      story: {
        context:
          "Pequenos e microempresários ainda fazem compras manualmente, por e-mail, planilhas e ligações. Nosso desafio da FIAP com a Level Group pediu para automatizar isso.",
        build:
          "Um app em React Native com uma API em Java/Spring que automatiza cotações entre empresas e fornecedores, centraliza a comunicação e usa IA para sugerir preços, prazos e fornecedores.",
        outcome:
          "2º lugar na competição anual da FIAP entre todos os desafios criados a partir do mesmo briefing.",
        credits: "Gustavo Sanches, Kaue Caponero, Natan Cruz, Vitor Rubim",
      },
    },
    refinances: {
      subtitle: "Aplicativo de gerenciamento financeiro",
      context: "ETEC de Guaianazes",
      "context-long": "Feito na ETEC de Guaianazes",
      story: {
        context:
          "Nosso grupo percebeu como é difícil para as pessoas manterem as finanças organizadas, e transformou isso no nosso Trabalho de Conclusão de Curso na ETEC de Guaianazes.",
        build:
          "Um app em React Native para gerenciamento financeiro completo: entradas, saídas, contas, metas financeiras e uma dashboard que acompanha os gastos por categoria.",
        credits:
          "David Almeida, Isabela Saori, Italo Cabral, Samuel Guerra, Phillip Anselmo, Wallace Moura",
      },
    },
    investium: {
      subtitle:
        "Website criado para facilitar e incentivar o investimento em IPOs",
      context: "FIAP × B3",
      "context-long": "Feito na FIAP × B3",
      story: {
        context:
          "A FIAP em parceria com a B3 nos desafiou a usar a tecnologia para desmistificar o investimento em IPO no Brasil.",
        build:
          "Um site para investidores iniciantes sem acesso fácil às informações das IPOs, com comparação de IPOs e gráficos detalhados das informações financeiras de cada empresa.",
        outcome:
          "Nosso grupo foi selecionado para apresentar o projeto diretamente para a B3.",
        credits: "Alunos da FIAP",
      },
    },
    "raizes-solidarias": {
      subtitle: "Plataforma para gerenciar uma horta urbana solidária contra a fome",
      context: "FIAP",
      "context-long": "Feito na FIAP",
      story: {
        context:
          "A FIAP nos desafiou a usar tecnologia e inovação para combater a fome.",
        build:
          "Uma plataforma de horta urbana comunitária onde as pessoas podem ser voluntárias ou doar. As doações viram moedas virtuais usadas para comprar sementes, adubo e insumos, tornando a participação mais lúdica.",
        credits: "Kaue Caponero, Bruna Menegatti",
      },
    },
    healthhear: {
      subtitle:
        "Aplicativo mobile para avaliar profissionais de saúde e apoiar pacientes",
      context: "FIAP Global Solution",
      "context-long": "Feito na FIAP Global Solution",
      story: {
        context:
          "Pacientes raramente têm informações confiáveis sobre os profissionais que os atendem, e experiências ruins afastam algumas pessoas de buscar atendimento.",
        build:
          "Um app em React Native onde pacientes avaliam ou denunciam profissionais de saúde, de forma anônima se preferirem, e profissionais verificados pelo registro (CRM, CRO, CRN) podem responder publicamente.",
        credits: "Gustavo Sanches, Kaue Caponero, Natan Cruz, Vitor Rubim",
      },
    },
    "valorant-web": {
      subtitle: "Website com informações do jogo Valorant",
      context: "Com Alexandre Souza",
      "context-long": "Com Alexandre Souza",
      story: {
        context:
          "O Alexandre, grande fã do jogo, me chamou para ajudá-lo a construir um sistema web sobre a API da Riot Games.",
        build:
          "Um site com as principais informações do jogo (agentes, mapas, armas e mais) além de um gerador de banner personalizável e compartilhável.",
        credits: "Alexandre Souza",
      },
    },
    bagify: {
      subtitle: "Aplicativo de gerenciamento de bagagens",
      context: "FIAP × Hackathon Copastur",
      "context-long": "Feito no Hackathon FIAP × Copastur",
      story: {
        context:
          "Durante um hackathon promovido pela Copastur e a FIAP, fomos desafiados a humanizar a experiência dos viajantes de companhias aéreas.",
        build:
          "Um app de gerenciamento de bagagens que permite aos viajantes acompanhar seus pertences para uma viagem sem preocupações.",
        credits: "David Almeida, Juliana Gonzales, Max Fernandes, Rafael Dibe",
      },
    },
  },

  comingSoon: {
    "design-system-monorepo": {
      title: "Monorepo de design system",
      description:
        "Tokens, componentes e documentação compartilhados entre apps em um único monorepo.",
    },
    "hiring-cost": {
      title: "Custo de contratação por país",
      description:
        "Veja o custo total de contratar alguém em cada país, com impostos e benefícios inclusos.",
    },
    "loan-stuck": {
      title: "Por que esse empréstimo travou?",
      description:
        "Reconstrói o fluxo de eventos de uma proposta de empréstimo como uma linha do tempo, mostrando onde travou e qual regra bloqueou.",
    },
    "investment-simulator": {
      title: "Simulador de investimentos",
      description:
        "Compare como CDB, Tesouro Direto e fundos rendem ao longo do tempo, lado a lado.",
    },
  },
};

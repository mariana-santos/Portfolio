import { getSkillById } from "../utils/getSkillById";

import refinances from "../assets/projects/refinances.webp";
import refinancesPhone1 from "../assets/projects/refinances-phone-1.png";
import refinancesPhone2 from "../assets/projects/refinances-phone-2.png";
import refinancesPhone3 from "../assets/projects/refinances-phone-3.png";
import dzero from "../assets/projects/DZERO.webp";
import buyitPhone1 from "../assets/projects/buyit-phone-1.png";
import buyitPhone2 from "../assets/projects/buyit-phone-2.png";
import buyitPhone3 from "../assets/projects/buyit-phone-3.png";
import investium from "../assets/projects/investium.webp";
import raizes from "../assets/projects/raízes solidárias.webp";
import healthhearPhone1 from "../assets/projects/healthhear-phone-1.webp";
import healthhearPhone2 from "../assets/projects/healthhear-phone-2.png";
import healthhearPhone3 from "../assets/projects/healthhear-phone-3.webp";
import valorant from "../assets/projects/valorant web.webp";
import bagify from "../assets/projects/bagify.webp";
import bagifyPhone1 from "../assets/projects/bagify-phone-1.png";
import bagifyPhone2 from "../assets/projects/bagify-phone-2.png";
import bagifyPhone3 from "../assets/projects/bagify-phone-3.png";
import designSystemMonorepoIllustration from "../assets/projects/design-system-monorepo.svg";
import hiringCostIllustration from "../assets/projects/hiring-cost.svg";
import loanStuckIllustration from "../assets/projects/loan-stuck.svg";
import investmentSimulatorIllustration from "../assets/projects/investment-simulator.svg";

export const projects = [
  {
    id: "dzero",
    title: "DZERO",
    image: dzero,
    video_id: "oI7Foi4lwig",
    deploy:
      "https://app.souionicahml.com/public-viewer/bb848de0-57bc-11f0-898f-91106d9a2d68",
    relevant: true,
    category: "professional",
    year: 2025,
    skills: [
      getSkillById("react"),
      getSkillById("typescript"),
      getSkillById("styled-components"),
      getSkillById("figma"),
      getSkillById("radix-ui"),
    ],
    team: [{ id: 1, name: "FTD's digital team" }],
  },
  {
    id: "buyit",
    title: "Buy.it",
    image: buyitPhone2,
    phoneScreens: [buyitPhone1, buyitPhone2, buyitPhone3],
    phoneBezel: true,
    github: "https://github.com/mariana-santos/Buy.it",
    figma: "https://www.figma.com/file/ugcDozQL0YCSZWAIhKNiP9/Challenge-2",
    video_id: "RsYTbf9p8YU",
    relevant: true,
    category: "academic",
    role: "frontend-design",
    skills: [
      getSkillById("react-native"),
      getSkillById("typescript"),
      getSkillById("styled-components"),
      getSkillById("java"),
      getSkillById("figma"),
      getSkillById("git"),
    ],
    team: [
      { id: 1, name: "Gustavo Sanches" },
      { id: 2, name: "Kaue Caponero" },
      { id: 3, name: "Natan Cruz" },
      { id: 4, name: "Vitor Rubim" },
    ],
  },
  {
    id: "refinances",
    title: "Refinances",
    image: refinances,
    phoneScreens: [refinancesPhone1, refinancesPhone2, refinancesPhone3],
    github: "https://github.com/mariana-santos/refinances",
    figma:
      "https://www.figma.com/file/l6NjNdvmTZ3H7ttO5mG8Pz/Evoke-team-library?node-id=0%3A1",
    video_id: "i9xEfPATjSk",
    params: "?start=681&autoplay=1",
    relevant: true,
    category: "academic",
    year: 2021,
    skills: [
      getSkillById("react-native"),
      getSkillById("typescript"),
      getSkillById("sql"),
      getSkillById("git"),
      getSkillById("figma"),
      getSkillById("node"),
    ],
    team: [
      {
        id: 1,
        name: "David Almeida",
        link: "https://www.linkedin.com/in/almeida154",
      },
      {
        id: 2,
        name: "Isabela Saori",
        link: "https://www.linkedin.com/in/isabela-saori-nakano-2137b119b",
      },
      {
        id: 3,
        name: "Italo Cabral",
        link: "https://www.linkedin.com/in/bruno-italo-cabral",
      },
      {
        id: 4,
        name: "Samuel Guerra",
        link: "https://www.linkedin.com/in/samuel-guerra-aquino",
      },
      { id: 5, name: "Phillip Anselmo" },
      {
        id: 6,
        name: "Wallace Moura",
        link: "https://www.linkedin.com/in/wallace-moura-2b15811a3",
      },
    ],
  },
  {
    id: "investium",
    title: "Investium",
    image: investium,
    deploy: "https://investium-fiap.vercel.app/",
    github: "https://github.com/mariana-santos/repo_challenge",
    figma:
      "https://www.figma.com/design/UugKtNr32F4NW7UR14p5Ml/DEVZILLA?node-id=1-2&p=f&t=ReL7Qn4DE6Yp4J1D-0",
    video_id: "3nP4r-L_qqk",
    category: "academic",
    year: 2023,
    skills: [
      getSkillById("react"),
      getSkillById("javascript"),
      getSkillById("java"),
      getSkillById("figma"),
      getSkillById("sql"),
      getSkillById("git"),
    ],
    team: [{ id: 1, name: "FIAP students" }],
  },
  {
    id: "raizes-solidarias",
    title: "Raízes Solidárias",
    image: raizes,
    github: "https://github.com/mariana-santos/GS2",
    video_id: "SJV4n5QrA_Y",
    category: "academic",
    year: 2023,
    skills: [
      getSkillById("next"),
      getSkillById("java"),
      getSkillById("sql"),
      getSkillById("git"),
      getSkillById("javascript"),
      getSkillById("python"),
    ],
    team: [
      {
        id: 1,
        name: "Kaue Caponero",
        link: "https://www.linkedin.com/in/kauecaponero/",
      },
      {
        id: 2,
        name: "Bruna Menegatti",
        link: "https://www.linkedin.com/in/brunamvienna",
      },
    ],
  },
  {
    id: "healthhear",
    title: "HealthHear",
    image: healthhearPhone2,
    phoneScreens: [healthhearPhone1, healthhearPhone2, healthhearPhone3],
    phoneBezel: true,
    github: "https://github.com/mariana-santos/HealthHear",
    video_id: "-MF4UsdPNVo",
    category: "academic",
    role: "frontend-design",
    skills: [
      getSkillById("react-native"),
      getSkillById("typescript"),
      getSkillById("styled-components"),
      getSkillById("java"),
      getSkillById("git"),
    ],
    team: [
      { id: 1, name: "Gustavo Sanches" },
      { id: 2, name: "Kaue Caponero" },
      { id: 3, name: "Natan Cruz" },
      { id: 4, name: "Vitor Rubim" },
    ],
  },
  {
    id: "valorant-web",
    title: "Valorant Web",
    image: valorant,
    github: "https://github.com/AlehSouza/Valorant-Web",
    deploy: "https://valorant-web.vercel.app/",
    video_id: "v7-2ZHXoqwM",
    category: "personal",
    year: 2023,
    skills: [
      getSkillById("next"),
      getSkillById("typescript"),
      getSkillById("chakra"),
      getSkillById("git"),
    ],
    team: [
      {
        id: 1,
        name: "Alexandre Souza",
        link: "https://www.linkedin.com/in/alehsouza",
      },
    ],
  },
  {
    id: "bagify",
    title: "Bagify",
    image: bagify,
    phoneScreens: [bagifyPhone1, bagifyPhone2, bagifyPhone3],
    github: "https://github.com/mariana-santos/hackaton-copastur",
    figma:
      "https://www.figma.com/design/tyvf7T8X9Q4iEKbUC6Xqmy/Wireframe?node-id=23-2028&p=f&t=rzA5lfewKbvYaOYR-0",
    video_id: "nihtg3UWumg",
    category: "academic",
    phoneBezel: true,
    year: 2023,
    skills: [
      getSkillById("react-native"),
      getSkillById("javascript"),
      getSkillById("figma"),
      getSkillById("git"),
    ],
    team: [
      {
        id: 1,
        name: "David Almeida",
        link: "https://www.linkedin.com/in/almeida154",
      },
      {
        id: 2,
        name: "Juliana Gonzales",
        link: "https://www.linkedin.com/in/julianagonzalesbispo",
      },
      {
        id: 3,
        name: "Max Fernandes",
        link: "https://www.linkedin.com/in/max-fernandes-de-souza-18b12616a",
      },
      {
        id: 4,
        name: "Rafael Dibe",
        link: "https://www.linkedin.com/in/rafael-dibe-5aba5847",
      },
    ],
  },
];

export const comingSoonProjects = [
  {
    id: "design-system-monorepo",
    illustration: designSystemMonorepoIllustration,
    skills: [
      getSkillById("figma"),
      getSkillById("react"),
      getSkillById("typescript"),
    ],
  },
  {
    id: "hiring-cost",
    illustration: hiringCostIllustration,
    skills: [
      getSkillById("next"),
      getSkillById("typescript"),
      getSkillById("react"),
    ],
  },
  {
    id: "loan-stuck",
    illustration: loanStuckIllustration,
    skills: [
      getSkillById("node"),
      getSkillById("react"),
      getSkillById("typescript"),
    ],
  },
  {
    id: "investment-simulator",
    illustration: investmentSimulatorIllustration,
    skills: [
      getSkillById("react"),
      getSkillById("typescript"),
      getSkillById("node"),
    ],
  },
];

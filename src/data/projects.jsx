import { getSkillById } from "../utils/getSkillById";

import refinances from "../assets/projects/refinances.webp";
import cyklop from "../assets/projects/cyklop.webp";
import refinancesPhone1 from "../assets/projects/refinances-phone-1.webp";
import refinancesPhone2 from "../assets/projects/refinances-phone-2.webp";
import refinancesPhone3 from "../assets/projects/refinances-phone-3.webp";
import buyitPhone1 from "../assets/projects/buyit-phone-1.webp";
import buyitPhone2 from "../assets/projects/buyit-phone-2.webp";
import buyitPhone3 from "../assets/projects/buyit-phone-3.webp";
import investium from "../assets/projects/investium.webp";
import raizes from "../assets/projects/raizes-solidarias.webp";
import healthhearPhone1 from "../assets/projects/healthhear-phone-1.webp";
import healthhearPhone2 from "../assets/projects/healthhear-phone-2.webp";
import healthhearPhone3 from "../assets/projects/healthhear-phone-3.webp";
import valorant from "../assets/projects/valorant-web.webp";
import bagify from "../assets/projects/bagify.webp";
import bagifyPhone1 from "../assets/projects/bagify-phone-1.webp";
import bagifyPhone2 from "../assets/projects/bagify-phone-2.webp";
import bagifyPhone3 from "../assets/projects/bagify-phone-3.webp";

// Smaller versions of the screenshots above, generated at build time.
import refinancesSet from "../assets/projects/refinances.webp?w=480;800;1200;1600&format=webp&quality=85&withoutEnlargement&as=srcset";
import cyklopSet from "../assets/projects/cyklop.webp?w=480;800;1200;1600&format=webp&quality=85&withoutEnlargement&as=srcset";
import refinancesPhone1Set from "../assets/projects/refinances-phone-1.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import refinancesPhone2Set from "../assets/projects/refinances-phone-2.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import refinancesPhone3Set from "../assets/projects/refinances-phone-3.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import buyitPhone1Set from "../assets/projects/buyit-phone-1.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import buyitPhone2Set from "../assets/projects/buyit-phone-2.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import buyitPhone3Set from "../assets/projects/buyit-phone-3.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import investiumSet from "../assets/projects/investium.webp?w=480;800;1200;1600&format=webp&quality=85&withoutEnlargement&as=srcset";
import raizesSet from "../assets/projects/raizes-solidarias.webp?w=480;800;1200;1600&format=webp&quality=85&withoutEnlargement&as=srcset";
import healthhearPhone1Set from "../assets/projects/healthhear-phone-1.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import healthhearPhone2Set from "../assets/projects/healthhear-phone-2.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import healthhearPhone3Set from "../assets/projects/healthhear-phone-3.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import valorantSet from "../assets/projects/valorant-web.webp?w=480;800;1200;1600&format=webp&quality=85&withoutEnlargement&as=srcset";
import bagifySet from "../assets/projects/bagify.webp?w=480;800;1200;1600&format=webp&quality=85&withoutEnlargement&as=srcset";
import bagifyPhone1Set from "../assets/projects/bagify-phone-1.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import bagifyPhone2Set from "../assets/projects/bagify-phone-2.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import bagifyPhone3Set from "../assets/projects/bagify-phone-3.webp?w=240;360;480&format=webp&quality=85&withoutEnlargement&as=srcset";
import designSystemMonorepoIllustration from "../assets/projects/design-system-monorepo.svg";
import hiringCostIllustration from "../assets/projects/hiring-cost.svg";
import loanStuckIllustration from "../assets/projects/loan-stuck.svg";
import investmentSimulatorIllustration from "../assets/projects/investment-simulator.svg";

export const projects = [
  {
    id: "buyit",
    title: "Buy.it",
    image: buyitPhone2,
    imageSrcSet: buyitPhone2Set,
    phoneScreens: [buyitPhone1, buyitPhone2, buyitPhone3],
    phoneSrcSets: [buyitPhone1Set, buyitPhone2Set, buyitPhone3Set],
    phoneBezel: true,
    github: "https://github.com/mariana-santos/Buy.it",
    figma: "https://www.figma.com/file/ugcDozQL0YCSZWAIhKNiP9/Challenge-2",
    video_id: "RsYTbf9p8YU",
    relevant: true,
    category: "academic",
    year: 2024,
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
    imageSrcSet: refinancesSet,
    phoneScreens: [refinancesPhone1, refinancesPhone2, refinancesPhone3],
    phoneSrcSets: [refinancesPhone1Set, refinancesPhone2Set, refinancesPhone3Set],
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
    imageSrcSet: investiumSet,
    relevant: true,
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
    imageSrcSet: raizesSet,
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
    imageSrcSet: healthhearPhone2Set,
    phoneScreens: [healthhearPhone1, healthhearPhone2, healthhearPhone3],
    phoneSrcSets: [healthhearPhone1Set, healthhearPhone2Set, healthhearPhone3Set],
    phoneBezel: true,
    github: "https://github.com/mariana-santos/HealthHear",
    video_id: "-MF4UsdPNVo",
    category: "academic",
    year: 2024,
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
    imageSrcSet: valorantSet,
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
    imageSrcSet: bagifySet,
    phoneScreens: [bagifyPhone1, bagifyPhone2, bagifyPhone3],
    phoneSrcSets: [bagifyPhone1Set, bagifyPhone2Set, bagifyPhone3Set],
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

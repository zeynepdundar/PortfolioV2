/**
 * Community & events history (university years onward).
 *
 * Shown only in local development (`npm run dev`), never on the live site.
 * To publish it, set `showCommunity` to true. Fill in the TODOs first.
 */
export const showCommunity = process.env.NODE_ENV === "development";

export type CommunityItem = {
  /** e.g. "2019–2020" */
  period: string;
  /** Organization or event name */
  name: string;
  /** Your role there, shown in italics under the name, e.g. "Project Assistant" */
  role?: string;
  /** Short tag shown at the card's top right, e.g. "On-campus" */
  category?: string;
  /** What you did there — your role or what you built */
  description: string;
  href?: string;
  /** What you took away from it, e.g. "Event experience + team building" */
  takeaways?: string;
  /** Optional photo under public/, with alt text */
  image?: { src: string; alt: string; width: number; height: number };
  /** Personal record only: kept here but never rendered on the site. */
  personal?: boolean;
};

export const communityItems: CommunityItem[] = [
  {
    period: "2023",
    name: "Volleyball Nations League — Antalya",
    role: "Volunteer interpreter",
    category: "Volunteering",
    description:
      "Volunteer interpreter for the referees and the organizing team at the international FIVB tournament.",
    image: {
      src: "/images/community/vnl-antalya-2023.webp",
      alt: "Zeynep with a fellow volunteer, both wearing Volleyball Nations League accreditation, in the stands in Antalya",
      width: 1600,
      height: 1200,
    },
  },
  {
    period: "2022",
    name: "IEEE CCNC",
    role: "First author & presenter",
    category: "Research",
    description:
      "Presented EmergencyBlock, a blockchain-based public emergency alert system, at the 19th IEEE Consumer Communications & Networking Conference (first author, with Oğuzhan Kocatürk and Dr. Gökhan Seçinti).",
    href: "https://research.itu.edu.tr/en/publications/emergencyblock-a-blockchain-based-public-emergency-alert-system/",
    image: {
      src: "/images/community/ieee-ccnc-emergencyblock.webp",
      alt: "Title slide of the EmergencyBlock talk at IEEE CCNC: A Blockchain Based Public Emergency Alert System",
      width: 1600,
      height: 906,
    },
  },
  {
    period: "May 25–26, 2018",
    name: "ActInSpace Hackathon — Istanbul",
    role: "Team of two, pitched on stage",
    category: "Hackathon",
    description:
      "24-hour space-applications hackathon by CNES and ESA, hosted at ITU Arı Teknokent by ITU Nova TTO; each city's winning team goes on to the international final in Toulouse. In a team of two, designed and pitched a concept that uses satellite imagery and deep learning to find arable but unused land and plan higher-yield farming.",
    image: {
      src: "/images/community/actinspace-2018-pitch.webp",
      alt: "Zeynep presenting the team's ActInSpace 2018 project on stage at ITU Magnet",
      width: 1600,
      height: 900,
    },
  },
  {
    period: "May 20–21, 2016",
    name: "ActInSpace Hackathon — Horizon Space",
    role: "Team member",
    category: "Hackathon",
    description:
      "Joined team Horizon Space (five people) to work on Airbus Defence and Space's DS02 challenge at the space-applications hackathon by CNES and ESA. TODO: one line on what the project did.",
  },
  {
    period: "TODO",
    name: "ITU Çekirdek",
    role: "Project Assistant",
    category: "On-campus",
    description:
      "Worked as a project assistant at ITU's startup incubator. Among other things, I represented Çekirdek at the ITU Promotion Days on Ayazağa Campus in February 2016. TODO: dates and main responsibilities.",
  },
  {
    period: "2015–2016",
    name: "EESTEC LC Istanbul",
    role: "Member",
    category: "On-campus",
    description:
      "As a member of the club, I supported its events for electrical and computer engineering students, such as GreEnergy'3, an international workshop on hybrid, solar and electric cars, and Uniday.",
    image: {
      src: "/images/community/eestec-lc-istanbul.webp",
      alt: "EESTEC LC Istanbul logo over a group photo of club members",
      width: 1600,
      height: 591,
    },
  },
  {
    period: "TODO",
    name: "SabancıEx event",
    category: "Event",
    description: "TODO: confirm the event name, the year and what you did there.",
  },
  {
    period: "TODO",
    name: "Garanti hackathon",
    category: "Hackathon",
    description: "TODO: confirm the event name, the year and what you built there.",
  },
  {
    period: "TODO",
    name: "ITU dance team",
    description: "Performed in a show with the ITU dance team. TODO: year and the show.",
    personal: true,
  },
  {
    period: "TODO",
    name: "Other hackathons & startup events",
    description: "TODO: which events, and what you built at each.",
  },
];

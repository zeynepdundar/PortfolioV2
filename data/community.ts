/**
 * Community & events history (university years onward).
 *
 * Shown on the About page. Set `showCommunity` to false to hide the section.
 * Entries whose period is still "TODO" are never rendered.
 */
export const showCommunity: boolean = true;

export type CommunityItem = {
  /** e.g. "2019–2020" */
  period: string;
  /** Organization or event name */
  name: string;
  /** Your role there, shown in italics under the name, e.g. "Project Assistant" */
  role?: string;
  /** Entries with the same group share one row, e.g. two years of one hackathon */
  group?: string;
  /** Short line under the row title, e.g. "Entrepreneurship" */
  category?: string;
  /** What you did there — your role or what you built */
  description: string;
  href?: string;
  /** Optional photo under public/, with alt text */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
    /** Show the whole picture on black instead of cropping it, e.g. for slides */
    contain?: boolean;
  };
  /** Personal record only: kept here but never rendered on the site. */
  personal?: boolean;
};

export const communityItems: CommunityItem[] = [
  {
    period: "2022",
    name: "IEEE CCNC",
    role: "First author & presenter",
    category: "Research & academic community",
    description:
      "Presented EmergencyBlock, a blockchain-based public emergency alert system, with Oğuzhan Kocatürk and Dr. Gökhan Seçinti.",
    href: "https://research.itu.edu.tr/en/publications/emergencyblock-a-blockchain-based-public-emergency-alert-system/",
    image: {
      src: "/images/community/ieee-ccnc-emergencyblock.webp",
      alt: "Title slide of the EmergencyBlock talk at IEEE CCNC: A Blockchain Based Public Emergency Alert System",
      width: 1600,
      height: 906,
      contain: true,
    },
  },
  {
    period: "May 25–26, 2018",
    name: "ActInSpace Hackathon — Istanbul",
    role: "Team of two, pitched on stage",
    category: "Hackathons & innovation",
    group: "ActInSpace Hackathon",
    description:
      "24-hour space-applications hackathon by CNES and ESA. In a team of two, we pitched a concept that uses satellite imagery and deep learning to find arable but unused land.",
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
    category: "Hackathons & innovation",
    group: "ActInSpace Hackathon",
    description:
      "Worked in a team of five on an Airbus challenge. Our idea: affordable space tourism, with near-weightlessness in a pool and virtual reality.",
    image: {
      src: "/images/community/actinspace-2016-horizon-space-pitch.webp",
      alt: "The Horizon Space team on stage, presenting a slide about opening a new door to space tourism",
      width: 1040,
      height: 780,
    },
  },
  {
    period: "2015–2016",
    name: "İTÜ Çekirdek",
    role: "Project Assistant",
    category: "Entrepreneurship",
    description:
      "Worked as a project assistant at ITU's startup incubator. I was on the event team at Big Bang 2015 and represented Çekirdek at the ITU Promotion Days on Ayazağa Campus in February 2016.",
    image: {
      src: "/images/community/itu-cekirdek-promotion-days-2016.webp",
      alt: "Talking to visiting students at the İTÜ Çekirdek stand during the ITU Promotion Days",
      width: 960,
      height: 536,
    },
  },
  {
    period: "2015–2016",
    name: "EESTEC LC Istanbul",
    role: "Member",
    category: "Engineering community",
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

export type EntryKind =
  | "work"
  | "memory"
  | "photo"
  | "story"
  | "exhibition"
  | "thesis"
  | "milestone";

export type Program =
  | "IxD"
  | "IxD BFA"
  | "IxD MDes"
  | "Design Strategy"
  | "CCA"
  | "Community";

export interface ArchiveEntry {
  id: string;
  title: string;
  creators: string[];
  advisors?: string[];
  year: number;
  program: Program;
  kind: EntryKind;
  collection?: string;
  summary: string;
  memory?: string;
  tags: string[];
  accent: string;
  pattern: "sun" | "grid" | "wave" | "blocks" | "orbit" | "frame" | "bloom" | "stripe";
  image?: string;
  /** CSS object-position for the card thumbnail, e.g. "0% 50%" */
  focus?: string;
  images?: string[];
  starred?: boolean;
}

export const collections = [
  {
    id: "senior-thesis",
    label: "Senior Thesis",
    blurb: "IxD capstone projects that mark a departure and a beginning.",
  },
  {
    id: "every-10-years",
    label: "Every 10 Years",
    blurb: "Milestones across CCA and IxD: what changed, what stayed.",
  },
  {
    id: "top-awards",
    label: "Top Awards",
    blurb: "IxD work recognized beyond campus walls.",
  },
  {
    id: "exhibition-archives",
    label: "Exhibition Archives",
    blurb: "Studios, shows, and collaborations from the IxD program.",
  },
  {
    id: "memories",
    label: "Memories & Moments",
    blurb: "Notes and small moments that keep the IxD community connected.",
  },
] as const;

/** CCA brand accents: PMS 3262 teal, black, white tints */
export const ccaAccents = ["#00B2A9", "#000000", "#007A74", "#4DCCC5", "#1A1A1A"] as const;

export const archiveEntries: ArchiveEntry[] = [
  {
    id: "em-wearable",
    title: "Em",
    creators: ["Christopher Piniati", "Essie Kim"],
    advisors: ["Aynne Valencia", "Alexander Baumgardt"],
    year: 2016,
    program: "IxD BFA",
    kind: "work",
    collection: "top-awards",
    summary:
      "A wearable journaling device that listens to your thoughts and connects you with someone going through a similar experience. The heirlooms are the stories, advice, and empathy shared between two people.",
    memory: "Em taught us that products can hold feelings, not just functions.",
    tags: ["wearable", "narrative", "empathy"],
    accent: "#000000",
    pattern: "bloom",
    starred: true,
  },
  {
    id: "data-u",
    title: "Data U",
    creators: [
      "Johannes Seeman",
      "Graham Plumb",
      "Bibiana Bauer",
      "Aosheng Ran",
      "Tara Lin",
    ],
    advisors: ["Aynne Valencia"],
    year: 2017,
    program: "IxD",
    kind: "work",
    collection: "exhibition-archives",
    summary:
      "An exploration of the quantified self: how personal data can become a mirror, a map, or a myth.",
    tags: ["data", "self", "research"],
    accent: "#00B2A9",
    pattern: "blocks",
  },
  {
    id: "ebb",
    title: "Ebb",
    creators: ["Mariana Martinez", "Colin Swenson", "Isamu Taguchi"],
    advisors: ["Aynne Valencia", "Alexander Baumgardt"],
    year: 2018,
    program: "IxD",
    kind: "work",
    collection: "top-awards",
    summary:
      "A smart energy & water management system for apartment buildings that uses illustration to visualize data feedback.",
    tags: ["data", "illustration", "sustainability"],
    accent: "#007A74",
    pattern: "wave",
  },
  {
    id: "visa-ixd",
    title: "Visa × CCA IxD",
    creators: ["IxD BFA Cohort"],
    advisors: ["Alexander Baumgardt", "Aynne Valencia"],
    year: 2018,
    program: "IxD BFA",
    kind: "work",
    collection: "exhibition-archives",
    summary:
      "Industry partnership studio examining payment, access, and the invisible infrastructure of everyday exchange.",
    tags: ["partnership", "finance", "IxD"],
    accent: "#000000",
    pattern: "stripe",
  },
  {
    id: "oracle-trust",
    title: "Oracle: Design for Trust Studio",
    creators: ["IxD Studio"],
    advisors: ["Apurva Shah", "Aynne Valencia"],
    year: 2019,
    program: "IxD",
    kind: "work",
    collection: "exhibition-archives",
    summary:
      "Studio exploration of how design builds, or breaks, trust between people and systems. Course leader Apurva Shah; program chair Aynne Valencia.",
    tags: ["trust", "studio", "systems"],
    accent: "#4DCCC5",
    pattern: "grid",
  },
  {
    id: "summer-studio",
    title: "Summer Studio",
    creators: ["CCA IxD"],
    advisors: ["Aynne Valencia"],
    year: 2020,
    program: "IxD",
    kind: "exhibition",
    collection: "exhibition-archives",
    summary:
      "An intensive summer collaboration across cohorts: prototypes, walks, and work that lived outside the semester calendar.",
    tags: ["summer", "studio", "collaboration"],
    accent: "#00B2A9",
    pattern: "sun",
  },
  {
    id: "flare-2025",
    title: "Flare",
    creators: ["Helen Chen", "Kriti Kanda", "Selina Wang", "Arianne Omila"],
    year: 2025,
    program: "IxD",
    kind: "work",
    summary:
      "Team Safety. Fraud is increasing, but adoption of protection remains incredibly low. Young adults are the most vulnerable yet the least protected. A chance to build the first fraud protection tool that this generation will actually use.",
    tags: ["safety", "fraud", "fintech", "2025"],
    accent: "#000000",
    pattern: "grid",
    image: "/works/flare.png",
    focus: "0% 50%",
    starred: true,
  },
  {
    id: "apple-finance-2026",
    title: "Apple Finance",
    creators: ["Shrushti Chavan", "Helen Chen"],
    year: 2026,
    program: "IxD",
    kind: "work",
    summary:
      "Your money, in focus. A retail space concept where people sit together at a shared table and explore their financial picture, spending, goals and cards on a large display.",
    tags: ["finance", "spatial", "service design", "2026"],
    accent: "#C9B79C",
    pattern: "frame",
    image: "/works/apple-finance.jpg",
    starred: true,
  },
  {
    id: "home-as-a-factory-2026",
    title: "Home as a Factory: Ring System",
    creators: ["Abigail Smith", "Sarah Ellzey", "Shrushti Chavan", "Tess", "Yaya Hagen"],
    year: 2026,
    program: "IxD",
    kind: "work",
    summary:
      "Spring 2026. Upper Division Interdisciplinary Studio: Anticipatory Systems in Design, AI. A look at the home as a factory, through the Ring system.",
    tags: ["AI", "systems", "studio", "Spring 2026"],
    accent: "#F4F0E8",
    pattern: "orbit",
    image: "/works/home-as-a-factory.png",
    focus: "0% 50%",
  },
  {
    id: "ai-future-of-design-2025",
    title: "AI and the Future of Design Practice from Emerging Designers",
    creators: [
      "Kriti",
      "Xiang",
      "Sarah",
      "Shrushti",
      "Olivia",
      "Jingyuan",
      "Xiaorui",
      "Emily",
    ],
    year: 2025,
    program: "IxD",
    kind: "work",
    summary: "Produced by Kriti, Xiang, Sarah, Shrushti, Olivia, Jingyuan, Xiaorui and Emily. October 16, 2025.",
    tags: ["AI", "design practice", "research", "2025"],
    accent: "#C44B27",
    pattern: "bloom",
    image: "/works/ai-future-of-design.png",
    focus: "0% 50%",
  },
  {
    id: "ollie-2026",
    title: "Ollie",
    creators: ["Yaya Hagen", "Shrushti Chavan", "Xiang Li"],
    year: 2026,
    program: "Design Strategy",
    kind: "work",
    summary: "The assistant that gently pulls you back into motion.",
    tags: ["design strategy", "wearable", "product", "2026"],
    accent: "#EDE7DE",
    pattern: "orbit",
    image: "/works/ollie.jpg",
    starred: true,
  },
  {
    id: "coalign-2025",
    title: "Coalign",
    creators: ["Shrushti Chavan", "Angel Hagen", "Suri Li", "Shiqi Liu"],
    year: 2025,
    program: "IxD",
    kind: "work",
    summary:
      "A collaborative design editing concept. Teams edit a design together, pull any component from a shared library, and assign tasks to teammates, such as changing the order of visual graphs.",
    tags: ["collaboration", "design tools", "components", "2025"],
    accent: "#0B1020",
    pattern: "grid",
    image: "/works/coalign.png",
    starred: true,
  },
  {
    id: "senior-show-2025-humanish",
    title: "Humanish: IxD Senior Show",
    creators: ["BFA Interaction Design Class of 2025"],
    year: 2025,
    program: "IxD BFA",
    kind: "exhibition",
    collection: "exhibition-archives",
    summary:
      "Interaction Design Senior Show at California College of the Arts, 145 Hooper St, San Francisco, May 16, 2025, 5 to 8 PM. Featuring graduating BFA IxD students and their senior work.",
    tags: ["senior show", "Humanish", "2025", "exhibition"],
    accent: "#1B2A4A",
    pattern: "bloom",
    image: "/works/senior-show-2025-humanish.png",
    starred: true,
  },
  {
    id: "senior-show-2023-human-made",
    title: "Human Made: Senior Review Exhibition",
    creators: ["BFA Interaction Design Class of 2023"],
    year: 2023,
    program: "IxD BFA",
    kind: "exhibition",
    collection: "exhibition-archives",
    summary:
      "ixd@cca Class of 2023 Senior Review Exhibition featuring work from the graduating class. May 12, 2023, 6:00 PM, Interaction Design Studios, Rooms 140 to 141, 1111 8th St, San Francisco, CA 94107.",
    tags: ["senior show", "Human Made", "2023", "exhibition"],
    accent: "#C8E000",
    pattern: "frame",
    image: "/works/senior-show-2023-human-made.png",
    starred: true,
  },
  {
    id: "senior-show-2022-high-fidelity",
    title: "High Fidelity: IxD Senior Show",
    creators: ["BFA Interaction Design Class of 2022"],
    year: 2022,
    program: "IxD BFA",
    kind: "exhibition",
    collection: "exhibition-archives",
    summary:
      "BFA Interaction Design Class of 2022 end-of-year show, High Fidelity. Friday, May 13 at California College of the Arts, 1111 8th Street, San Francisco, Rooms 140 and 141. 23 senior projects, one end-of-year show.",
    memory:
      "132 force quits. 116 all-nighters. 337 cups of coffee. 275 wireframes. 23 senior projects. 1 end of year show.",
    tags: ["senior show", "High Fidelity", "2022", "exhibition"],
    accent: "#F0A020",
    pattern: "orbit",
    image: "/works/senior-show-2022-high-fidelity.png",
    starred: true,
  },
  {
    id: "ecopoesis-2021",
    title: "Ecopoesis: Brand Identity & Social Strategy",
    creators: [
      "Jeiko Da Silveira",
      "Michael Edgar",
      "Corey Rossi",
      "Yu Liang",
      "Marian Guerra",
      "Tian Jiang",
    ],
    advisors: ["Leslie Carol Roberts", "Chris Falliers"],
    year: 2021,
    program: "IxD",
    kind: "work",
    collection: "exhibition-archives",
    summary:
      "Students worked with the @ecopoesis Ecopoesis Team of Leslie Carol Roberts and Chris Falliers to create a brand identity and social media strategy, asking communities “what does the river sound like?” through print, place-based kiosks, film, and #canyouhearit.",
    memory:
      "Film it. #Tag it. Post it. A sensory campaign that turned ecology into something you could hear, share, and join.",
    tags: ["branding", "social", "ecology", "Ecopoesis", "2021"],
    accent: "#E85D2A",
    pattern: "wave",
    image: "/works/ecopoesis-print.png",
    images: ["/works/ecopoesis-print.png", "/works/ecopoesis-kiosk.png"],
    starred: true,
  },
  {
    id: "sra-cca-genz-home",
    title: "Designing What's Next: SRA & CCA: Gen Z Home",
    creators: ["CCA IxD Studio"],
    year: 2021,
    program: "IxD",
    kind: "exhibition",
    collection: "exhibition-archives",
    summary:
      "CCA Interaction Design students partnered with Samsung Research America to envision the future of the Gen Z home: research, place, and prototypes shaped in collaboration with industry.",
    tags: ["Samsung", "SRA", "partnership", "Gen Z", "2021"],
    accent: "#00B2A9",
    pattern: "frame",
    image: "/works/sra-cca-genz.png",
    images: ["/works/sra-cca-genz.png", "/works/research-board.png"],
    starred: true,
  },
  {
    id: "tula-2021",
    title: "Tulā",
    creators: ["Ryan Koble"],
    year: 2021,
    program: "IxD",
    kind: "thesis",
    collection: "senior-thesis",
    summary:
      "A mobile app that guides your day through timed moments such as Settle, shown on a colorful dial of the hours.",
    tags: ["thesis", "IxD", "mobile", "wellbeing", "Class of 2021"],
    accent: "#4169FF",
    pattern: "orbit",
    image: "/works/tula.png",
  },
  {
    id: "tech-for-tact-2021",
    title: "Tech for Tact",
    creators: ["Rachel Poonsiriwong"],
    year: 2021,
    program: "IxD",
    kind: "work",
    summary:
      "A web experience for exploring countries and industries on an interactive, textured map.",
    tags: ["web", "map", "IxD", "Class of 2021"],
    accent: "#3F4F8A",
    pattern: "wave",
    image: "/works/tech-for-tact.jpg",
  },
  {
    id: "redecor-2022",
    title: "ReDécor: A Sustainable and Accessible Home Furnishing Model",
    creators: ["Colin Chan"],
    year: 2022,
    program: "IxD",
    kind: "work",
    summary:
      "Recycled, Refreshed, Renewed. A home furnishing model built on furniture drop-offs and renewal, with system maps of the reinforcing loops that keep it running.",
    tags: ["sustainability", "systems", "service design", "Class of 2022"],
    accent: "#23954F",
    pattern: "frame",
    image: "/works/redecor.jpg",
    starred: true,
  },
  {
    id: "tripanda-2023",
    title: "Tripanda",
    creators: ["Chloe Chen"],
    year: 2023,
    program: "IxD",
    kind: "work",
    summary:
      "A trip planning app realizing customized and free exploration that meets everyone's travel preferences.",
    tags: ["mobile", "travel", "illustration", "Class of 2023"],
    accent: "#7FC8A9",
    pattern: "bloom",
    image: "/works/tripanda.jpg",
  },
  {
    id: "laybel-2025",
    title: "Laybel",
    creators: ["Anannyaa Kapur"],
    year: 2025,
    program: "IxD",
    kind: "work",
    summary:
      "January to July 2025. Scan your grocery receipt to add items to your inventory. Snap a photo of the receipt, review what it picked up, and the whole grocery run lands in your inventory with expiry dates attached. No typing items in one by one, the chore that makes people give up on tracking in the first place.",
    tags: ["mobile", "food", "inventory", "2025"],
    accent: "#1F6B2C",
    pattern: "blocks",
    image: "/works/laybel.jpg",
    starred: true,
  },
  {
    id: "pillkeeper-2024",
    title: "Pillkeeper",
    creators: ["Abed Darwazeh"],
    year: 2024,
    program: "IxD",
    kind: "work",
    summary:
      "A softly glowing clock that keeps medication on time, paired with a small dish that holds the pill.",
    tags: ["product", "health", "physical computing", "2024"],
    accent: "#F2A56B",
    pattern: "orbit",
    image: "/works/pillkeeper.png",
    focus: "50% 35%",
  },
  {
    id: "sama-2024",
    title: "Sama",
    creators: ["Abed Darwazeh", "Nehashree Tatavarthi", "Ruhie Shah"],
    year: 2024,
    program: "IxD",
    kind: "work",
    summary:
      "A group savings app. Join circles with family and friends, save toward a shared goal each month, see whose turn it is, and celebrate when the goal is reached. Three designers.",
    tags: ["mobile", "finance", "community", "2024"],
    accent: "#FFC9E8",
    pattern: "bloom",
    image: "/works/sama.png",
  },
  {
    id: "kindergarden-2024",
    title: "Kindergarden: A Collaborative Learning Tool for Pre-Schoolers",
    creators: ["Nehashree Tatavarthi"],
    year: 2024,
    program: "IxD BFA",
    kind: "thesis",
    collection: "senior-thesis",
    summary:
      "A collaborative learning tool for pre-schoolers. Children work together with their hands on a shared circular surface to solve shape puzzles against the clock.",
    tags: ["thesis", "education", "collaboration", "Class of 2024"],
    accent: "#000000",
    pattern: "orbit",
    image: "/works/kindergarden.jpg",
    starred: true,
  },
];

/** Year filters: All + milestone / senior-show years + years with archive entries */
export function buildYearFilters(entries: ArchiveEntry[]): Array<"All" | number> {
  const years = new Set<number>([2022, 2023, 2024, 2025, 2026]);
  for (const e of entries) years.add(e.year);
  return ["All", ...[...years].sort((a, b) => b - a)];
}

export const yearFilters = buildYearFilters(archiveEntries);

export type YearFilter = "All" | number;

import type { AudienceSegment, JourneyStep, PlaybookStep, ProblemSilo, TeamMember, IconTile } from "@/lib/types";

export const siteName = "RISE Social Nexus";

export const navLinks = [
  { label: "The Problem", href: "#problem" },
  { label: "Our Solution", href: "#solution" },
  { label: "Key Features", href: "#features" },
  { label: "Who It's For", href: "#who-its-for" },
  { label: "The Playbook", href: "#playbook" },
  { label: "Our Story", href: "#story" },
  { label: "Leadership", href: "#team" },
  { label: "Contact", href: "#contact" },
];

export const hero = {
  eyebrow: "The All-in-One African Ecosystem",
  title: "Every connection is an opportunity.",
  subcopy:
    "RISE brings African talents, creators, and entrepreneurs into one unified space to connect, create, and grow together.",
  appStoreLabel: "Download on the App Store",
  playStoreLabel: "Get it on Google Play",
  exploreLabel: "Explore Ecosystem",
  socialProof: "Joined by builders from Lagos, Nairobi, Kigali & Accra",
  stats: [
    { code: "KO", city: "Lagos" },
    { code: "AM", city: "Nairobi" },
    { code: "ZA", city: "Kigali" },
  ],
  statPrefix: "5k+",
  floatingBadges: [
    {
      kind: "clan",
      title: "Clan: AfroTech Creatives",
      meta: "42k+ Talents",
      live: true,
    },
    {
      kind: "match",
      title: "New Match Found",
      meta: "",
      live: false,
    },
  ] as { kind: "clan" | "match"; title: string; meta: string; live: boolean }[],
};

export const problemSilos: ProblemSilo[] = [
  {
    icon: "chat_bubble_outline",
    title: "Scattered Chat",
    tag: "Silo 1",
    body: "Conversations vanish in endless unorganized group threads without real professional context.",
  },
  {
    icon: "business_center",
    title: "Sterile Networks",
    tag: "Silo 2",
    body: "Rigid legacy business networks ignore the fluid, creative authenticity of young African builders.",
  },
  {
    icon: "storefront",
    title: "Unverified Trade",
    tag: "Silo 3",
    body: "Informal selling via stories lacks escrow, verified trust credentials, and sustainable repeatability.",
  },
  {
    icon: "savings",
    title: "Missed Capital",
    tag: "Silo 4",
    body: "Investors and collaborative partners struggle to discover genuine grassroots builders across borders.",
  },
];

export const journeySection = {
  eyebrow: "Unified Journey",
  title: "One Platform, Endless Possibilities",
  description: "A single connected ecosystem where relationships naturally turn into collaborative success.",
};

export const journey: JourneyStep[] = [
  { icon: "radar", step: "01", title: "Discover", body: "Fresh talent & trending ideas tailored to your passions." },
  { icon: "favorite", step: "02", title: "Interact", body: "Engage with real-time reels, articles, and culture drops." },
  { icon: "chat", step: "03", title: "Communicate", body: "Direct encrypted messaging, audio channels, and live spaces." },
  { icon: "groups", step: "04", title: "Connect", body: "Join or create private & public Clans around specific goals." },
  { icon: "handshake", step: "05", title: "Collaborate", body: "Co-found ventures, assemble project teams, and match skills." },
  {
    icon: "rocket_launch",
    step: "06",
    title: "Opportunities",
    body: "Monetize digital assets, gain certifications, and scale ventures.",
  },
];

export const featuresSection = {
  eyebrow: "Capabilities",
  title: "Engineered for your entire creative lifecycle.",
  description:
    "A full suite of modern social and business mechanics, thoughtfully merged into an intuitive companion app.",
};

export const features: IconTile[] = [
  {
    icon: "feed",
    title: "Social Feed",
    body: "Curated daily pulse of African youth culture, innovation, tech developments, and grassroots discussions.",
  },
  {
    icon: "forum",
    title: "Messaging",
    body: "Fast, secure end-to-end direct chat, media sharing, and low-latency group voice communication channels.",
  },
  {
    icon: "shield_person",
    title: "Clans (Communities)",
    body: "Join or launch niche creator circles, university alumni networks, hackathon squads, and startup guilds.",
  },
  {
    icon: "web",
    title: "Pages",
    body: "Official verified hubs for brands, creative studios, student collectives, and institutional entities.",
  },
  {
    icon: "smart_display",
    title: "Reels",
    body: "Snappy vertical video showcasing creative flair, tech tutorials, visual arts, and 60-second venture pitch bites.",
  },
  {
    icon: "psychology",
    title: "Passion-Based Matching",
    body: "Smart AI recommendation pairing complementary skillsets (e.g. UI/UX Designer looking for Rust backend dev).",
  },
  {
    icon: "toll",
    title: "Rise Coins & Rewards",
    body: "Earn on-platform reputation and unlock premium clan access, profile customizations, and event perks.",
  },
  {
    icon: "verified",
    title: "RISE Professionnel",
    body: "Showcase peer-validated project portfolios, pitch co-founders, and schedule intro syncs with early-stage investors.",
  },
  {
    icon: "local_mall",
    title: "Marketplace & Certification",
    body: "Sell digital products, book freelance consulting, and obtain authentic verified skill badges backed by community work.",
  },
];

export const audienceSection = {
  eyebrow: "Community Segments",
  title: "Built for those who build the future.",
  description:
    "Whether you express through beats, code, physical retail, or big ideas, RISE has a place crafted for you.",
};

export const audience: AudienceSegment[] = [
  {
    icon: "palette",
    title: "Creators & Talents",
    body: "Showcase reels, grow an authentic pan-African audience, collaborate on mixed-media, and get discovered by leading global creative agencies.",
    tags: ["DigitalArt", "Afrobeats", "Design"],
  },
  {
    icon: "trending_up",
    title: "Entrepreneurs & Startups",
    body: "Find verified co-founders, assemble early technical teams, post milestone updates, and connect directly with forward-looking seed investors.",
    tags: ["Fintech", "Agritech", "Venture"],
  },
  {
    icon: "favorite_border",
    title: "Everyday Connectors",
    body: "Discover vibrant community Clans, banter over music and sports, learn digital skills together, and forge lasting cross-border friendships.",
    tags: ["Culture", "Gaming", "Networking"],
  },
  {
    icon: "store",
    title: "Small Businesses & Sellers",
    body: "Open your digital storefront, earn peer credibility badges, offer services with escrow peace of mind, and transact seamlessly continent-wide.",
    tags: ["Commerce", "Services", "Consulting"],
  },
];

export const playbookSection = {
  eyebrow: "The Playbook",
  title: "Seven simple steps to unleash your nexus.",
};

export const playbook: PlaybookStep[] = [
  {
    step: "1",
    icon: "badge",
    title: "Create your profile",
    body: "Pick your skills, creative talents, startup goals, and personal passions.",
  },
  {
    step: "2",
    icon: "dynamic_feed",
    title: "Discover tailored content",
    body: "Explore intelligent feeds, live stories, and creative breakdowns.",
  },
  {
    step: "3",
    icon: "sms",
    title: "Connect & message",
    body: "Strike conversations seamlessly without traditional networking awkwardness.",
  },
  {
    step: "4",
    icon: "diversity_3",
    title: "Join your Clans",
    body: "Find your tribe, level up together, and participate in clan quests.",
  },
  {
    step: "5",
    icon: "workspace_premium",
    title: "Explore Professionnel",
    body: "Publish projects, get peer reviews, and match with open talent contracts.",
  },
  {
    step: "6",
    icon: "storefront",
    title: "Trade on Marketplace",
    body: "Sell digital merchandise, book gigs, and enjoy guaranteed escrow payouts.",
  },
  {
    step: "7",
    icon: "video_spark",
    title: "Dive into Reels & Discovery",
    body: "Broadcast your journey to millions and unlock cross-continental reach with algorithmic spotlighting.",
  },
];

export const story = {
  eyebrow: "What Inspired RISE",
  quote:
    "With RISE, we're reinventing how we connect here — every connection isn't just a contact but an opportunity to grow, and every interaction helps the whole community grow.",
  mention:
    "Africa is experiencing the greatest surge of digital intelligence and creative expression in human history. Yet our innovators have been forced onto fragmented digital islands built for other cultural realities. RISE is created from within — an intuitive, vibrant home that honors local camaraderie, elevates grassroots business, and connects effortlessly with global opportunities.",
  collective: "The Founding Collective",
  locations: "Lagos • Nairobi • Remote",
  avatars: ["RN", "AK", "DM"],
};

export const missionVision = [
  {
    category: "Our Mission",
    description:
      "To dismantle digital fragmentation across Africa by providing a unified, empowering platform where creativity, entrepreneurship, and community thrive together every single day.",
  },
  {
    category: "Our Vision",
    description:
      "To build the world's most dynamic pan-African digital ecosystem — connecting millions of innovators to global opportunities and unlocking boundless collective potential.",
  },
];

export const teamSection = {
  eyebrow: "Leadership",
  title: "Meet the Minds Behind RISE",
};

export const team: TeamMember[] = [
  {
    name: "Adebayo Alabi",
    role: "Founder & Visionary Lead",
    initials: "AA",
    bio: "Championing the pan-African digital narrative and community infrastructure.",
    tone: 0,
    facebook: "https://www.facebook.com/rise.adebayolabi",
    linkedin: "https://www.linkedin.com/in/rise-adebayo-alabi",
  },
  {
    name: "Zainab Mwangi",
    role: "Head of Product & UX",
    initials: "ZM",
    bio: "Obsessed with clean, playful interfaces, fast load times, and tactile delight.",
    tone: 1,
    facebook: "https://www.facebook.com/rise.zainabmwangi",
    linkedin: "https://www.linkedin.com/in/rise-zainab-mwangi",
  },
  {
    name: "Kofi Mensah",
    role: "Community & Clans Lead",
    initials: "KM",
    bio: "Empowering creators, orchestrating launch quests, and nurturing Clan spaces.",
    tone: 2,
    facebook: "https://www.facebook.com/rise.kofimensah",
    linkedin: "https://www.linkedin.com/in/rise-kofi-mensah",
  },
  {
    name: "Tariq El-Amin",
    role: "Core Ecosystem Architect",
    initials: "TE",
    bio: "Architecting scalable microservices, realtime sockets, and platform trust layers.",
    tone: 3,
    facebook: "https://www.facebook.com/rise.tariqelamin",
    linkedin: "https://www.linkedin.com/in/rise-tariq-el-amin",
  },
];

export const cta = {
  eyebrow: "Get Started Free",
  title: "Join RISE today and unlock your nexus.",
  subcopy:
    "Available free on iOS and Android. Start connecting with thousands of African creators and builders right now.",
  appStoreLabel: "Download on the App Store",
  playStoreLabel: "Get it on Google Play",
  scanLabel: "Scan to Download",
  scanHint: "Instant direct install",
};

export const footer = {
  description:
    "The premier social and professional platform elevating African creators, tech talent, and high-impact leaders to global opportunity.",
  navigation: {
    title: "Navigation",
    links: ["The Problem", "Our Solution", "Key Features", "Who It's For", "Organization", "Origin Story", "Leadership Team", "Get In Touch", "Press Kit"],
  },
  contact: {
    title: "Contact & Legal",
    email: "hello@rise-nexus.com",
    communityEmail: "community@rise-nexus.com",
    locations: "Lagos • Nairobi • Remote",
    legal: ["Privacy Policy", "Terms of Service"],
  },
  copyright: "© 2025 RISE Social Nexus. Built with passion for African brilliance.",
  status: "All Systems Operational",
};
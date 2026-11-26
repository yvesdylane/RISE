/**
 * English copy. This file defines the shape of every dictionary:
 * `fr.ts` must satisfy the same `Dictionary` type.
 * Content source: "RISE info.pdf".
 */
const en = {
  meta: {
    title: "RISE Social Nexus: every connection is an opportunity",
    description:
      "RISE brings Africa's people, talents, creators and entrepreneurs into one space: social feed, messaging, Clans, reels, marketplace and a professional network.",
  },
  nav: {
    label: "Main",
    links: {
      problem: "Why RISE",
      features: "Features",
      journey: "Journey",
      community: "Community",
      audience: "Who it's for",
      guide: "Get started",
      mission: "Mission",
    },
    language: "Language",
    toNight: "Switch to night mode",
    toLight: "Switch to light mode",
  },
  getRise: "Get RISE",
  hero: {
    title: "Every connection is an opportunity.",
    lede: "RISE brings Africa's people, talents, creators and entrepreneurs into one space: a social feed, messaging, communities, reels, a marketplace and a professional network, in a single app.",
    secondary: "See what's inside",
    note: "Installs straight from your browser, on any phone. No store needed.",
  },
  problem: {
    title: "Your network lives in five different apps.",
    lede: "Friends in one place, projects in another, customers in your stories, investors nowhere to be found. RISE puts them back together.",
    items: [
      { title: "Scattered chat", body: "Conversations get lost across group threads with no professional context." },
      { title: "Hard-to-find partners", body: "Founders struggle to find collaborators, co-founders and funding." },
      { title: "Split tools", body: "Work, friends and business are spread across many apps." },
      { title: "Trade without trust", body: "Selling through stories offers little visibility and no certification." },
    ],
  },
  features: {
    kicker: "One app, nine ways to grow",
    title: "Everything turns around you.",
    prev: "Previous feature",
    next: "Next feature",
    items: [
      { title: "Social feed", tag: "The heart of RISE", body: "Post, like, comment and share. Your feed surfaces new people and ideas, not just the loudest accounts.", chips: ["Post", "Like", "Comment", "Share"] },
      { title: "Messaging", tag: "Private and pro", body: "Turn a reaction into a real conversation. Discover a creator, react to their work, then message them directly.", chips: ["Private chats", "Media sharing", "Pro inbox"] },
      { title: "Clans", tag: "Private or public", body: "Communities built around an interest, a field or a shared goal: founders, students, artists, people working on similar projects.", chips: ["Create", "Join", "Discuss"] },
      { title: "Pages", tag: "For your activity", body: "Give your business, organisation, project or brand its own page, separate from your personal profile.", chips: ["Brands", "Projects", "Organisations"] },
      { title: "Reels", tag: "Short video", body: "Discover and share short videos. Creators show their work fast; everyone else gets a reason to stay a little longer.", chips: ["Watch", "Create", "Get discovered"] },
      { title: "Passion matching", tag: "Meet by interest", body: "Take a quick quiz on your passions and preferences and meet people who share them, based on common ground rather than popularity.", chips: ["Passion quiz", "Shared interests"] },
      { title: "Rise Coins", tag: "Rewards and progress", body: "An in-app currency you earn as you take part, then spend on boosts, premium features, in-app purchases and perks.", chips: ["Boosts", "Premium", "Perks"] },
      { title: "RISE Professionnel", tag: "For founders and freelancers", body: "Publish your project or startup, list what it needs, find collaborators, show your skills and look for funding.", chips: ["Projects", "Collaborators", "Funding"] },
      { title: "Shop and certification", tag: "Sell with trust", body: "Present and sell your products to the community. Certification helps buyers trust sellers and what they sell.", chips: ["List products", "Certified sellers"] },
    ],
  },
  /** Sample text shown inside the phone mock-ups. */
  mock: {
    forYou: "For you",
    chat: ["Loved your reel on the market logo!", "Thank you! Working on the next one", "Want to team up on a brand for my shop?", "Yes, let’s talk"],
    clans: ["Lagos Founders", "Afrobeats Makers", "UI Designers", "Agritech Circle", "Campus Coders"],
    public: "Public",
    private: "Private",
    reelAuthor: "Seyi · creator",
    reelCaption: "Lighting setup for my first reel",
    matches: "Your matches",
    matchTopics: ["Music, design", "Startups, code", "Fashion, art"],
    wallet: "Wallet",
    balance: "Your balance",
    perks: ["Boost a post", "Premium clan", "Profile theme"],
    projects: "Projects",
    projectStage: "Agritech · seed stage",
    projectNeeds: ["Backend dev", "Designer"],
    shop: "Shop",
    products: ["Baskets", "Plantain", "Fabric", "Jewellery"],
  },
  journey: {
    title: "From a first like to a real opportunity.",
    lede: "Every feature on RISE moves you one step along the same path.",
    steps: [
      { title: "Discover", body: "Find people, ideas and talent in your feed." },
      { title: "Interact", body: "Like, comment and share what moves you." },
      { title: "Communicate", body: "Take it to messages." },
      { title: "Connect", body: "Join the Clans that fit you." },
      { title: "Collaborate", body: "Team up on projects in RISE Professionnel." },
      { title: "Opportunities", body: "Sell, get funded, get hired, grow." },
    ],
  },
  community: {
    title: "Made for a generation that creates.",
    lede: "Artists, coders, students, sellers, dreamers. Young Africa already shares, builds and trades online every day. RISE gives all of it one home.",
    note: "Photos from Pexels, used for illustration.",
    alts: [
      "Three young friends looking at their phones in a park",
      "Young man with headphones in a studio",
      "Smiling young woman in a bright African print",
      "Young creator filming with a ring light",
      "Smiling young man",
      "Three young students standing together",
      "Young woman in a colourful dress posing on a chair",
      "Artisan at her market stall",
    ],
  },
  audience: {
    title: "Made for the people building what's next.",
    lede: "Whether you express yourself through beats, code, a shop or a big idea, there is a place for you.",
    items: [
      { title: "Creators and talents", body: "Share reels, grow an audience across the continent and get discovered.", tags: ["Music", "Art", "Design"], alt: "Young woman filming a video at home" },
      { title: "Entrepreneurs and startups", body: "Publish your project, find co-founders and collaborators, look for funding.", tags: ["Startups", "Freelance", "Funding"], alt: "Young man in a suit working on a laptop" },
      { title: "Everyday connectors", body: "Meet people who share your passions and join Clans that feel like home.", tags: ["Culture", "Friends", "Clans"], alt: "Two friends smiling at a phone" },
      { title: "Sellers and small businesses", body: "Open a shop, get certified and reach a community that buys.", tags: ["Shop", "Pages", "Trust"], alt: "Young trader at a market stall" },
    ],
  },
  guide: {
    title: "Seven steps to your first opportunity.",
    lede: "Create an account in a minute. The rest unfolds as you use it.",
    steps: [
      { title: "Create your account", body: "Set up your profile so others can get to know you." },
      { title: "Discover content", body: "Browse the feed, like, comment and share." },
      { title: "Connect", body: "Open a profile that interests you and start a conversation." },
      { title: "Join communities", body: "Find Clans that match your interests and join the discussion." },
      { title: "Find opportunities", body: "Explore projects, startups and skills in RISE Professionnel." },
      { title: "Buy or sell", body: "Discover products or publish your own on the marketplace." },
      { title: "Explore", body: "Watch Reels, play games and meet people through your passions." },
    ],
  },
  mission: {
    quote:
      "With RISE we are reinventing the network at home. Every connection is not just a contact but an opportunity to grow. Every interaction, every share helps you evolve, and the whole community with you.",
    author: "Loïc Darl, RISE",
    missionTitle: "Our mission",
    missionBody: "Bring friends, communities, projects, commerce and opportunity into one space, so no African builder has to juggle five tools to grow.",
    ambitionTitle: "Our ambition",
    ambitionBody: "Grow step by step into a digital ecosystem shaped by the needs of African users, and open to the rest of the world.",
  },
  cta: {
    title: "Rise with your community.",
    lede: "Free, on iPhone and Android. Add RISE to your home screen in two taps.",
    alt: "Two young friends laughing at a phone",
  },
  install: {
    title: "Add RISE to your phone",
    body: "Your browser didn't offer a one-tap install, so here is how to add it yourself:",
    ios: ["On iPhone (Safari): tap Share, then ", "Add to Home Screen", "."],
    android: ["On Android (Chrome): open the menu, then ", "Install app", "."],
    close: "Got it",
  },
  footer: {
    description: "The social and professional platform connecting African people, talents, creators and entrepreneurs.",
    explore: "Explore",
    contact: "Contact",
    privacy: "Privacy policy",
    terms: "Terms of service",
    credits: "Photos from Pexels.",
  },
};

export type Dictionary = typeof en;
export default en;

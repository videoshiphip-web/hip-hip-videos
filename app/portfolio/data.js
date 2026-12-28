/* =========================================
   All the portfolio videos live in this file.

   To add a video:
   1. Copy one line in "films" and change the name, the kind and the YouTube id.
      The id is the part after "watch?v=" in the YouTube link.
   2. Add its key to the "films" list of the right category further down.
      Write "Concept film:" at the start of the kind when it was not made for that brand.
   3. Remove "standIn" from a category once it has its own videos.
========================================= */

export const films = {
  borosil: { id: "-g53VbBZBR4", name: "Borosil", kind: "Concept film: kitchenware ad, 25 seconds" },
  bluestone: { id: "lOVgc2-eKos", name: "BlueStone", kind: "Concept film: jewellery ad, 15 seconds" },
  aretto: { id: "oPloUV1mUO0", name: "Aretto Kids", kind: "Concept film: kids’ shoes ad, 15 seconds" },
  hidesign: { id: "RvAIk3vF1AY", name: "Hidesign", kind: "Concept film: leather goods ad, 15 seconds" },
  vaya: { id: "1rKM_2uPvl0", name: "Vaya", kind: "Concept film: lunch box ad, 15 seconds" },
  supertails: { id: "Fe9TtWHMvTI", name: "Supertails", kind: "Concept film: pet care ad, 25 seconds" },
  fabindia: { id: "Gt2dvvlUsts", name: "Fabindia", kind: "Concept film: handwoven textiles ad, 15 seconds" },
  slurrpFarm: { id: "be6TeRSq6jU", name: "Slurrp Farm", kind: "Concept film: children’s food ad, 15 seconds" },
  summerHouse: { id: "M0YuPaJO4dw", name: "The Summer House", kind: "Concept film: clothing ad, 15 seconds" },
  yogaBar: { id: "EOpVxEiWg-s", name: "Yoga Bar", kind: "Concept film: healthy food ad, 15 seconds" },
};

// The large film at the top of the Portfolio page.
export const featuredFilm = films.borosil;

// "standIn" means the category is borrowing product ads until its own videos are ready.
const categories = [
  {
    name: "Product Ads",
    heading: "Short films that make people want it",
    link: "About product ads",
    href: "/services/commercial-video-production",
    films: ["borosil", "bluestone", "aretto", "hidesign", "vaya", "supertails", "fabindia", "slurrpFarm", "summerHouse", "yogaBar"],
  },
  {
    name: "Product Demos",
    heading: "How it works and why it helps",
    link: "About product demos",
    href: "/services/product-video-production",
    films: ["vaya", "borosil", "aretto", "hidesign", "yogaBar", "supertails"],
    standIn: true,
  },
  {
    name: "Apps & SaaS",
    heading: "Apps and software, made simple",
    link: "About app videos",
    href: "/services/saas-video-production",
    films: ["supertails", "bluestone", "fabindia", "aretto", "slurrpFarm", "borosil"],
    standIn: true,
  },
  {
    name: "Real Estate",
    heading: "Homes and projects, before they’re built",
    link: "About real estate videos",
    href: "/services/real-estate-video-production",
    films: ["summerHouse", "borosil", "fabindia", "hidesign", "bluestone", "vaya"],
    standIn: true,
  },
  {
    name: "Franchise",
    heading: "Videos that bring in partners",
    link: "About franchise videos",
    href: "/services/franchise-videos",
    films: ["slurrpFarm", "yogaBar", "supertails", "aretto", "fabindia", "summerHouse"],
    standIn: true,
  },
  {
    name: "Pitch",
    heading: "Ideas, told in two minutes",
    link: "About pitch videos",
    href: "/services/pitch-videos",
    films: ["aretto", "vaya", "yogaBar", "bluestone", "supertails", "hidesign"],
    standIn: true,
  },
  {
    name: "Business Explainers",
    heading: "Businesses, made clear",
    link: "About explainers",
    href: "/services/explainer-videos",
    films: ["hidesign", "fabindia", "borosil", "slurrpFarm", "vaya", "summerHouse"],
    standIn: true,
  },
  {
    name: "Animation & Motion Graphics",
    heading: "3D, 2D and motion graphics",
    link: "About animation",
    href: "/services/animation-motion-graphics",
    films: ["bluestone", "slurrpFarm", "summerHouse", "yogaBar", "hidesign", "aretto"],
    standIn: true,
  },
];

// Each film appears once under "All", even if it is in several categories.
const everyFilm = [...new Set(categories.flatMap((category) => category.films))];

export const tabs = [
  {
    name: "All",
    heading: "All videos",
    link: "See our services",
    href: "/services",
    films: everyFilm,
  },
  ...categories,
].map((tab) => ({
  ...tab,
  heading: tab.standIn ? "Some of our recent videos" : tab.heading,
  films: tab.films.map((key) => films[key]),
}));

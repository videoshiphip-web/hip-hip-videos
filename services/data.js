/* =========================================
   Text for the redesigned Services pages.
   Drawings are in app/services/drawings.jsx.
========================================= */

const demo = "/services/product-video-production";
const explainer = "/services/explainer-videos";
const motion = "/services/motion-graphics";
const pitch = "/services/pitch-videos";
const ads = "/services/commercial-video-production";
const animation = "/services/3d-product-animation";

export const servicePages = [
  {
    slug: "apps-saas",
    path: "/services/saas-video-production",
    name: "Apps & SaaS Videos",
    title: "App and SaaS videos that people get in a minute",
    intro: "AI and animated videos for mobile apps, software and AI products. Show what it does before anyone signs up.",
    seoTitle: "App and SaaS Video Creation with Animation",
    seoDescription: "AI and animated videos for mobile apps, SaaS and AI products. App promos, product demos and feature launches, created on screen. Get a free quote.",
    hardTitle: "What makes software hard to show",
    hard: [
      ["Screens look alike", "A dashboard is just boxes to a new visitor. We zoom in on the one thing that helps them."],
      ["The good part is hidden", "Your product saves time in the background. Animation shows what happens when no one is looking."],
      ["It changes every month", "New design, new feature, new name. We update the scene that changed and keep the rest."],
    ],
    showTitle: "What we can show",
    show: [
      ["Your screens, made simple", "We redraw the interface and keep only what the viewer needs to see."],
      ["Data on the move", "Files, messages and payments travel from one place to another, so the flow makes sense."],
      ["Before and after", "A messy day without your product, next to a calm one with it."],
    ],
    typesTitle: "Videos software teams use most",
    types: [
      ["App promo videos", "Short films for ads, app stores and the top of your website.", ads],
      ["Product demo videos", "One real task, from the first click to the result.", demo],
      ["Explainer videos", "The problem, your answer and what to do next.", explainer],
      ["Feature launch videos", "Quick motion graphics for each new release.", motion],
      ["Investor pitch videos", "What it is, who needs it and why now.", pitch],
    ],
    ideaTitle: "An idea to start with: the 47 open tabs",
    ideaText: "A 30-second ad where a crowded screen closes tab by tab, until only your app is left.",
    idea: ["Too many tabs", "One click", "The tabs close", "Work is done"],
    faqTitle: "Questions from software teams",
    faqs: [
      ["Do you need access to our product?", "A demo account or a screen recording is enough. Please use sample data and don’t share real customer information."],
      ["Our app isn’t finished. Can you still make the video?", "Yes. We can work from your design files and update the screens before launch."],
      ["Can you use our real interface?", "Yes. We can show it exactly as it is, or draw a simpler version that is easier to read on a phone."],
      ["Can you make versions for the app stores?", "Yes. Tell us which stores you use, and we’ll follow their size and length rules."],
      ["What happens when our design changes?", "Send us the new screens. We’ll quote only for the scenes that need to change."],
      ["Can you explain a technical product to people who aren’t technical?", "Yes. We write the script in plain words first, and your team checks that it is still correct."],
    ],
    cta: "Show us what you’ve built",
  },
  {
    slug: "real-estate",
    path: "/services/real-estate-video-production",
    name: "Real Estate Videos",
    title: "Real estate videos, before the building exists",
    intro: "3D, AI and animated videos for builders, developers and brokers. Let buyers see the home while it’s still a plan.",
    seoTitle: "Real Estate Video Creation and 3D Walkthroughs",
    seoDescription: "3D, AI and animated real estate videos for builders, developers and brokers. Walkthroughs, floor plans and launch films made from your drawings.",
    hardTitle: "What makes property hard to show",
    hard: [
      ["There’s nothing to film yet", "Bookings open long before the walls go up. We build the project on screen from your drawings."],
      ["Floor plans confuse people", "Most buyers can’t picture a room from lines on paper. We raise the walls and walk them through it."],
      ["Buyers live far away", "Many choose from another city or country. A video lets the whole family see it together."],
    ],
    showTitle: "What we can show",
    show: [
      ["From plan to home", "The flat drawing lifts into 3D, and each room fills with furniture and light."],
      ["Morning to night", "The same balcony at sunrise, in the afternoon and after dark."],
      ["The neighbourhood", "Schools, roads, hospitals and the metro, shown on a simple moving map."],
    ],
    typesTitle: "Videos property teams use most",
    types: [
      ["Project launch films", "One film that introduces the project, the place and the way of life.", ads],
      ["3D walkthroughs", "Move from the gate to the living room before either one is built.", animation],
      ["Floor plan animation", "Compare a 2BHK and a 3BHK in seconds.", motion],
      ["Location and amenities videos", "What’s inside the project, and what’s near it.", motion],
      ["Investor and broker videos", "The facts a partner needs, in two minutes.", pitch],
    ],
    ideaTitle: "An idea to start with: one empty plot, ten years on",
    ideaText: "A 30-second film where a building and a family grow up together.",
    idea: ["An empty plot", "The walls go up", "The lights come on", "It’s home"],
    faqTitle: "Questions from builders and brokers",
    faqs: [
      ["What do you need from us?", "Floor plans, elevations, a list of materials and the site location. If you have a 3D model, send that too."],
      ["Will it match the finished building?", "We follow your drawings, and your architect or project team checks each stage. If the plan changes, tell us and we’ll update the video."],
      ["Can you add our RERA number and disclaimers?", "Yes. Send us the exact wording from your legal team, and we’ll place it wherever they ask."],
      ["Can you shoot our finished site?", "No, we don’t shoot. If you already have photos or drone footage, we can add graphics, maps and effects to it."],
      ["Can we show the same project to buyers abroad?", "Yes. We can make versions with other languages, currencies and lengths."],
      ["Can we use it at the site office?", "Yes. We can make a version that plays on a loop and works without sound."],
    ],
    cta: "Send us your floor plan",
  },
];

export const getService = (slug) =>
  servicePages.find((page) => page.slug === slug);

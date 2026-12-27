/* =========================================
   TEXT FOR EACH COUNTRY PAGE: edit it here
========================================= */

const img = "/location-images";

const work = {
  vaya: { name: "Vaya", kind: "Product ad", image: `${img}/work-vaya.jpg`, alt: "Steel lunch box set on a dark blue background" },
  necklace: { name: "BlueStone", kind: "Product ad", image: `${img}/work-necklace.jpg`, alt: "Close-up of a diamond pendant on a gold chain" },
  ring: { name: "BlueStone", kind: "Product ad", image: `${img}/work-ring.jpg`, alt: "Diamond ring with yellow and red stones" },
  coffee: { name: "Sleepy Owl", kind: "Product ad", image: `${img}/work-coffee.jpg`, alt: "Coffee beans falling into a glass cup" },
  shoe: { name: "Neeman’s", kind: "Product ad", image: `${img}/work-shoe.jpg`, alt: "Close-up of a knitted slip-on shoe" },
  bag: { name: "Hidesign", kind: "Product ad", image: `${img}/work-bag.jpg`, alt: "Tan leather handbag on a white stand" },
  dinner: { name: "Borosil", kind: "Product ad", image: `${img}/work-dinner.jpg`, alt: "Glass dish being served at a family dinner table" },
  linen: { name: "The Summer House", kind: "Fashion ad", image: `${img}/work-linen.jpg`, alt: "Hand touching a folded piece of natural linen" },
  fabric: { name: "FabIndia", kind: "Fashion ad", image: `${img}/work-fabric.jpg`, alt: "Folded rust-coloured handwoven fabric" },
  noodles: { name: "Slurrp Farm", kind: "Food ad", image: `${img}/work-noodles.jpg`, alt: "Noodles lifted from a plate of vegetables" },
};

export const hyderabadWork = [work.bag, work.noodles, work.shoe, work.ring];

export const countries = [
  {
    slug: "usa",
    lang: "en-US",
    name: "United States",
    schemaName: "United States",
    metaTitle: "Video Creation Company for US Brands: AI & Animation",
    metaDescription:
      "AI and animated video creation for US companies: SaaS explainers, app videos, product ads and pitch videos. No shoot to plan, and up to 90% less budget.",
    image: `${img}/usa.jpg`,
    imageAlt: "Person in knitted slip-on shoes walking across a busy city street",
    imagePosition: "50% 100%",
    summary: "SaaS, technology, D2C brands, startups and advertising",
    heading: "AI and animated video creation for US brands",
    intro:
      "We create product ads, app videos and explainers for companies across the United States. Everything is made on screen, so there is no shoot to plan or pay for.",
    whyHeading: "Why US companies create video with us",
    why: [
      { title: "Up to 90% less budget", text: "No crew, studio, actors, travel or permits. You pay for the video, not for the shoot." },
      { title: "In as little as 10% of the time", text: "There are no shoot dates to book, so your video can be ready for the launch and not after it." },
      { title: "Easy to change and reuse", text: "New feature, color or offer? We update the scene on screen and make versions for each platform." },
    ],
    industries: [
      { name: "SaaS", text: "Turn a complex platform into a story that buyers understand in a minute or two." },
      { name: "Technology", text: "Show hardware, software and AI products in ways a camera can’t." },
      { name: "D2C brands", text: "Keep your ads fresh with new scenes, versions and offers, without a new shoot." },
      { name: "Startups", text: "Launch and pitch with a video that looks established, on an early-stage budget." },
      { name: "Advertising agencies", text: "Add an animation and AI team to your campaigns when you need one." },
    ],
    videosHeading: "Videos we create for the US market",
    videos: [
      { type: "saas", text: "Walkthroughs, feature launches and explainers for your website, sales team and app store page." },
      { type: "ads", text: "Polished ads for D2C brands, sized for Instagram, TikTok, YouTube and connected TV." },
      { type: "demo", text: "Show how a product works, inside and out, for Amazon, Shopify and your own store." },
      { type: "pitch", text: "Tell your startup’s story clearly to investors, partners and crowdfunding backers." },
    ],
    work: [work.vaya, work.necklace, work.coffee, work.shoe],
    timeHeading: "Your evening is our morning",
    timeText:
      "Send your feedback before you finish for the day. Our team in India can start on it while the US is asleep.",
    clocks: [
      { place: "San Francisco, Los Angeles", time: "6:00 AM" },
      { place: "Austin", time: "8:00 AM" },
      { place: "New York, Miami", time: "9:00 AM" },
      { place: "Hyderabad, our team", time: "7:30 PM" },
    ],
    timeNote: "US standard time. During daylight saving time, it is 6:30 PM in Hyderabad.",
    working: [
      { title: "Calls", text: "We meet you on video calls and agree a regular time that suits your working day." },
      { title: "Quote", text: "You get a clear quote and delivery date before any work starts." },
      { title: "Language", text: "Scripts and voiceovers are written for a US audience, in American English." },
    ],
    citiesText: "We work online, so you get the same team and service anywhere in the United States.",
    cities: ["New York", "San Francisco", "Los Angeles", "Austin", "Miami"],
    faqHeading: "Questions from US clients",
    faqs: [
      { question: "Do you have an office in the United States?", answer: "No. Our team works from Hyderabad, India, and we have a local contact in the US. Meetings, reviews and delivery all happen online." },
      { question: "Will the video look right for a US audience?", answer: "Yes. We agree the people, places, voice and wording with you at the script and storyboard stage, before we create anything." },
      { question: "How do we work across time zones?", answer: "You send feedback during your day and we work on it during ours. We also agree a regular time for live calls." },
      { question: "Can you film at our office or store?", answer: "No. We don’t shoot video. If you already have footage, we can add graphics and effects to it." },
      { question: "How long will my video take?", answer: "It can take as little as 10% of the time a conventional shoot needs. We confirm a delivery date with your quote." },
    ],
    ctaHeading: "Tell us what you’re launching",
    contactLabel: "US contact",
  },
  {
    slug: "uae",
    lang: "en",
    name: "United Arab Emirates",
    schemaName: "United Arab Emirates",
    metaTitle: "Video Creation Company for UAE Brands: AI & Animation",
    metaDescription:
      "AI and animated video creation for UAE companies: real estate videos, luxury product ads, corporate explainers and e-commerce demos for Dubai, Abu Dhabi and Sharjah.",
    image: `${img}/uae.jpg`,
    imageAlt: "Hands holding a dark blue gift box tied with a gold ribbon",
    imagePosition: "50% 60%",
    summary: "Real estate, luxury brands, corporate businesses and e-commerce",
    heading: "AI and animated video creation for UAE brands",
    intro:
      "We create real estate videos, luxury product ads and corporate explainers for companies in the Emirates. Everything is made on screen, with no filming permits, crew or location costs.",
    whyHeading: "Why UAE companies create video with us",
    why: [
      { title: "Up to 90% less budget", text: "No crew, studio, actors or location hire. The money goes into the quality of the video." },
      { title: "In as little as 10% of the time", text: "Keep pace with project launches, sales seasons and events without waiting for a shoot date." },
      { title: "Show what isn’t built yet", text: "We can present a tower, a villa or a new product before it exists, from drawings and plans." },
    ],
    industries: [
      { name: "Real estate", text: "Launch off-plan projects with visuals that help buyers picture the finished home." },
      { name: "Luxury brands", text: "Give jewellery, watches, fashion and fragrance the light and detail they deserve." },
      { name: "Corporate businesses", text: "Explain your services, results and plans clearly to clients, partners and staff." },
      { name: "E-commerce", text: "Turn product photos into ads and demos for your store and marketplaces." },
    ],
    videosHeading: "Videos we create for the UAE market",
    videos: [
      { type: "realEstate", text: "Project launches, architectural visualisation and property promos for developers and brokers." },
      { type: "ads", text: "Rich, detailed ads for premium products, sized for social media, malls and outdoor screens." },
      { type: "explainer", text: "Company profiles, service explainers and presentations for events and meetings." },
      { type: "demo", text: "Clear product demonstrations for your website and online marketplaces." },
    ],
    work: [work.ring, work.bag, work.vaya, work.dinner],
    timeHeading: "Almost the same working day",
    timeText:
      "Hyderabad is only one and a half hours ahead of the UAE, so you can reach us during your normal office hours.",
    clocks: [
      { place: "Dubai, Abu Dhabi, Sharjah", time: "9:00 AM" },
      { place: "Hyderabad, our team", time: "10:30 AM" },
    ],
    timeNote: "Neither country changes its clocks, so the difference is the same all year.",
    working: [
      { title: "Calls", text: "Speak to us by phone, WhatsApp or video call, with your feedback often handled the same day." },
      { title: "Quote", text: "You get a clear quote and delivery date before any work starts." },
      { title: "Language", text: "We write in English. If you need Arabic, tell us in your brief and we’ll confirm it in your quote." },
    ],
    citiesText: "We work online, so you get the same team and service in every emirate.",
    cities: ["Dubai", "Abu Dhabi", "Sharjah"],
    faqHeading: "Questions from UAE clients",
    faqs: [
      { question: "Do you have an office in Dubai?", answer: "No. Our team works from Hyderabad, India, and we have a local contact in the UAE. Meetings, reviews and delivery all happen online." },
      { question: "Can you create a video for a property that isn’t built yet?", answer: "Yes. Send us the floor plans, drawings or renders you have, and we’ll tell you what we can create from them." },
      { question: "Will the video suit audiences in the UAE?", answer: "Yes. We agree the people, clothing, places and wording with you at the script and storyboard stage, before we create anything." },
      { question: "Do we need a filming permit?", answer: "We don’t film, so there is no shoot to get a permit for. Your own approvals for publishing or advertising still apply." },
      { question: "How long will my video take?", answer: "It can take as little as 10% of the time a conventional shoot needs. We confirm a delivery date with your quote." },
    ],
    ctaHeading: "Tell us what you’re launching",
    contactLabel: "UAE contact",
  },
  {
    slug: "uk",
    lang: "en-GB",
    name: "United Kingdom",
    schemaName: "United Kingdom",
    metaTitle: "Video Creation Company for UK Brands: AI & Animation",
    metaDescription:
      "AI and animated video creation for UK companies: SaaS explainers, fashion and product ads, e-commerce demos and corporate videos for London, Manchester and Birmingham.",
    image: `${img}/uk.jpg`,
    imageAlt: "Woman in a cream linen outfit standing in a bright white room",
    imagePosition: "50% 12%",
    summary: "SaaS, fashion, e-commerce and corporate brands",
    heading: "AI and animated video creation for UK brands",
    intro:
      "We create SaaS explainers, fashion ads and product videos for companies across the UK. Everything is made on screen, so there is no shoot to plan and no weather to worry about.",
    whyHeading: "Why UK companies create video with us",
    why: [
      { title: "Up to 90% less budget", text: "No crew, studio, models, travel or location fees. You pay for the video, not for the shoot." },
      { title: "In as little as 10% of the time", text: "Your video can be ready for the campaign date, because there is no shoot day to wait for." },
      { title: "Easy to change and reuse", text: "New season, colour or offer? We update the scene on screen and make versions for each platform." },
    ],
    industries: [
      { name: "SaaS", text: "Explain your platform simply, so buyers see the value before they book a demo." },
      { name: "Fashion", text: "Show fabric, fit and mood for a new collection without booking a studio." },
      { name: "E-commerce", text: "Create ads and product demos at the pace your store needs them." },
      { name: "Corporate brands", text: "Present your company, services and reports in a clear, modern way." },
    ],
    videosHeading: "Videos we create for the UK market",
    videos: [
      { type: "saas", text: "Walkthroughs, feature launches and explainers for your website, sales team and app store page." },
      { type: "ads", text: "Fashion and product ads, sized for Instagram, TikTok, YouTube and digital screens." },
      { type: "demo", text: "Show how a product looks and works, for marketplaces and your own store." },
      { type: "explainer", text: "Company introductions, service explainers and internal communication." },
    ],
    work: [work.linen, work.fabric, work.bag, work.shoe],
    timeHeading: "Your morning is our afternoon",
    timeText:
      "Our days overlap, so we can talk in your morning. Feedback you send in the afternoon is ready for us when our next day starts.",
    clocks: [
      { place: "London, Manchester, Birmingham", time: "9:00 AM" },
      { place: "Hyderabad, our team", time: "2:30 PM" },
    ],
    timeNote: "UK winter time. During British Summer Time, it is 1:30 PM in Hyderabad.",
    working: [
      { title: "Calls", text: "We meet you on video calls and agree a regular time that suits your working day." },
      { title: "Quote", text: "You get a clear quote and delivery date before any work starts." },
      { title: "Language", text: "Scripts and voiceovers are written for a UK audience, in British English." },
    ],
    citiesText: "We work online, so you get the same team and service anywhere in the UK.",
    cities: ["London", "Manchester", "Birmingham"],
    faqHeading: "Questions from UK clients",
    faqs: [
      { question: "Do you have an office in London?", answer: "No. Our team works from Hyderabad, India, and we have a local contact in the UK. Meetings, reviews and delivery all happen online." },
      { question: "Will the video look right for a UK audience?", answer: "Yes. We agree the people, places, voice and wording with you at the script and storyboard stage, before we create anything." },
      { question: "Can you create a fashion video without models or a studio?", answer: "Yes. We can create the scenes with AI and animation from your product photos, and you approve the look first." },
      { question: "Can you film at our office or shop?", answer: "No. We don’t shoot video. If you already have footage, we can add graphics and effects to it." },
      { question: "How long will my video take?", answer: "It can take as little as 10% of the time a conventional shoot needs. We confirm a delivery date with your quote." },
    ],
    ctaHeading: "Tell us what you’re launching",
    contactLabel: "UK contact",
  },
  {
    slug: "saudi-arabia",
    lang: "en",
    name: "Saudi Arabia",
    schemaName: "Saudi Arabia",
    metaTitle: "Video Creation Company for Saudi Brands: AI & Animation",
    metaDescription:
      "AI and animated video creation for companies in Saudi Arabia: real estate, hospitality, corporate and advertising videos for Riyadh and Jeddah. No shoot needed.",
    image: `${img}/saudi-arabia.jpg`,
    imageAlt: "Drop falling into a glass of freshly made black coffee",
    imagePosition: "50% 70%",
    summary: "Real estate, hospitality, corporate brands and advertising",
    heading: "AI and animated video creation for Saudi brands",
    intro:
      "We create real estate, hospitality and corporate videos for companies in Saudi Arabia. Everything is made on screen, so you can show a project long before the doors open.",
    whyHeading: "Why Saudi companies create video with us",
    why: [
      { title: "Up to 90% less budget", text: "No crew, studio, actors, travel or location costs. The money goes into the video itself." },
      { title: "In as little as 10% of the time", text: "Match the speed of your project, with no shoot dates holding up the launch." },
      { title: "Show what’s coming next", text: "Present a development, hotel or venue while it is still being built, from plans and drawings." },
    ],
    industries: [
      { name: "Real estate", text: "Help buyers and investors picture a new development before it is complete." },
      { name: "Hospitality", text: "Share the feeling of a hotel, restaurant or destination and give people a reason to book." },
      { name: "Corporate brands", text: "Present your company, vision and services clearly to partners and clients." },
      { name: "Advertising", text: "Create campaign videos and versions for every channel, without a new shoot each time." },
    ],
    videosHeading: "Videos we create for the Saudi market",
    videos: [
      { type: "realEstate", text: "Project launches, architectural visualisation and property promos for developers." },
      { type: "ads", text: "Campaign ads for products, restaurants and hotels, sized for social media and digital screens." },
      { type: "explainer", text: "Company profiles, vision videos and service explainers for meetings and events." },
      { type: "franchise", text: "Present your business model to franchise partners as you expand to new cities." },
    ],
    work: [work.coffee, work.dinner, work.bag, work.vaya],
    timeHeading: "Our working days overlap",
    timeText:
      "Hyderabad is two and a half hours ahead of Saudi Arabia, so you can reach us through most of your office day.",
    clocks: [
      { place: "Riyadh, Jeddah", time: "9:00 AM" },
      { place: "Hyderabad, our team", time: "11:30 AM" },
    ],
    timeNote: "Neither country changes its clocks, so the difference is the same all year.",
    working: [
      { title: "Calls", text: "Speak to us by phone, WhatsApp or video call. We’ll plan around your Sunday to Thursday week." },
      { title: "Quote", text: "You get a clear quote and delivery date before any work starts." },
      { title: "Language", text: "We write in English. If you need Arabic, tell us in your brief and we’ll confirm it in your quote." },
    ],
    citiesText: "We work online, so you get the same team and service anywhere in the Kingdom.",
    cities: ["Riyadh", "Jeddah"],
    faqHeading: "Questions from Saudi clients",
    faqs: [
      { question: "Do you have an office in Saudi Arabia?", answer: "No. Our team works from Hyderabad, India, and we have a local contact in Saudi Arabia. Meetings, reviews and delivery all happen online." },
      { question: "Will the video respect local culture?", answer: "Yes. We agree the people, clothing, places and wording with you at the script and storyboard stage, before we create anything." },
      { question: "Can you show a project that is still being built?", answer: "Yes. Send us the plans, drawings or renders you have, and we’ll tell you what we can create from them." },
      { question: "Can you film at our hotel or site?", answer: "No. We don’t shoot video. If you already have footage, we can add graphics and effects to it." },
      { question: "How long will my video take?", answer: "It can take as little as 10% of the time a conventional shoot needs. We confirm a delivery date with your quote." },
    ],
    ctaHeading: "Tell us what you’re building",
    contactLabel: "Saudi contact",
  },
  {
    slug: "india",
    lang: "en-IN",
    name: "India",
    schemaName: "India",
    metaTitle: "AI & Animation Video Creation Company in India",
    metaDescription:
      "HipHipVideos is an AI and animation video creation company in India. Product ads, demos, real estate and franchise videos, made in Hyderabad without a shoot.",
    image: `${img}/india.jpg`,
    imageAlt: "Close-up of rust and cream threads on a handloom",
    imagePosition: "50% 50%",
    summary: "D2C, electronics, real estate, franchise and startups",
    heading: "AI and animated video creation for Indian brands",
    intro:
      "We create product ads, demo videos and explainers for companies across India. Everything is made on screen by our team in Hyderabad, so there is no shoot to plan or pay for.",
    whyHeading: "Why Indian companies create video with us",
    why: [
      { title: "Up to 90% less budget", text: "No crew, studio, actors, travel or location costs. The money goes into the video itself." },
      { title: "In as little as 10% of the time", text: "Be ready for Diwali, a sale or a launch, without waiting for a shoot date." },
      { title: "Easy to change and reuse", text: "New pack, price or offer? We update the scene on screen and make versions for each platform." },
    ],
    industries: [
      { name: "D2C brands", text: "Launch new products and refresh your ads as often as your store needs." },
      { name: "Electronics and appliances", text: "Show what is inside, how it works and why it is better, step by step." },
      { name: "Real estate", text: "Help buyers picture the finished project while construction is still going on." },
      { name: "Franchise businesses", text: "Explain your model, investment and support clearly to future partners." },
      { name: "Startups and SaaS", text: "Explain a new idea in a minute, for customers and for investors." },
    ],
    videosHeading: "Videos we create for the Indian market",
    videos: [
      { type: "ads", text: "Product ads for Instagram, YouTube and digital campaigns, in every size you need." },
      { type: "demo", text: "Feature and usage videos for Amazon, Flipkart, your website and dealers." },
      { type: "realEstate", text: "Project launches, architectural visualisation and property promos for developers." },
      { type: "franchise", text: "Business model and investment videos for franchise expos and enquiries." },
    ],
    work: [work.fabric, work.ring, work.dinner, work.noodles],
    timeHeading: "One team, one time zone",
    timeText:
      "Our creative team is in Hyderabad. You can call, message or meet us, and speak directly to the people working on your video.",
    clocks: [],
    timeNote: "",
    working: [
      { title: "Calls and WhatsApp", text: "Speak to us directly by phone or WhatsApp, from the first brief to the final file." },
      { title: "Quote", text: "You get a clear quote and delivery date before any work starts." },
      { title: "Language", text: "Need Hindi, Telugu or another language? Tell us in your brief and we’ll confirm it in your quote." },
    ],
    citiesText: "Our office is in Hyderabad, and we work online with clients in every state.",
    cities: ["Hyderabad", "Mumbai", "Bengaluru", "Delhi", "Chennai", "Pune"],
    faqHeading: "Questions from Indian clients",
    faqs: [
      { question: "Where is your office?", answer: "We are in Shaikpet, Jubilee Hills, Hyderabad. We work online with clients in the rest of India." },
      { question: "Do you shoot videos?", answer: "No. We are a video creation company, so we don’t offer camera shoots or event coverage. If you already have footage, we can add graphics and effects to it." },
      { question: "Can you create a product video from photos?", answer: "Yes. Good product photos and a short brief are usually enough for us to suggest an approach." },
      { question: "Can we get one video in different sizes?", answer: "Yes. Tell us where you will use it, and we’ll include those sizes in your quote." },
      { question: "How long will my video take?", answer: "It can take as little as 10% of the time a conventional shoot needs. We confirm a delivery date with your quote." },
    ],
    ctaHeading: "Tell us what you’re launching",
    contactLabel: "Call us",
  },
];

export function getCountry(slug) {
  return countries.find((country) => country.slug === slug);
}

export const hyderabadFaqs = [
  { question: "Are you a video production company in Hyderabad?", answer: "We are a video creation company. We make videos with AI, animation and motion graphics, as an alternative to hiring a video production company and organising a shoot." },
  { question: "Can I visit your office?", answer: "Yes. Please call us first, so that the right person is there to meet you." },
  { question: "Do you shoot videos in Hyderabad?", answer: "No. We don’t offer camera shoots, event coverage or videography. If you already have footage, we can add graphics and effects to it." },
  { question: "Do you only work with Hyderabad companies?", answer: "No. We work online with clients across India, the United States, the United Kingdom, the UAE and Saudi Arabia." },
  { question: "What do you need from me to start?", answer: "A short brief is enough. Product photos, a logo, a website link or an example of a video you like all help." },
];

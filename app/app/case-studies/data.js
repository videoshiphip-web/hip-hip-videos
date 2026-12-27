/* =========================================
   All the case study text lives in this file.
   To add a case study, copy one block below, change the text,
   and put its pictures and film in public/case-study-media.
========================================= */

const media = (file) => `/case-study-media/${file}`;

export const caseStudies = [
  {
    slug: "neemans",
    brand: "Neeman’s",
    kind: "Product ad for footwear",
    industry: "Footwear",
    service: "AI product ad",
    length: "25 seconds",
    headline: "One pair of shoes, followed through a whole day",
    pageTitle: "Neeman’s: one pair of shoes, a whole day",
    summary:
      "One pair of shoes, followed from waking up to sunset in a 25-second product ad.",
    intro:
      "A 25-second product ad that shows where a slip-on shoe can take you, from waking up to sunset.",
    seoTitle: "Neeman’s AI Product Ad Case Study",
    seoDescription:
      "See how a 25-second AI product ad for Neeman’s follows one pair of slip-on shoes through a whole day. Watch the film and see it scene by scene.",
    cover: media("neemans-cover.jpg"),
    coverAlt: "Neeman’s slip-on shoes walking across a busy city street",
    poster: media("neemans-poster.jpg"),
    posterAlt: "Man walking along a hilltop path towards a city at sunset",
    film: media("neemans.mp4"),
    goal: "Show that one slip-on shoe is comfortable enough for every part of the day.",
    idea: "Let the shoe lead. The camera stays low and follows each step, while the floor under it changes from wood to pavement, office carpet, station platform and red earth.",
    scenes: [
      { time: "0:01", text: "He wakes up on the sofa", alt: "Man asleep on a sofa in warm light" },
      { time: "0:03", text: "The shoe slips on, no laces", alt: "Close view of a beige slip-on shoe on a wooden floor" },
      { time: "0:13", text: "Through the office", alt: "Man walking past colleagues in an office" },
      { time: "0:16", text: "Across the station platform", alt: "Sole of a shoe lifting off a railway platform" },
      { time: "0:18", text: "Out onto the trail", alt: "Shoes walking on a red earth path between trees" },
      { time: "0:24", text: "The full range to finish", alt: "Neeman’s slip-on shoes in several colours" },
    ],
    created: [
      { title: "The same shoe in every scene", text: "The knit, the sole and the logo stay consistent from the first frame to the last." },
      { title: "Places without the travel", text: "Each location was created with AI, so there were no permits, actors or shoot days." },
      { title: "Light that tells the time", text: "Warm lamps, cool office light and a low sun move the day along without a word on screen." },
    ],
  },
  {
    slug: "borosil",
    brand: "Borosil",
    kind: "Product demo for kitchenware",
    industry: "Kitchenware",
    service: "AI product demo",
    length: "25 seconds",
    headline: "From the stove to the fridge to the family table",
    pageTitle: "Borosil: from the stove to the family table",
    summary:
      "A product demo that follows a glass container from the stove to the fridge to the family table.",
    intro:
      "A 25-second product demo that shows how much one glass container can do in a busy kitchen.",
    seoTitle: "Borosil Product Demo Video Case Study",
    seoDescription:
      "See how a 25-second product demo video for Borosil glass containers goes from the stove to the fridge to the family table. Watch the film, scene by scene.",
    cover: media("borosil-cover.jpg"),
    coverAlt: "Family having dinner around a Borosil glass container",
    poster: media("borosil-cover.jpg"),
    posterAlt: "Family having dinner around a Borosil glass container",
    film: media("borosil.mp4"),
    goal: "Show every use of a glass container without listing features on screen.",
    idea: "Follow the food. One meal is poured, heated, served, stored and heated again, and the container is there at every step.",
    scenes: [
      { time: "0:02", text: "Hot food goes straight in", alt: "Curry poured from a pan into a Borosil glass container" },
      { time: "0:04", text: "Heat from below", alt: "Glass container full of curry above a blue gas flame" },
      { time: "0:09", text: "Straight to the table", alt: "Hands placing the glass container on a dinner table" },
      { time: "0:12", text: "Lid on, into the fridge", alt: "Glass container with a blue lid going onto a fridge shelf" },
      { time: "0:15", text: "Warm again the next day", alt: "Glass container inside a lit microwave" },
      { time: "0:23", text: "The range and the line", alt: "Borosil containers on a kitchen counter with the words Built for the way you live" },
    ],
    created: [
      { title: "Food that looks fresh", text: "Steam, sauce and colour were created on screen, so nothing had to be cooked again for another take." },
      { title: "Glass that looks like glass", text: "Reflections and the food showing through change with the light in each scene." },
      { title: "One home, many moments", text: "The kitchen, the fridge and the dinner table feel like the same home, with no set to build." },
    ],
  },
  {
    slug: "hidesign",
    brand: "Hidesign",
    kind: "Product ad for leather goods",
    industry: "Leather goods",
    service: "AI product ad",
    length: "15 seconds",
    headline: "Close enough to feel the leather and the stitching",
    pageTitle: "Hidesign: close enough to feel the leather",
    summary:
      "A 15-second product ad that gets close enough to feel the leather and the stitching.",
    intro:
      "A 15-second product ad that starts with the grain of the leather and ends with the bag in the city.",
    seoTitle: "Hidesign AI Product Ad Case Study",
    seoDescription:
      "See how a 15-second AI product ad for Hidesign moves from leather grain and stitching to the finished bag. Watch the film and see it scene by scene.",
    cover: media("hidesign-cover.jpg"),
    coverAlt: "Tan Hidesign leather bag on a white stand",
    coverPosition: "68% 50%",
    poster: media("hidesign-cover.jpg"),
    posterAlt: "Tan Hidesign leather bag on a white stand",
    film: media("hidesign.mp4"),
    goal: "Make people notice the craft before they see the bag.",
    idea: "Start too close to know what it is. Grain, then stitching, then hands at work, and only then the whole bag.",
    scenes: [
      { time: "0:01", text: "The grain, up close", alt: "Close view of brown leather grain" },
      { time: "0:03", text: "Two lines of stitching", alt: "Dark stitching along a leather seam" },
      { time: "0:07", text: "Hands at the workbench", alt: "Hands working on leather in low golden light" },
      { time: "0:09", text: "The finished bag", alt: "Tan leather bag with a metal clasp on a white stand" },
      { time: "0:11", text: "Out in the city", alt: "Person holding the leather bag in front of a city at sunset" },
      { time: "0:14", text: "The name, last of all", alt: "Hidesign logo on a dark brown background" },
    ],
    created: [
      { title: "Detail a phone screen can hold", text: "The close views fill the frame, so the texture still shows on a small screen." },
      { title: "Light that warms up", text: "The leather moves from shadow into gold, and the last scene ends at sunset." },
      { title: "No studio, no props", text: "The workbench, the stand and the city were all created on screen." },
    ],
  },
];

export const getCaseStudy = (slug) =>
  caseStudies.find((study) => study.slug === slug);

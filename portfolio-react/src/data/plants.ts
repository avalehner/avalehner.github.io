import tarolytics from "../assets/tarolytics-preview.mov";
import recurse from "../assets/recurse-preview.mov";
import r3f from "../assets/r3f-promo.mp4";
import ccnyc from "../assets/ccnyc-poster.mov";
import echotrace from "../assets/echotrace-preview.mov";
import stepup from "../assets/stepup-preview.mov";
import hitAdvocacy from "../assets/hitadvocacy-preview.mov";
import { postUrl } from "./posts";
import type { ProjectPlantProps } from "../types";

export const plants: ProjectPlantProps[] = [
  {
    tag: ["project", "writing"],
    name: "Echotrace",
    screenshot: echotrace,
    videoScale: 0.8,
    description: "what if music was a database for your memories?",
    siteUrl: "https://echotrace.avalehner.com",
    writingUrl: postUrl("echotrace"),
    imageFile:
      "Sclerocactus_uncinatus_ssp_crassihamatus_BlKakteen_Tafel_8-Photoroom.png",
    imageWidth: 450,
    labelOffsetX: 0,
    labelOffsetY: 0,
  },
  {
    tag: ["project", "writing"],
    name: "Tarolytics",
    screenshot: tarolytics,
    description: "a web app for tracking and analyzing your tarot readings",
    siteUrl: "https://tarolytics.app",
    writingUrl: postUrl("tarolytics"),
    imageFile:
      "Ferocactus_hamatacanthus_ssp_hamatacanthus_BlKakteen_Tafel_9-Photoroom.png",
    imageWidth: 400,
    labelOffsetX: 0,
    labelOffsetY: 0,
  },
  {
    tag: ["project", "writing"],
    name: "R3F Workshop",
    screenshot: r3f,
    description: "hosting a React Three Fiber workshop with Poimandres",
    longDescription:
      "hosting an advanced React Three Fiber workshop with Poimandres for the first international three.js conference",
    siteUrl: "https://r3f.paris",
    writingUrl: postUrl("r3f-workshop"),
    imageFile: "The_Cactaceae_(Plate_XXII)_(7979559658).png",
    imageWidth: 380,
    labelOffsetX: -10,
    labelOffsetY: 0,
  },
  {
    tag: "writing",
    name: "Recurse Center",
    screenshot: recurse,
    description: "what I learned at Recurse Center",
    writingUrl: postUrl("recurse-center"),
    siteUrl: "https://www.recurse.com/",
    imageFile: "Firefly.png",
    imageWidth: 320,
    labelOffsetX: 0,
    labelOffsetY: 0,
  },
  {
    tag: ["project", "writing"],
    name: "Creative Coding Posters",
    screenshot: ccnyc,
    videoScale: 0.7,
    videoCropY: "2.5cm",
    writingUrl: postUrl("creative-coding-posters"),
    description: "placeholder",
    siteUrl: "https://echotrace.avalehner.com/",
    imageFile: "Agave_americana00a.png",
    imageWidth: 350,
    labelOffsetX: -20,
    labelOffsetY: 0,
  },
  /*
  {
    tag: "project",
    name: "Sample Project",
    description: "placeholder",
    siteUrl: "#",
    imageFile: "The_Cactaceae_(Plate_IV)_(7979551837)(2)(1).png",
    imageWidth: 187,
    imageHeight: 264,
  },
  */
  {
    tag: ["project", "writing"],
    name: "Advocacy Tool",
    screenshot: hitAdvocacy,
    writingUrl: postUrl("advocacy-tool"),
    description: "A tool to connect New Yorkers with their representatives",
    longDescription:
      "An advocacy website to connect New Yorkers with their city and state representatives, sending automated emails in support of legislation for the FY27 budget.",
    siteUrl: "https://tarolytics.app",
    imageFile: "Ferocactus_fordii_BlKakteen_Tafel_11-Photoroom.png",
    imageWidth: 430,
    labelOffsetX: 0,
    labelOffsetY: 0,
  },
  /*
  {
    tag: "project",
    name: "Sample Project",
    description: "placeholder",
    siteUrl: "#",
    imageFile: "The_Cactaceae_(Plate_VIII)_(7979554622) - 28-12-2026 20-54-35.png",
    imageWidth: 242,
    imageHeight: 288,
  },
  */
  /*
  {
    tag: "project",
    name: "Creative Coding",
    description: "experiments in graphics, sound, and interaction",
    siteUrl: "#",
    imageFile: "Opuntia11_filtered-Photoroom.png",
  },
  */
  /*
  {
    tag: "project",
    name: "Sample Project",
    description: "placeholder",
    siteUrl: "#",
    imageFile: "The_Cactaceae_(Plate_IV)_(8569079602) - 28-12-2026 12-00-22.png",
    imageWidth: 250,
    // imageHeight: 229,
  },
  */
  {
    tag: "project",
    name: "Sample Project",
    description: "placeholder",
    siteUrl: "#",
    imageFile:
      "The_Cactaceae_(Plate_XIV)_(6026505504) - 28-12-2026 19-31-26.png",
    imageWidth: 265,
    labelOffsetX: -15,
    labelOffsetY: 0,
    betweenNeighbors: true,
  },
  /*
  {
    tag: "project",
    name: "Sample Project",
    description: "a sound map of Brooklyn",
    siteUrl: "#",
    imageFile: "Edwards'_botanical_register,_or,_Ornamental_flower-garden_and_shrubbery_.._(1829-1847)_(20551793994).png",
    imageWidth: 242,
    imageHeight: 425,
  },
  */
  /*
  {
    tag: "project",
    name: "Sample Project",
    description: "a sound map of Brooklyn",
    siteUrl: "#",
    imageFile: "The_Cactaceae_(Plate_IX)_(6025947921).png",
  },
  */
  /*
  {
    tag: "project",
    name: "Sample Project",
    description: "a sound map of Brooklyn",
    siteUrl: "#",
    imageFile: "The_Cactaceae_(Plate_V)_(8569080148).png",
  },
  */
  /*
  {
    tag: "project",
    name: "Sample Project",
    description: "a sound map of Brooklyn",
    siteUrl: "#",
    imageFile: "The_Cactaceae_(Plate_XIV)_(6026505504).png",
  },
  */
  {
    tag: "writing",
    name: "Product Engineering",
    description: "Developed a production AI tutoring assistant",
    longDescription:
      "Developed a production AI tutoring assistant providing real-time instructional support for a virtual tutoring environment.",
    screenshot: stepup,
    writingUrl: "#",
    siteUrl: "#",
    imageFile:
      "The_Cactaceae_(Plate_IV)_(8569079602) - 28-12-2026 12-00-22.png",
    imageWidth: 350,
    labelOffsetX: 30,
    labelOffsetY: 0,
  },
  /*
  {
    tag: "project",
    name: "Desert Archive",
    description: "a collection of botanical prints",
    siteUrl: "#",
    imageFile: "The_Cactaceae_(Plate_XXV)_(6025953875).png",
  },
  */
];

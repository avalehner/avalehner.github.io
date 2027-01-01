import { postUrl } from "./posts";
import type { ProjectPlantProps } from "../components/ProjectPlant";

export const plants: ProjectPlantProps[] = [
  {
    tag: ["project", "writing"],
    name: "Echotrace",
    description: "audio steganography for preserving memories",
    siteUrl: "#",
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
    description: "a tarot reading tracker and analytics tool",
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
    description: "a three.js workshop with Poimandres",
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
    writingUrl: postUrl("advocacy-tool"),
    description: "placeholder",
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
    tag: "project",
    name: "Product Engineering",
    description: "AI tutoring at Step Up",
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

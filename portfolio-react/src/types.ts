import type { ReactNode } from "react";

export type PlantTag = "project" | "writing";

export type ProjectPlantProps = {
  tag: PlantTag | readonly PlantTag[];
  name: string;
  description: string;
  /** Overrides the short description on the specimen card only. */
  longDescription?: string;
  siteUrl: string;
  writingUrl?: string;
  imageFile: string;
  /** Image (including animated GIF/WebP) or video URL, e.g. "/demos/project.mp4". */
  screenshot?: string;
  /** CSS length to crop from each vertical edge of the preview video. */
  videoCropY?: string;
  /** Scale the card content width and cropped video together. Defaults to 1. */
  videoScale?: number;
  betweenNeighbors?: boolean;
  /** Image bounds in CSS pixels. Supply either or both to fit without stretching. */
  imageWidth?: number;
  imageHeight?: number;
  /** Label offsets in pixels. Positive values move right and down. */
  labelOffsetX?: number;
  labelOffsetY?: number;
};

export type SpecimenCardProps = Pick<ProjectPlantProps,
  "name" | "description" | "longDescription" | "siteUrl" | "writingUrl" | "screenshot" | "videoCropY" | "videoScale"
> & { children: ReactNode };

export type PlantBubbleProps = {
  children: ReactNode;
  name: string;
  description: string;
  tag: PlantTag;
  href: string;
};

export type SiteFrameProps = {
  activeHash: string;
  children: ReactNode;
};

export type Track = { id: string; title: string; artist: string };

export type Mask = {
  width: number;
  height: number;
  cells: number[];
  betweenNeighbors?: boolean;
};

export type Point = { x: number; y: number };

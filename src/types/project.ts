export type ProjectCategory =
  'mieszkaniowa' | 'wnetrza' | 'komercyjna' | 'adaptacje';

/** Placements fill whole rows: full, half + half, or narrow + wide. */
export type PhotoPlacement = 'full' | 'half' | 'narrow' | 'wide';

export interface Photo {
  src: string;
  width: number;
  height: number;
  alt: string;
  caption: string;
  /** CSS object-position used when the photograph is cropped. */
  focus?: string;
}

export interface GalleryPhoto extends Photo {
  placement: PhotoPlacement;
}

export interface SectionDrawing {
  /** Ground profile, left to right, in a 1200 x 420 viewBox. */
  ground: ReadonlyArray<readonly [number, number]>;
  /** Elements cut by the section plane: drawn with a heavy line. */
  cut: string;
  /** Elements seen beyond the section plane: drawn with a thin line. */
  beyond: string;
  /** Position of the ±0,00 level mark. */
  level: readonly [number, number];
  description: string;
}

export interface Project {
  slug: string;
  name: string;
  location: string;
  year: number;
  area: number;
  elevation: number;
  categories: readonly [ProjectCategory, ...ProjectCategory[]];
  status: string;
  summary: string;
  lead: string;
  premise: readonly string[];
  materialsIntro: string;
  materials: ReadonlyArray<{ name: string; use: string }>;
  cover: Photo;
  /** Upright or tighter frame used next to the design premise. */
  companion: Photo;
  /** Upright close-up shown next to the list of materials. */
  detail?: Photo;
  gallery: readonly GalleryPhoto[];
  drawing: SectionDrawing;
}

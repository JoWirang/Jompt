// Shapes shared by the helper's search API (server) and the cat panel (browser).
import type { Parsed } from "./facets";

export interface HelperCard {
  slug: string;
  title: string;
  siteType: string | null;
  style: string;
  gallery: string;
  built: boolean; // has a live preview
  img: string | null; // screenshot of the preview or of the original site
  host: string | null;
}

export interface HelperFound {
  items: HelperCard[];
  total: number; // everything that matched, not just this page
  fit: number; // how many of them meet every wish (style, category, words...); they come first
  offset: number;
  understood: Parsed;
  // A /templates link that shows the same thing, with how many it holds (null when it can't be counted).
  href: string | null;
  hrefTotal: number | null;
  liveInTotal: number; // how many of the matches have a live preview
}

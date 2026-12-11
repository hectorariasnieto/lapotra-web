import type { StrapiDocument } from "./strapi";
import type { StrapiMedia } from "./media";
import type { Wine } from "./wine";
import type { BlocksContent } from "@strapi/blocks-react-renderer";

export interface Site extends StrapiDocument {
  name: string;
  slug: string;
  summary: string | null;
  description: BlocksContent | null;
  location: string | null;
  altitude: number | null;
  area: number | null;
  soil: string | null;
  orientation: string | null;
  latitude: number | null;
  longitude: number | null;
  sortOrder: number | null;
  coverImage?: StrapiMedia | null;
  gallery?: StrapiMedia[];
  vinos?: Wine[];
}

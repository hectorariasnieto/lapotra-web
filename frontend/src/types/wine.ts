import type {
  StrapiDocument,
  StrapiCollectionResponse,
} from "./strapi";

import type { StrapiMedia } from "./media";
import type { Site } from "./site";
import type { Vintage } from "./vintage";
import type { BlocksContent } from "@strapi/blocks-react-renderer";

export type WineType =
  | "tinto"
  | "blanco"
  | "rosado"
  | "espumoso";

export interface Wine extends StrapiDocument {
  name: string;
  slug: string;
  summary: string | null;
  description: BlocksContent | null;
  wineType: WineType;
  featured: boolean | null;
  sortOrder: number | null;
  coverImage?: StrapiMedia | null;
  gallery?: StrapiMedia[];
  parajes?: Site[];
  anadas?: Vintage[];
}

export type WinesResponse = StrapiCollectionResponse<Wine>;

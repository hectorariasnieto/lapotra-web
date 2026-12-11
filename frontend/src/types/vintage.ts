import type { BlocksContent } from "@strapi/blocks-react-renderer";
import type { StrapiDocument } from "./strapi";
import type { StrapiMedia } from "./media";
import type { Wine } from "./wine";

export type BiodynamicDay =
  | "Día Flor"
  | "Día Fruta"
  | "Día Raíz"
  | "Día Hoja";

export interface Production {
  id: number;
  harvestDate: string | null;
  harvestMethod: string | null;
  harvestDayType: BiodynamicDay | null;
  vinification: BlocksContent | null;
  agingDescription: BlocksContent | null;
  barrelFillingDate: string | null;
  barrelFillingDayType: BiodynamicDay | null;
  barrelEmptyingDate: string | null;
  barrelEmptyingDayType: BiodynamicDay | null;
  bottlingDate: string | null;
  bottlingDayType: BiodynamicDay | null;
  bottlesProduced: number | null;
  bottleDescription: string | null;
  sealing: string | null;
}

export interface Tasting {
  id: number;
  visual: string | null;
  aroma: string | null;
  palate: string | null;
  pairing: string | null;
  servingTemperature: string | null;
  agingPotential: string | null;
}

export interface Vintage extends StrapiDocument {
  name: string;
  year: number;
  grapeVariety: string | null;
  alcohol: number | null;
  current: boolean | null;
  bottleImage?: StrapiMedia | null;
  technicalSheet?: StrapiMedia | null;
  nutritionalInformation?: StrapiMedia | null;
  production?: Production | null;
  tasting?: Tasting | null;
  vino?: Wine | null;
}

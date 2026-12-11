import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { fetchStrapi } from "@/lib/strapi";
import type { Site } from "@/types/site";
import type { StrapiCollectionResponse } from "@/types/strapi";

export async function getSites(): Promise<Site[]> {
  "use cache";

  cacheLife("hours");
  cacheTag("sites");

  const response = await fetchStrapi<
    StrapiCollectionResponse<Site>
  >("sites", {
    status: "published",
    sort: "sortOrder:asc",

    "populate[coverImage]": "true",
    "populate[gallery]": "true",
    "populate[vinos]": "true",
  });

  return response.data;
}

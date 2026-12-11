
import "server-only";

import { cacheLife, cacheTag } from "next/cache";
import { fetchStrapi } from "@/lib/strapi";
import type { Wine, WinesResponse } from "@/types/wine";

export async function getWines(): Promise<Wine[]> {
  "use cache";

  cacheLife("hours");
  cacheTag("wines");

  const response = await fetchStrapi<WinesResponse>(
    "wines",
    {
      status: "published",
      sort: "sortOrder:asc",

      "populate[coverImage]": "true",
      "populate[gallery]": "true",
      "populate[parajes]": "true",

      "populate[anadas][populate][0]": "production",
      "populate[anadas][populate][1]": "tasting",
      "populate[anadas][populate][2]": "bottleImage",
      "populate[anadas][populate][3]": "technicalSheet",
      "populate[anadas][populate][4]": "nutritionalInformation",
    }
  );

  return response.data;
}

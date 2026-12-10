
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
    }
  );

  return response.data;
}

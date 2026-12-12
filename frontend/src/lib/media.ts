
import "server-only";

export function getMediaUrl(
  url: string | null | undefined,
): string | null {
  if (!url) {
    return null;
  }

  const baseUrl = process.env.STRAPI_URL;

  if (!baseUrl) {
    throw new Error("Missing STRAPI_URL environment variable");
  }

  return new URL(url, baseUrl).toString();
}

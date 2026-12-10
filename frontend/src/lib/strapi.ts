
import "server-only";

export async function fetchStrapi<T>(
  endpoint: string,
  params: Record<string, string> = {}
): Promise<T> {
  const baseUrl = process.env.STRAPI_URL;
  const token = process.env.STRAPI_API_TOKEN;

  if (!baseUrl || !token) {
    throw new Error(
      "Missing Strapi environment variables"
    );
  }

  const url = new URL(`/api/${endpoint}`, baseUrl);

  Object.entries(params).forEach(([key, value]) => {
    url.searchParams.set(key, value);
  });

  const response = await fetch(url.toString(), {
    method: "GET",
    headers: {
      Authorization: `Bearer ${token}`,
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Strapi error ${response.status}: ${url.pathname}`
    );
  }

  return (await response.json()) as T;
}

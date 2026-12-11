
import { notFound } from "next/navigation";
import { getSites } from "@/lib/sites";

export async function generateStaticParams() {
  const sites = await getSites();

  return sites.map((site) => ({
    slug: site.slug,
  }));
}

interface SitePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function SitePage({
  params,
}: SitePageProps) {
  const { slug } = await params;
  const sites = await getSites();

  const site = sites.find((item) => item.slug === slug);

  if (!site) {
    notFound();
  }

  return (
    <main>
      <h1>{site.name}</h1>
      <p>{site.summary}</p>
      <p>Localización: {site.location}</p>
      <p>Altitud: {site.altitude} m</p>
      <p>Superficie: {site.area} ha</p>
    </main>
  );
}

import RichText from "@/components/RichText";
import { notFound } from "next/navigation";
import { getSites } from "@/lib/sites";
import Link from "next/link";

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
    <Link href="/">Volver al inicio</Link>

    <h1>{site.name}</h1>
    <p>{site.summary}</p>
    <p>Localización: {site.location}</p>
    <p>Altitud: {site.altitude} m</p>
    <p>Superficie: {site.area} ha</p>

    <section>
      <h2>Descripción</h2>
      <RichText content={site.description} />
    </section>
  </main>
);

}

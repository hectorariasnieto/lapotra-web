import RichText from "@/components/RichText";
import { notFound } from "next/navigation";
import { getSites } from "@/lib/sites";
import Link from "next/link";
import StrapiImage from "@/components/StrapiImage";
import StrapiGallery from "@/components/StrapiGallery";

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

    <StrapiImage
      media={site.coverImage}
      alt={site.name}
    />

    <p>{site.summary}</p>
    <p>Localización: {site.location}</p>
    <p>Altitud: {site.altitude} m</p>
    <p>Superficie: {site.area} ha</p>

    <section>
      <h2>Descripción</h2>
      <RichText content={site.description} />
    </section>

    {site.gallery && site.gallery.length > 0 && (
      <section>
        <h2>Galería de imágenes</h2>
        <StrapiGallery media={site.gallery} />
      </section>
    )}
  </main>
);



}

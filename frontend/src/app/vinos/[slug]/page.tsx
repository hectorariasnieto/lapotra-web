import RichText from "@/components/RichText";
import { notFound } from "next/navigation";
import { getWines } from "@/lib/wines";
import Link from "next/link";
import StrapiImage from "@/components/StrapiImage";
import StrapiGallery from "@/components/StrapiGallery";

export async function generateStaticParams() {
  const wines = await getWines();

  return wines.map((wine) => ({
    slug: wine.slug,
  }));
}

interface WinePageProps {
  params: Promise<{
    slug: string;
  }>;
}

export default async function WinePage({
  params,
}: WinePageProps) {
  const { slug } = await params;
  const wines = await getWines();

  const wine = wines.find((item) => item.slug === slug);

  if (!wine) {
    notFound();
  }


return (
  <main>
    <Link href="/">Volver al inicio</Link>

    <h1>{wine.name}</h1>

    <StrapiImage
      media={wine.coverImage}
      alt={wine.name}
    />

    <p>{wine.summary}</p>
    <p>Tipo: {wine.wineType}</p>

    <section>
      <h2>Descripción</h2>
      <RichText content={wine.description} />
    </section>

    {wine.gallery && wine.gallery.length > 0 && (
      <section>
        <h2>Galería de imágenes</h2>
        <StrapiGallery media={wine.gallery} />
      </section>
    )}
  </main>
);


}

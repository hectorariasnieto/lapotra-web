
import { notFound } from "next/navigation";
import { getWines } from "@/lib/wines";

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
      <h1>{wine.name}</h1>
      <p>{wine.summary}</p>
      <p>Tipo: {wine.wineType}</p>
    </main>
  );
}

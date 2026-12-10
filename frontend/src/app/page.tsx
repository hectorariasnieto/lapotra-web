
import { getWines } from "@/lib/wines";

export default async function Home() {
  const wines = await getWines();

  return (
    <main>
      <h1>La Potra</h1>

      <p>Vinos disponibles: {wines.length}</p>

      <ul>
        {wines.map((wine) => (
          <li key={wine.documentId}>
            {wine.name}
          </li>
        ))}
      </ul>
    </main>
  );
}

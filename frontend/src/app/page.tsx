import { getWines } from "@/lib/wines";
import { getSites } from "@/lib/sites";
import Link from "next/link";

export default async function Home() {
  const [wines, sites] = await Promise.all([
    getWines(),
    getSites(),
  ]);

  return (
    <main>
      <h1>La Potra</h1>
      <p>Vinos disponibles: {wines.length}</p>

      {wines.map((wine) => (
        <article key={wine.documentId}>
          <h2>
  <Link href={`/vinos/${wine.slug}`}>
    {wine.name}
  </Link>
</h2>

          <p>Tipo: {wine.wineType}</p>
          <p>{wine.summary}</p>

          <h3>Parajes</h3>

          <ul>
            {wine.parajes?.map((site) => (
              <li key={site.documentId}>
                {site.name}
              </li>
            ))}
          </ul>

          <h3>Añadas</h3>

          {wine.anadas?.map((vintage) => (
            <section key={vintage.documentId}>
              <h4>{vintage.name}</h4>

              <p>Año: {vintage.year}</p>
              <p>Variedad: {vintage.grapeVariety}</p>
              <p>Alcohol: {vintage.alcohol}%</p>
              <p>Añada actual: {vintage.current ? "Sí" : "No"}</p>

              <p>
                Vendimia:{" "}
                {vintage.production?.harvestMethod ?? "Sin datos"}
              </p>

              <p>
                Fase visual:{" "}
                {vintage.tasting?.visual ?? "Sin datos"}
              </p>
            </section>
          ))}

          <p>
            Imagen: {wine.coverImage?.name ?? "Sin imagen"}
          </p>

          <hr />
        </article>
      ))}

<section>
  <h2>Nuestros parajes</h2>

  <p>Parajes disponibles: {sites.length}</p>

  {sites.map((site) => (
    <article key={site.documentId}>
      <h3>
  <Link href={`/parajes/${site.slug}`}>
    {site.name}
  </Link>
</h3>

      <p>{site.summary}</p>
      <p>Localización: {site.location}</p>
      <p>Altitud: {site.altitude} m</p>
      <p>Superficie: {site.area} ha</p>
      <p>Tipo de suelo: {site.soil}</p>
      <p>Orientación: {site.orientation}</p>

      <p>Latitud: {site.latitude ?? "Sin datos"}</p>
      <p>Longitud: {site.longitude ?? "Sin datos"}</p>

      <h4>Vinos asociados</h4>

      <ul>
        {site.vinos?.map((wine) => (
          <li key={wine.documentId}>
            {wine.name}
          </li>
        ))}
      </ul>

      <hr />
    </article>
  ))}
</section>

    </main>
  );
}

import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import SearchGuidesClient from "@/components/SearchGuidesClient";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Buscador de Guías, Marcas y Modelos de Anillos — ${SITE_DOMAIN}`,
  description:
    "Busca guías de tallas de anillos, equivalencias internacionales y comparativas de modelos reales de Amazon en España y Latinoamérica.",
  alternates: { canonical: `${SITE_URL}/buscador/` },
};

export default function BuscadorPage() {
  const published = getPublishedArticleIndex();

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap space-y-8">
        <div className="rounded-[2.25rem] bg-[#eac2a2] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#2c1d14] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#eac2a2]">
            Índice Interactivo · {published.length} publicaciones activas
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
            Buscador de Guías y Comparativas de Joyería
          </h1>
          <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#3d2b20]">
            Filtra al instante por marca, material, modelo de anillo inteligente, medidor de talla o guía educativa publicada en {SITE_DOMAIN}.
          </p>
        </div>

        <SearchGuidesClient articles={published} />
      </div>
    </section>
  );
}

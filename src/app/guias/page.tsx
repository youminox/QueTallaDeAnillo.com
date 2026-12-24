import type { Metadata } from "next";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Todas las Guías y Comparativas de Anillos — ${SITE_DOMAIN}`,
  description:
    "Explora todas las guías de tallas de anillos, equivalencias internacionales y comparativas de joyería, anillos inteligentes y joyeros activas en QueTallaDeAnillo.com.",
  alternates: { canonical: `${SITE_URL}/guias/` },
};

export default function GuiasPage() {
  const articles = getPublishedArticleIndex();
  return (
    <ClusterHubView
      title="Todas las Guías y Comparativas Publicadas"
      subtitle="Catálogo actualizado de análisis de anillos de oro, plata 925, tungsteno, moissanita, anillos inteligentes, medidores de talla, joyeros y guías prácticas para España y Latinoamérica."
      badge="Archivo Editorial Activo"
      articles={articles}
      currentPage={1}
      basePath="/guias"
    />
  );
}

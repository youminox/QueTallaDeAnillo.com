import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedArticleIndex } from "@/lib/articles";
import { ITEMS_PER_HUB_PAGE, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export async function generateMetadata({
  params,
}: {
  params: Promise<{ page: string }>;
}): Promise<Metadata> {
  const { page } = await params;
  const pageNum = Math.max(1, parseInt(page, 10) || 1);
  return {
    title: `Guías de Anillos y Joyería — Página ${pageNum} | ${SITE_DOMAIN}`,
    description: `Página ${pageNum} del archivo de guías de tallas de anillos, equivalencias y comparativas de joyería en ${SITE_DOMAIN}.`,
    alternates: { canonical: `${SITE_URL}/guias/pagina/${pageNum}/` },
  };
}

export default async function GuiasPaginatedPage({
  params,
}: {
  params: Promise<{ page: string }>;
}) {
  const { page } = await params;
  const pageNum = parseInt(page, 10);
  const articles = getPublishedArticleIndex();
  const totalPages = Math.max(1, Math.ceil(articles.length / ITEMS_PER_HUB_PAGE));
  if (!Number.isFinite(pageNum) || pageNum < 1 || pageNum > totalPages) {
    notFound();
  }

  return (
    <ClusterHubView
      title={`Guías y Comparativas — Página ${pageNum}`}
      subtitle="Archivo paginado con todas las guías y análisis comerciales activos de QueTallaDeAnillo.com."
      badge={`Archivo · Página ${pageNum}`}
      articles={articles}
      currentPage={pageNum}
      basePath="/guias"
    />
  );
}

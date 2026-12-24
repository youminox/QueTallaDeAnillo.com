import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getPublishedArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterById, SITE_URL } from "@/lib/site";
import ClusterHubView from "@/components/ClusterHubView";

export const revalidate = 86400;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterById(cluster);
  if (!meta) return {};
  return {
    title: meta.seoTitle,
    description: meta.seoDescription,
    alternates: { canonical: `${SITE_URL}/categoria/${meta.id}/` },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = getClusterById(cluster);
  if (!meta) notFound();

  const articles = getPublishedArticlesByCluster(meta.id);
  return (
    <ClusterHubView
      title={meta.name}
      subtitle={meta.description}
      badge={`${meta.icon} ${meta.badge}`}
      articles={articles}
      currentPage={1}
      basePath={`/categoria/${meta.id}`}
    />
  );
}

import { getPublishedArticleIndex } from "@/lib/articles";
import { LAUNCH_DATE_ISO, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export function GET() {
  const published = getPublishedArticleIndex();
  const tx = published.filter((a) => a.type === "transactional");
  const info = published.filter((a) => a.type === "informational");

  const maxDate = (list: { releaseAt: string }[]) =>
    list.reduce((m, a) => (a.releaseAt > m ? a.releaseAt : m), LAUNCH_DATE_ISO);

  const sitemaps = [
    { loc: `${SITE_URL}/sitemaps/pages.xml`, lastmod: LAUNCH_DATE_ISO },
    { loc: `${SITE_URL}/sitemaps/transaccionales.xml`, lastmod: maxDate(tx) },
    { loc: `${SITE_URL}/sitemaps/informativos.xml`, lastmod: maxDate(info) },
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${sitemaps
  .map((s) => `  <sitemap><loc>${s.loc}</loc><lastmod>${s.lastmod}</lastmod></sitemap>`)
  .join("\n")}
</sitemapindex>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, s-maxage=86400, stale-while-revalidate=3600",
    },
  });
}

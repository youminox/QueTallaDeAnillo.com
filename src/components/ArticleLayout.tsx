import Link from "next/link";
import ReadingProgress from "@/components/ReadingProgress";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getClusterById, LEGAL_OWNER, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO, type ArticleData } from "@/lib/types";

function slugifyId(text: string, idx: number): string {
  const base = text
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 48);
  return base || `seccion-${idx + 1}`;
}

export default function ArticleLayout({
  article,
  related,
  isPublished,
}: {
  article: ArticleData;
  related: ArticleCardDTO[];
  isPublished: boolean;
}) {
  const cluster = getClusterById(article.cluster);
  const showImage = Boolean(article.type === "transactional" && article.requiresImage && article.image);

  const tocItems: { id: string; label: string }[] = [];
  if (article.comparisonTable?.rows?.length) {
    tocItems.push({ id: "tabla-comparativa", label: "Tabla comparativa rápida" });
  }
  if (article.products && article.products.length > 0) {
    tocItems.push({
      id: "modelos-analizados",
      label:
        article.type === "transactional"
          ? article.transactionalSubtype === "single-product"
            ? "Análisis del modelo y alternativas"
            : "Modelos recomendados en Amazon"
          : "Productos y accesorios recomendados",
    });
  }
  article.sections.forEach((sec, idx) => {
    tocItems.push({ id: sec.id || slugifyId(sec.heading, idx), label: sec.heading });
  });
  if (article.buyersGuide?.heading) {
    tocItems.push({ id: "guia-de-compra", label: article.buyersGuide.heading });
  }
  if (article.faqs?.length) {
    tocItems.push({ id: "preguntas-frecuentes", label: "Preguntas frecuentes" });
  }

  const canonicalUrl = `${SITE_URL}/${article.slug}/`;
  const schemaGraph: Record<string, unknown>[] = [
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Inicio", item: `${SITE_URL}/` },
        ...(cluster
          ? [
              {
                "@type": "ListItem",
                position: 2,
                name: cluster.shortName,
                item: `${SITE_URL}/categoria/${cluster.id}/`,
              },
              { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
            ]
          : [{ "@type": "ListItem", position: 2, name: article.title, item: canonicalUrl }]),
      ],
    },
    {
      "@type": "Article",
      headline: article.title,
      description: article.metaDescription,
      inLanguage: "es",
      datePublished: article.publishedAt || article.releaseAt,
      dateModified: article.updatedAt || article.releaseAt,
      mainEntityOfPage: canonicalUrl,
      ...(showImage && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
      author: {
        "@type": "Person",
        name: LEGAL_OWNER.name,
        alternateName: "Charlie Lingan",
        url: `${SITE_URL}/carlos-eden-lingan-borja/`,
      },
      publisher: {
        "@type": "Organization",
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
    },
  ];

  if (
    article.type === "transactional" &&
    article.products &&
    article.products.length > 1 &&
    (article.transactionalSubtype === "top-ranking" ||
      article.transactionalSubtype === "product-type" ||
      article.transactionalSubtype === "brand" ||
      article.transactionalSubtype === "vs-comparison")
  ) {
    schemaGraph.push({
      "@type": "ItemList",
      name: article.title,
      itemListOrder: "https://schema.org/ItemListOrderDescending",
      numberOfItems: article.products.length,
      itemListElement: article.products.map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.name,
      })),
    });
  }

  return (
    <>
      <ReadingProgress />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({ "@context": "https://schema.org", "@graph": schemaGraph }),
        }}
      />

      <article className="pb-16">
        {/* Editorial Hero Header — Dual Variant (With Photo vs Typographic Without Photo) */}
        <header className="border-b border-[#2c1d14]/10 bg-[#eac2a2]/55 pt-8 pb-10 sm:pt-12 sm:pb-14">
          <div className="wrap">
            <nav aria-label="Migas de pan" className="flex flex-wrap items-center gap-2 text-xs font-semibold text-[#594133]">
              <Link href="/" className="hover:text-[#2c1d14]">
                Inicio
              </Link>
              <span>/</span>
              {cluster && (
                <>
                  <Link href={`/categoria/${cluster.id}/`} className="hover:text-[#2c1d14]">
                    {cluster.shortName}
                  </Link>
                  <span>/</span>
                </>
              )}
              <span className="text-[#2c1d14] line-clamp-1">{article.title}</span>
            </nav>

            <div className={`mt-6 grid gap-8 ${showImage ? "lg:grid-cols-12 lg:items-center" : "max-w-4xl"}`}>
              <div className={showImage ? "lg:col-span-7" : ""}>
                <div className="flex flex-wrap items-center gap-2">
                  {cluster && (
                    <Link
                      href={`/categoria/${cluster.id}/`}
                      className="rounded-full bg-[#2c1d14] px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#eac2a2]"
                    >
                      {cluster.icon} {cluster.shortName}
                    </Link>
                  )}
                  {article.type === "transactional" && article.transactionalSubtype ? (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#2c1d14]">
                      {SUBTYPE_LABELS[article.transactionalSubtype]}
                    </span>
                  ) : (
                    <span className="rounded-full bg-white px-3 py-1 text-[11px] font-extrabold text-[#2c1d14]">
                      Guía de Joyería
                    </span>
                  )}
                  <span className="font-mono text-[11px] font-bold text-[#594133]">
                    {article.readTime} · {article.releaseAt}
                  </span>
                  {!isPublished && (
                    <span className="rounded-full bg-amber-900 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-100">
                      Programado ({article.releaseAt})
                    </span>
                  )}
                </div>

                <h1 className="mt-4 font-display text-3xl font-black leading-[1.08] tracking-tight text-[#2c1d14] sm:text-5xl">
                  {article.title}
                </h1>

                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#4f392c]">
                  {article.metaDescription}
                </p>

                {article.ringSpecBadge && (
                  <div className="mt-5 flex flex-wrap gap-2">
                    {article.ringSpecBadge.material && (
                      <span className="rounded-full border border-[#2c1d14]/15 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-[#2c1d14]">
                        Material: {article.ringSpecBadge.material}
                      </span>
                    )}
                    {article.ringSpecBadge.purityOrGrade && (
                      <span className="rounded-full border border-[#2c1d14]/15 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-[#2c1d14]">
                        Pureza/Grado: {article.ringSpecBadge.purityOrGrade}
                      </span>
                    )}
                    {article.ringSpecBadge.recommendedWidth && (
                      <span className="rounded-full border border-[#2c1d14]/15 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-[#2c1d14]">
                        Ancho: {article.ringSpecBadge.recommendedWidth}
                      </span>
                    )}
                    {article.ringSpecBadge.sizeEquivalenceHint && (
                      <span className="rounded-full border border-[#2c1d14]/15 bg-white/80 px-3 py-1 font-mono text-[11px] font-bold text-[#2c1d14]">
                        Tallaje: {article.ringSpecBadge.sizeEquivalenceHint}
                      </span>
                    )}
                  </div>
                )}

                <p className="mt-5 rounded-2xl border border-[#2c1d14]/10 bg-white/65 px-4 py-2.5 text-[11px] leading-relaxed text-[#594133]">
                  <strong>Transparencia editorial:</strong> Como Afiliado de Amazon, QueTallaDeAnillo.com puede percibir una comisión por compras cualificadas mediante los enlaces verificados hacia Amazon España y Amazon USA/Latam, sin ningún coste adicional para ti.{" "}
                  <Link href="/aviso-afiliados-amazon/" className="underline font-bold text-[#2c1d14]">
                    Ver aviso
                  </Link>
                  .
                </p>
              </div>

              {showImage && article.image && (
                <div className="lg:col-span-5">
                  <div className="overflow-hidden rounded-[2rem] border-4 border-white bg-white shadow-xl">
                    <img
                      src={article.image}
                      alt={article.imageAlt || article.title}
                      width={article.imageWidth || 840}
                      height={article.imageHeight || 560}
                      className="h-auto w-full object-cover"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>
        </header>

        {/* Main Body + Sticky Sidebar TOC */}
        <div className="wrap mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-8">
            <section className="rounded-[2rem] border-2 border-[#2c1d14] bg-white p-6 sm:p-7 shadow-sm">
              <div className="flex items-center gap-2">
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#eac2a2] text-sm font-black text-[#2c1d14]">
                  💍
                </span>
                <p className="font-display text-xs font-black uppercase tracking-wider text-[#2c1d14]">
                  {article.type === "transactional" ? "Veredicto Rápido y Puntos Clave" : "Respuesta Directa Verificada"}
                </p>
              </div>
              <p className="mt-3 text-base font-medium leading-relaxed text-[#2c1d14]">
                {article.directAnswer}
              </p>
              {article.ringSpecBadge?.keyAlert && (
                <div className="mt-4 rounded-2xl bg-[#faf3ec] px-4 py-3 text-xs font-semibold text-[#594133]">
                  <strong className="text-[#2c1d14]">Consejo de talla y cuidado:</strong> {article.ringSpecBadge.keyAlert}
                </div>
              )}
            </section>

            {tocItems.length > 0 && (
              <details className="rounded-3xl border border-[#e6d4c3] bg-white p-5 lg:hidden">
                <summary className="cursor-pointer font-display text-sm font-black text-[#2c1d14]">
                  Índice de contenidos ({tocItems.length} secciones)
                </summary>
                <ol className="mt-3 space-y-2 text-xs font-semibold text-[#594133]">
                  {tocItems.map((item, idx) => (
                    <li key={item.id}>
                      <a href={`#${item.id}`} className="hover:text-[#2c1d14] hover:underline">
                        {idx + 1}. {item.label}
                      </a>
                    </li>
                  ))}
                </ol>
              </details>
            )}

            {article.comparisonTable && article.comparisonTable.rows.length > 0 && (
              <section id="tabla-comparativa" className="scroll-mt-24">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#2c1d14] sm:text-3xl">
                  {article.comparisonTable.caption || "Tabla Comparativa Técnica"}
                </h2>
                <div className="mt-4 qtda-table-wrap">
                  <table className="qtda-table">
                    <thead>
                      <tr>
                        {article.comparisonTable.headers.map((h) => (
                          <th key={h}>{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {article.comparisonTable.rows.map((row, rIdx) => (
                        <tr key={rIdx}>
                          {row.map((cell, cIdx) => (
                            <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#2c1d14]" : ""}>
                              {cell}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            )}

            {article.products && article.products.length > 0 && (
              <section id="modelos-analizados" className="scroll-mt-24 space-y-5">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#2c1d14] sm:text-3xl">
                  {article.type === "transactional"
                    ? article.transactionalSubtype === "single-product"
                      ? "Análisis Detallado del Producto y Alternativas Reales"
                      : "Modelos Analizados y Recomendados en Amazon"
                    : "Productos y Accesorios Recomendados en Amazon"}
                </h2>
                <div className="space-y-5">
                  {article.products.map((prod, idx) => (
                    <AmazonProductCard key={prod.name} product={prod} index={idx} />
                  ))}
                </div>
              </section>
            )}

            {article.sections.map((sec, idx) => {
              const secId = sec.id || slugifyId(sec.heading, idx);
              return (
                <section key={secId} id={secId} className="scroll-mt-24 space-y-4">
                  {sec.level === 3 ? (
                    <h3 className="font-display text-xl font-black tracking-tight text-[#2c1d14] sm:text-2xl">
                      {sec.heading}
                    </h3>
                  ) : (
                    <h2 className="font-display text-2xl font-black tracking-tight text-[#2c1d14] sm:text-3xl">
                      {sec.heading}
                    </h2>
                  )}

                  {sec.paragraphs?.map((para, pIdx) => (
                    <p key={pIdx} className="text-[15px] leading-relaxed text-[#3d2b20]">
                      {para}
                    </p>
                  ))}

                  {sec.bullets && sec.bullets.length > 0 && (
                    <ul className="space-y-2.5 rounded-3xl border border-[#e6d4c3] bg-white p-5 text-sm text-[#3d2b20]">
                      {sec.bullets.map((b, bIdx) => (
                        <li key={bIdx} className="flex items-start gap-2.5">
                          <span className="mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#eac2a2] text-[10px] font-black text-[#2c1d14]">
                            ✓
                          </span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  {sec.callout && (
                    <div className="rounded-3xl border-l-4 border-[#2c1d14] bg-[#eac2a2]/35 p-5">
                      <p className="font-display text-xs font-black uppercase tracking-wider text-[#2c1d14]">
                        {sec.callout.label}
                      </p>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#3d2b20]">
                        {sec.callout.text}
                      </p>
                    </div>
                  )}

                  {sec.table && sec.table.rows.length > 0 && (
                    <div className="qtda-table-wrap">
                      <table className="qtda-table">
                        <thead>
                          <tr>
                            {sec.table.headers.map((h) => (
                              <th key={h}>{h}</th>
                            ))}
                          </tr>
                        </thead>
                        <tbody>
                          {sec.table.rows.map((row, rIdx) => (
                            <tr key={rIdx}>
                              {row.map((cell, cIdx) => (
                                <td key={cIdx} className={cIdx === 0 ? "font-bold text-[#2c1d14]" : ""}>
                                  {cell}
                                </td>
                              ))}
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  )}
                </section>
              );
            })}

            {article.buyersGuide && article.buyersGuide.paragraphs?.length > 0 && (
              <section
                id="guia-de-compra"
                className="scroll-mt-24 rounded-[2rem] border border-[#e6d4c3] bg-white p-6 sm:p-8 space-y-4"
              >
                <span className="font-script-note text-2xl font-bold text-[#c87d4b]">
                  criterios de compra verificados
                </span>
                <h2 className="font-display text-2xl font-black tracking-tight text-[#2c1d14] sm:text-3xl">
                  {article.buyersGuide.heading}
                </h2>
                {article.buyersGuide.paragraphs.map((p, idx) => (
                  <p key={idx} className="text-[15px] leading-relaxed text-[#3d2b20]">
                    {p}
                  </p>
                ))}
              </section>
            )}

            {article.faqs && article.faqs.length > 0 && (
              <section id="preguntas-frecuentes" className="scroll-mt-24 space-y-4">
                <h2 className="font-display text-2xl font-black tracking-tight text-[#2c1d14] sm:text-3xl">
                  Preguntas Frecuentes
                </h2>
                <div className="space-y-3">
                  {article.faqs.map((faq) => (
                    <details
                      key={faq.question}
                      className="group rounded-3xl border border-[#e6d4c3] bg-white p-5 open:border-[#2c1d14]/40"
                    >
                      <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-extrabold text-[#2c1d14] list-none">
                        <span>{faq.question}</span>
                        <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f7ece4] text-sm font-black transition-transform group-open:rotate-45">
                          +
                        </span>
                      </summary>
                      <p className="mt-3 text-sm leading-relaxed text-[#4f392c]">{faq.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            )}

            {/* E-E-A-T Author & Editorial Methodology Box */}
            <section className="rounded-[2rem] border border-[#e6d4c3] bg-[#f7ece4] p-6">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-[#8c5e42]">
                    Revisión Editorial Independiente · {SITE_NAME}
                  </p>
                  <p className="mt-1 font-display text-lg font-black text-[#2c1d14]">
                    Equipo Especializado dirigido por {LEGAL_OWNER.name}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#594133]">
                    Contrastamos medidas bajo la norma ISO 8653, contrastes legales de metales preciosos (750, 585, 375, 925), certificados GRA/GIA/IGI y fichas reales de fabricantes antes de publicar cada guía.
                  </p>
                </div>
                <div className="flex flex-wrap gap-2">
                  <Link
                    href="/sobre-nosotros/"
                    className="rounded-full bg-[#2c1d14] px-4 py-2 text-xs font-extrabold text-[#faf3ec]"
                  >
                    Metodología Editorial
                  </Link>
                  <Link
                    href="/carlos-eden-lingan-borja/"
                    className="rounded-full border border-[#2c1d14]/20 bg-white px-4 py-2 text-xs font-bold text-[#2c1d14]"
                  >
                    Ver Propietario
                  </Link>
                </div>
              </div>
            </section>
          </div>

          <aside className="space-y-6 lg:col-span-4">
            <div className="sticky top-22 space-y-6">
              {tocItems.length > 0 && (
                <div className="hidden rounded-3xl border border-[#e6d4c3] bg-white p-5 lg:block">
                  <p className="font-display text-xs font-black uppercase tracking-wider text-[#2c1d14]">
                    En esta guía
                  </p>
                  <ol className="mt-3 space-y-2 text-xs font-semibold text-[#594133]">
                    {tocItems.map((item, idx) => (
                      <li key={item.id}>
                        <a
                          href={`#${item.id}`}
                          className="block rounded-lg px-2 py-1 hover:bg-[#faf3ec] hover:text-[#2c1d14] transition-colors"
                        >
                          {idx + 1}. {item.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </div>
              )}

              <div className="rounded-3xl bg-[#2c1d14] p-6 text-[#faf3ec]">
                <p className="font-script-note text-2xl font-bold text-[#eac2a2]">
                  ¿dudas con tu medida?
                </p>
                <p className="mt-1 font-display text-lg font-black">
                  Convierte milímetros al instante
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#e6d4c3]">
                  Usa nuestra calculadora interactiva con compensación de bandas anchas y equivalencias oficiales para España, Europa ISO, EE. UU. y México.
                </p>
                <Link
                  href="/calculadora-tallas/"
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#eac2a2] px-4 py-2.5 text-xs font-black text-[#2c1d14] hover:bg-white transition-colors"
                >
                  <span>Abrir Calculadora de Tallas →</span>
                </Link>
              </div>

              {related.length > 0 && (
                <div className="rounded-3xl border border-[#e6d4c3] bg-white p-5">
                  <p className="font-display text-xs font-black uppercase tracking-wider text-[#2c1d14]">
                    Guías y Comparativas Relacionadas
                  </p>
                  <ul className="mt-3 space-y-3">
                    {related.map((rel) => (
                      <li key={rel.slug} className="border-b border-[#f0e3d6] pb-3 last:border-none last:pb-0">
                        <Link href={`/${rel.slug}/`} className="group block">
                          <span className="font-mono text-[10px] font-bold uppercase text-[#8c5e42]">
                            {rel.type === "transactional" && rel.transactionalSubtype
                              ? SUBTYPE_LABELS[rel.transactionalSubtype]
                              : "Guía Informativa"}
                          </span>
                          <p className="mt-0.5 text-xs font-bold leading-snug text-[#2c1d14] group-hover:text-[#c87d4b] transition-colors">
                            {rel.title}
                          </p>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </aside>
        </div>
      </article>
    </>
  );
}

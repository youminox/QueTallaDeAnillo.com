import type { Metadata } from "next";
import Link from "next/link";
import {
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
  getPublishedArticleIndex,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";
import HeroJunoStage from "@/components/home/HeroJunoStage";
import CurvedMarqueeDivider from "@/components/home/CurvedMarqueeDivider";
import RingSizeCalculator from "@/components/RingSizeCalculator";
import StickyRingScrollSection from "@/components/home/StickyRingScrollSection";
import JewelryLineupShowcase from "@/components/home/JewelryLineupShowcase";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `${SITE_DOMAIN} — Calculadora de Talla de Anillo, Equivalencias ES/US/MX y Joyería`,
  description:
    "Calcula tu talla exacta de anillo según diámetro interior o circunferencia del dedo. Equivalencias España, Europa ISO, EE. UU., México, Reino Unido, Pandora, smart rings y comparativas en Amazon.",
  alternates: { canonical: `${SITE_URL}/` },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    title: `${SITE_DOMAIN} — Calculadora de Talla de Anillo y Comparativas de Joyería`,
    description:
      "Guía especializada en tallas de anillos, equivalencias internacionales, anillos de oro, plata 925, tungsteno, moissanita, anillos inteligentes y cuidado de joyas.",
  },
};

const HOME_FAQS = [
  {
    q: "¿Cómo convertir el diámetro interior de un anillo en milímetros a talla de España o México/EE. UU.?",
    a: "Multiplica el diámetro interior por π (3.1416) para obtener la circunferencia ISO europea en milímetros y resta 40 para hallar la talla española Tatum. Por ejemplo, 16.5 mm de diámetro equivalen a 51.9 mm (talla 52 ISO / Pandora 52), talla 12 en España y talla 6 en Estados Unidos y México.",
  },
  {
    q: "¿Debo pedir media talla más si compro un anillo ancho de tungsteno o acero de 8 mm?",
    a: "Sí. Las bandas anchas de 6 a 10 mm cubren mayor superficie de piel y ofrecen más resistencia al pasar por el nudillo que una alianza fina de 2 mm. Además, el carburo de tungsteno no se puede redimensionar en joyería, por lo que conviene compensar subiendo +0.5 talla US (+1 talla ES).",
  },
  {
    q: "¿Las tallas de Oura Ring 4 o Samsung Galaxy Ring coinciden con la talla estándar de joyería?",
    a: "No exactamente. Los anillos inteligentes incorporan sensores ópticos y bultos internos que cambian el ajuste real, y además suelen llevarse en el dedo índice o corazón. Usa nuestra calculadora como referencia orientativa y confirma siempre con el Sizing Kit oficial durante 24 horas antes de pedir tu anillo.",
  },
  {
    q: "¿Qué solución existe si un anillo ya comprado online me queda ligeramente grande?",
    a: "Para diferencias de 0.5 a 1.5 tallas sin pasar por taller (o en anillos imposibles de achicar como tungsteno o pavé completo), los reductores invisibles en espiral de silicona médica TPU se enrollan por la parte trasera del aro y evitan que la joya gire o se salga del dedo.",
  },
];

export default function HomePage() {
  const published = getPublishedArticleIndex();
  const featuredWithPhotos = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfos = getFeaturedInformationalArticles(8);
  const publishedSlugs = published.map((a) => a.slug);

  const countByCluster = new Map<string, number>();
  for (const a of published) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const homeSchema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_NAME,
        alternateName: SITE_DOMAIN,
        inLanguage: "es",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
        founder: {
          "@type": "Person",
          name: LEGAL_OWNER.name,
          alternateName: "Charlie Lingan",
          url: `${SITE_URL}/carlos-eden-lingan-borja/`,
        },
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(homeSchema) }}
      />

      {/* 1. Hero Juno ("Protein Iced Tea") Adapted to Jewelry & Ring Sizing */}
      <HeroJunoStage
        activeCount={published.length}
        imagesCount={featuredWithPhotos.length}
      />

      {/* 2. Curved Arched Espresso Marquee Divider */}
      <CurvedMarqueeDivider />

      {/* 3. Interactive Ring Size Calculator & International Equivalence Converter */}
      <RingSizeCalculator publishedSlugs={publishedSlugs} />

      {/* 4. Juno Sticky 18k Gold Ring + Flowing White Wave + 4 Alternating Tilted Cards */}
      <StickyRingScrollSection />

      {/* 5. Juno 3-Format Jewelry Showcase Lineup */}
      <JewelryLineupShowcase />

      {/* 6. Mandatory Visual Gallery: EXCLUSIVELY the 20 Day-1 Transactional Articles with Real WebP Photos */}
      {featuredWithPhotos.length > 0 && (
        <section
          id="analisis-visuales"
          className="scroll-mt-20 border-y border-[#e6d4c3] bg-white py-16 sm:py-24"
        >
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c87d4b]">
                  selección editorial con análisis real
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
                  Rankings y Análisis Destacados en Amazon
                </h2>
                <p className="mt-2.5 text-sm sm:text-base text-[#594133]">
                  Comparativas técnicas y reseñas a fondo de los modelos mejor valorados en Amazon España y USA/Latinoamérica: anillos inteligentes, medidores y reductores de talla, tungsteno, plata 925, moissanita GRA, oro 18k/9k, joyeros y limpiadores ultrasónicos.
                </p>
              </div>
              <Link
                href="/guias/"
                className="inline-flex items-center gap-2 rounded-full bg-[#2c1d14] px-5 py-2.5 text-xs font-extrabold text-[#faf3ec] hover:bg-[#432d20] self-start"
              >
                Ver todas las guías →
              </Link>
            </div>

            <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {featuredWithPhotos.map((item) => (
                <Link
                  key={item.slug}
                  href={`/${item.slug}/`}
                  className="qtda-card group flex flex-col overflow-hidden rounded-3xl border border-[#e6d4c3] bg-[#faf3ec]/55"
                >
                  <div className="relative overflow-hidden bg-[#eac2a2]/30">
                    <img
                      src={item.image!}
                      alt={item.imageAlt || item.title}
                      width={item.imageWidth || 840}
                      height={item.imageHeight || 560}
                      loading="lazy"
                      className="aspect-[3/2] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                    {item.transactionalSubtype && (
                      <span className="absolute left-3 top-3 rounded-full bg-[#2c1d14]/90 px-2.5 py-1 font-mono text-[10px] font-extrabold uppercase text-[#eac2a2]">
                        {SUBTYPE_LABELS[item.transactionalSubtype]}
                      </span>
                    )}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <h3 className="font-display text-base font-black leading-snug text-[#2c1d14] group-hover:text-[#c87d4b] transition-colors">
                        {item.title}
                      </h3>
                      <p className="mt-2 text-xs leading-relaxed text-[#594133] line-clamp-2">
                        {item.metaDescription}
                      </p>
                    </div>
                    <div className="mt-4 flex items-center justify-between border-t border-[#e6d4c3] pt-3 text-[11px] font-bold text-[#2c1d14]">
                      <span>{item.readTime}</span>
                      <span className="group-hover:translate-x-0.5 transition-transform">
                        Ver análisis →
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. 8 Thematic Cluster Hubs Bento Grid (<= 2 clicks from Home) */}
      <section id="categorias" className="scroll-mt-20 py-16 sm:py-24">
        <div className="wrap">
          <div className="reveal max-w-2xl">
            <span className="font-script-note text-2xl font-bold text-[#c87d4b]">
              arquitectura por silos temáticos
            </span>
            <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
              Explora las 8 Categorías Especializadas
            </h2>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CLUSTERS.map((c) => (
              <Link
                key={c.id}
                href={`/categoria/${c.id}/`}
                className="qtda-card group flex flex-col justify-between rounded-3xl border border-[#e6d4c3] bg-white p-6"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#eac2a2]/50 text-xl">
                      {c.icon}
                    </span>
                    <span className="rounded-full bg-[#faf3ec] px-3 py-1 font-mono text-[11px] font-bold text-[#594133]">
                      {countByCluster.get(c.id) || 0} activas
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-lg font-black leading-snug text-[#2c1d14] group-hover:text-[#c87d4b] transition-colors">
                    {c.name}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-[#594133]">
                    {c.description}
                  </p>
                </div>
                <p className="mt-4 border-t border-[#f0e3d6] pt-3 font-mono text-[10px] font-bold text-[#8c5e42]">
                  {c.badge}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Featured Trending Informational Guides */}
      {featuredInfos.length > 0 && (
        <section id="guias" className="scroll-mt-20 border-t border-[#e6d4c3] bg-[#f7ece4]/70 py-16 sm:py-24">
          <div className="wrap">
            <div className="reveal flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <span className="font-script-note text-2xl font-bold text-[#c87d4b]">
                  tendencias más buscadas en Google
                </span>
                <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
                  Guías de Tallas, Metales, Compromiso y Cuidado
                </h2>
              </div>
              <Link
                href="/guias/"
                className="rounded-full border border-[#2c1d14]/20 bg-white px-5 py-2.5 text-xs font-extrabold text-[#2c1d14] hover:border-[#2c1d14] self-start"
              >
                Explorar índice completo →
              </Link>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {featuredInfos.map((info) => (
                <Link
                  key={info.slug}
                  href={`/${info.slug}/`}
                  className="qtda-card group flex flex-col justify-between rounded-3xl border border-[#e6d4c3] bg-white p-5"
                >
                  <div>
                    <span className="inline-flex rounded-full bg-[#eac2a2]/50 px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#2c1d14]">
                      Guía Verificada
                    </span>
                    <h3 className="mt-3 font-display text-base font-black leading-snug text-[#2c1d14] group-hover:text-[#c87d4b] transition-colors">
                      {info.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#594133] line-clamp-3">
                      {info.metaDescription}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between pt-3 border-t border-[#f0e3d6] text-[11px] font-bold text-[#2c1d14]">
                    <span>{info.readTime}</span>
                    <span>Leer →</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 9. E-E-A-T Editorial Trust + Smooth Home FAQ Accordion */}
      <section className="py-16 sm:py-24">
        <div className="wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="rounded-[2.25rem] bg-[#2c1d14] p-7 sm:p-8 text-[#faf3ec]">
              <span className="font-script-note text-2xl font-bold text-[#eac2a2]">
                rigor gemológico y técnico
              </span>
              <h2 className="mt-1 font-display text-3xl font-black leading-tight text-white">
                Cómo Evaluamos Tallas, Metales y Joyas en Amazon
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#e6d4c3]">
                En <strong>QueTallaDeAnillo.com</strong> contrastamos las conversiones de talla bajo la norma ISO 8653, revisamos contrastes oficiales de metales preciosos (750, 585, 375, 925), dureza en escala de Mohs, certificados GRA/GIA y el ajuste real de anillos inteligentes y alianzas.
              </p>
              <div className="mt-6 flex flex-wrap gap-2.5">
                <Link
                  href="/sobre-nosotros/"
                  className="rounded-full bg-[#eac2a2] px-5 py-2.5 text-xs font-black text-[#2c1d14] hover:bg-white transition-colors"
                >
                  Nuestra Metodología
                </Link>
                <Link
                  href="/carlos-eden-lingan-borja/"
                  className="rounded-full border border-white/20 px-5 py-2.5 text-xs font-bold text-white hover:bg-white/10 transition-colors"
                >
                  Sobre el Propietario
                </Link>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-3">
            <span className="font-script-note text-2xl font-bold text-[#c87d4b]">
              dudas frecuentes resueltas
            </span>
            <h2 className="font-display text-3xl font-black tracking-tight text-[#2c1d14]">
              Preguntas Clave Antes de Comprar un Anillo Online
            </h2>
            <div className="mt-4 space-y-3">
              {HOME_FAQS.map((faq) => (
                <details
                  key={faq.q}
                  className="group rounded-3xl border border-[#e6d4c3] bg-white p-5 open:border-[#2c1d14]/40"
                >
                  <summary className="flex cursor-pointer items-center justify-between gap-4 font-display text-base font-extrabold text-[#2c1d14] list-none">
                    <span>{faq.q}</span>
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#f7ece4] text-sm font-black transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-[#4f392c]">{faq.a}</p>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

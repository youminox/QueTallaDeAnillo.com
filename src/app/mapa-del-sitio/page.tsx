import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import { SUBTYPE_LABELS } from "@/lib/types";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Mapa del Sitio — ${SITE_DOMAIN}`,
  description:
    "Índice HTML completo y actualizado de la calculadora de tallas, categorías de joyería y artículos activos publicados en QueTallaDeAnillo.com.",
  alternates: { canonical: `${SITE_URL}/mapa-del-sitio/` },
  robots: { index: true, follow: true },
};

export default function MapaDelSitioPage() {
  const published = getPublishedArticleIndex();

  const byCluster = new Map<string, typeof published>();
  for (const c of CLUSTERS) byCluster.set(c.id, []);
  for (const item of published) {
    const bucket = byCluster.get(item.cluster);
    if (bucket) bucket.push(item);
  }

  return (
    <section className="py-12 sm:py-16">
      <div className="wrap space-y-10">
        <div className="rounded-[2.25rem] bg-[#eac2a2] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#2c1d14] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#eac2a2]">
            Arquitectura HTML Indexable · {published.length} artículos activos
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
            Mapa del Sitio de {SITE_DOMAIN}
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base text-[#3d2b20]">
            Acceso directo a la portada, la calculadora interactiva de tallas de anillos, los 8 hubs temáticos, las páginas de confianza y todas las guías y comparativas actualmente publicadas.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-3xl border border-[#e6d4c3] bg-white p-6">
            <h2 className="font-display text-xl font-black text-[#2c1d14]">
              Páginas Principales y Herramientas
            </h2>
            <ul className="mt-4 space-y-2 text-sm text-[#3d2b20]">
              <li><Link href="/" className="font-bold hover:text-[#c87d4b] hover:underline">Inicio — {SITE_DOMAIN}</Link></li>
              <li><Link href="/calculadora-tallas/" className="font-bold hover:text-[#c87d4b] hover:underline">Calculadora Interactiva de Talla de Anillo (ES / ISO / US / México)</Link></li>
              <li><Link href="/buscador/" className="font-bold hover:text-[#c87d4b] hover:underline">Buscador de Guías y Comparativas</Link></li>
              <li><Link href="/guias/" className="font-bold hover:text-[#c87d4b] hover:underline">Índice Paginado de Publicaciones</Link></li>
              <li><Link href="/sobre-nosotros/" className="hover:text-[#c87d4b] hover:underline">Sobre Nosotros y Metodología Editorial</Link></li>
              <li><Link href="/carlos-eden-lingan-borja/" className="hover:text-[#c87d4b] hover:underline">CARLOS EDEN LINGAN BORJA — Propietario Editorial</Link></li>
              <li><Link href="/aviso-afiliados-amazon/" className="hover:text-[#c87d4b] hover:underline">Aviso de Afiliados de Amazon</Link></li>
              <li><Link href="/politica-de-privacidad/" className="hover:text-[#c87d4b] hover:underline">Política de Privacidad</Link></li>
              <li><Link href="/terminos-y-condiciones/" className="hover:text-[#c87d4b] hover:underline">Términos y Condiciones</Link></li>
              <li><Link href="/aviso-legal/" className="hover:text-[#c87d4b] hover:underline">Aviso Legal y Contacto</Link></li>
            </ul>
          </div>

          <div className="rounded-3xl border border-[#e6d4c3] bg-white p-6">
            <h2 className="font-display text-xl font-black text-[#2c1d14]">
              Categorías Temáticas (8 Silos)
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[#3d2b20]">
              {CLUSTERS.map((c) => (
                <li key={c.id} className="flex items-center justify-between gap-2">
                  <Link href={`/categoria/${c.id}/`} className="font-bold hover:text-[#c87d4b] hover:underline">
                    {c.icon} {c.name}
                  </Link>
                  <span className="font-mono text-xs text-[#7c6050]">
                    {byCluster.get(c.id)?.length || 0} activas
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          {CLUSTERS.map((c) => {
            const list = byCluster.get(c.id) || [];
            if (list.length === 0) return null;
            return (
              <div key={c.id} className="rounded-3xl border border-[#e6d4c3] bg-white p-6">
                <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#f0e3d6] pb-3">
                  <h2 className="font-display text-xl font-black text-[#2c1d14]">
                    {c.icon}{" "}
                    <Link href={`/categoria/${c.id}/`} className="hover:text-[#c87d4b]">
                      {c.name}
                    </Link>
                  </h2>
                  <span className="font-mono text-xs font-bold text-[#8c5e42]">
                    {list.length} artículos activos
                  </span>
                </div>
                <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
                  {list.map((a) => (
                    <li key={a.slug} className="text-xs leading-snug">
                      <Link href={`/${a.slug}/`} className="font-semibold text-[#2c1d14] hover:text-[#c87d4b] hover:underline">
                        {a.title}
                      </Link>
                      <span className="ml-2 font-mono text-[10px] text-[#7c6050]">
                        ({a.type === "transactional" && a.transactionalSubtype ? SUBTYPE_LABELS[a.transactionalSubtype] : "Guía"})
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

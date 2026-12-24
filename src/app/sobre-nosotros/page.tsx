import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Sobre Nosotros y Metodología Editorial — ${SITE_DOMAIN}`,
  description:
    "Conoce cómo investigamos tallas de anillos bajo ISO 8653, contrastes de oro y plata, certificados GRA y productos reales de Amazon en QueTallaDeAnillo.com.",
  alternates: { canonical: `${SITE_URL}/sobre-nosotros/` },
};

export default function SobreNosotrosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#eac2a2] p-7 sm:p-10">
          <span className="inline-flex rounded-full bg-[#2c1d14] px-3.5 py-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#eac2a2]">
            Metodología Editorial E-E-A-T
          </span>
          <h1 className="mt-3 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
            Cómo Investigamos y Evaluamos en {SITE_DOMAIN}
          </h1>
          <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#3d2b20]">
            Somos una guía editorial independiente en español dirigida por <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address}), enfocada en resolver problemas reales de tallaje de anillos, materiales de joyería y compra inteligente online.
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5 text-[15px] leading-relaxed text-[#3d2b20]">
          <h2 className="font-display text-2xl font-black text-[#2c1d14]">
            1. Rigor en Equivalencias de Tallas (Norma ISO 8653)
          </h2>
          <p>
            Todas nuestras tablas y la calculadora interactiva parten de la circunferencia interior real en milímetros (ISO 8653) y su relación geométrica exacta con el diámetro interior (circunferencia = diámetro × π). Contrastamos las escalas oficiales de España (Tatum), Estados Unidos/México (US), Reino Unido (letras A–Z), Europa/Pandora y Japón, añadiendo criterios prácticos de compensación para bandas anchas (6–10 mm) y anillos inteligentes con sensores ópticos.
          </p>

          <h2 className="font-display text-2xl font-black text-[#2c1d14]">
            2. Criterios de Evaluación de Productos en Amazon
          </h2>
          <p>
            No incluimos modelos inventados ni listas copiadas. Cada análisis comercial evalúa productos reales disponibles en Amazon España y Amazon USA/Latinoamérica según cinco ejes objetivos: autenticidad del material (contrastes 750/585/375 en oro, 925 en plata, dureza Mohs en tungsteno y moissanita certificada GRA), comodidad interior (*comfort fit* vs plano), disponibilidad de medias tallas, resistencia al uso diario y transparencia en devoluciones o kits de tallaje.
          </p>

          <h2 className="font-display text-2xl font-black text-[#2c1d14]">
            3. Independencia Editorial y Monetización Transparente
          </h2>
          <p>
            {SITE_DOMAIN} se financia mediante enlaces de afiliado de Amazon y publicidad contextual de Google AdSense. Las marcas analizadas no pagan por aparecer en nuestros rankings ni condicionan los puntos débiles señalados en cada reseña.
          </p>

          <div className="pt-3 flex flex-wrap gap-3">
            <Link
              href="/carlos-eden-lingan-borja/"
              className="rounded-full bg-[#2c1d14] px-5 py-2.5 text-xs font-extrabold text-[#faf3ec]"
            >
              Conocer al Propietario ({LEGAL_OWNER.name})
            </Link>
            <Link
              href="/aviso-afiliados-amazon/"
              className="rounded-full border border-[#2c1d14]/20 bg-[#faf3ec] px-5 py-2.5 text-xs font-bold text-[#2c1d14]"
            >
              Aviso de Afiliados Amazon
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

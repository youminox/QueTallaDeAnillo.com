import type { Metadata } from "next";
import Link from "next/link";
import { getPublishedArticleIndex } from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";
import RingSizeCalculator from "@/components/RingSizeCalculator";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Calculadora de Talla de Anillo en mm y Equivalencias ES / US / México — ${SITE_DOMAIN}`,
  description:
    "Calcula tu talla de anillo exacta por diámetro interior, circunferencia del dedo o calibrador visual en pantalla con equivalencias oficiales España, Europa ISO, EE. UU., México, UK y Pandora.",
  alternates: { canonical: `${SITE_URL}/calculadora-tallas/` },
};

export default function CalculadoraTallasPage() {
  const published = getPublishedArticleIndex();
  const publishedSlugs = published.map((a) => a.slug);

  return (
    <div className="pb-16">
      <div className="border-b border-[#2c1d14]/10 bg-[#eac2a2]/55 py-10">
        <div className="wrap">
          <nav className="flex items-center gap-2 text-xs font-semibold text-[#594133]">
            <Link href="/" className="hover:text-[#2c1d14]">
              Inicio
            </Link>
            <span>/</span>
            <span className="text-[#2c1d14]">Calculadora de Tallas</span>
          </nav>
          <h1 className="mt-4 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
            Calculadora Interactiva de Talla de Anillo (ES, ISO, US y México)
          </h1>
          <p className="mt-3 max-w-3xl text-sm sm:text-base leading-relaxed text-[#3d2b20]">
            Convierte al instante el diámetro interior o la circunferencia en milímetros de tu dedo, calibra tu pantalla con una tarjeta estándar y aplica la compensación correcta para anillos anchos o anillos inteligentes.
          </p>
        </div>
      </div>

      <RingSizeCalculator publishedSlugs={publishedSlugs} />
    </div>
  );
}

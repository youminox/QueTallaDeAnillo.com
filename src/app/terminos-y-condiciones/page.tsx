import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Términos y Condiciones — ${SITE_DOMAIN}`,
  description:
    "Condiciones de uso, propiedad intelectual y exención de responsabilidad de la calculadora y comparativas de QueTallaDeAnillo.com.",
  alternates: { canonical: `${SITE_URL}/terminos-y-condiciones/` },
};

export default function TerminosCondicionesPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#eac2a2] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-4xl">
            Términos y Condiciones de Uso
          </h1>
          <p className="mt-2 text-sm text-[#3d2b20]">
            {SITE_DOMAIN} · Propiedad de <strong>{LEGAL_OWNER.name}</strong>
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-[#3d2b20]">
          <h2 className="font-display text-xl font-black text-[#2c1d14]">1. Titularidad y Objeto</h2>
          <p>
            El acceso y uso de <strong>{SITE_DOMAIN}</strong> implica la aceptación de estos términos. La web es propiedad de <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>, correo electrónico{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="font-display text-xl font-black text-[#2c1d14]">2. Carácter Informativo de las Mediciones y Guías</h2>
          <p>
            Nuestra calculadora de tallas y tablas de equivalencias internacionales siguen estándares reconocidos (ISO 8653, escala Tatum ES y tabla US), pero pueden existir ligeras tolerancias según fabricante, perfil interior o ancho del aro. Antes de encargar una pieza grabada o de metal no redimensionable (como tungsteno, cerámica o anillos inteligentes), recomendamos confirmar la talla con un anillero físico o el kit oficial de la marca.
          </p>

          <h2 className="font-display text-xl font-black text-[#2c1d14]">3. Compras en Tiendas de Terceros</h2>
          <p>
            {SITE_DOMAIN} no vende joyas directamente ni procesa pagos. Todas las transacciones se realizan exclusivamente en Amazon.es, Amazon.com o tiendas externas enlazadas bajo sus propios términos, garantías y políticas de devolución.
          </p>

          <h2 className="font-display text-xl font-black text-[#2c1d14]">4. Propiedad Intelectual</h2>
          <p>
            Los textos, estructura editorial, código de la calculadora interactiva e imágenes propias de {SITE_DOMAIN} están protegidos por derechos de autor. Las marcas comerciales citadas pertenecen a sus respectivos propietarios y se mencionan únicamente con fines descriptivos e informativos.
          </p>
        </div>
      </div>
    </section>
  );
}

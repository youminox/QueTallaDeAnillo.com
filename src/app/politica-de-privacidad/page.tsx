import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Política de Privacidad — ${SITE_DOMAIN}`,
  description:
    "Política de privacidad, uso de cookies, Google AdSense, enlaces de afiliados Amazon y tratamiento de consultas en QueTallaDeAnillo.com.",
  alternates: { canonical: `${SITE_URL}/politica-de-privacidad/` },
};

export default function PoliticaPrivacidadPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#eac2a2] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-4xl">
            Política de Privacidad
          </h1>
          <p className="mt-2 text-sm text-[#3d2b20]">
            {SITE_DOMAIN} · Propiedad de <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.address})
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-5 text-sm leading-relaxed text-[#3d2b20]">
          <h2 className="font-display text-xl font-black text-[#2c1d14]">1. Responsable del Tratamiento</h2>
          <p>
            El sitio web <strong>{SITE_DOMAIN}</strong> pertenece a <strong>{LEGAL_OWNER.name}</strong>, domiciliado en <strong>{LEGAL_OWNER.address}</strong>, con correo electrónico de contacto{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>

          <h2 className="font-display text-xl font-black text-[#2c1d14]">2. Datos Recopilados y Uso de la Calculadora</h2>
          <p>
            La calculadora de tallas de anillos se ejecuta localmente en tu navegador sin enviar datos personales ni medidas a servidores externos. Si utilizas voluntariamente nuestro chat de asistencia online, almacenamos el historial anónimo de la conversación (mediante un identificador aleatorio local) con el único fin de responder tus consultas técnicas sobre tallas y joyería y mejorar la calidad del servicio.
          </p>

          <h2 className="font-display text-xl font-black text-[#2c1d14]">3. Cookies, Google AdSense y Amazon Afiliados</h2>
          <p>
            Este sitio utiliza almacenamiento local para recordar tu tienda Amazon preferida (España o USA/Latinoamérica). Asimismo, terceros proveedores como Google (a través de Google AdSense) pueden utilizar cookies para mostrar anuncios relevantes basados en visitas anteriores del usuario. Puedes gestionar o desactivar la publicidad personalizada en la configuración de anuncios de Google. Al hacer clic en enlaces hacia Amazon.es o Amazon.com, se aplican las políticas de privacidad y cookies de Amazon.
          </p>

          <h2 className="font-display text-xl font-black text-[#2c1d14]">4. Derechos del Usuario</h2>
          <p>
            Puedes ejercer tus derechos de acceso, rectificación, supresión u oposición escribiendo directamente a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline">
              {LEGAL_OWNER.email}
            </a>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

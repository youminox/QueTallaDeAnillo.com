import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso de Afiliados de Amazon — ${SITE_DOMAIN}`,
  description:
    "Declaración oficial de participación en el Programa de Afiliados de Amazon España y Amazon USA/Latinoamérica de QueTallaDeAnillo.com.",
  alternates: { canonical: `${SITE_URL}/aviso-afiliados-amazon/` },
};

export default function AvisoAfiliadosPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#eac2a2] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-4xl">
            Aviso de Afiliados de Amazon
          </h1>
          <p className="mt-2 text-sm text-[#3d2b20]">
            Titular: <strong>{LEGAL_OWNER.name}</strong> · {LEGAL_OWNER.address} · {LEGAL_OWNER.email}
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#3d2b20]">
          <p>
            <strong>{SITE_DOMAIN}</strong>, propiedad de <strong>{LEGAL_OWNER.name}</strong>, participa en el Programa de Afiliados de Amazon EU (España, identificador <code>charlielingan-21</code>) y en Amazon Associates LLC (Estados Unidos y Latinoamérica, identificador <code>charlielingan-20</code>), programas diseñados para ofrecer a sitios web un modo de obtener comisiones por publicidad mediante enlaces a Amazon.es y Amazon.com.
          </p>
          <p>
            <strong>En calidad de Afiliado de Amazon, obtenemos ingresos por las compras adscritas que cumplen los requisitos aplicables.</strong>
          </p>
          <p>
            El uso de estos enlaces no incrementa el precio final para el comprador ni altera las garantías, devoluciones o condiciones del vendedor en Amazon. Todos los enlaces salientes hacia Amazon en este sitio web incluyen los atributos HTML <code>rel=&quot;nofollow sponsored&quot;</code> conforme a las directrices oficiales de Google y del Acuerdo Operativo de Amazon.
          </p>
          <p>
            Los precios, tallas disponibles y condiciones de envío mostrados en nuestras comparativas son orientativos en el momento de su redacción y deben verificarse siempre directamente en la ficha del producto en Amazon antes de finalizar cualquier pedido.
          </p>
          <p>
            Para consultas relacionadas con este aviso, escríbenos a{" "}
            <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#2c1d14]">
              {LEGAL_OWNER.email}
            </a>{" "}
            o visita la página del{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline text-[#2c1d14]">
              propietario legal
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const revalidate = 86400;

export const metadata: Metadata = {
  title: `Aviso Legal y Contacto — ${SITE_DOMAIN}`,
  description:
    "Datos identificativos del titular legal CARLOS EDEN LINGAN BORJA, domicilio y canal oficial de contacto de QueTallaDeAnillo.com.",
  alternates: { canonical: `${SITE_URL}/aviso-legal/` },
};

export default function AvisoLegalPage() {
  return (
    <section className="py-12 sm:py-16">
      <div className="wrap max-w-4xl space-y-8">
        <div className="rounded-[2.25rem] bg-[#eac2a2] p-7 sm:p-10">
          <h1 className="font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-4xl">
            Aviso Legal y Contacto
          </h1>
          <p className="mt-2 text-sm text-[#3d2b20]">
            Información identificativa y canal directo de comunicación de {SITE_DOMAIN}
          </p>
        </div>

        <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-7 sm:p-9 space-y-4 text-sm leading-relaxed text-[#3d2b20]">
          <ul className="space-y-2 rounded-2xl bg-[#faf3ec] p-5 border border-[#e6d4c3]">
            <li><strong>Dominio:</strong> {SITE_DOMAIN} ({SITE_URL})</li>
            <li><strong>Titular / Propietario Legal:</strong> {LEGAL_OWNER.name}</li>
            <li><strong>Domicilio:</strong> {LEGAL_OWNER.address}</li>
            <li>
              <strong>Correo Electrónico de Contacto:</strong>{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="font-bold underline text-[#2c1d14]">
                {LEGAL_OWNER.email}
              </a>
            </li>
          </ul>
          <p>
            Para cualquier consulta editorial, corrección técnica, solicitud de privacidad o asunto legal relacionado con los contenidos de {SITE_DOMAIN}, puedes escribirnos directamente al correo indicado arriba.
          </p>
          <p>
            Más información sobre la responsabilidad editorial del titular en{" "}
            <Link href="/carlos-eden-lingan-borja/" className="font-bold underline text-[#2c1d14]">
              la página oficial de {LEGAL_OWNER.name}
            </Link>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

const LINEUP = [
  {
    id: "compromiso",
    scriptLabel: "Oro, Plata y Compromiso",
    badge: "Oro 18k/9k · Plata 925 · Moissanita GRA",
    title: "Alianzas y Firmas",
    desc: "Comparativas reales de Argyor, Imolove, AnuClub, Pandora, Tous, Swarovski, PDPAOLA y Singularu con guía de contrastes y engastes.",
    href: "/categoria/anillos-oro-moissanita-compromiso/",
    bg: "bg-[#f4d78b]",
    scale: "lg:scale-95",
    code: "18K · 925",
  },
  {
    id: "smart-medidores",
    scriptLabel: "Precisión & Biometría",
    badge: "Oura 4 · Galaxy Ring · Anilleros · Tungsteno",
    title: "Smart Rings y Medidores",
    desc: "Anillos inteligentes sin suscripción, kits oficiales de tallaje, anilleros metálicos ES/US, reductores invisibles y tungsteno King Will.",
    href: "/categoria/anillos-inteligentes/",
    bg: "bg-[#eac2a2]",
    scale: "lg:scale-105 lg:-translate-y-3",
    code: "ISO / MM",
  },
  {
    id: "joyeros-limpieza",
    scriptLabel: "Conservación & Brillo",
    badge: "42 kHz · Terciopelo · Baños Plata/Oro",
    title: "Joyeros y Ultrasonidos",
    desc: "Organizadores Songmics, Stackers, Vlando y Umbra junto a limpiadores ultrasónicos Magnasonic, líquidos Hagerty y Connoisseurs.",
    href: "/categoria/joyeros-cajas-organizadores/",
    bg: "bg-[#e7a593]",
    scale: "lg:scale-95",
    code: "42 kHz",
  },
];

export default function JewelryLineupShowcase() {
  return (
    <section
      id="escaparate-joyeria"
      className="relative overflow-hidden bg-[#faf3ec] py-16 sm:py-24"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-12 hidden h-16 w-16 items-center justify-center rounded-full bg-[#eac2a2]/50 font-mono text-xs font-black text-[#2c1d14]/45 blur-[1px] lg:flex"
      >
        925
      </div>
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-8 top-20 hidden h-20 w-20 items-center justify-center rounded-full bg-[#f4d78b]/50 font-mono text-xs font-black text-[#2c1d14]/45 blur-[1px] lg:flex"
      >
        750
      </div>

      <div className="wrap relative z-10">
        <div className="mx-auto max-w-3xl text-center reveal">
          <h2 className="font-display text-4xl font-black leading-[1.02] tracking-[-0.03em] text-[#2c1d14] sm:text-6xl">
            Joyería real, medida exacta y cero sorpresas al abrir la caja.
            <span className="mt-1 block text-[#c98c67]">
              ¿Qué estás buscando hoy?
            </span>
          </h2>
        </div>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3 lg:gap-8">
          {LINEUP.map((item, idx) => (
            <div key={item.id} className="flex flex-col items-center">
              <div className="mb-3 flex flex-col items-center">
                <span className="font-script-note text-2xl font-bold text-[#2c1d14]">
                  {item.scriptLabel}
                </span>
                <svg
                  width="36"
                  height="26"
                  viewBox="0 0 36 26"
                  fill="none"
                  className="text-[#2c1d14]"
                  aria-hidden="true"
                >
                  <path
                    d={
                      idx === 0
                        ? "M6 2C12 10 18 16 24 22M24 22L16 21M24 22L23 14"
                        : idx === 2
                          ? "M30 2C24 10 18 16 12 22M12 22L20 21M12 22L13 14"
                          : "M18 2V22M18 22L12 16M18 22L24 16"
                    }
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <Link
                href={item.href}
                className={`qtda-card group flex h-full w-full flex-col justify-between rounded-[2.25rem] ${item.bg} p-7 text-left shadow-md ${item.scale}`}
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="rounded-full bg-white/80 px-3 py-1 font-mono text-[11px] font-black text-[#2c1d14]">
                      {item.code}
                    </span>
                    <span className="text-[11px] font-extrabold text-[#2c1d14]/75">
                      {item.badge}
                    </span>
                  </div>

                  <h3 className="mt-6 font-display text-2xl font-black tracking-tight text-[#2c1d14] sm:text-3xl">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm font-medium leading-relaxed text-[#3d2b20]">
                    {item.desc}
                  </p>
                </div>

                <div className="mt-7 inline-flex items-center gap-2 font-display text-xs font-extrabold uppercase tracking-wider text-[#2c1d14]">
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2c1d14] text-[#faf3ec] transition-transform group-hover:translate-x-1">
                    →
                  </span>
                  <span>Explorar comparativas</span>
                </div>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

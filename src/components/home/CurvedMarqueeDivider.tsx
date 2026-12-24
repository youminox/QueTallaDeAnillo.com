const TICKER_ITEMS = [
  "TALLA 12 ES = 52 MM ISO = 6 US/MX",
  "TALLA 14 ES = 54 MM ISO = 7 US/MX",
  "OURA RING 4 & SAMSUNG GALAXY RING",
  "KING WILL TUNGSTENO 8MM",
  "PANDORA PLATA DE LEY 925",
  "ARGYOR ALIANZAS ORO 18K Y 9K",
  "IMOLOVE MOISSANITA D VVS1 GRA",
  "ENSO RINGS & GROOVE LIFE SILICONA",
  "SONGMICS & STACKERS JOYEROS",
  "MAGNASONIC 42KHZ ULTRASONIDOS",
];

export default function CurvedMarqueeDivider() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <div className="relative overflow-hidden bg-[#faf3ec]">
      <div className="h-8 bg-[#eac2a2]" aria-hidden="true" />

      <div className="relative -mt-6">
        <div
          className="relative -mx-8 -rotate-1 bg-[#2c1d14] py-4 shadow-md sm:py-5"
          style={{ borderRadius: "100% 100% 0 0 / 28px 28px 0 0" }}
        >
          <div className="juno-marquee-track flex items-center gap-8 whitespace-nowrap font-display text-sm font-black uppercase tracking-wider text-[#faf3ec] sm:text-base">
            {repeated.map((item, idx) => (
              <span key={idx} className="inline-flex items-center gap-8">
                <span>{item}</span>
                <span className="text-[#eac2a2]">•</span>
              </span>
            ))}
          </div>
        </div>
      </div>

      <div className="wrap pt-5 text-center">
        <p className="font-script-note text-2xl font-bold text-[#2c1d14] sm:text-3xl">
          por qué acertar al milímetro evita devoluciones y ajustes caros
        </p>
        <svg
          width="32"
          height="32"
          viewBox="0 0 32 32"
          fill="none"
          className="mx-auto mt-1 text-[#2c1d14]"
          aria-hidden="true"
        >
          <path
            d="M16 4C14 12 18 19 16 27M16 27L10 21M16 27L22 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
    </div>
  );
}

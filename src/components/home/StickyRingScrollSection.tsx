"use client";

import { useEffect, useRef, useState } from "react";

const BENEFIT_CARDS = [
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "📏",
    title: "COMPENSA EL ANCHO",
    doodle: "squiggle",
    text: "Una alianza fina de 2 mm entra suave, pero una banda ancha de 6 a 10 mm (carburo de tungsteno, acero o anillo sello) oprime más tejido: sube media talla US (+1 talla ES).",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "🌡️",
    title: "MIDE AL ATARDECER",
    doodle: "zigzag",
    text: "Por la mañana o con frío tus dedos pueden encogerse hasta media talla. Mide al final del día a temperatura templada y nunca tras entrenar o salir del agua fría.",
  },
  {
    side: "left",
    tilt: "juno-tilt-left",
    icon: "💎",
    title: "NUDILLO VS BASE",
    doodle: "heart",
    text: "Si tu nudillo es más ancho que la base del dedo, elige la talla intermedia que pase el nudillo con leve resistencia y añade un reductor invisible de silicona si gira.",
  },
  {
    side: "right",
    tilt: "juno-tilt-right",
    icon: "🌍",
    title: "ESPAÑA ≠ MÉXICO/US",
    doodle: "cross",
    text: "En España una talla 12 corresponde a 52 mm ISO (Pandora 52) y a talla 6 en EE. UU. y México. Un error de escala al comprar online es la causa #1 de devoluciones.",
  },
];

function Doodle({ type }: { type: string }) {
  if (type === "squiggle") {
    return (
      <svg width="42" height="12" viewBox="0 0 42 12" fill="none" aria-hidden="true">
        <path d="M2 7C8 2 14 10 20 6C26 2 32 10 40 5" stroke="#2C1D14" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    );
  }
  if (type === "zigzag") {
    return (
      <svg width="40" height="12" viewBox="0 0 40 12" fill="none" aria-hidden="true">
        <path d="M2 10L9 2L16 10L23 2L30 10L38 2" stroke="#2C1D14" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  if (type === "heart") {
    return (
      <svg width="24" height="20" viewBox="0 0 24 20" fill="none" aria-hidden="true">
        <path d="M12 17.5C12 17.5 3 12 3 6.5C3 3.8 5.2 2 7.6 2C9.4 2 11 3 12 4.6C13 3 14.6 2 16.4 2C18.8 2 21 3.8 21 6.5C21 12 12 17.5 12 17.5Z" stroke="#2C1D14" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path d="M4 4L16 16M16 4L4 16" stroke="#2C1D14" strokeWidth="2.5" strokeLinecap="round" />
    </svg>
  );
}

export default function StickyRingScrollSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [tiltDeg, setTiltDeg] = useState(-8);

  useEffect(() => {
    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    let rafId = 0;
    const update = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const total = rect.height + window.innerHeight;
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / total));
      setTiltDeg(Math.sin(progress * Math.PI * 2) * 11);
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <section
      id="reglas-ajuste"
      ref={sectionRef}
      className="relative overflow-x-clip bg-[#faf3ec] py-16 sm:py-24"
    >
      {/* Flowing Pure White Wave Path behind the sticky ring (Juno signature) */}
      <svg
        viewBox="0 0 1440 900"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <path
          d="M-40 120 C 320 40, 480 340, 740 380 C 1020 420, 1180 180, 1480 260"
          stroke="#FFFFFF"
          strokeWidth="72"
          strokeLinecap="round"
          fill="none"
          opacity="0.88"
        />
        <path
          d="M-60 660 C 280 560, 560 820, 860 720 C 1140 620, 1280 780, 1500 710"
          stroke="#FFFFFF"
          strokeWidth="62"
          strokeLinecap="round"
          fill="none"
          opacity="0.85"
        />
      </svg>

      <div className="wrap relative z-10">
        <div className="text-center mb-10">
          <span className="font-script-note text-2xl font-bold text-[#c87d4b]">
            diseñada para acertar a la primera
          </span>
          <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-5xl">
            4 Reglas de Oro de Joyería Antes de Comprar
          </h2>
        </div>

        <div className="relative grid gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Alternating Cards (1 & 3) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-4">
            {[BENEFIT_CARDS[0], BENEFIT_CARDS[2]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#eac2a2] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(44,29,20,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#2c1d14]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>

          {/* Center Sticky Animated Gold Ring & Mandrel (Desktop sticky) */}
          <div className="hidden lg:col-span-4 lg:flex lg:justify-center">
            <div className="sticky top-28 flex flex-col items-center">
              <div
                className="transition-transform duration-150 ease-out"
                style={{ transform: `rotate(${tiltDeg.toFixed(2)}deg)` }}
              >
                <svg
                  width="210"
                  height="280"
                  viewBox="0 0 210 280"
                  fill="none"
                  aria-hidden="true"
                  className="drop-shadow-[0_28px_32px_rgba(44,29,20,0.22)]"
                >
                  <defs>
                    <linearGradient id="stickyGoldRing" x1="30" y1="60" x2="180" y2="230" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFF0C8" />
                      <stop offset="35%" stopColor="#E4B457" />
                      <stop offset="65%" stopColor="#C87D4B" />
                      <stop offset="100%" stopColor="#7A4420" />
                    </linearGradient>
                  </defs>
                  {/* Diamond */}
                  <polygon points="105,16 132,38 120,68 90,68 78,38" fill="#FFFFFF" stroke="#2C1D14" strokeWidth="2.4" />
                  <line x1="105" y1="16" x2="105" y2="68" stroke="#EAC2A2" strokeWidth="1.6" />
                  {/* Ring Hoop */}
                  <circle cx="105" cy="154" r="74" stroke="url(#stickyGoldRing)" strokeWidth="24" fill="none" />
                  <circle cx="105" cy="154" r="61" stroke="#2C1D14" strokeWidth="2.5" fill="none" opacity="0.35" />
                  {/* Precision badge */}
                  <rect x="46" y="133" width="118" height="44" rx="14" fill="#2C1D14" />
                  <text x="105" y="152" textAnchor="middle" fill="#FFFFFF" fontFamily="sans-serif" fontSize="13" fontWeight="900">
                    quetalladeanillo
                  </text>
                  <text x="105" y="168" textAnchor="middle" fill="#EAC2A2" fontFamily="monospace" fontSize="10" fontWeight="700">
                    ISO 8653 · MM REAL
                  </text>
                </svg>
              </div>
              <p className="mt-4 font-script-note text-2xl font-bold text-[#2c1d14]">
                ajuste perfecto al milímetro
              </p>
            </div>
          </div>

          {/* Right Alternating Cards (2 & 4) */}
          <div className="space-y-8 lg:col-span-4 lg:space-y-24 lg:pt-20">
            {[BENEFIT_CARDS[1], BENEFIT_CARDS[3]].map((card) => (
              <div
                key={card.title}
                className={`${card.tilt} rounded-[2rem] bg-[#eac2a2] p-6 sm:p-7 shadow-[0_18px_40px_-20px_rgba(44,29,20,0.28)]`}
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-xl shadow-xs">
                  {card.icon}
                </div>
                <h3 className="mt-4 font-display text-2xl font-black uppercase tracking-tight text-white sm:text-3xl">
                  {card.title}
                </h3>
                <div className="mt-2">
                  <Doodle type={card.doodle} />
                </div>
                <p className="mt-3 text-sm font-medium leading-relaxed text-[#2c1d14]">
                  {card.text}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import Link from "next/link";
import { scrollToCalculator } from "@/lib/chat-constants";

export default function HeroJunoStage({
  activeCount,
  imagesCount,
}: {
  activeCount: number;
  imagesCount: number;
}) {
  return (
    <section className="juno-hero pt-6 pb-10 sm:pt-10 sm:pb-14">
      <div className="wrap relative z-10">
        {/* Top oversized lowercase brand wordmark inspired by Juno */}
        <div className="text-center">
          <p className="font-display text-4xl font-black tracking-[-0.05em] text-[#2c1d14] lowercase sm:text-6xl">
            quetalladeanillo
          </p>
          <p className="mt-1 font-mono text-[11px] font-bold uppercase tracking-[0.22em] text-[#594133]">
            Guía de Joyería en Español · Equivalencias ES / ISO / US / México &amp; Amazon
          </p>
        </div>

        {/* Main 2-column Juno composition: White Ring + Tilted 18k Gold Ring & Sizer + 3 Floating Cream Badges | Stacked Two-Tone Display Headline + CTA */}
        <div className="mt-8 grid items-center gap-10 lg:grid-cols-12 lg:gap-6">
          {/* Left Visual Centerpiece */}
          <div className="relative mx-auto flex w-full max-w-[440px] items-center justify-center py-6 lg:col-span-6">
            {/* Handwritten callout + curved arrow (top-left) */}
            <div className="pointer-events-none absolute -top-2 left-2 z-20 sm:left-6">
              <p className="font-script-note text-xl font-bold leading-none text-[#2c1d14] sm:text-2xl">
                Al milímetro.
                <br />
                Sin devoluciones.
              </p>
              <svg
                width="54"
                height="44"
                viewBox="0 0 54 44"
                fill="none"
                className="mt-1 ml-6 text-[#2c1d14]"
                aria-hidden="true"
              >
                <path
                  d="M8 4C18 14 26 24 22 38M22 38L14 31M22 38L31 32"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Signature Pure White Circular Ring */}
            <div className="relative flex h-[310px] w-[310px] items-center justify-center sm:h-[380px] sm:w-[380px]">
              <svg
                viewBox="0 0 400 400"
                className="absolute inset-0 h-full w-full"
                aria-hidden="true"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="176"
                  fill="none"
                  stroke="#FFFFFF"
                  strokeWidth="12"
                  className="juno-ring-stroke"
                />
              </svg>

              {/* Centerpiece Tilted 18k Gold Solitaire Ring + Calibrated Millimeter Sizer */}
              <div className="juno-ring-float relative z-10 flex items-center justify-center">
                <svg
                  width="256"
                  height="300"
                  viewBox="0 0 256 300"
                  fill="none"
                  role="img"
                  aria-label="Ilustración 3D de anillo solitario en oro de 18 quilates con calibre de diámetro interior milimetrado"
                  className="drop-shadow-[0_24px_30px_rgba(44,29,20,0.26)]"
                >
                  <defs>
                    <linearGradient id="goldBandOuter" x1="36" y1="88" x2="220" y2="256" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFF0C8" />
                      <stop offset="28%" stopColor="#E6B65C" />
                      <stop offset="56%" stopColor="#C87D4B" />
                      <stop offset="82%" stopColor="#F5D799" />
                      <stop offset="100%" stopColor="#8E5026" />
                    </linearGradient>
                    <linearGradient id="goldBandInner" x1="70" y1="100" x2="186" y2="245" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#6E3D1C" />
                      <stop offset="45%" stopColor="#D79A5A" />
                      <stop offset="100%" stopColor="#2C1D14" />
                    </linearGradient>
                    <linearGradient id="gemFacet" x1="94" y1="20" x2="162" y2="92" gradientUnits="userSpaceOnUse">
                      <stop offset="0%" stopColor="#FFFFFF" />
                      <stop offset="38%" stopColor="#F7ECE4" />
                      <stop offset="68%" stopColor="#D8E8F2" />
                      <stop offset="100%" stopColor="#FFFFFF" />
                    </linearGradient>
                  </defs>

                  {/* Diamond / Moissanite Solitaire Crown */}
                  <polygon
                    points="128,22 158,46 144,82 112,82 98,46"
                    fill="url(#gemFacet)"
                    stroke="#2C1D14"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                  />
                  <polyline points="98,46 128,54 158,46" stroke="#8C5E42" strokeWidth="1.6" fill="none" />
                  <polyline points="112,82 128,54 144,82" stroke="#8C5E42" strokeWidth="1.6" fill="none" />
                  <line x1="128" y1="22" x2="128" y2="54" stroke="#C87D4B" strokeWidth="1.5" />
                  {/* 4 Prongs */}
                  <path d="M108 78L114 96M148 78L142 96" stroke="#2C1D14" strokeWidth="4.5" strokeLinecap="round" />

                  {/* Main 18k Gold Ring Band */}
                  <circle cx="128" cy="176" r="82" stroke="url(#goldBandOuter)" strokeWidth="26" fill="none" />
                  <circle cx="128" cy="176" r="69" stroke="url(#goldBandInner)" strokeWidth="4" fill="none" />
                  <circle cx="128" cy="176" r="95" stroke="#2C1D14" strokeWidth="2.2" fill="none" opacity="0.5" />

                  {/* Internal Millimeter Diameter Measurement Axis */}
                  <line x1="65" y1="176" x2="191" y2="176" stroke="#2C1D14" strokeWidth="2.4" strokeDasharray="5 4" />
                  <path d="M72 170L63 176L72 182M184 170L193 176L184 182" stroke="#2C1D14" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />

                  {/* Crisp Editorial Pill inside Ring */}
                  <rect x="78" y="154" width="100" height="44" rx="14" fill="#2C1D14" />
                  <text
                    x="128"
                    y="173"
                    textAnchor="middle"
                    fill="#FAF3EC"
                    fontFamily="monospace"
                    fontSize="13"
                    fontWeight="900"
                  >
                    Ø 16.5 mm
                  </text>
                  <text
                    x="128"
                    y="189"
                    textAnchor="middle"
                    fill="#EAC2A2"
                    fontFamily="monospace"
                    fontSize="10"
                    fontWeight="700"
                  >
                    12 ES · 6 US/MX
                  </text>
                </svg>
              </div>

              {/* 3 Floating Cream Circular Stat Badges overlapping the left arc of the white ring */}
              <div className="juno-badge-float-1 absolute -left-2 top-[24%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f7ece4] text-center shadow-lg sm:-left-6 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#2c1d14] sm:text-xl">
                  14–24
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#594133]">
                  mm diámetro
                </span>
              </div>

              <div className="juno-badge-float-2 absolute -left-4 top-[53%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f7ece4] text-center shadow-lg sm:-left-8 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#2c1d14] sm:text-xl">
                  7 países
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#594133]">
                  ES/ISO/US/MX
                </span>
              </div>

              <div className="juno-badge-float-3 absolute left-6 bottom-[1%] z-20 flex h-20 w-20 flex-col items-center justify-center rounded-full border border-white/80 bg-[#f7ece4] text-center shadow-lg sm:left-4 sm:h-24 sm:w-24">
                <span className="font-display text-lg font-black leading-none text-[#2c1d14] sm:text-xl">
                  0%
                </span>
                <span className="mt-1 text-[10px] font-bold leading-tight text-[#594133]">
                  error talla
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Two-Tone Condensed Stacked Display Headline + Copy + Wavy Underline + Pill CTAs */}
          <div className="lg:col-span-6">
            <h1 className="font-display text-5xl font-black uppercase leading-[0.93] tracking-[-0.03em] sm:text-7xl">
              <span className="block text-white drop-shadow-[0_2px_10px_rgba(44,29,20,0.08)]">
                TU TALLA
              </span>
              <span className="block text-[#2c1d14]">EXACTA DE</span>
              <span className="block text-[#2c1d14]">ANILLO</span>
            </h1>

            <p className="mt-5 max-w-lg text-base font-medium leading-relaxed text-[#3d2b20] sm:text-lg">
              Calcula en segundos tu medida real por diámetro interior o circunferencia del dedo. Convierte entre España, Europa ISO, EE. UU., México, Reino Unido, Pandora y anillos inteligentes antes de comprar.
            </p>

            {/* Hand-drawn white wavy underline inspired by Juno */}
            <svg
              width="190"
              height="14"
              viewBox="0 0 190 14"
              fill="none"
              className="mt-4 text-white"
              aria-hidden="true"
            >
              <path
                d="M3 8C19 2 35 12 51 7C67 2 83 12 99 7C115 2 131 12 147 7C163 2 177 10 187 6"
                stroke="currentColor"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
            </svg>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollToCalculator({ mode: "diameter" })}
                className="inline-flex items-center gap-3 rounded-full bg-[#2c1d14] px-6 py-3.5 text-sm font-extrabold text-[#faf3ec] shadow-lg hover:bg-[#432d20] transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#eac2a2] text-xs font-black text-[#2c1d14]">
                  →
                </span>
                <span>Calcular mi talla ahora</span>
              </button>

              <button
                type="button"
                onClick={() => scrollToCalculator({ mode: "table" })}
                className="inline-flex items-center gap-2 rounded-full bg-[#f7ece4] px-5 py-3.5 text-sm font-extrabold text-[#2c1d14] hover:bg-white transition-colors cursor-pointer"
              >
                <span>Tabla ES / US / México</span>
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-2 text-xs font-bold text-[#4f392c]">
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ {activeCount} guías activas hoy
              </span>
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ {imagesCount} comparativas visuales Amazon
              </span>
              <span className="rounded-full bg-white/55 px-3 py-1">
                ✓ España y Latinoamérica
              </span>
            </div>
          </div>
        </div>

        {/* Bottom-pinned Juno-inspired Pill Navigation Strip inside Hero */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-[#2c1d14]/12 pt-5">
          <div className="flex flex-wrap items-center gap-2">
            <a
              href="#calculadora-tallas"
              className="rounded-full bg-[#dfb491] px-4 py-2 text-xs font-extrabold text-[#2c1d14] hover:bg-[#2c1d14] hover:text-[#faf3ec] transition-colors"
            >
              Calculadora
            </a>
            <a
              href="#reglas-ajuste"
              className="rounded-full bg-[#dfb491] px-4 py-2 text-xs font-extrabold text-[#2c1d14] hover:bg-[#2c1d14] hover:text-[#faf3ec] transition-colors"
            >
              4 Reglas de Ajuste
            </a>
            <a
              href="#escaparate-joyeria"
              className="rounded-full bg-[#dfb491] px-4 py-2 text-xs font-extrabold text-[#2c1d14] hover:bg-[#2c1d14] hover:text-[#faf3ec] transition-colors"
            >
              Categorías
            </a>
            <a
              href="#analisis-visuales"
              className="rounded-full bg-[#dfb491] px-4 py-2 text-xs font-extrabold text-[#2c1d14] hover:bg-[#2c1d14] hover:text-[#faf3ec] transition-colors"
            >
              Top 20 Análisis
            </a>
          </div>

          <Link
            href="/calculadora-tallas/"
            className="inline-flex items-center gap-2 rounded-full bg-[#f7ece4] py-1.5 pl-1.5 pr-4 text-xs font-extrabold text-[#2c1d14] shadow-xs hover:bg-white transition-colors"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#2c1d14] text-xs text-[#faf3ec]">
              →
            </span>
            <span>Abrir Calculadora Completa</span>
          </Link>
        </div>
      </div>
    </section>
  );
}

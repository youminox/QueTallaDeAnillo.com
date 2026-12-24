"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import {
  BAND_COMPENSATIONS,
  RING_SIZE_TABLE,
  findClosestRingSizeByCircumference,
  findClosestRingSizeByDiameter,
  type BandWidthMode,
} from "@/lib/ring-size-data";
import AmazonButton from "@/components/AmazonButton";

type CalcTab = "diameter" | "circumference" | "visual" | "table";

const CREDIT_CARD_WIDTH_MM = 85.6;

export default function RingSizeCalculator({
  publishedSlugs = [],
}: {
  publishedSlugs?: string[];
}) {
  const [tab, setTab] = useState<CalcTab>("diameter");
  const [diameterMm, setDiameterMm] = useState<number>(16.5);
  const [circumferenceMm, setCircumferenceMm] = useState<number>(51.9);
  const [widthMode, setWidthMode] = useState<BandWidthMode>("thin");
  const [cardPxWidth, setCardPxWidth] = useState<number>(324);
  const [tableFilter, setTableFilter] = useState<string>("");

  useEffect(() => {
    const handler = (ev: Event) => {
      const detail = (ev as CustomEvent<{ mode?: CalcTab }>).detail;
      if (detail?.mode) setTab(detail.mode);
    };
    window.addEventListener("qtda:calculator-mode", handler);
    return () => window.removeEventListener("qtda:calculator-mode", handler);
  }, []);

  const result = useMemo(() => {
    if (tab === "circumference") {
      return findClosestRingSizeByCircumference(circumferenceMm, widthMode);
    }
    return findClosestRingSizeByDiameter(diameterMm, widthMode);
  }, [tab, diameterMm, circumferenceMm, widthMode]);

  const activeComp =
    BAND_COMPENSATIONS.find((c) => c.id === widthMode) ?? BAND_COMPENSATIONS[0];

  const pxPerMm = cardPxWidth / CREDIT_CARD_WIDTH_MM;
  const visualDiameterPx = Math.max(40, Math.round(diameterMm * pxPerMm));

  const filteredTable = useMemo(() => {
    const q = tableFilter.trim().toLowerCase();
    if (!q) return RING_SIZE_TABLE;
    return RING_SIZE_TABLE.filter(
      (r) =>
        String(r.es) === q ||
        String(r.euIso).includes(q) ||
        r.usMx.toLowerCase().includes(q) ||
        r.uk.toLowerCase().includes(q) ||
        String(r.diameterMm).includes(q) ||
        String(r.circumferenceMm).includes(q) ||
        r.profileNote.toLowerCase().includes(q)
    );
  }, [tableFilter]);

  const hasSlug = (slug: string) => publishedSlugs.includes(slug);

  const handleDiameterChange = (val: number) => {
    const clamped = Math.min(24.0, Math.max(13.8, Number(val.toFixed(1))));
    setDiameterMm(clamped);
    setCircumferenceMm(Number((clamped * Math.PI).toFixed(1)));
  };

  const handleCircumferenceChange = (val: number) => {
    const clamped = Math.min(75.5, Math.max(43.5, Number(val.toFixed(1))));
    setCircumferenceMm(clamped);
    setDiameterMm(Number((clamped / Math.PI).toFixed(1)));
  };

  return (
    <section
      id="calculadora-tallas"
      className="scroll-mt-20 py-14 sm:py-20"
    >
      <div className="wrap">
        <div className="rounded-[2.5rem] border border-[#e6d4c3] bg-white p-6 shadow-xl sm:p-10">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <span className="font-script-note text-2xl font-bold text-[#c87d4b]">
                herramienta interactiva ISO 8653
              </span>
              <h2 className="mt-1 font-display text-3xl font-black tracking-tight text-[#2c1d14] sm:text-4xl">
                Calculadora de Talla de Anillo y Equivalencias
              </h2>
              <p className="mt-2 max-w-2xl text-sm text-[#594133]">
                Introduce el <strong>diámetro interior</strong> de un anillo que ya te quede bien o la <strong>circunferencia de tu dedo</strong> en milímetros y obtén al instante tu talla oficial en España, Europa, EE. UU., México, Reino Unido y Pandora.
              </p>
            </div>

            {/* Mode Tabs */}
            <div className="flex flex-wrap gap-1.5 rounded-3xl bg-[#faf3ec] p-1.5 border border-[#e6d4c3]">
              {(
                [
                  { id: "diameter", label: "Diámetro (mm)" },
                  { id: "circumference", label: "Circunferencia (mm)" },
                  { id: "visual", label: "Calibrador 1:1" },
                  { id: "table", label: "Tabla Completa" },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`rounded-full px-4 py-2 text-xs font-extrabold transition-colors cursor-pointer ${
                    tab === item.id
                      ? "bg-[#2c1d14] text-[#faf3ec]"
                      : "text-[#594133] hover:text-[#2c1d14]"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          {tab !== "table" ? (
            <div className="mt-8 grid gap-8 lg:grid-cols-12">
              {/* Controls Left */}
              <div className="space-y-6 lg:col-span-6">
                {tab === "diameter" && (
                  <div className="rounded-3xl border border-[#e6d4c3] bg-[#faf3ec] p-6">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="diameter-range"
                        className="font-display text-sm font-black text-[#2c1d14]"
                      >
                        Diámetro interior del anillo (mm)
                      </label>
                      <span className="rounded-full bg-[#2c1d14] px-3.5 py-1 font-mono text-sm font-black text-[#eac2a2]">
                        {diameterMm.toFixed(1)} mm
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#594133]">
                      Coloca un anillo que te quede bien sobre una regla y mide solo el hueco interior (sin incluir el grosor del metal).
                    </p>
                    <input
                      id="diameter-range"
                      type="range"
                      min={14.0}
                      max={23.6}
                      step={0.1}
                      value={diameterMm}
                      onChange={(e) => handleDiameterChange(parseFloat(e.target.value))}
                      className="mt-4 w-full accent-[#2c1d14] cursor-pointer"
                    />
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {[15.6, 16.5, 17.2, 18.1, 19.1, 19.7, 20.7].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleDiameterChange(preset)}
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold cursor-pointer transition-colors ${
                            Math.abs(diameterMm - preset) < 0.09
                              ? "bg-[#2c1d14] text-[#faf3ec]"
                              : "bg-white border border-[#e6d4c3] text-[#594133] hover:border-[#2c1d14]"
                          }`}
                        >
                          {preset.toFixed(1)} mm
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {tab === "circumference" && (
                  <div className="rounded-3xl border border-[#e6d4c3] bg-[#faf3ec] p-6">
                    <div className="flex items-center justify-between">
                      <label
                        htmlFor="circ-range"
                        className="font-display text-sm font-black text-[#2c1d14]"
                      >
                        Circunferencia / contorno del dedo (mm)
                      </label>
                      <span className="rounded-full bg-[#2c1d14] px-3.5 py-1 font-mono text-sm font-black text-[#eac2a2]">
                        {circumferenceMm.toFixed(1)} mm
                      </span>
                    </div>
                    <p className="mt-1.5 text-xs text-[#594133]">
                      Rodea la base del dedo (y comprueba el nudillo) con una cinta medidora o tira de papel sin apretar en exceso.
                    </p>
                    <input
                      id="circ-range"
                      type="range"
                      min={44.0}
                      max={74.0}
                      step={0.5}
                      value={circumferenceMm}
                      onChange={(e) => handleCircumferenceChange(parseFloat(e.target.value))}
                      className="mt-4 w-full accent-[#2c1d14] cursor-pointer"
                    />
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {[49, 52, 54, 57, 60, 62, 65].map((preset) => (
                        <button
                          key={preset}
                          type="button"
                          onClick={() => handleCircumferenceChange(preset)}
                          className={`rounded-full px-3 py-1 font-mono text-[11px] font-bold cursor-pointer transition-colors ${
                            Math.abs(circumferenceMm - preset) < 0.4
                              ? "bg-[#2c1d14] text-[#faf3ec]"
                              : "bg-white border border-[#e6d4c3] text-[#594133] hover:border-[#2c1d14]"
                          }`}
                        >
                          {preset} mm
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {tab === "visual" && (
                  <div className="rounded-3xl border border-[#e6d4c3] bg-[#faf3ec] p-6 space-y-5">
                    <div>
                      <p className="font-display text-sm font-black text-[#2c1d14]">
                        Paso 1: Calibra tu pantalla con una tarjeta bancaria (85.6 mm)
                      </p>
                      <p className="mt-1 text-xs text-[#594133]">
                        Apoya una tarjeta de crédito/débito o DNI estándar sobre la barra oscura y ajusta hasta que coincidan exactamente.
                      </p>
                      <div className="mt-3 overflow-x-auto py-2">
                        <div
                          style={{ width: `${cardPxWidth}px` }}
                          className="h-9 rounded-xl bg-[#2c1d14] px-3 flex items-center justify-between text-[10px] font-mono font-bold text-[#eac2a2] shrink-0"
                        >
                          <span>← 85.60 mm (ISO ID-1) →</span>
                          <span>{cardPxWidth} px</span>
                        </div>
                      </div>
                      <input
                        type="range"
                        min={210}
                        max={460}
                        step={1}
                        value={cardPxWidth}
                        onChange={(e) => setCardPxWidth(parseInt(e.target.value, 10))}
                        className="mt-2 w-full accent-[#c87d4b] cursor-pointer"
                        aria-label="Calibrar ancho de tarjeta en píxeles"
                      />
                    </div>

                    <div className="border-t border-[#e6d4c3] pt-4">
                      <p className="font-display text-sm font-black text-[#2c1d14]">
                        Paso 2: Apoya tu anillo sobre el círculo hasta alinear el borde interior
                      </p>
                      <div className="mt-4 flex flex-col items-center justify-center rounded-2xl bg-white py-6 border border-[#e6d4c3]">
                        <div
                          style={{
                            width: `${visualDiameterPx}px`,
                            height: `${visualDiameterPx}px`,
                          }}
                          className="rounded-full border-[3px] border-[#c87d4b] bg-[#eac2a2]/20 flex items-center justify-center transition-all"
                        >
                          <span className="font-mono text-[10px] font-black text-[#2c1d14]">
                            {diameterMm.toFixed(1)}mm
                          </span>
                        </div>
                      </div>
                      <input
                        type="range"
                        min={14.0}
                        max={23.6}
                        step={0.1}
                        value={diameterMm}
                        onChange={(e) => handleDiameterChange(parseFloat(e.target.value))}
                        className="mt-3 w-full accent-[#2c1d14] cursor-pointer"
                        aria-label="Ajustar diámetro del círculo en pantalla"
                      />
                    </div>
                  </div>
                )}

                {/* Band Width / Smart Ring Compensation Selector */}
                <div className="rounded-3xl border border-[#e6d4c3] bg-white p-5">
                  <p className="font-display text-xs font-black uppercase tracking-wider text-[#2c1d14]">
                    Tipo y ancho del anillo (Compensación inteligente)
                  </p>
                  <div className="mt-3 grid gap-2 sm:grid-cols-2">
                    {BAND_COMPENSATIONS.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => setWidthMode(c.id)}
                        className={`rounded-2xl border p-3 text-left transition-colors cursor-pointer ${
                          widthMode === c.id
                            ? "border-[#2c1d14] bg-[#2c1d14] text-[#faf3ec]"
                            : "border-[#e6d4c3] bg-[#faf3ec]/55 text-[#2c1d14] hover:border-[#c87d4b]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-extrabold">{c.label}</span>
                          <span
                            className={`font-mono text-[10px] font-bold ${
                              widthMode === c.id ? "text-[#eac2a2]" : "text-[#8c5e42]"
                            }`}
                          >
                            {c.mmRange}
                          </span>
                        </div>
                      </button>
                    ))}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#594133]">
                    <strong className="text-[#2c1d14]">Nota técnica:</strong> {activeComp.note}
                  </p>
                </div>
              </div>

              {/* Live Result Card Right */}
              <div className="lg:col-span-6 flex flex-col justify-between gap-5">
                <div className="rounded-[2rem] bg-[#2c1d14] p-6 sm:p-7 text-[#faf3ec]">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[#eac2a2] px-3 py-1 font-mono text-[11px] font-black text-[#2c1d14]">
                      RESULTADO EQUIVALENTE
                    </span>
                    <span className="font-mono text-xs text-[#eac2a2]">
                      Ø {result.diameterMm.toFixed(1)} mm · {result.circumferenceMm.toFixed(1)} mm circ.
                    </span>
                  </div>

                  <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
                    <div className="rounded-2xl bg-white/10 p-3.5">
                      <span className="block font-mono text-[10px] uppercase text-[#eac2a2]">
                        España (ES / Tatum)
                      </span>
                      <span className="mt-1 block font-display text-3xl font-black text-white">
                        {result.es}
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3.5">
                      <span className="block font-mono text-[10px] uppercase text-[#eac2a2]">
                        EE. UU. / México
                      </span>
                      <span className="mt-1 block font-display text-3xl font-black text-white">
                        {result.usMx}
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white/10 p-3.5">
                      <span className="block font-mono text-[10px] uppercase text-[#eac2a2]">
                        Europa ISO / mm
                      </span>
                      <span className="mt-1 block font-display text-3xl font-black text-white">
                        {result.euIso}
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white/8 p-3">
                      <span className="block font-mono text-[10px] uppercase text-[#e6d4c3]">
                        Reino Unido (UK)
                      </span>
                      <span className="mt-0.5 block font-display text-xl font-black text-white">
                        {result.uk}
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white/8 p-3">
                      <span className="block font-mono text-[10px] uppercase text-[#e6d4c3]">
                        Pandora / Swarovski
                      </span>
                      <span className="mt-0.5 block font-display text-xl font-black text-white">
                        {result.pandora}
                      </span>
                    </div>
                    <div className="rounded-2xl bg-white/8 p-3">
                      <span className="block font-mono text-[10px] uppercase text-[#e6d4c3]">
                        Japón / Asia
                      </span>
                      <span className="mt-0.5 block font-display text-xl font-black text-white">
                        {result.jpCn}
                      </span>
                    </div>
                  </div>

                  <p className="mt-4 rounded-2xl bg-white/8 px-4 py-3 text-xs leading-relaxed text-[#e6d4c3]">
                    <strong className="text-[#eac2a2]">Perfil habitual:</strong> {result.profileNote}. En Chile, Italia y Suiza corresponde aproximadamente a <strong>talla {result.itCh}</strong>; en Colombia, Perú y México la referencia comercial dominante es <strong>US {result.usMx}</strong>.
                  </p>
                </div>

                {/* Contextual Amazon Affiliate Helpers right below Calculator */}
                <div className="rounded-3xl border border-[#e6d4c3] bg-[#faf3ec] p-5">
                  <p className="font-display text-sm font-black text-[#2c1d14]">
                    ¿Quieres confirmar al 100% o ajustar un anillo que te queda grande?
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-[#594133]">
                    Un anillero metálico profesional cuesta menos que un envío de devolución y un reductor invisible de silicona ajusta al instante de 0.5 a 1.5 tallas sin pasar por joyería.
                  </p>
                  <div className="mt-4 flex flex-wrap gap-2.5">
                    <AmazonButton
                      queryES="medidor talla anillos metalico anillero profesional españa"
                      queryUS="metal ring sizer measuring tool mandrel set"
                      label="Ver Anillero Metálico en Amazon"
                      compact
                    />
                    <AmazonButton
                      queryES="reductor talla anillo silicona invisible espiral"
                      queryUS="invisible ring size adjuster spiral silicone"
                      label="Ver Reductor Invisible"
                      compact
                    />
                  </div>
                  {(hasSlug("mejores-medidores-talla-anillo-amazon") ||
                    hasSlug("mejores-reductores-ajustadores-talla-anillo")) && (
                    <div className="mt-3 flex flex-wrap gap-3 text-[11px] font-bold text-[#8c5e42]">
                      {hasSlug("mejores-medidores-talla-anillo-amazon") && (
                        <Link href="/mejores-medidores-talla-anillo-amazon/" className="underline hover:text-[#2c1d14]">
                          Comparativa de Medidores →
                        </Link>
                      )}
                      {hasSlug("mejores-reductores-ajustadores-talla-anillo") && (
                        <Link href="/mejores-reductores-ajustadores-talla-anillo/" className="underline hover:text-[#2c1d14]">
                          Comparativa de Reductores →
                        </Link>
                      )}
                    </div>
                  )}
                </div>
              </div>
            </div>
          ) : (
            /* Complete Searchable International Equivalence Table */
            <div className="mt-8 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <input
                  type="text"
                  value={tableFilter}
                  onChange={(e) => setTableFilter(e.target.value)}
                  placeholder="Filtrar por mm (ej. 16.5), talla ES (12), US/MX (6) o UK (L½)..."
                  className="w-full max-w-md rounded-full border border-[#e6d4c3] bg-[#faf3ec] px-4 py-2.5 text-xs text-[#2c1d14] outline-none focus:border-[#2c1d14]"
                />
                <span className="font-mono text-xs text-[#7c6050]">
                  Mostrando {filteredTable.length} de {RING_SIZE_TABLE.length} tallas verificadas
                </span>
              </div>

              <div className="qtda-table-wrap max-h-[460px] overflow-y-auto">
                <table className="qtda-table">
                  <thead>
                    <tr>
                      <th>España (ES)</th>
                      <th>Europa (ISO mm)</th>
                      <th>Diámetro (mm)</th>
                      <th>EE. UU. / México</th>
                      <th>Reino Unido</th>
                      <th>Pandora</th>
                      <th>Japón</th>
                      <th>Referencia habitual</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredTable.map((row) => (
                      <tr key={row.es}>
                        <td className="font-mono font-black text-[#2c1d14]">{row.es}</td>
                        <td className="font-mono font-bold">{row.euIso}</td>
                        <td className="font-mono">{row.diameterMm.toFixed(1)} mm</td>
                        <td className="font-mono font-bold text-[#c87d4b]">{row.usMx}</td>
                        <td className="font-mono">{row.uk}</td>
                        <td className="font-mono">{row.pandora}</td>
                        <td className="font-mono">{row.jpCn}</td>
                        <td className="text-xs text-[#594133]">{row.profileNote}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

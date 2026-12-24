"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { CLUSTERS } from "@/lib/site";
import { SUBTYPE_LABELS, type ArticleCardDTO } from "@/lib/types";

export default function SearchGuidesClient({
  articles,
}: {
  articles: ArticleCardDTO[];
}) {
  const [query, setQuery] = useState("");
  const [cluster, setCluster] = useState("all");
  const [type, setType] = useState<"all" | "transactional" | "informational">("all");

  const filtered = useMemo(() => {
    const q = query
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");

    return articles.filter((a) => {
      if (cluster !== "all" && a.cluster !== cluster) return false;
      if (type !== "all" && a.type !== type) return false;
      if (!q) return true;
      const hay = `${a.title} ${a.metaDescription} ${a.primaryKeyword}`
        .toLowerCase()
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "");
      return hay.includes(q);
    });
  }, [articles, query, cluster, type]);

  return (
    <div className="space-y-8">
      <div className="rounded-[2rem] border border-[#e6d4c3] bg-white p-6 shadow-sm space-y-4">
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Buscar por tema, marca o modelo (ej. Oura Ring 4, Pandora, moissanita, tungsteno, equivalencia México)..."
          className="w-full rounded-full border border-[#e6d4c3] bg-[#faf3ec] px-5 py-3 text-sm text-[#2c1d14] outline-none focus:border-[#2c1d14]"
        />

        <div className="flex flex-wrap items-center gap-2">
          {(
            [
              { id: "all", label: "Todo" },
              { id: "transactional", label: "Comparativas y Análisis" },
              { id: "informational", label: "Guías Informativas" },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setType(t.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-extrabold cursor-pointer ${
                type === t.id
                  ? "bg-[#2c1d14] text-[#faf3ec]"
                  : "border border-[#e6d4c3] bg-[#faf3ec] text-[#594133]"
              }`}
            >
              {t.label}
            </button>
          ))}

          <select
            value={cluster}
            onChange={(e) => setCluster(e.target.value)}
            aria-label="Filtrar por categoría"
            className="rounded-full border border-[#e6d4c3] bg-white px-4 py-1.5 text-xs font-bold text-[#2c1d14] outline-none"
          >
            <option value="all">Todas las categorías</option>
            {CLUSTERS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.shortName}
              </option>
            ))}
          </select>

          <span className="ml-auto font-mono text-xs text-[#7c6050]">
            {filtered.length} resultados activos
          </span>
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.slice(0, 48).map((item) => (
          <Link
            key={item.slug}
            href={`/${item.slug}/`}
            className="qtda-card group flex flex-col justify-between rounded-3xl border border-[#e6d4c3] bg-white p-5"
          >
            <div>
              <span className="rounded-full bg-[#f7ece4] px-2.5 py-0.5 font-mono text-[10px] font-extrabold uppercase text-[#2c1d14]">
                {item.type === "transactional" && item.transactionalSubtype
                  ? SUBTYPE_LABELS[item.transactionalSubtype]
                  : "Guía Informativa"}
              </span>
              <h2 className="mt-2.5 font-display text-base font-black leading-snug text-[#2c1d14] group-hover:text-[#c87d4b] transition-colors">
                {item.title}
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#594133] line-clamp-3">
                {item.metaDescription}
              </p>
            </div>
            <div className="mt-4 flex items-center justify-between border-t border-[#f0e3d6] pt-3 text-[11px] font-bold text-[#2c1d14]">
              <span>{item.readTime}</span>
              <span>Leer →</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

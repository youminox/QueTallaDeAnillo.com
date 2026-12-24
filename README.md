# QueTallaDeAnillo.com

Guía especializada en joyería en español para España y Latinoamérica con calculadora interactiva de talla de anillo (por diámetro interior, circunferencia en mm y calibrador visual 1:1 ISO ID-1), tabla de equivalencias internacionales (España Tatum, Europa ISO 8653, EE. UU., México, Reino Unido, Pandora y Asia) y comparativas reales en Amazon España (`charlielingan-21`) y Amazon USA/Latinoamérica (`charlielingan-20`).

## Arquitectura y Contenido
- **Framework:** Next.js 16 (App Router) + React 19 + Tailwind CSS v4 + Lenis + Vercel ISR (`revalidate = 86400`).
- **Diseño Visual:** Home inspirada en MotionSites Juno ("Protein Iced Tea") adaptada a joyería (*Champagne Rose Gold & Espresso*) + ingeniería de retención UX.
- **Artículos totales:** 240 (140 transaccionales + 100 informativos, 0% canibalización).
- **Imágenes WebP:** Exactamente 20 fotografías realistas `< 100 KB` (`840x560`) en los 20 artículos transaccionales estrella de la Ola Inicial (`gpt-image-2.5-flare`, `quality: "low"`).
- **Bóveda ISR (`revalidate = 86400`):** 48 artículos activos el Día 1 (20% — 6 por cada uno de los 8 silos) + 192 artículos en bóveda (80%) liberados automáticamente día a día (20% mensual / 48 al mes en orden Round-Robin).
- **Chat IA Online:** Conectado a Supabase (`quetalladeanillo-chat`, modelo predeterminado `gpt-4o-mini`) y gestionado desde `charlielingan.com/admin`.

## Comandos Útiles
- `node scripts/manage_vault.mjs status` — Ver estado de artículos activos vs bóveda y calendario mensual.
- `node scripts/manage_vault.mjs release --count 10` — Adelantar manualmente un lote de bóveda.
- `node scripts/validate-seo-plan.mjs` — Auditar plan de 240 URLs, equilibrio por cluster y cero enlaces futuros.
- `node scripts/validate-articles.mjs` — Validar extensión, tablas, tarjetas Amazon y calidad SEO de los 240 artículos.
- `node scripts/audit-site.mjs` — Auditoría técnica completa (240 artículos, 20 WebP `< 100 KB`, Amazon tags, AdSense, `server-only`, `/mapa-del-sitio/` y página de propietario).

Propiedad de **CARLOS EDEN LINGAN BORJA** (Lima, Perú — `info@charlielingan.com`).

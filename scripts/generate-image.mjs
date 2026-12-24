#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for QueTallaDeAnillo.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Refuses any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `quetalladeanillo-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) at 840x560 and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/quetalladeanillo-images";
const TOKEN = process.env.QTDA_IMG_TOKEN || "qtda-img-2026";
const MAX_BYTES = 100 * 1024;
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm eye-level luxury editorial tabletop framing",
  "50mm shallow depth-of-field macro highlighting brushed gold and facet sparkle",
  "three-quarter elevated jeweler atelier workbench composition with soft foreground bokeh",
  "45-degree diagonal overhead flat-lay on honed travertine marble",
  "85mm intimate close-up focusing on sleek titanium ring contour and subtle metallic luster",
  "low-angle sunlit interior perspective highlighting velvet jewelry organizer compartments",
  "horizontal editorial lifestyle framing on natural cream linen beside a ceramic ring dish",
  "clean side-profile tabletop angle capturing precision ring sizer rings and mandrel",
  "overhead architectural grid composition with warm wood and stone textures",
  "wide natural window-lit vanity table view with layered soft studio depth",
];

const LIGHTINGS = [
  "soft diffused afternoon window light with gentle organic shadows",
  "crisp overcast Mediterranean daylight rendering clean metallic specular reflections",
  "warm golden morning sunlight grazing natural pale oak and champagne rose-gold tones",
  "balanced neutral daylight jewelry-atelier illumination with delicate highlights",
  "warm late-afternoon sunlit ivory interior balanced with soft window fill",
  "bright airy natural daylight casting subtle caustic gem reflections on limestone",
  "soft directional side-lighting emphasizing brushed tungsten and satin velvet textures",
];

const SETTINGS = [
  "minimalist honed travertine stone surface with raw silk ribbon and porcelain dish",
  "refined pale oak jeweler bench with soft suede mat and clean brass tray",
  "sunlit contemporary Spanish bedroom vanity with ivory linen and subtle ceramic vase",
  "warm walnut dresser tabletop next to a neat leather valet tray",
  "bright Scandinavian birch desk with tidy minimalist studio props",
  "matte warm sandstone countertop with soft cream cotton cloth",
  "elegant marble console surface with gentle botanical shadow lines",
  "contemporary architectural limestone plinth in a quiet sunlit atelier",
  "crisp warm plaster tabletop inside a calm boutique design studio",
  "smoked walnut tabletop with soft neutral taupe velvet mat",
];

const PALETTES = [
  "champagne gold, warm cream, honed travertine, deep espresso accent",
  "sterling silver, chalk ivory, pale sandstone, brushed bronze",
  "matte black tungsten, brushed walnut, warm alabaster, muted amber",
  "satin titanium, soft oatmeal linen, honey oak, subtle charcoal",
  "rose gold, warm ivory marble, soft taupe velvet, delicate white",
  "polished platinum tone, cool birch wood, soft pearl gray, warm cream",
  "18k yellow gold, warm limestone, terracotta accent, clean ivory",
  "anodized gunmetal, brushed steel, frosty white, subtle warm brass",
  "champagne rose, dusty velvet beige, dark espresso wood, crisp porcelain",
  "brushed silver, warm plaster cream, natural linen, muted bronze",
];

function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 120; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 119) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.title;
  const action = "authentically staged for realistic luxury jewelry and accessory editorial photography";
  const prompt = `${subject}, ${action}, shot with ${chosen.angle}, ${chosen.lighting}, in a ${chosen.setting}, color palette featuring ${chosen.palette}`;
  return { ...chosen, subject, action, prompt };
}

async function compressUnder100KB(rawBuffer, outPath) {
  let width = 840;
  let height = 560;
  let quality = 78;

  for (let attempt = 0; attempt < 12; attempt++) {
    const outBuf = await sharp(rawBuffer)
      .resize(width, height, { fit: "cover", position: "centre" })
      .webp({ quality, effort: 6 })
      .toBuffer();

    if (outBuf.length < MAX_BYTES) {
      fs.writeFileSync(outPath, outBuf);
      return { bytes: outBuf.length, width, height, quality };
    }

    if (quality > 42) {
      quality -= 8;
    } else {
      width = Math.round(width * 0.9);
      height = Math.round(height * 0.9);
      quality = Math.max(36, quality - 4);
    }
  }

  throw new Error(`Could not compress image under 100 KB for ${outPath}`);
}

async function generateOne(item, index) {
  if (item.type !== "transactional" || !item.requiresImage) {
    throw new Error(`Refused: ${item.slug} is not a requiresImage transactional article.`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const sz = fs.statSync(outPath).size;
    if (sz > 0 && sz < MAX_BYTES) {
      console.log(`[SKIP] ${item.slug}.webp already exists (${(sz / 1024).toFixed(1)} KB)`);
      return;
    }
  }

  const existingCount = countExistingImagesOnDisk();
  if (existingCount >= MAX_TOTAL_IMAGES) {
    throw new Error(`HARD CEILING REACHED: ${existingCount}/${MAX_TOTAL_IMAGES} images exist. Blocking API call.`);
  }

  const usedPrompts = loadUsedPrompts();
  const parts = buildUniquePromptParts(item, index, usedPrompts);

  console.log(`[GEN ${existingCount + 1}/${MAX_TOTAL_IMAGES}] Calling quetalladeanillo-images for ${item.slug}...`);
  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-qtda-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt: parts.prompt,
      size: "landscape",
    }),
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok || !data?.b64_json) {
    throw new Error(`Image API failed for ${item.slug}: HTTP ${res.status} ${JSON.stringify(data)}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const stats = await compressUnder100KB(rawBuf, outPath);

  const filtered = usedPrompts.filter((u) => u.slug !== item.slug);
  filtered.push({
    slug: item.slug,
    model: "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    bytes: stats.bytes,
    width: stats.width,
    height: stats.height,
    createdAt: new Date().toISOString(),
  });
  saveUsedPrompts(filtered);

  console.log(
    `[OK] ${item.slug}.webp saved (${(stats.bytes / 1024).toFixed(1)} KB, ${stats.width}x${stats.height}, q=${stats.quality})`
  );
}

async function main() {
  const args = process.argv.slice(2);
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const requiredItems = plan.filter((p) => p.type === "transactional" && p.requiresImage);

  if (requiredItems.length > MAX_TOTAL_IMAGES) {
    throw new Error(`Plan has ${requiredItems.length} requiresImage items, exceeding hard cap ${MAX_TOTAL_IMAGES}`);
  }

  if (args.includes("--all-required")) {
    for (let i = 0; i < requiredItems.length; i++) {
      await generateOne(requiredItems[i], i);
    }
    console.log(`Done. Total WebP images on disk: ${countExistingImagesOnDisk()}/${MAX_TOTAL_IMAGES}`);
    return;
  }

  const slugIdx = args.indexOf("--slug");
  const slug = slugIdx >= 0 ? args[slugIdx + 1] : null;
  if (!slug) {
    console.error("Usage: node scripts/generate-image.mjs --slug <slug> | --all-required");
    process.exit(1);
  }
  const idx = requiredItems.findIndex((p) => p.slug === slug);
  if (idx < 0) {
    throw new Error(`Slug ${slug} is not marked requiresImage: true in data/seo-plan.json`);
  }
  await generateOne(requiredItems[idx], idx);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

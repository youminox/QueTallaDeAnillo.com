#!/usr/bin/env node
/**
 * Deep SEO & Anti-Cannibalization Plan Auditor for QueTallaDeAnillo.com
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];
const bySlug = new Map();
const seenKw = new Set();
const seenTitle = new Set();
const seenMeta = new Set();

const EXPECTED_TOTAL = 240;
const EXPECTED_TX = 140;
const EXPECTED_INFO = 100;
const EXPECTED_IMAGES = 20;
const EXPECTED_INDEXED = 48;
const EXPECTED_VAULT = 192;
const EXPECTED_LAUNCH = "2026-12-24";

const VALID_SUBTYPES = new Set(["single-product", "brand", "product-type", "top-ranking", "vs-comparison"]);
const VALID_CLUSTERS = new Set([
  "medidores-ajustadores-talla",
  "anillos-inteligentes",
  "anillos-tungsteno-acero-hombre",
  "anillos-plata-firmas-mujer",
  "anillos-oro-moissanita-compromiso",
  "joyeros-cajas-organizadores",
  "limpieza-cuidado-joyas",
  "guia-tallas-materiales-tendencias",
]);

if (plan.length !== EXPECTED_TOTAL) errors.push(`Expected ${EXPECTED_TOTAL} total entries, found ${plan.length}`);

let txCount = 0;
let infoCount = 0;
let imgCount = 0;
let indexedCount = 0;
let vaultCount = 0;
const subtypeCounts = {};
const clusterCounts = {};
const day1ClusterCounts = {};
const vaultByDate = new Map();
const vaultByMonth = new Map();

for (const item of plan) {
  if (bySlug.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  bySlug.set(item.slug, item);

  if (!/^[a-z0-9-]+$/.test(item.slug)) errors.push(`Invalid slug format: ${item.slug}`);
  if (/(?:^|-)202[4-9](?:-|$)/.test(item.slug)) errors.push(`Year in evergreen slug: ${item.slug}`);
  if (!VALID_CLUSTERS.has(item.cluster)) errors.push(`Invalid cluster on ${item.slug}: ${item.cluster}`);

  const kwNorm = item.primaryKeyword.toLowerCase().trim();
  if (seenKw.has(kwNorm)) errors.push(`Duplicate primaryKeyword: ${item.primaryKeyword}`);
  seenKw.add(kwNorm);

  const tNorm = item.title.toLowerCase().trim();
  if (seenTitle.has(tNorm)) errors.push(`Duplicate title: ${item.title}`);
  seenTitle.add(tNorm);

  const mNorm = item.metaDescription.toLowerCase().trim();
  if (seenMeta.has(mNorm)) errors.push(`Duplicate metaDescription: ${item.slug}`);
  seenMeta.add(mNorm);

  clusterCounts[item.cluster] = (clusterCounts[item.cluster] || 0) + 1;

  if (item.type === "transactional") {
    txCount++;
    if (!VALID_SUBTYPES.has(item.transactionalSubtype)) {
      errors.push(`Invalid transactionalSubtype on ${item.slug}: ${item.transactionalSubtype}`);
    }
    subtypeCounts[item.transactionalSubtype] = (subtypeCounts[item.transactionalSubtype] || 0) + 1;
    if (!Array.isArray(item.amazonBrandsModels) || item.amazonBrandsModels.length < 2) {
      errors.push(`Missing amazonBrandsModels on transactional ${item.slug}`);
    }
    if (item.minWords !== 1100) errors.push(`Expected minWords=1100 on ${item.slug}`);
  } else if (item.type === "informational") {
    infoCount++;
    if (item.transactionalSubtype !== null) errors.push(`Informational ${item.slug} has non-null subtype`);
    if (item.requiresImage) errors.push(`Informational ${item.slug} MUST NOT require image`);
    if (item.minWords !== 850) errors.push(`Expected minWords=850 on ${item.slug}`);
  } else {
    errors.push(`Unknown type on ${item.slug}: ${item.type}`);
  }

  if (item.requiresImage) {
    imgCount++;
    if (item.seoStatus !== "indexed") errors.push(`Image item ${item.slug} MUST be in Day-1 indexed wave`);
    if (!item.uniqueVisualBrief) errors.push(`Image item ${item.slug} missing uniqueVisualBrief`);
  }

  if (item.seoStatus === "indexed") {
    indexedCount++;
    if (item.releaseAt !== EXPECTED_LAUNCH) errors.push(`Indexed ${item.slug} releaseAt=${item.releaseAt} != ${EXPECTED_LAUNCH}`);
    day1ClusterCounts[item.cluster] = (day1ClusterCounts[item.cluster] || 0) + 1;
  } else if (item.seoStatus === "vault") {
    vaultCount++;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(item.releaseAt)) errors.push(`Invalid vault releaseAt on ${item.slug}`);
    if (item.releaseAt <= EXPECTED_LAUNCH) errors.push(`Vault ${item.slug} releaseAt (${item.releaseAt}) must be > ${EXPECTED_LAUNCH}`);
    if (!vaultByDate.has(item.releaseAt)) vaultByDate.set(item.releaseAt, []);
    vaultByDate.get(item.releaseAt).push(item);
    const ym = item.releaseAt.slice(0, 7);
    vaultByMonth.set(ym, (vaultByMonth.get(ym) || 0) + 1);
  }
}

for (const item of plan) {
  if (!Array.isArray(item.relatedClusterSlugs) || item.relatedClusterSlugs.length < 3) {
    errors.push(`Insufficient relatedClusterSlugs on ${item.slug}`);
    continue;
  }
  for (const rel of item.relatedClusterSlugs) {
    const target = bySlug.get(rel);
    if (!target) {
      errors.push(`Broken relatedClusterSlug ${rel} on ${item.slug}`);
      continue;
    }
    if (target.releaseAt > item.releaseAt) {
      errors.push(`FUTURE LINK VIOLATION: ${item.slug} (${item.releaseAt}) links to ${rel} (${target.releaseAt})`);
    }
  }
}

for (const [date, list] of vaultByDate.entries()) {
  if (list.length > 2) errors.push(`Vault spike on ${date}: ${list.length} items (max 2)`);
  const seenC = new Set();
  for (const it of list) {
    if (seenC.has(it.cluster)) errors.push(`Same-cluster vault collision on ${date}: ${it.cluster}`);
    seenC.add(it.cluster);
  }
}

if (txCount !== EXPECTED_TX) errors.push(`Expected ${EXPECTED_TX} transactional, got ${txCount}`);
if (infoCount !== EXPECTED_INFO) errors.push(`Expected ${EXPECTED_INFO} informational, got ${infoCount}`);
if (imgCount !== EXPECTED_IMAGES) errors.push(`Expected ${EXPECTED_IMAGES} images, got ${imgCount}`);
if (indexedCount !== EXPECTED_INDEXED) errors.push(`Expected ${EXPECTED_INDEXED} indexed Day-1, got ${indexedCount}`);
if (vaultCount !== EXPECTED_VAULT) errors.push(`Expected ${EXPECTED_VAULT} vault, got ${vaultCount}`);

for (const c of VALID_CLUSTERS) {
  const cnt = day1ClusterCounts[c] || 0;
  if (cnt < 6) errors.push(`Cluster ${c} has only ${cnt} Day-1 articles (expected 6)`);
}

console.log("=== SEO PLAN AUDIT SUMMARY (QueTallaDeAnillo.com) ===");
console.log(`Total: ${plan.length} | Transactional: ${txCount} | Informational: ${infoCount}`);
console.log(`Images: ${imgCount}/20 | Day-1 Indexed: ${indexedCount} (${((indexedCount / plan.length) * 100).toFixed(1)}%) | Vault: ${vaultCount}`);
console.log("Subtypes:", subtypeCounts);
console.log("Clusters total:", clusterCounts);
console.log("Day-1 per cluster:", day1ClusterCounts);
console.log("Vault by YYYY-MM:", Object.fromEntries([...vaultByMonth.entries()].sort()));

if (errors.length > 0) {
  console.error(`\nFAILED with ${errors.length} error(s):`);
  for (const e of errors) console.error("  -", e);
  process.exit(1);
}
console.log("\nALL SEO PLAN CHECKS PASSED (0 errors, 0 cannibalization, 0 future links).");

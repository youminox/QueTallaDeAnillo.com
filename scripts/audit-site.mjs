#!/usr/bin/env node
/**
 * Full-Site Technical SEO, Vault, Image, AdSense & Owner Page Audit for QueTallaDeAnillo.com
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const errors = [];

const plan = JSON.parse(fs.readFileSync(path.join(ROOT, "data", "seo-plan.json"), "utf8"));
const articlesDir = path.join(ROOT, "src", "content", "articles");
const imagesDir = path.join(ROOT, "public", "images", "articles");

// 1. Check all 240 articles exist
const articleFiles = fs.existsSync(articlesDir)
  ? fs.readdirSync(articlesDir).filter((f) => f.endsWith(".json"))
  : [];
if (articleFiles.length !== 240) {
  errors.push(`Expected 240 articles on disk, found ${articleFiles.length}`);
}

// 2. Check exactly 20 images < 100 KB
const imageFiles = fs.existsSync(imagesDir)
  ? fs.readdirSync(imagesDir).filter((f) => f.endsWith(".webp"))
  : [];
if (imageFiles.length !== 20) {
  errors.push(`Expected exactly 20 WebP images, found ${imageFiles.length}`);
}
for (const img of imageFiles) {
  const sz = fs.statSync(path.join(imagesDir, img)).size;
  if (sz >= 100 * 1024) errors.push(`Image ${img} is ${(sz / 1024).toFixed(1)} KB (>= 100 KB)`);
}

// 3. Check Footer & Owner Page rules
const footerSrc = fs.readFileSync(path.join(ROOT, "src", "components", "Footer.tsx"), "utf8");
if (!footerSrc.includes("Esta web es Propiedad de") || !footerSrc.includes("LEGAL_OWNER.name")) {
  errors.push("Footer missing mandatory ownership line");
}
if (!footerSrc.includes("/mapa-del-sitio/")) {
  errors.push("Footer missing /mapa-del-sitio/ link");
}
if (footerSrc.includes("https://charlielingan.com")) {
  errors.push("Footer MUST NOT contain external link to charlielingan.com");
}

const ownerSrc = fs.readFileSync(
  path.join(ROOT, "src", "app", "carlos-eden-lingan-borja", "page.tsx"),
  "utf8"
);
if (!ownerSrc.includes("Charlie Lingan")) errors.push("Owner page missing Charlie Lingan H2 mention");
for (const venture of ["You Minox", "Venzzio", "Proflimsa"]) {
  if (!ownerSrc.includes(venture)) errors.push(`Owner page missing venture mention: ${venture}`);
}
const extHrefMatches = ownerSrc.match(/href="https?:\/\/[^"]+"/g) || [];
if (extHrefMatches.length !== 1 || extHrefMatches[0] !== 'href="https://charlielingan.com"') {
  errors.push(`Owner page must have EXACTLY 1 external href to https://charlielingan.com, found: ${JSON.stringify(extHrefMatches)}`);
}

// 4. Check Amazon tags and rel="nofollow sponsored"
const amazonSrc = fs.readFileSync(path.join(ROOT, "src", "lib", "amazon.ts"), "utf8");
if (!amazonSrc.includes("charlielingan-20") || !amazonSrc.includes("charlielingan-21")) {
  errors.push("src/lib/amazon.ts missing charlielingan-20 / charlielingan-21");
}
const amazonBtnSrc = fs.readFileSync(path.join(ROOT, "src", "components", "AmazonButton.tsx"), "utf8");
if (!amazonBtnSrc.includes('rel="nofollow sponsored"')) {
  errors.push('AmazonButton missing rel="nofollow sponsored"');
}

// 5. Check ads.txt & verification files
const adsTxt = fs.readFileSync(path.join(ROOT, "public", "ads.txt"), "utf8");
if (!adsTxt.includes("pub-1070738569472471")) errors.push("public/ads.txt missing publisher ID");
if (!fs.existsSync(path.join(ROOT, "public", "google4054fca0f0df3434.html"))) {
  errors.push("Missing public/google4054fca0f0df3434.html");
}
if (!fs.existsSync(path.join(ROOT, "public", "google4ebece6b64e04c74.html"))) {
  errors.push("Missing public/google4ebece6b64e04c74.html");
}

// 6. Check server-only guard in src/lib/articles.ts
const artLib = fs.readFileSync(path.join(ROOT, "src", "lib", "articles.ts"), "utf8");
if (!artLib.includes('import "server-only"')) {
  errors.push('src/lib/articles.ts missing import "server-only"');
}

// 7. Check /mapa-del-sitio exists
if (!fs.existsSync(path.join(ROOT, "src", "app", "mapa-del-sitio", "page.tsx"))) {
  errors.push("Missing src/app/mapa-del-sitio/page.tsx");
}

console.log("=== FULL SITE AUDIT (QueTallaDeAnillo.com) ===");
console.log(`Articles: ${articleFiles.length}/240 | WebP Images: ${imageFiles.length}/20 | Plan entries: ${plan.length}`);
if (errors.length > 0) {
  console.error(`\nAUDIT FAILED (${errors.length} errors):`);
  for (const e of errors) console.error("  -", e);
  process.exit(1);
}
console.log("FULL SITE AUDIT PASSED (0 errors).");

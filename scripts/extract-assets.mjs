// Extrai as fotos da clínica (embutidas em base64 em assets-aurea.json)
// para public/images/ durante o build. O push pelo conector do GitHub
// aceita só arquivos de texto, por isso os JPGs viajam embutidos no
// manifest e são gerados aqui, no build da Vercel. Idempotente: só
// escreve o arquivo quando ele não existe ou o tamanho difere.
import { readFileSync, writeFileSync, mkdirSync, existsSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const outDir = join(root, "public", "images");
const manifestPath = join(dirname(fileURLToPath(import.meta.url)), "assets-aurea.json");

const manifest = JSON.parse(readFileSync(manifestPath, "utf8"));
const images = manifest.images || {};
mkdirSync(outDir, { recursive: true });

let written = 0;
for (const [name, b64] of Object.entries(images)) {
  const buf = Buffer.from(b64, "base64");
  const dest = join(outDir, name);
  if (existsSync(dest) && statSync(dest).size === buf.length) {
    console.log(`[extract-assets] ${name} já existe (${buf.length} bytes), pulando.`);
    continue;
  }
  writeFileSync(dest, buf);
  written += 1;
  console.log(`[extract-assets] ${name} extraído (${buf.length} bytes).`);
}
console.log(`[extract-assets] ${written} imagem(ns) extraída(s), ${Object.keys(images).length} no manifest.`);

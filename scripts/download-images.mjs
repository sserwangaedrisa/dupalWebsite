// Usage: npm run download-images
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC_DIR = resolve(__dirname, "../public");

const IMAGES = {
  // Products
  "products/board-01.jpg":
    "https://images.unsplash.com/photo-1700973408133-b45276ec8feb?q=80&w=1200&auto=format&fit=crop",
  "products/board-02.jpg":
    "https://images.unsplash.com/photo-1692313208941-4f1c9cdcc7c3?q=80&w=1200&auto=format&fit=crop",
  "products/board-03.jpg":
    "https://images.unsplash.com/photo-1787422430123-344b233a0626?q=80&w=1200&auto=format&fit=crop",
  "products/board-04.jpg":
    "https://images.unsplash.com/photo-1544164560-adac3045edb2?q=80&w=1200&auto=format&fit=crop",
  "products/board-05.jpg":
    "https://images.unsplash.com/photo-1634672652995-ee7525bce595?q=80&w=1200&auto=format&fit=crop",
  "products/board-06.jpg":
    "https://images.unsplash.com/photo-1659930087003-2d64e33181f7?q=80&w=1200&auto=format&fit=crop",
  "products/board-07.jpg":
    "https://images.unsplash.com/photo-1787422429897-ad354751e61c?q=80&w=1200&auto=format&fit=crop",
  "products/board-08.jpg":
    "https://images.unsplash.com/photo-1611072337226-1140ab367200?q=80&w=1200&auto=format&fit=crop",
  "products/board-09.jpg":
    "https://images.unsplash.com/photo-1611600700192-d87eaeed4f81?q=80&w=1200&auto=format&fit=crop",
  "products/board-10.jpg":
    "https://images.unsplash.com/photo-1736506159776-22ca388780fa?q=80&w=1200&auto=format&fit=crop",
  "products/board-11.jpg":
    "https://images.unsplash.com/photo-1619976553860-b7ffbe9a093b?q=80&w=1200&auto=format&fit=crop",
  "products/board-12.jpg":
    "https://images.unsplash.com/photo-1690768162439-7ca7a1813038?q=80&w=1200&auto=format&fit=crop",
  // Site
  "home/hero.jpg":
    "https://images.unsplash.com/photo-1787422430123-344b233a0626?q=80&w=1920&auto=format&fit=crop",
  "home/showroom.jpg":
    "https://images.unsplash.com/photo-1787422429897-ad354751e61c?q=80&w=1600&auto=format&fit=crop",
  "home/international.jpg":
    "https://images.unsplash.com/photo-1605732562742-3023a888e56e?q=80&w=1600&auto=format&fit=crop",
  "home/quality.jpg":
    "https://images.unsplash.com/photo-1659930087003-2d64e33181f7?q=80&w=1600&auto=format&fit=crop",
  "about/main.jpg":
    "https://images.unsplash.com/photo-1544164560-adac3045edb2?q=80&w=1600&auto=format&fit=crop",
  "about/secondary.jpg":
    "https://images.unsplash.com/photo-1547609434-b732edfee020?q=80&w=1600&auto=format&fit=crop",
  "shipping/hero.jpg":
    "https://images.unsplash.com/photo-1670121180530-cfcba4438038?q=80&w=1920&auto=format&fit=crop",
  "og-image.jpg":
    "https://images.unsplash.com/photo-1787422430123-344b233a0626?q=80&w=1200&auto=format&fit=crop",
};

async function download(name, url) {
  const target = resolve(PUBLIC_DIR, "images", name);
  await mkdir(dirname(target), { recursive: true });
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  await writeFile(target, Buffer.from(await res.arrayBuffer()));
  console.log(`✓ ${name}`);
}

function localPathFor(target) {
  return `/images/${target}`;
}

async function updateContentImagePaths() {
  const productFiles = Object.entries(IMAGES)
    .filter(([name]) => name.startsWith("products/"))
    .map(([name, url]) => [new URL(url).pathname, localPathFor(name)]);
  const productPathBySource = new Map(productFiles);
  const productsFile = resolve(__dirname, "../src/content/products.json");
  const products = JSON.parse(await readFile(productsFile, "utf8"));

  for (const product of products.products) {
    product.images = product.images.map((image) => {
      if (!image.startsWith("http")) return image;
      const localPath = productPathBySource.get(new URL(image).pathname);
      if (!localPath) throw new Error(`No downloaded product image for ${image}`);
      return localPath;
    });
  }
  await writeFile(productsFile, `${JSON.stringify(products, null, 2)}\n`);

  const siteFile = resolve(__dirname, "../src/content/site.json");
  const site = JSON.parse(await readFile(siteFile, "utf8"));
  const siteImages = [
    [site.home, "heroImage", "home/hero.jpg"],
    [site.home, "showroomImage", "home/showroom.jpg"],
    [site.home.international, "image", "home/international.jpg"],
    [site.home.quality, "image", "home/quality.jpg"],
    [site.about, "mainImage", "about/main.jpg"],
    [site.about, "secondaryImage", "about/secondary.jpg"],
    [site.shipping, "image", "shipping/hero.jpg"],
  ];

  for (const [section, key, file] of siteImages) {
    const image = section[key];
    if (!image.startsWith("http")) continue;
    const expectedUrl = IMAGES[file];
    if (new URL(image).pathname !== new URL(expectedUrl).pathname) {
      throw new Error(`Unexpected source image for ${file}: ${image}`);
    }
    section[key] = localPathFor(file);
  }
  await writeFile(siteFile, `${JSON.stringify(site, null, 2)}\n`);
}

for (const [name, url] of Object.entries(IMAGES)) {
  await download(name, url);
}
await updateContentImagePaths();
console.log(`\nSaved ${Object.keys(IMAGES).length} images to public/images/.`);
console.log("Updated product and site content to use local image paths.");

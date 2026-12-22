import { getImage } from 'astro:assets';

// WebP quality: visually close to the default 80 on these photos, ~30% smaller.
const QUALITY = 60;

// Resize + convert an imported image to WebP at build time and return its URL.
// The originals are multi-MB JPEGs; plain strings (public/ paths) pass through.
export async function optimize(img, width, format = 'webp') {
  if (!img) return '';
  if (typeof img === 'string') return img;
  return (await getImage({ src: img, width, format, quality: format === 'webp' ? QUALITY : undefined })).src;
}

// Responsive full-width hero: returns { src, srcset } for an <img sizes="100vw">.
export async function heroImage(img) {
  const result = await getImage({ src: img, widths: [640, 960, 1280, 1920, 2560], sizes: '100vw', format: 'webp', quality: QUALITY });
  return { src: result.src, srcset: result.srcSet.attribute };
}

// Responsive photo narrower than the page (event cards, result teaser).
// The <img> needs a `sizes` that matches its place in the layout.
export async function cardImage(img) {
  if (!img || typeof img === 'string') return { src: img || '', srcset: undefined };
  const result = await getImage({ src: img, width: 840, widths: [420, 640, 840, 1200], format: 'webp', quality: QUALITY });
  return { src: result.src, srcset: result.srcSet.attribute };
}

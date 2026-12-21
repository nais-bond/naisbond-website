import { getImage } from 'astro:assets';

// Resize + convert an imported image to WebP at build time and return its URL.
// The originals are multi-MB JPEGs; plain strings (public/ paths) pass through.
export async function optimize(img, width, format = 'webp') {
  if (!img) return '';
  if (typeof img === 'string') return img;
  return (await getImage({ src: img, width, format })).src;
}

// Responsive full-width hero: returns { src, srcset } for an <img sizes="100vw">.
export async function heroImage(img) {
  const result = await getImage({ src: img, widths: [640, 960, 1280, 1920, 2560], sizes: '100vw', format: 'webp' });
  return { src: result.src, srcset: result.srcSet.attribute };
}

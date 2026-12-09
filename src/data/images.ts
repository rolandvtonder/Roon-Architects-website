import type { ImageMetadata } from 'astro';
import type { Lang } from '../i18n/routes';
import catalog from '../../scripts/images.json';
import content from '../../content/projects.json';

/**
 * The photo library: every photo in src/assets/img/. The site's own photos
 * are built there from media/ by `npm run images`; photos Alvin uploads on
 * the editing page land there directly. A photo is named by its file name
 * without the extension (its "key").
 *
 * Alt text: a project photo uses the description Alvin gives it in
 * content/projects.json (in that project's language); other photos use
 * scripts/images.json, which has both languages.
 */
const files = import.meta.glob<{ default: ImageMetadata }>(
  '../assets/img/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}',
  { eager: true },
);

export type ImageKey = string;

/** The key of a photo from its path, e.g. "src/assets/img/house.jpg" → "house". */
export const keyOf = (path: string) => path.trim().replace(/^.*[\/]/, '').replace(/\.[^.]+$/, '');

const byKey = new Map(Object.entries(files).map(([path, mod]) => [keyOf(path), mod.default]));

const alts = new Map<string, Record<Lang, string>>();
for (const [key, entry] of Object.entries(catalog)) {
  if (!key.startsWith('_')) alts.set(key, { en: (entry as string[])[1], af: (entry as string[])[2] });
}
type Shot = { image?: string; alt?: string };
for (const p of content.projects as { language?: string; photos?: Shot[] }[]) {
  const lang: Lang = p.language === 'en' ? 'en' : 'af';
  for (const ph of p.photos ?? []) {
    const alt = ph.alt?.trim();
    if (!ph.image?.trim() || !alt) continue;
    const key = keyOf(ph.image);
    alts.set(key, { ...(alts.get(key) ?? { en: alt, af: alt }), [lang]: alt });
  }
}

export type Photo = { key: ImageKey; src: ImageMetadata; alt: Record<Lang, string> };

export function photo(key: ImageKey): Photo {
  const src = byKey.get(key);
  if (!src) throw new Error(`Missing photo: ${key} (looked in src/assets/img/)`);
  return { key, src, alt: alts.get(key) ?? { en: '', af: '' } };
}

export const photos = (keys: ImageKey[]) => keys.map(photo);

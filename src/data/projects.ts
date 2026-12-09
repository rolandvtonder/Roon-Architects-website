import type { Lang, T } from '../i18n/routes';
import { keyOf, type ImageKey } from './images';
import content from '../../content/projects.json';

/**
 * The portfolio. The text and photos live in content/projects.json, which
 * Alvin edits himself on the editing page (Pages CMS, set up in .pages.yml).
 * Titles and descriptions are his own: private houses are named by a
 * description, not the client's name. Projects appear on their category page
 * in the order they are listed there.
 */

export type Category = 'residential' | 'sports' | 'commercial';

export type Project = {
  id: string;
  category: Category;
  /**
   * The language this project is shown in. The site is one mixed-language
   * site: Alvin writes some projects in Afrikaans and some in English, and
   * each project keeps the language he chose.
   */
  lang: Lang;
  name: T;
  place: T;
  /** Left out when Alvin has not given a year. */
  year?: string;
  /** The firm the project was designed under. */
  credit: string;
  summary: T;
  body?: T[];
  status?: T;
  awards?: T[];
  images: ImageKey[];
  /** Show on the home page's featured list. */
  featured?: boolean;
};

type Entry = {
  id?: string;
  category: Category;
  language?: string;
  name?: string;
  place?: string;
  year?: string | number;
  credit?: string;
  summary?: string;
  body?: string[];
  status?: string;
  awards?: string[];
  featured?: boolean;
  photos?: { image?: string; alt?: string }[];
};

/** Each project is written in one language; the page shows it in that one. */
const one = (s: string): T => ({ en: s, af: s });
const clean = (s?: string | number | null) => (s == null ? '' : String(s).trim());
const slug = (s: string) =>
  s.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const used = new Set<string>();
export const projects: Project[] = (content.projects as Entry[])
  // A project needs a name and at least one photo to be shown.
  .filter((e) => clean(e.name) && e.photos?.some((ph) => clean(ph.image)))
  .map((e) => {
    // A project added on the editing page has no id yet: make one from its
    // name. Existing ids never change, so links to them keep working.
    const base = clean(e.id) || slug(clean(e.name)) || 'project';
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    const list = (a?: (string | null)[]) => (a ?? []).map((s) => clean(s)).filter(Boolean).map(one);
    const body = list(e.body);
    const awards = list(e.awards);
    return {
      id,
      category: e.category,
      lang: e.language === 'en' ? 'en' : 'af',
      name: one(clean(e.name)),
      place: one(clean(e.place)),
      year: clean(e.year) || undefined,
      credit: clean(e.credit) || 'Alvin Roon',
      summary: one(clean(e.summary)),
      body: body.length ? body : undefined,
      status: clean(e.status) ? one(clean(e.status)) : undefined,
      awards: awards.length ? awards : undefined,
      images: e.photos!.filter((ph) => clean(ph.image)).map((ph) => keyOf(ph.image!)),
      featured: !!e.featured,
    } satisfies Project;
  });

/** The language a project's text is shown in. */
export const say = (p: Project, _lang?: Lang): Lang => p.lang;
/** A `lang` attribute for the project's text, when it differs from the page. */
export const langAttr = (p: Project, lang: Lang) => (p.lang !== lang ? p.lang : undefined);

export const byCategory = (c: Category) => projects.filter((p) => p.category === c);
export const featured = () => projects.filter((p) => p.featured);

import type { T } from '../i18n/routes';
import type { ImageKey } from './images';

/**
 * The construction journal: site photographs from the practice's Facebook
 * page, grouped by project. Grouping was done by eye from the photographs
 * (materials, setting, the people on site) — check it before publishing.
 */

export type JournalEntry = {
  id: string;
  title: T;
  place: T;
  period: string;
  intro: T;
  projectId?: string;
  images: ImageKey[];
};

export const journal: JournalEntry[] = [
  {
    id: 'paternoster-rocks-house-on-site',
    title: { en: 'House on the Paternoster Rocks — on site', af: 'Huis op die Paternoster-rotse — op die terrein' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    period: '2021',
    projectId: 'paternoster-rocks-house',
    intro: {
      en: 'Brick walls, arched niches and a hand-laid stone column, photographed as the house rose on the beachfront — often at the end of the day, with the Atlantic turning pink behind the scaffolding.',
      af: 'Baksteenmure, geboë nisse en ’n handgelegde klippilaar, afgeneem terwyl die huis aan die strandfront opgegaan het — dikwels aan die einde van die dag, met die Atlantiese Oseaan wat pienk word agter die steierwerk.',
    },
    images: ['paternoster-rocks-house-site-sunset', 'paternoster-rocks-house-site-dusk', 'paternoster-rocks-house-site-evening', 'paternoster-rocks-house-site-arches', 'paternoster-rocks-house-site-stone-column'],
  },
  {
    id: 'paternoster-brewery-on-site',
    title: { en: 'Paternoster Brewery — building a barn for beer', af: 'Paternoster-brouery — ’n skuur vir bier' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    period: '2019',
    projectId: 'paternoster-brewery',
    intro: {
      en: 'Face brick and props, steel portals, the dark gable going on, then the tanks, the curved bar and finally the first tasting. A year of site visits on the edge of the strandveld.',
      af: 'Siersteen en stutte, staalportale, die donker gewel wat opgaan, dan die tenks, die geboë kroeg en uiteindelik die eerste proe. ’n Jaar se terreinbesoeke aan die rand van die strandveld.',
    },
    images: [
      'paternoster-site-setting-out',
      'paternoster-site-brickwork',
      'paternoster-site-slab',
      'paternoster-site-walls',
      'paternoster-site-walkthrough',
      'paternoster-site-roofline',
      'paternoster-site-vault',
      'paternoster-site-light-shaft',
      'paternoster-site-window-view',
      'paternoster-site-view',
      'paternoster-brewery-site-trusses',
      'paternoster-brewery-site-gable',
      'paternoster-brewery-site-roof',
      'paternoster-brewery-site-hall',
      'paternoster-brewery-site-inspection',
      'paternoster-brewery-site-elevation',
      'paternoster-brewery-site-chimney',
      'paternoster-brewery-site-long-wall',
      'paternoster-brewery-site-chimneys',
      'paternoster-brewery-site-entrance',
      'paternoster-brewery-site-team',
      'paternoster-brewery-site-tanks',
      'paternoster-brewery-site-bar',
      'paternoster-brewery-site-counter',
      'paternoster-brewery-site-folding-doors',
      'paternoster-brewery-site-pergola',
      'paternoster-brewery-lounge',
      'paternoster-brewery-tasting',
    ],
  },
  {
    id: 'stellenbosch-forest-house-on-site',
    title: { en: 'Stellenbosch House in the Forest — on site', af: 'Stellenbosch-huis in die bos — op die terrein' },
    place: { en: 'Stellenbosch', af: 'Stellenbosch' },
    period: '2018 – 2021',
    projectId: 'stellenbosch-forest-house',
    intro: {
      en: 'The A-frame opened up, weathered steel columns set among the eucalyptus, stone walls laid by hand, the suspended fireplace lifted in — and, at last, sunflowers on the table.',
      af: 'Die A-raam oopgemaak, verweerde staalkolomme tussen die bloekombome, klipmure met die hand gelê, die hangende kaggel ingehys — en uiteindelik sonneblomme op die tafel.',
    },
    images: [
      'stellenbosch-forest-house-site-panorama',
      'stellenbosch-forest-house-site-steel',
      'stellenbosch-forest-house-site-frame',
      'stellenbosch-forest-house-site-stair',
      'stellenbosch-forest-house-site-brick',
      'stellenbosch-forest-house-site-stone-wall',
      'stellenbosch-forest-house-site-oven-brick',
      'stellenbosch-forest-house-site-entrance',
      'stellenbosch-forest-house-site-architect',
      'stellenbosch-forest-house-site-a-frame',
      'stellenbosch-forest-house-site-glass-roof',
      'stellenbosch-forest-house-site-bedroom',
      'stellenbosch-forest-house-site-timber',
      'stellenbosch-forest-house-site-stone-tower',
      'stellenbosch-forest-house-site-stone-render',
      'stellenbosch-forest-house-site-oven',
      'stellenbosch-forest-house-site-kitchen',
      'stellenbosch-forest-house-site-fireplace',
      'stellenbosch-forest-house-site-pool',
      'stellenbosch-forest-house-site-glazing',
      'stellenbosch-forest-house-site-glass-facade',
      'stellenbosch-forest-house-site-deck',
      'stellenbosch-forest-house-site-pool-filled',
      'stellenbosch-forest-house-site-garden',
      'stellenbosch-forest-house-kitchen',
      'stellenbosch-forest-house-lived-in',
    ],
  },
  {
    id: 'west-coast',
    title: { en: 'Around the West Coast', af: 'Rondom die Weskus' },
    place: { en: 'Paternoster & surrounds', af: 'Paternoster & omgewing' },
    period: '2018 – 2019',
    intro: {
      en: 'Finished houses in the fynbos and the village that sets the tone: white walls, low roofs and a sky that does most of the work.',
      af: 'Voltooide huise in die fynbos en die dorp wat die toon aangee: wit mure, lae dakke en ’n lug wat die meeste van die werk doen.',
    },
    images: ['west-coast-white-house', 'west-coast-white-house-stoep', 'paternoster-village-fynbos'],
  },
];

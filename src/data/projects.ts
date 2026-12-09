import type { Lang, T } from '../i18n/routes';
import type { ImageKey } from './images';

/**
 * The portfolio. Titles and descriptions are Alvin Roon's own (from his
 * Web1.xlsx notes): private houses are named by a description, not the
 * client's name. Places, years and firm credits are as on the original site.
 * Projects appear on their category page in the order listed here.
 */

export type Category = 'residential' | 'sports' | 'commercial';

export type Project = {
  id: string;
  category: Category;
  /**
   * The language this project is shown in. The site is one mixed-language
   * site: Alvin wrote some captions in Afrikaans and some in English, and
   * each project keeps the language he chose. Default: the page language.
   */
  lang?: Lang;
  name: T;
  place: T;
  /** Leave out when Alvin has not given a year. */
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

const AR = 'Alvin Roon';
const WWR = 'Waterston Weyer Roon Architects';
const RH = 'Roon en Henkel Architects';

export const projects: Project[] = [
  /* ---------------------------------------------------------------- sports */
  {
    id: 'royal-bafokeng-stadium-2010',
    category: 'sports',
    name: { en: 'Royal Bafokeng Stadium — 2010 World Cup upgrade', af: 'Royal Bafokeng-stadion — 2010 Wêreldbeker-opgradering' },
    place: { en: 'Phokeng, North West', af: 'Phokeng, Noordwes' },
    year: '2010',
    credit: 'Roon Architects with BSP Architects Consortium',
    summary: {
      en: 'The stadium upgraded for the 2010 FIFA World Cup: an upper tier with a new roof structure.',
      af: 'Die stadion opgegradeer vir die 2010 FIFA Wêreldbeker: ’n boonste pawiljoen met ’n nuwe dakstruktuur.',
    },
    body: [
      {
        en: 'For the 2010 FIFA World Cup requirements the upgrade was designed by Roon Architects (by now in Paternoster) together with the BSP Architects Consortium — adding an upper tier with a new roof structure.',
        af: 'Vir die 2010 FIFA Wêreldbeker-vereistes is die opgradering deur Roon Argitekte (teen dié tyd in Paternoster) saam met die BSP Architects Consortium ontwerp — met ’n nuwe boonste pawiljoen en ’n nuwe dakstruktuur.',
      },
      {
        en: 'The work received an Award for Technical Excellence in 2010 for integrating the complex existing and new forms.',
        af: 'Die werk het in 2010 ’n Toekenning vir Tegniese Uitnemendheid ontvang vir die integrasie van die komplekse bestaande en nuwe vorms.',
      },
    ],
    awards: [{ en: 'Award for Technical Excellence, 2010', af: 'Toekenning vir Tegniese Uitnemendheid, 2010' }],
    images: ['royal-bafokeng-2010-canopy', 'royal-bafokeng-2010-approach', 'royal-bafokeng-2010-crowd', 'royal-bafokeng-2010-fans', 'royal-bafokeng-2010-bridge'],
  },
  {
    id: 'royal-bafokeng-sports-palace',
    lang: 'af',
    category: 'sports',
    name: { en: 'Royal Bafokeng Sports Palace', af: 'Royal Bafokeng-sportpaleis' },
    place: { en: 'Phokeng, North West', af: 'Phokeng, Noordwes' },
    year: '2000',
    credit: WWR,
    featured: true,
    summary: {
      en: 'The first phase of the stadium, before the 2010 World Cup upgrade.',
      af: 'Hierdie eerste fase van die stadion, voor die 2010 Wêreldbeker-opgradering.',
    },
    body: [
      {
        en: 'It started as seating on a berm around an informal soccer field. The stadium was planned for 15 000 seats for soccer and athletics, with a swimming-pool complex, tennis and netball courts.',
        af: 'Dit het begin as sitplekke op ’n wal rondom ’n informele sokkerveld. Die stadion is beplan vir 15 000 sitplekke vir sokker en atletiek, met ’n swembadkompleks, tennis- en netbalbane.',
      },
      {
        en: 'At tender stage the Bafokeng Council raised the seating to 40 000, which unbalanced the main west pavilion against the larger east pavilion. The original design was by Waterston Weyer Roon Architects.',
        af: 'Tydens die tenderfase het die Bafokeng-raad die sitplekke na 40 000 verhoog, wat die hoof- westelike paviljoen teenoor die groter oostelike paviljoen uit balans gebring het. Die oorspronklike ontwerp is deur Waterston Weyer Roon Argitekte.',
      },
    ],
    awards: [
      { en: 'ISAA Award for Excellence, 2000', af: 'ISAA-toekenning vir Uitnemendheid, 2000' },
      { en: 'IAKS Award 2003 — Exemplary Sports and Leisure Facility (Germany)', af: 'IAKS-toekenning 2003 — Voorbeeldige Sport- en Ontspanningsfasiliteit (Duitsland)' },
    ],
    images: ['royal-bafokeng-bowl', 'royal-bafokeng-stand', 'royal-bafokeng-pavilion', 'royal-bafokeng-truss', 'royal-bafokeng-west-stand', 'royal-bafokeng-stair', 'royal-bafokeng-concrete', 'royal-bafokeng-pool', 'royal-bafokeng-hall-plan', 'award-isaa-excellence', 'award-iaks-2003'],
  },

  /* ----------------------------------------------------------- residential */
  {
    id: 'buffelsbaai-house',
    lang: 'af',
    category: 'residential',
    name: { en: 'Buffelsbaai House', af: 'Buffelsbaai-huis' },
    place: { en: 'Buffelsbaai', af: 'Buffelsbaai' },
    credit: AR,
    summary: {
      en: 'A holiday house with a large storage space for all the water and sea toys, and sleeping space for 18.',
      af: 'Vakansiehuis met groot bergplek vir al die water-/see speelgoed en slaapplek vir 18.',
    },
    images: ['buffelsbaai-house-night', 'buffelsbaai-house-street', 'buffelsbaai-house-pergola'],
  },
  {
    id: 'paternoster-rocks-house',
    lang: 'af',
    category: 'residential',
    name: { en: 'House on the Paternoster Rocks', af: 'Huis op die Paternoster-rotse' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    year: '2021',
    credit: AR,
    featured: true,
    summary: {
      en: 'Traditional thick white walls and a lath stoep roof, with a view out of the wind beyond compare.',
      af: 'Tradisionele dik wit mure en ’n latjie-stoepdak, met ’n uitsig uit die wind sonder weerga.',
    },
    body: [
      {
        en: 'A combined double chimney and skylight is the house’s defining feature.',
        af: '’n Gekombineerde dubbele skoorsteen en dakvenster is die huis se kenmerk.',
      },
    ],
    images: ['paternoster-rocks-house-veranda-sea-view', 'paternoster-rocks-house-exterior', 'paternoster-rocks-house-street', 'paternoster-rocks-house-living-room', 'paternoster-rocks-house-window-stone-column', 'paternoster-rocks-house-window-light', 'paternoster-rocks-house-bathroom', 'paternoster-rocks-house-shower'],
  },
  {
    id: 'stellenbosch-forest-house',
    lang: 'af',
    category: 'residential',
    name: { en: 'Stellenbosch House in the Forest', af: 'Stellenbosch-huis in die bos' },
    place: { en: 'Stellenbosch', af: 'Stellenbosch' },
    year: '2019',
    credit: AR,
    featured: true,
    summary: {
      en: 'The old three-level A-frame house was altered and a new wing built over the 30-degree slope — now an eight-bedroom house.',
      af: 'Die ou drievlak-A-raamhuis is verander en ’n nuwe vleuel oor die helling van 30 grade gebou — nou ’n huis met agt slaapkamers.',
    },
    images: ['stellenbosch-forest-house-living-room', 'stellenbosch-forest-house-exterior', 'stellenbosch-forest-house-glass-wing', 'stellenbosch-forest-house-pool-deck', 'stellenbosch-forest-house-lived-in', 'stellenbosch-forest-house-fireplace', 'stellenbosch-forest-house-stair', 'stellenbosch-forest-house-gable-screen', 'stellenbosch-forest-house-gallery', 'stellenbosch-forest-house-kitchen', 'stellenbosch-forest-house-bathroom'],
  },
  {
    id: 'paternoster-fisherman-house',
    lang: 'af',
    category: 'residential',
    name: { en: 'Paternoster Fisherman’s House', af: 'Paternoster-vissermanshuis' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    year: '2012',
    credit: AR,
    summary: {
      en: 'The old stone building extended, designed with Paternoster characteristics: thick walls and corrugated iron.',
      af: 'Die ou klipgebou aangebou, ontwerp met Paternoster-eienskappe: dik mure en sinkplaat.',
    },
    images: ['paternoster-fisherman-house-sketch'],
  },
  {
    id: 'typical-paternoster',
    category: 'residential',
    name: { en: 'Typical Paternoster', af: 'Tipies Paternoster' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    year: '2008 · 2011',
    credit: AR,
    summary: {
      en: 'Every house designed by our office fulfils the client’s specific requirements, but in such a manner that the Paternoster character is maintained.',
      af: 'Elke huis wat ons kantoor ontwerp, voldoen aan die kliënt se spesifieke vereistes, maar só dat die Paternoster-karakter behoue bly.',
    },
    images: ['paternoster-house-gable', 'paternoster-house-street'],
  },
  {
    id: 'jacobsbaai-retirement-village',
    category: 'residential',
    name: { en: 'Retirement village', af: 'Aftree-oord' },
    place: { en: 'Jacobsbaai', af: 'Jacobsbaai' },
    year: '2007',
    credit: AR,
    summary: {
      en: 'A site plan for a retirement village on the West Coast at Jacobsbaai.',
      af: '’n Terreinplan vir ’n aftree-oord aan die Weskus by Jacobsbaai.',
    },
    images: ['jacobsbaai-retirement-village'],
  },
  {
    id: 'old-fishery-managers-house',
    lang: 'af',
    category: 'residential',
    name: { en: 'Old Fishery Manager’s House', af: 'Ou vissery-bestuurder se huis' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    year: '2006',
    credit: AR,
    summary: {
      en: 'An old stone house beside the Paternoster waterfront, converted to meet new requirements.',
      af: '’n Ou kliphuis langs die Paternoster-waterkant, omgebou om aan nuwe vereistes te voldoen.',
    },
    images: ['old-fishery-managers-house-thatch', 'old-fishery-managers-house-entrance', 'old-fishery-managers-house-sketch'],
  },
  {
    id: 'oubaai-village',
    category: 'residential',
    name: { en: 'Oubaai Village', af: 'Oubaai Village' },
    place: { en: 'Oubaai Golf Estate, Herolds Bay', af: 'Oubaai-gholflandgoed, Heroldsbaai' },
    year: '2003',
    credit: 'Oubaai Consortium Architects',
    summary: {
      en: 'Four independent practices working toward one village character on the Garden Route.',
      af: 'Vier onafhanklike praktyke wat saamwerk aan een dorpskarakter aan die Tuinroete.',
    },
    body: [
      {
        en: 'Part of the Oubaai Consortium Architects: Waterston Weyer Roon, Quadtrisir, GP Greeff, and Brink, Stokes and Moolman designed the village together, aiming for a single, coherent character.',
        af: 'Deel van die Oubaai Consortium Architects: Waterston Weyer Roon, Quadtrisir, GP Greeff, en Brink, Stokes en Moolman het die dorp saam ontwerp, met die doel om een samehangende karakter te skep.',
      },
    ],
    images: ['oubaai-village-houses', 'oubaai-village-terraces'],
  },
  {
    id: 'house-on-woodhill-fairways',
    category: 'residential',
    name: { en: 'House on Woodhill Fairways', af: 'Huis op Woodhill Fairways' },
    place: { en: 'Pretoria', af: 'Pretoria' },
    year: '2002',
    credit: WWR,
    summary: {
      en: 'Using views over the fairways to the west, while letting in sun through clerestory windows under triangular floating roofs.',
      af: 'Uitsigte oor die fairways na die weste, met son wat deur hoë vensterbande onder driehoekige swewende dakke inkom.',
    },
    images: ['woodhill-fairways-house-steps', 'woodhill-fairways-house-roofs', 'woodhill-fairways-house-sketch'],
  },
  {
    id: 'house-on-the-garden-route',
    lang: 'af',
    category: 'residential',
    name: { en: 'House on the Garden Route', af: 'Huis in die Tuinroete' },
    place: { en: 'Nature’s Valley', af: 'Nature’s Valley' },
    year: '1998',
    credit: AR,
    summary: {
      en: 'Timber and concrete in the Nature’s Valley forest — planned, but not built.',
      af: 'Hout en beton in die Nature’s Valley-bos — beplan, maar nie gebou nie.',
    },
    images: ['natures-valley-proposal'],
  },
  {
    id: 'bushveld-on-the-highveld',
    lang: 'af',
    category: 'residential',
    name: { en: 'Bushveld on the Highveld', af: 'Bosveld op die Hoëveld' },
    place: { en: 'Witbank', af: 'Witbank' },
    year: '1994',
    credit: WWR,
    summary: {
      en: 'A complex of four individual houses in Witbank.',
      af: '’n Kompleks van vier individuele huise in Witbank.',
    },
    images: ['klein-bosveld-witbank'],
  },
  {
    id: 'randjiesfontein-house',
    category: 'residential',
    name: { en: 'Randjiesfontein House', af: 'Randjiesfontein-huis' },
    place: { en: 'Randjesfontein', af: 'Randjesfontein' },
    year: '1988',
    credit: RH,
    summary: {
      en: 'Blending the green surroundings with comfortable living.',
      af: 'Die groen omgewing en gemaklike leef, saamgevoeg.',
    },
    images: ['randjiesfontein-house-garden', 'randjiesfontein-house-lawn'],
  },
  {
    id: 'house-in-north-west',
    category: 'residential',
    name: { en: 'House in North West', af: 'Huis in Noordwes' },
    place: { en: 'Mafikeng', af: 'Mafikeng' },
    year: '1987',
    credit: RH,
    summary: {
      en: 'Concrete, brick, timber and thatch on the edge of old Boer War trenches.',
      af: 'Beton, baksteen, hout en grasdak op die rand van ou Boereoorlog-loopgrawe.',
    },
    images: ['north-west-house', 'north-west-house-roof'],
  },
  {
    id: 'pretoria-houses',
    lang: 'af',
    category: 'residential',
    name: { en: 'Pretoria Houses', af: 'Pretoria-huise' },
    place: { en: 'Pretoria', af: 'Pretoria' },
    year: '1981',
    credit: 'Alvin Roon Argitek',
    summary: {
      en: 'Two of the first houses from Alvin Roon’s office.',
      af: 'Twee van die eerste huise uit Alvin Roon se kantoor.',
    },
    images: ['pretoria-house-stairs', 'pretoria-house-courtyard'],
  },

  /* ------------------------------------------------------------ commercial */
  {
    id: 'paternoster-brewery',
    category: 'commercial',
    name: { en: 'Paternoster Brewery', af: 'Paternoster-brouery' },
    place: { en: 'Paternoster', af: 'Paternoster' },
    year: '2019',
    credit: AR,
    featured: true,
    summary: {
      en: 'A brewery and tasting room in a West Coast barn, with thick whitewashed walls and corrugated sheeting finishes.',
      af: '’n Brouery en proelokaal in ’n Weskus-skuur, met dik witgekalkte mure en sinkplaat-afwerkings.',
    },
    status: {
      en: 'A mezzanine inside and four tourist cottages are still to be built.',
      af: '’n Tussenvloer binne en vier toeriste-kothuise moet nog gebou word.',
    },
    images: ['paternoster-brewery-exterior', 'paternoster-brewery-silo', 'paternoster-brewery-tasting-room', 'paternoster-brewery-bar', 'paternoster-brewery-interior', 'paternoster-brewery-front', 'paternoster-brewery-lounge', 'paternoster-brewery-tasting'],
  },
  {
    id: 'jacobsbaai-business-centre',
    lang: 'af',
    category: 'commercial',
    name: { en: 'Jacobsbaai Business Centre', af: 'Jacobsbaai-besigheidsentrum' },
    place: { en: 'Jacobsbaai', af: 'Jacobsbaai' },
    year: '2012',
    credit: AR,
    summary: {
      en: 'A business centre for the West Coast village of Jacobsbaai, begun in 2012.',
      af: '’n Besigheidsentrum vir die Weskus-dorp Jacobsbaai, begin in 2012.',
    },
    images: ['jacobsbaai-business-centre-sketch', 'jacobsbaai-business-centre-gable'],
  },
  {
    id: 'ist-office-development',
    category: 'commercial',
    name: { en: 'IST Office Development', af: 'IST-kantoorontwikkeling' },
    place: { en: 'N1 highway, Pretoria', af: 'N1-snelweg, Pretoria' },
    year: '2003',
    credit: WWR,
    summary: {
      en: 'One of the most technically innovative development firms of the 1980s and 1990s had to be shelved — and this extension proposal next to the N1 with it.',
      af: 'Een van die tegnies mees innoverende ontwikkelingsfirmas van die 1980’s en 1990’s moes gestaak word — en hierdie uitbreidingsvoorstel langs die N1 daarmee saam.',
    },
    images: ['ist-green-office-proposal'],
  },
  {
    id: 'national-cultural-history-museum',
    category: 'commercial',
    name: { en: 'National Cultural History Museum', af: 'Nasionale Kultuurhistoriese Museum' },
    place: { en: 'Pretoria', af: 'Pretoria' },
    year: '2000',
    credit: `${WWR} with KWP Architects`,
    summary: {
      en: 'The former Mint building converted into the National Cultural History Museum, with a barrel-vaulted entrance between the office block and the combined storerooms and exhibition areas.',
      af: 'Die voormalige Munt-gebou omskep in die Nasionale Kultuurhistoriese Museum, met ’n tonnelgewelf-ingang tussen die kantoorblok en die gekombineerde stoorkamers en uitstallingsareas.',
    },
    images: ['national-cultural-history-museum-canopy', 'national-cultural-history-museum-mural'],
  },
  {
    id: 'roodeplaat-research-laboratories',
    lang: 'af',
    category: 'commercial',
    name: { en: 'Roodeplaat Research Laboratories', af: 'Roodeplaat-navorsingslaboratoriums' },
    place: { en: 'Near Pretoria', af: 'Naby Pretoria' },
    year: '1984',
    credit: RH,
    summary: {
      en: 'Comprehensive experimental development with a political aftermath.',
      af: 'Omvattende eksperimentele ontwikkeling met ’n politieke nadraai.',
    },
    images: ['roodeplaat-research-laboratories', 'roodeplaat-research-laboratories-brick'],
  },
];

/** The language a project's text is shown in on a page in `lang`. */
export const say = (p: Project, lang: Lang): Lang => p.lang ?? lang;
/** A `lang` attribute for the project's text, when it differs from the page. */
export const langAttr = (p: Project, lang: Lang) => (say(p, lang) !== lang ? say(p, lang) : undefined);

export const byCategory = (c: Category) => projects.filter((p) => p.category === c);
export const featured = () => projects.filter((p) => p.featured);

import {
  CLAY_TILES_IMAGE,
  FLAT_ASPHALT_IMAGE,
  GUTTER_IMAGE,
  HERO_IMAGE,
  LEADWORK_IMAGE,
  RESTORATION_IMAGE,
} from './services';

export type ProjectCategory =
  | 'All'
  | 'Traditional London Roofs'
  | 'Roof Replacement'
  | 'Flat Roofing'
  | 'Roofing Repairs'
  | 'Lead Flashing'
  | 'Gutter Repairs';

export interface RoofingProject {
  id: string;
  title: string;
  category: Exclude<ProjectCategory, 'All'>;
  location: string;
  scope: string;
  summary: string;
  beforeState: string;
  afterState: string;
  materials: string[];
  image: string;
  imageAlt: string;
}

export const PROJECTS_GALLERY: RoofingProject[] = [
  {
    id: 'knightsbridge-slate-replacement',
    title: 'Full Natural Welsh Slate Roof Replacement & Dormer Leadwork',
    category: 'Traditional London Roofs',
    location: 'Knightsbridge, SW1X',
    scope: 'Roof Replacement · Lead Dormers · Ridge Renewal',
    summary:
      'Complete strip and re-slate of a multi-gabled Victorian residence using graded dark Welsh slate, breathable underlay, and bespoke Code 5 lead-clad dormers.',
    beforeState:
      'Fatigued nails (“nail sickness”), slipping slate courses, perished mortar fillets, and moisture ingress around dormer cheeks.',
    afterState:
      'Graded natural Welsh slate fixed with copper nails, ventilated batten cavity, dressed lead ridges, and watertight dormer weatherings.',
    materials: ['Natural Welsh Slate', 'Code 5 Milled Lead', 'Breathable Membrane', 'Copper Nails'],
    image: HERO_IMAGE,
    imageAlt: 'Completed natural Welsh slate roof replacement in Knightsbridge London',
  },
  {
    id: 'hampstead-clay-restoration',
    title: 'Heritage Handmade Clay Peg Tile & Valley Restoration',
    category: 'Roof Replacement',
    location: 'Hampstead, NW3',
    scope: 'Traditional Clay Tiling · Lead Valley Renewal',
    summary:
      'Sympathetic roof replacement combining reclaimed and handmade terracotta clay tiles with a newly dressed wide lead valley gutter and repointed ridge.',
    beforeState:
      'Spalled clay tiles from freeze-thaw cycles and a corroded valley lining causing damp staining along the landing ceiling.',
    afterState:
      'Color-matched handmade clay tiles over treated battens, Code 5 lead valley, and crisp half-round ridge bedding.',
    materials: ['Handmade Clay Tiles', 'Code 5 Lead Valley', 'Half-Round Ridge Tiles'],
    image: CLAY_TILES_IMAGE,
    imageAlt: 'Restored handmade clay roof tiles and lead valley gutter in North London',
  },
  {
    id: 'kensington-mastic-asphalt-terrace',
    title: 'Warm-Deck Mastic Asphalt Terrace & Perimeter Flashing',
    category: 'Flat Roofing',
    location: 'Kensington, W8',
    scope: 'Mastic Asphalt Roofing · Warm Roof Insulation',
    summary:
      'Installation of a high-traffic two-coat mastic asphalt flat roof system with recessed drainage outlets and hand-dressed perimeter lead upstands.',
    beforeState:
      'Cracked legacy bitumen felt with standing water ponding and deteriorated perimeter brickwork flashings.',
    afterState:
      'Tapered PIR warm-roof deck finished in smooth matte mastic asphalt with crisp lead perimeter cappings.',
    materials: ['Mastic Asphalt', 'PIR Warm-Roof Board', 'Code 4 Lead Upstands'],
    image: FLAT_ASPHALT_IMAGE,
    imageAlt: 'Newly completed London mastic asphalt flat roof terrace with lead perimeter flashing',
  },
  {
    id: 'westminster-chimney-leadwork',
    title: 'Bespoke Stepped Chimney Lead Flashing & Box Gutter',
    category: 'Lead Flashing',
    location: 'Westminster, SW1',
    scope: 'Lead Flashings · Box Gutter Fabrication',
    summary:
      'Hand-bossed and lead-welded stepped chimney aprons, back gutter, and side box gutter installed cleanly into repointed London stock brickwork.',
    beforeState:
      'Split cement mortar fillets and undersized lead soakers allowing wind-driven rain down the chimney breast.',
    afterState:
      'Code 5 stepped cover flashings with lead wedges, welded back gutter, and patination oil finish.',
    materials: ['Code 5 Milled Lead', 'Lead Wedges', 'Patination Oil'],
    image: LEADWORK_IMAGE,
    imageAlt: 'Hand-dressed stepped lead chimney flashing and box gutter on a London brick chimney',
  },
  {
    id: 'chelsea-heritage-guttering',
    title: 'Cast-Iron Deep-Flow Guttering & Slate Eaves Repair',
    category: 'Gutter Repairs',
    location: 'Chelsea, SW3',
    scope: 'Gutter Repairs · Eaves Slate Refurbishment',
    summary:
      'Replacement of corroded rainwater runs with correctly graded heritage black deep-flow gutters, swan-neck downpipes, and refurbished eaves felt.',
    beforeState:
      'Overflowing sagging gutter joints saturating upper brickwork and rotting timber fascia corners.',
    afterState:
      'Precision-aligned heritage rainwater system with high-flow outlets, clean fascia trim, and protected eaves course.',
    materials: ['Heritage Rainwater System', 'Fascia & Eaves Tray', 'Stainless Fixings'],
    image: GUTTER_IMAGE,
    imageAlt: 'Newly installed black heritage rainwater guttering under dark slate eaves in Chelsea',
  },
  {
    id: 'marylebone-integrated-solar-slate',
    title: 'Complete Townhouse Roof Overhaul & Flush Solar Array',
    category: 'Roofing Repairs',
    location: 'Marylebone & Central London, W1',
    scope: 'Roof Restoration · Chimney Pointing · Integrated Solar',
    summary:
      'Comprehensive multi-pitch slate restoration paired with repointed London stock chimneys, bespoke lead dormers, and a flush-integrated solar panel array.',
    beforeState:
      'Weathered pitch slopes, porous chimney mortar, and outdated roof light seals requiring full thermal and weatherproofing renewal.',
    afterState:
      'Unified architectural slate roof, rebuilt chimney stacks, lead-dressed dormers, and weather-sealed low-profile solar panels.',
    materials: ['Natural Slate', 'Milled Lead Dormers', 'Flush Solar Array'],
    image: RESTORATION_IMAGE,
    imageAlt: 'Restored multi-pitched London townhouse roof with natural slate, lead dormers, and flush solar panels',
  },
];

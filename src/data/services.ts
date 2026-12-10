export type ServiceCategory =
  | 'Traditional & Pitched'
  | 'Flat & Specialist'
  | 'Repairs & Maintenance'
  | 'Installation & Ancillary';

export interface RoofingService {
  id: string;
  index: string;
  slug: string;
  route: string;
  title: string;
  category: ServiceCategory;
  seoTitle: string;
  seoDescription: string;
  headline: string;
  summary: string;
  description: string;
  benefits: string[];
  applications: string;
  image: string | null;
  imageAlt: string;
  diagramType: 'slate' | 'flat' | 'lead' | 'gutter' | 'repair' | 'solar';
}

export const HERO_IMAGE = '/src/assets/images/hero_london_slate_roof_1796911264025.jpg';
export const CLAY_TILES_IMAGE = '/src/assets/images/traditional_clay_tiles_1796911265296.jpg';
export const FLAT_ASPHALT_IMAGE = '/src/assets/images/flat_roof_asphalt_1796911265050.jpg';
export const LEADWORK_IMAGE = '/src/assets/images/leadwork_flashing_detail_1796911265565.jpg';
export const GUTTER_IMAGE = '/src/assets/images/gutter_fascia_restoration_1796911265215.jpg';
export const RESTORATION_IMAGE = '/src/assets/images/roof_before_after_restoration_1796911266150.jpg';

export const ROOFING_SERVICES: RoofingService[] = [
  {
    id: 'london-traditional-roofing',
    index: '01',
    slug: 'london-traditional-roofing',
    route: '/services/london-traditional-roofing',
    title: 'London Traditional Roofing',
    category: 'Traditional & Pitched',
    seoTitle: 'London Traditional Roofing | Heritage Slate & Tile Specialists',
    seoDescription:
      'Bespoke London Traditional Roofing services for Georgian, Victorian, and Edwardian properties across Knightsbridge, Kensington, and Greater London.',
    headline: 'Architectural Roofing Craftsmanship Tailored to London Properties',
    summary:
      'Complete pitched roofing solutions engineered for London terraces, mews houses, conservation estates, and modern residences.',
    description:
      'London Traditional Roofing delivers end-to-end pitched and heritage roofing across the capital. Backed by over 15 years of hands-on London experience, our roofing specialists match traditional British slating, clay plain tiling, and dressed leadwork to the architectural character of every borough—from Knightsbridge and Westminster to Hampstead and Greenwich.',
    benefits: [
      'Over 15 years of dedicated London residential and commercial roofing experience',
      'Authentic natural slate and handmade clay tile matching for period architecture',
      'Precision weatherproofing around chimneys, dormers, and parapet walls',
      '24-hour rapid response availability for urgent London roofing needs',
    ],
    applications: 'Georgian townhouses, Victorian terraces, mews properties, and commercial estates across London.',
    image: HERO_IMAGE,
    imageAlt: 'London Traditional Roofing natural Welsh slate roofline in Knightsbridge at twilight',
    diagramType: 'slate',
  },
  {
    id: 'traditional-roofing',
    index: '02',
    slug: 'traditional-roofing',
    route: '/traditional-roofing',
    title: 'Traditional Roofing',
    category: 'Traditional & Pitched',
    seoTitle: 'Traditional Roofing London | Natural Slate & Clay Tile Roofers',
    seoDescription:
      'Traditional Roofing London specialists in natural Welsh slate, handmade clay peg tiles, lime mortar ridge bedding, and heritage roof restorations.',
    headline: 'Time-Honoured Slating, Clay Tiling & Heritage Detail',
    summary:
      'Hand-selected Welsh and Spanish natural slate, clay peg tiles, ridge bedding, and traditional breathable batten construction.',
    description:
      'Period buildings across London demand roofing methods that respect structural breathability and historic rooflines. We install traditional double-lap natural slate, handmade clay tiles, ornamental ridge tiles, and traditional lead valleys using proven craft techniques built to endure decades of British weather.',
    benefits: [
      'Careful grading and sizing of natural slate for uniform, weather-tight courses',
      'Breathable membrane and treated timber batten ventilation systems',
      'Traditional lime-based ridge and hip mortar pointing where specified',
      'Clean alignment across complex pitched hips, valleys, and mansard slopes',
    ],
    applications: 'Conservation area homes, listed-style facades, Knightsbridge residences, and Victorian villas.',
    image: CLAY_TILES_IMAGE,
    imageAlt: 'Traditional handmade clay roof tiles and dressed lead valley on a London heritage roof',
    diagramType: 'slate',
  },
  {
    id: 'roof-installation',
    index: '03',
    slug: 'roof-installation',
    route: '/services/roof-installation',
    title: 'Roof Installation',
    category: 'Installation & Ancillary',
    seoTitle: 'Roof Installation London | Complete Residential & Commercial Roofs',
    seoDescription:
      'Professional roof installation in London for residential homes and commercial premises. Pitched, flat, and composite systems installed by experienced roofers.',
    headline: 'Complete Roof Installation Engineered for Long-Term Protection',
    summary:
      'Full structural strip-and-replace or first-fix roof installations delivered cleanly, safely, and on schedule.',
    description:
      'Whether upgrading an ageing roof structure or completing a major London property refurbishment, our roof installation teams manage every stage—from scaffold coordination and breathable underlays to final ridge, verge, and flashing completion.',
    benefits: [
      'Comprehensive structural deck and timber rafter inspection prior to laying',
      'High-performance vapour-permeable underlays and thermal insulation upgrades',
      'Tailored specifications for pitched slate, tile, or architectural flat roofs',
      'Site cleanliness and disciplined project coordination from start to handover',
    ],
    applications: 'Full residential refurbishments, loft extensions, commercial units, and multi-unit blocks.',
    image: RESTORATION_IMAGE,
    imageAlt: 'Newly completed London townhouse roof installation with natural slate and lead dormers',
    diagramType: 'slate',
  },
  {
    id: 'new-roofs',
    index: '04',
    slug: 'new-roofs',
    route: '/new-roof-installation',
    title: 'New Roofs',
    category: 'Installation & Ancillary',
    seoTitle: 'New Roofs London | New Roof Installation Contractors',
    seoDescription:
      'Trusted New Roofs London specialists providing complete roof replacements in slate, clay tile, and flat roofing systems with 5.0-star customer satisfaction.',
    headline: 'New Roof Installations Built for Decades of Resilience',
    summary:
      'Complete replacement roofs in natural slate, clay, concrete tile, or flat membranes tailored to your property.',
    description:
      'When repairs are no longer economical, a full new roof transforms both weather security and property value. We strip weathered coverings back to sound rafters, renew felt and battens, upgrade ventilation, and install a precision-finished new roof backed by 15+ years of London roofing expertise.',
    benefits: [
      'Transparent written quotations detailing materials, labour, and timescales',
      'Upgraded insulation and modern breathable membranes to prevent condensation',
      'New lead flashings, dry-fix or mortar ridges, and aligned eaves courses',
      'Rated 5.0 stars across 102 reviews for professional new roof installations',
    ],
    applications: 'Full domestic roof replacements, London terraced homes, semi-detached properties, and estates.',
    image: HERO_IMAGE,
    imageAlt: 'New Welsh slate roof installed on a multi-gabled London residence',
    diagramType: 'slate',
  },
  {
    id: 'roof-repairs',
    index: '05',
    slug: 'roof-repairs',
    route: '/roof-repairs',
    title: 'Roof Repairs',
    category: 'Repairs & Maintenance',
    seoTitle: 'Roof Repairs London | 24-Hour Emergency & General Roof Repair',
    seoDescription:
      'Fast, dependable Roof Repairs London. Slipped tiles, roof leaks, ridge mortar repairs, valley leaks, and 24-hour emergency response across London.',
    headline: 'Fast, Lasting Roof Repairs Across Every London Borough',
    summary:
      'Targeted diagnostics and permanent repairs for roof leaks, slipped slates, cracked tiles, and perished mortar.',
    description:
      'Even a small roof defect can lead to costly internal damp and timber decay if left untreated. Our London roof repair specialists trace the true source of water ingress—whether a slipped slate, split lead saddle, or weathered ridge—and execute durable repairs with matching materials.',
    benefits: [
      'Open 24 hours for urgent leak containment and temporary weatherproofing',
      'Exact material matching for slate, clay, interlocking tile, and flat roofs',
      'Root-cause moisture tracing rather than temporary patch sealants',
      'Clear photographic findings before and after repair completion',
    ],
    applications: 'Active roof leaks, slipped slates, cracked ridge joints, valley repairs, and chimney leaks.',
    image: LEADWORK_IMAGE,
    imageAlt: 'Precision roof and chimney flashing repair on a London slate roof',
    diagramType: 'repair',
  },
  {
    id: 'flat-roofs',
    index: '06',
    slug: 'flat-roofs',
    route: '/flat-roofing',
    title: 'Flat Roofs',
    category: 'Flat & Specialist',
    seoTitle: 'Flat Roofing London | Felt, Liquid Plastic & Mastic Asphalt',
    seoDescription:
      'Expert Flat Roofing London for extensions, dormers, balconies, and commercial roofs. Three-layer felt, liquid waterproofing, and mastic asphalt specialists.',
    headline: 'Seamless Flat Roofing Systems for London Extensions & Terraces',
    summary:
      'High-performance flat roof systems engineered to eliminate ponding, thermal cracking, and perimeter leaks.',
    description:
      'Flat roofs on London rear extensions, dormer tops, mansard crowns, and roof terraces require engineered falls and continuous waterproofing. We specify and install three-layer torch-on felt, cold-applied liquid plastic, and traditional mastic asphalt systems suited to each structure.',
    benefits: [
      'Correct tapered insulation and fall design to prevent standing rainwater',
      'Seamless perimeter upstands, drip edges, and skylight flashing integration',
      'Suitable for pedestrian roof terraces, balconies, dormers, and garages',
      'Full removal and renewal of weathered, blistered, or leaking flat coverings',
    ],
    applications: 'Mansard flat tops, townhouse rear extensions, roof terraces, dormers, and commercial roofs.',
    image: FLAT_ASPHALT_IMAGE,
    imageAlt: 'Modern London flat roof terrace finished in seamless dark mastic asphalt and lead upstands',
    diagramType: 'flat',
  },
  {
    id: 'flat-roof-installation',
    index: '07',
    slug: 'flat-roof-installation',
    route: '/services/flat-roof-installation',
    title: 'Flat Roof Installation',
    category: 'Flat & Specialist',
    seoTitle: 'Flat Roof Installation London | Warm & Cold Roof Construction',
    seoDescription:
      'Specialist Flat Roof Installation in London including structural decking, warm-roof insulation, vapour barriers, and multi-layer waterproof membranes.',
    headline: 'Precision Flat Roof Construction from Structural Deck to Cap Sheet',
    summary:
      'Complete warm and cold flat roof installations featuring vapour control, high-density insulation, and durable weathering layers.',
    description:
      'A reliable flat roof begins beneath the surface. Our flat roof installation service covers structural OSB/plywood decking renewal, vapour control layers, rigid PIR warm-roof insulation boards, and expert application of your chosen waterproofing system.',
    benefits: [
      'Full warm-roof thermal upgrades compliant with modern energy performance expectations',
      'Clean detailing around roof lanterns, soil pipes, and parapet wall cappings',
      'Choice of three-layer SBS felt, liquid polyurethane, or mastic asphalt finishes',
      'Thorough flood-check and perimeter seal verification prior to handover',
    ],
    applications: 'New rear extensions, loft dormer roofs, basement lightwell roofs, and commercial buildings.',
    image: FLAT_ASPHALT_IMAGE,
    imageAlt: 'Completed London flat roof installation with crisp perimeter detailing',
    diagramType: 'flat',
  },
  {
    id: 'gutter-repairs',
    index: '08',
    slug: 'gutter-repairs',
    route: '/gutter-repairs',
    title: 'Gutter Repairs',
    category: 'Repairs & Maintenance',
    seoTitle: 'Gutter Repairs London | Valley, Box & Cast-Iron Rainwater Systems',
    seoDescription:
      'Professional Gutter Repairs London for cast-iron, aluminium, uPVC, parapet, and lead-lined box gutters. Leak sealing, re-alignment, and full replacement.',
    headline: 'Rainwater & Gutter Systems Protecting London Masonry',
    summary:
      'Repair, realignment, cleaning, and replacement of cast-iron, deep-flow, parapet, and lead-lined box gutters.',
    description:
      'Overflowing or misaligned gutters saturate London brickwork and cause internal dampness. We repair leaking joints, re-grade sagging gutter runs, clear blocked downpipes, reline timber box gutters, and install heritage cast-iron or high-capacity rainwater goods.',
    benefits: [
      'Precision re-falling to ensure rapid rainwater discharge during heavy London downpours',
      'Specialist repairs for Victorian parapet gutters, hopper heads, and valley outlets',
      'Replacement of corroded brackets, perished rubber unions, and cracked downpipes',
      'Clean fascia, soffit, and eaves inspection included with every gutter service',
    ],
    applications: 'Heritage cast-iron systems, hidden London parapet gutters, domestic eaves, and commercial outlets.',
    image: GUTTER_IMAGE,
    imageAlt: 'Heritage black rainwater guttering and downpipe installed beneath Welsh slate eaves',
    diagramType: 'gutter',
  },
  {
    id: 'roof-inspection',
    index: '09',
    slug: 'roof-inspection',
    route: '/services/roof-inspection',
    title: 'Roof Inspection',
    category: 'Repairs & Maintenance',
    seoTitle: 'Roof Inspection London | Comprehensive Diagnostic Roof Surveys',
    seoDescription:
      'Detailed Roof Inspection surveys across London for homeowners, landlords, and pre-purchase buyers. Photographic condition reports and repair estimates.',
    headline: 'Thorough Structural & Weatherproofing Roof Surveys',
    summary:
      'Detailed visual and moisture-pathway inspections covering tiles, leadwork, flashings, flat membranes, and gutters.',
    description:
      'Whether assessing a property prior to purchase or planning preventative maintenance, our structured roof inspections identify hidden vulnerabilities before they escalate. We examine coverings, chimney mortar, lead flashings, valley linings, roof space ventilation, and rainwater goods.',
    benefits: [
      'Clear photographic evidence of ridge, flashing, tile, and gutter condition',
      'Honest, itemised repair vs. replacement recommendations with no pressure',
      'Ideal for London property buyers, estate managers, and leaseholders',
      'Rapid scheduling across Central and Greater London postcodes',
    ],
    applications: 'Pre-purchase property checks, post-storm assessments, landlord portfolios, and annual maintenance.',
    image: null,
    imageAlt: 'Architectural roof inspection diagnostic diagram for pitched and flat roofs',
    diagramType: 'repair',
  },
  {
    id: 'storm-and-wind-damage-repairs',
    index: '10',
    slug: 'storm-and-wind-damage-repairs',
    route: '/services/storm-and-wind-damage-repairs',
    title: 'Storm and Wind Damage Repairs',
    category: 'Repairs & Maintenance',
    seoTitle: 'Emergency Roof Repairs London | 24-Hour Storm & Wind Damage',
    seoDescription:
      '24-hour Emergency Roof Repairs London for storm and wind damage. Immediate tarpaulin weatherproofing, fallen tile recovery, and structural roof restoration.',
    headline: '24-Hour Emergency Response for Storm & Gale Roof Damage',
    summary:
      'Rapid make-safe weatherproofing and permanent storm damage restoration available 24 hours across London.',
    description:
      'High winds and driving rain across London can dislodge ridge tiles, lift flat roof edges, or tear lead flashings loose without warning. Operating 24 hours a day, London Traditional Roofing mobilises rapidly to secure exposed roof structures and carry out permanent, like-for-like restoration.',
    benefits: [
      'Open 24 hours for urgent storm make-safe and temporary weather shielding',
      'Safe removal of loose or hazardous slates, chimney pots, and debris',
      'Detailed condition documentation suitable for property records',
      'Full permanent restoration of ridges, hips, verges, and flat membranes',
    ],
    applications: 'Urgent wind-lifted roofs, sudden ceiling leaks, fallen ridge tiles, and gale damage.',
    image: null,
    imageAlt: 'Storm and wind damage roof repair structural reinforcement diagram',
    diagramType: 'repair',
  },
  {
    id: 'three-layer-felt-roofs',
    index: '11',
    slug: 'three-layer-felt-roofs',
    route: '/services/three-layer-felt-roofs',
    title: 'Three Layer Felt Roofs',
    category: 'Flat & Specialist',
    seoTitle: 'Three Layer Felt Roofs London | High-Performance SBS Torch-On Felt',
    seoDescription:
      'High-tensile Three Layer Felt Roofs in London. Elastomeric SBS torch-on waterproofing systems with vapour barrier, underlay, and mineral cap sheet.',
    headline: 'Multi-Layer Elastomeric Felt Engineered for Longevity',
    summary:
      'Three distinct bonded layers—vapour barrier, reinforced underlay, and UV-resistant mineral cap sheet.',
    description:
      'Modern three-layer SBS elastomeric felt systems offer exceptional tensile strength and flexibility through London’s seasonal temperature swings. Installed over sound timber decking or rigid insulation, the three-stage build-up provides multi-barrier watertight security for flat extensions, garages, and dormers.',
    benefits: [
      'Three independent waterproofing plies for superior puncture and tear resistance',
      'Flexible SBS bitumen compound resists thermal splitting in winter frosts',
      'Mineral-granule cap sheet shields against UV degradation and solar heat',
      'Clean welded lap joints around skylights, outlets, and brickwork upstands',
    ],
    applications: 'Residential extensions, dormer roofs, garage roofs, and commercial flat decks.',
    image: null,
    imageAlt: 'Cross-section diagram of Three Layer Felt Roofing build-up',
    diagramType: 'flat',
  },
  {
    id: 'liquid-plastic-roofs',
    index: '12',
    slug: 'liquid-plastic-roofs',
    route: '/services/liquid-plastic-roofs',
    title: 'Liquid Plastic Roofs',
    category: 'Flat & Specialist',
    seoTitle: 'Liquid Plastic Roofs London | Seamless Cold-Applied Waterproofing',
    seoDescription:
      'Seamless Liquid Plastic Roofs in London. Cold-applied polyurethane and PMMA waterproofing ideal for complex roof details, balconies, and refurbishment overlays.',
    headline: 'Seamless, Cold-Applied Waterproofing for Complex Roof Geometry',
    summary:
      'Monolithic liquid-applied membranes ideal for intricate pipe penetrations, balconies, and flame-free London sites.',
    description:
      'Liquid plastic roofing creates a continuous, joint-free elastomeric membrane without hot works or open flames—making it ideal for occupied London townhouses, tight courtyard roofs, and complex architectural details with multiple outlets or HVAC plant.',
    benefits: [
      '100% flame-free cold application suitable for sensitive or occupied buildings',
      'Completely seamless finish eliminates vulnerable lap joints and seams',
      'Bonds cleanly to concrete, asphalt, metal gutters, and existing substrates',
      'UV-stable, root-resistant, and rapid-curing to minimise disruption',
    ],
    applications: 'Balconies, complex parapet gutters, commercial plant decks, and heritage overlay waterproofing.',
    image: null,
    imageAlt: 'Cross-section diagram of seamless liquid plastic roofing waterproofing',
    diagramType: 'flat',
  },
  {
    id: 'mastic-asphalt-roofing',
    index: '13',
    slug: 'mastic-asphalt-roofing',
    route: '/services/mastic-asphalt-roofing',
    title: 'Mastic Asphalt Roofing',
    category: 'Flat & Specialist',
    seoTitle: 'Mastic Asphalt Roofing London | Traditional Asphalt Roof Specialists',
    seoDescription:
      'Specialist Mastic Asphalt Roofing London. Multi-coat hand-trowelled waterproof asphalt for period terraces, mansard tops, balconies, and heritage roofs.',
    headline: 'Traditional Multi-Coat Mastic Asphalt Crafted by Hand',
    summary:
      'Dense, void-free, hand-floated mastic asphalt for London roof terraces, mansard crowns, and listed-style properties.',
    description:
      'Mastic asphalt has protected London’s finest period terraces, mansards, and commercial roofs for generations. Hand-trowelled in two or three continuous coats over isolating sheathing felt, it forms a completely impervious, seamless, and non-combustible waterproof surface capable of carrying heavy foot traffic or paving.',
    benefits: [
      'Seamless monolithic surface with zero joints to lift or peel',
      'Exceptional resistance to heavy pedestrian foot traffic and terrace furniture',
      'Seamless hand-formed skirting fillets, internal angles, and rainwater outlets',
      'Traditional aesthetic and performance suited to Prime Central London properties',
    ],
    applications: 'Knightsbridge & Kensington roof terraces, mansard flat roofs, balconies, and heritage walkways.',
    image: FLAT_ASPHALT_IMAGE,
    imageAlt: 'Mastic Asphalt Roofing finish on a Prime Central London roof terrace',
    diagramType: 'flat',
  },
  {
    id: 'mastic-asphalt-flooring',
    index: '14',
    slug: 'mastic-asphalt-flooring',
    route: '/services/mastic-asphalt-flooring',
    title: 'Mastic Asphalt Flooring',
    category: 'Flat & Specialist',
    seoTitle: 'Mastic Asphalt Flooring London | Waterproof Structural Paving & Basements',
    seoDescription:
      'Mastic Asphalt Flooring in London for basements, courtyards, steps, tanking protection, and heavy-duty commercial or residential subfloors.',
    headline: 'Hard-Wearing, Moisture-Proof Asphalt Flooring & Sub-Bases',
    summary:
      'Seamless waterproof flooring and structural underlayment for London basements, lightwells, steps, and commercial bays.',
    description:
      'Beyond rooftops, mastic asphalt provides an unrivalled damp-proof, load-bearing floor finish for London lower-ground basements, courtyard walkways, entrance steps, and commercial service areas. Hand-laid to crisp tolerances, it acts simultaneously as a vapour-tight barrier and durable wearing surface.',
    benefits: [
      'Completely dust-free, waterproof, and resistant to ground moisture ingress',
      'Rapid setting allows swift foot traffic and follow-on flooring installation',
      'Ideal underlayment beneath stone, timber, or tiled basement finishes',
      'Crack-bridging durability across steps, vaults, and courtyard thresholds',
    ],
    applications: 'London basement conversions, external steps, vaults, lightwells, and commercial walkways.',
    image: null,
    imageAlt: 'Architectural detail diagram of Mastic Asphalt Flooring build-up',
    diagramType: 'flat',
  },
  {
    id: 'lead-flashings',
    index: '15',
    slug: 'lead-flashings',
    route: '/services/lead-flashings',
    title: 'Lead Flashings',
    category: 'Traditional & Pitched',
    seoTitle: 'Lead Flashing London | Bespoke Chimney, Valley & Dormer Leadwork',
    seoDescription:
      'Specialist Lead Flashing London contractors. Hand-bossed Code 4, 5, and 6 milled lead chimney flashings, step flashings, aprons, valleys, and box gutters.',
    headline: 'Precision Milled Leadwork Protecting Every Vulnerable Junction',
    summary:
      'Code-specified milled lead flashings, stepped chimney aprons, back gutters, valley linings, and lead-clad dormers.',
    description:
      'Every roof junction—around brick chimneys, parapet walls, dormer cheeks, and pitched valleys—relies on skilled leadwork to stay watertight. Our craftsmen dress Code 4, 5, and 6 British milled lead with traditional expansion joints, lead-welded corners, and patination oil finish.',
    benefits: [
      'Strict allowance for thermal expansion and contraction to prevent splitting',
      'Neatly chased stepped mortar joints and lead wedge fixing into brickwork',
      'Custom lead-welded chimney back gutters, saddles, and dormer cheeks',
      'Treated with patination oil to prevent unsightly rainwater carbonate staining',
    ],
    applications: 'Brick chimney stacks, dormer windows, party-wall parapets, valleys, and bay roofs.',
    image: LEADWORK_IMAGE,
    imageAlt: 'Bespoke hand-dressed stepped lead chimney flashing and box gutter on a London slate roof',
    diagramType: 'lead',
  },
  {
    id: 'roofing-maintenance-and-servicing',
    index: '16',
    slug: 'roofing-maintenance-and-servicing',
    route: '/services/roofing-maintenance-and-servicing',
    title: 'Roofing Maintenance and Servicing',
    category: 'Repairs & Maintenance',
    seoTitle: 'Roofing Maintenance & Servicing London | Preventative Roof Care',
    seoDescription:
      'Scheduled Roofing Maintenance and Servicing in London for homeowners, managing agents, and commercial buildings. Prevent leaks and extend roof lifespan.',
    headline: 'Proactive Roof Servicing That Prevents Costly Water Damage',
    summary:
      'Scheduled seasonal inspections, moss and debris clearance, mortar pointing checks, and minor preventative repairs.',
    description:
      'London’s plane trees, winter frosts, and heavy autumn rain place constant strain on gutters, valleys, and mortar joints. Our planned maintenance programmes keep residential and commercial roofs clear, sound, and compliant—extending material service life by years.',
    benefits: [
      'Clearance of leaves, moss, and silt from valleys, box gutters, and outlets',
      'Early replacement of cracked slates, slipped tiles, and weathered seals',
      'Routine inspection of chimney flaunching, lead joints, and flat roof seams',
      'Tailored annual or bi-annual schedules for London managing agents and owners',
    ],
    applications: 'Mansion blocks, commercial premises, private townhouses, and residential estates.',
    image: GUTTER_IMAGE,
    imageAlt: 'Cleanly maintained London roof eaves, Welsh slate, and rainwater guttering',
    diagramType: 'gutter',
  },
  {
    id: 'new-build-roofing',
    index: '17',
    slug: 'new-build-roofing',
    route: '/services/new-build-roofing',
    title: 'New Build Roofing',
    category: 'Installation & Ancillary',
    seoTitle: 'New Build Roofing London | Contractors for New Developments',
    seoDescription:
      'Reliable New Build Roofing contractors in London partnering with architects, developers, and self-builders on slate, clay, and flat roof packages.',
    headline: 'Dependable New Build Roofing Packages for London Developments',
    summary:
      'Turnkey pitched and flat roofing packages executed alongside London architects, builders, and developers.',
    description:
      'We work closely with main contractors, property developers, and self-builders across London to deliver complete new build roofing packages on time. From architectural slate pitches and lead dormers to warm-deck flat terraces, every detail is built strictly to specification.',
    benefits: [
      'Coordinated site scheduling aligned with scaffold and first-fix build stages',
      'Full pitched slate, clay tile, zinc/lead trim, and flat membrane capability',
      'Clean workmanship meeting architectural drawings and building tolerances',
      'Consistent communication from tender quotation through final sign-off',
    ],
    applications: 'New luxury residences, infill townhouses, multi-unit residential developments, and extensions.',
    image: RESTORATION_IMAGE,
    imageAlt: 'Architectural new build and restored multi-pitch London slate roof at sunrise',
    diagramType: 'slate',
  },
  {
    id: 'solar-panel-installation',
    index: '18',
    slug: 'solar-panel-installation',
    route: '/services/solar-panel-installation',
    title: 'Solar Panel Installation',
    category: 'Installation & Ancillary',
    seoTitle: 'Solar Panel Roof Installation London | Integrated Slate & Tile Solar',
    seoDescription:
      'Roof-first Solar Panel Installation in London. Weather-tight flush and in-roof solar mounting fitted by experienced roofers without compromising slate or tile.',
    headline: 'Roof-First Solar Mounting Without Compromising Weather Integrity',
    summary:
      'Low-profile, flush-integrated and slate-safe solar panel mounting engineered by qualified roofing specialists.',
    description:
      'Many roof leaks occur when solar brackets are fitted without proper slate or flashing knowledge. As experienced London roofers, we install sleek all-black solar arrays using proper lead or EPDM weatherproof flashing trays—keeping your natural slate, clay, or flat roof completely watertight.',
    benefits: [
      'Proper slate-hook, tile-flashing, and ballast mounting that preserves roof warranties',
      'Flush in-roof and low-profile black array options suited to London architecture',
      'Ideal when combined with a new roof installation or roof refurbishment',
      'Weather-sealed cable entry points and structural rafter load checks',
    ],
    applications: 'London townhouses, new roof installations, residential pitched roofs, and flat commercial roofs.',
    image: RESTORATION_IMAGE,
    imageAlt: 'Discreet flush-mounted black solar panels integrated cleanly into a London natural slate roof',
    diagramType: 'solar',
  },
  {
    id: 'waste-removal',
    index: '19',
    slug: 'waste-removal',
    route: '/services/waste-removal',
    title: 'Waste Removal',
    category: 'Installation & Ancillary',
    seoTitle: 'Roofing Waste Removal London | Clean Site Clearance & Disposal',
    seoDescription:
      'Dedicated roofing Waste Removal in London. Responsible stripping, safe rubble lowering, and spotless site clearance for residential and commercial roof works.',
    headline: 'Disciplined Site Clearance & Responsible Roofing Waste Removal',
    summary:
      'Safe removal and disposal of stripped slate, broken tiles, old felt, timber battens, and masonry debris.',
    description:
      'Roofing works on London streets demand strict kerbside discipline and spotless clean-up. Our teams manage controlled stripping, dust-minimised debris chute or bagged removal, and full post-project sweep-downs so pavements, gardens, and gutters are left immaculate.',
    benefits: [
      'Clean, respectful management of tight London terraced streets and mews access',
      'Controlled lowering and prompt clearance of stripped felt, tiles, and timber',
      'Responsible sorting and disposal of recyclable slate, brick, and metal scrap',
      'Thorough magnetic nail sweep and gutter check upon completion',
    ],
    applications: 'Full roof strip-outs, storm debris clearance, extension demolitions, and site handovers.',
    image: null,
    imageAlt: 'Clean roofing waste management and site clearance process diagram',
    diagramType: 'gutter',
  },
];

export function getServiceBySlugOrRoute(path: string): RoofingService | undefined {
  return ROOFING_SERVICES.find((s) => s.route === path || s.slug === path);
}

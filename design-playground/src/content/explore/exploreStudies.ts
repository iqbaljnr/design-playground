import imgChairAesthetic from '../../assets/chair_aesthetic.png';
import imgChairDesign from '../../assets/chair_design.png';
import imgBg1 from '../../assets/figma_assets/backgrounnd/1.jpeg';
import imgBg2 from '../../assets/figma_assets/backgrounnd/2.jpeg';
import imgBg3 from '../../assets/figma_assets/backgrounnd/3.jpeg';
import imgEx1 from '../../assets/figma_assets/examples/1.jpeg';
import imgEx2 from '../../assets/figma_assets/examples/2.png';
import imgSlideAura from '../../assets/3.png';
import imgPaletteUrban from '../../assets/figma_assets/color_palette/Urban Sands.png';
import imgPaletteRetro from '../../assets/figma_assets/color_palette/Retro TV.png';
import imgPaletteIndustrial from '../../assets/figma_assets/color_palette/Industrial.png';
import imgPaletteCosy from '../../assets/figma_assets/color_palette/Cosy.png';

export type ExploreCategory =
  | 'all'
  | 'poster-editorial'
  | 'typography'
  | 'color'
  | 'layout'
  | 'ui-reference'
  | 'experiment';

export type PlaygroundToolId = 'typography' | 'color' | 'composition' | 'grid';

export interface ExploreColorSwatch {
  hex: string;
  name: string;
  role: string;
  sharePercent: number;
}

export interface ExploreHierarchyZone {
  order: string;
  label: string;
  topPercent: number;
  leftPercent: number;
  widthPercent: number;
  heightPercent: number;
}

export interface ExploreStudy {
  id: string;
  index: string;
  category: Exclude<ExploreCategory, 'all'>;
  categoryLabel: string;
  tags: string[];
  title: string;
  subtitle: string;
  curiosityHook: string;
  aspectClass: string;
  visualKind: 'image' | 'swiss-poster' | 'type-specimen' | 'color-ratio' | 'asymmetric-spread' | 'spectral-grid';
  imageSrc?: string;
  imageAlt?: string;
  gridSpec: {
    columns: number;
    gutterPx: number;
    marginPx: number;
    rhythm: string;
    summary: string;
  };
  typographySpec: {
    displayFont: string;
    bodyFont: string;
    scaleRatio: string;
    summary: string;
  };
  hierarchySpec: {
    scanPattern: string;
    sequence: [string, string, string];
    zones: ExploreHierarchyZone[];
  };
  colorSpec: {
    rule: string;
    contrastNote: string;
    swatches: ExploreColorSwatch[];
  };
  compositionSpec: {
    balance: string;
    whitespaceRatio: string;
    summary: string;
  };
  relatedPrinciples: string[];
  relatedModuleRoute?: {
    label: string;
    to: string;
  };
  playgroundTarget: {
    tool: PlaygroundToolId;
    ctaLabel: string;
    promptHint: string;
  };
}

export const EXPLORE_CATEGORIES: Array<{
  id: ExploreCategory;
  label: string;
}> = [
  { id: 'all', label: 'All Studies' },
  { id: 'poster-editorial', label: 'Poster & Editorial' },
  { id: 'typography', label: 'Typography' },
  { id: 'color', label: 'Color Studies' },
  { id: 'layout', label: 'Layout & Grid' },
  { id: 'ui-reference', label: 'UI References' },
  { id: 'experiment', label: 'Creative Experiments' },
];

export const EXPLORE_STUDIES: ExploreStudy[] = [
  {
    id: 'swiss-frequency-poster',
    index: '01',
    category: 'poster-editorial',
    categoryLabel: 'Poster & Editorial',
    tags: ['Design Breakdown', 'Swiss Grid'],
    title: 'Creative Frequency A3 Poster',
    subtitle: 'High-tension Swiss editorial poster built on a strict 12-column grid.',
    curiosityHook:
      'Why does a single bold circle and off-center headline feel effortlessly balanced even with 45% empty space?',
    aspectClass: 'aspect-[3/5]',
    visualKind: 'swiss-poster',
    gridSpec: {
      columns: 12,
      gutterPx: 16,
      marginPx: 32,
      rhythm: '8pt baseline',
      summary:
        'Anchored to a 12-column Swiss poster grid; the headline spans columns 1–8 while event metadata locks tightly to columns 9–12.',
    },
    typographySpec: {
      displayFont: 'Poppins Bold (-0.04em)',
      bodyFont: 'ui-monospace (11px)',
      scaleRatio: '4.5 : 1 jump',
      summary:
        'Extreme size contrast between display headline and micro monospace details eliminates ambiguity about what to read first.',
    },
    hierarchySpec: {
      scanPattern: 'Diagonal Anchor (Top-Left → Center Circle → Bottom Metadata)',
      sequence: [
        'Primary: Massive two-line event title ("CREATIVE FREQUENCY")',
        'Secondary: High-contrast Royal Violet geometric focal disc',
        'Tertiary: Schedule & location coordinates aligned to right rail',
      ],
      zones: [
        { order: '1', label: 'Display Title', topPercent: 10, leftPercent: 8, widthPercent: 72, heightPercent: 24 },
        { order: '2', label: 'Focal Mass', topPercent: 40, leftPercent: 32, widthPercent: 46, heightPercent: 34 },
        { order: '3', label: 'Metadata Rail', topPercent: 78, leftPercent: 8, widthPercent: 84, heightPercent: 14 },
      ],
    },
    colorSpec: {
      rule: '60-30-10 Editorial Contrast',
      contrastNote: '#0A0A0A on #EDEEF0 delivers ~17.5:1 AAA readability.',
      swatches: [
        { hex: '#EDEEF0', name: 'Porcelain Ground', role: '60% Canvas', sharePercent: 60 },
        { hex: '#0A0A0A', name: 'Obsidian Ink', role: '30% Structure', sharePercent: 30 },
        { hex: '#684AFF', name: 'Royal Violet', role: '10% Focal', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Asymmetric tension',
      whitespaceRatio: '~45% active negative space',
      summary:
        'Generous negative space isolates the geometric circle so the eye rests before scanning the bottom footer band.',
    },
    relatedPrinciples: ['Swiss Modular Grid', 'Scale Contrast', 'Active Whitespace'],
    relatedModuleRoute: { label: 'Read M05: Layout & Composition', to: '/learn/chapter-05' },
    playgroundTarget: {
      tool: 'grid',
      ctaLabel: 'Test 12-Col Grid in Playground',
      promptHint: 'Adjust columns to 12 and gutter to 16px to recreate this poster skeleton.',
    },
  },
  {
    id: 'chair-form-silhouette',
    index: '02',
    category: 'poster-editorial',
    categoryLabel: 'Poster & Editorial',
    tags: ['Visual Inspiration', 'Focal Framing'],
    title: 'Architectural Chair Editorial',
    subtitle: 'Allowing serif display type to frame a sculptural product silhouette.',
    curiosityHook:
      'Notice how placing the product slightly overlapping the giant serif title creates instant magazine depth.',
    aspectClass: 'aspect-[4/5]',
    visualKind: 'image',
    imageSrc: imgChairDesign,
    imageAlt: 'Architectural Chair Design editorial poster study',
    gridSpec: {
      columns: 6,
      gutterPx: 16,
      marginPx: 24,
      rhythm: 'Rule of thirds',
      summary:
        'Central vertical axis holds the chair silhouette while top horizontal band reserves space for the masthead serif.',
    },
    typographySpec: {
      displayFont: 'Instrument Serif',
      bodyFont: 'Montserrat Regular',
      scaleRatio: '3.2 : 1',
      summary:
        'High-contrast editorial serif echoes the organic curvature of the wooden armrests while clean sans captions stay quiet.',
    },
    hierarchySpec: {
      scanPattern: 'Top Masthead → Central Object → Lower Caption',
      sequence: [
        'Primary: Sculptural chair silhouette occupying central 60%',
        'Secondary: Oversized serif header partially tucked behind',
        'Tertiary: Minimalist product caption & issue tag at bottom',
      ],
      zones: [
        { order: '1', label: 'Object Silhouette', topPercent: 34, leftPercent: 20, widthPercent: 60, heightPercent: 48 },
        { order: '2', label: 'Layered Masthead', topPercent: 8, leftPercent: 10, widthPercent: 80, heightPercent: 22 },
        { order: '3', label: 'Footer Spec', topPercent: 85, leftPercent: 12, widthPercent: 76, heightPercent: 10 },
      ],
    },
    colorSpec: {
      rule: 'Warm Monochromatic + Earth',
      contrastNote: 'Warm timber browns contrast against creamy studio stone.',
      swatches: [
        { hex: '#EAE5DF', name: 'Warm Studio Stone', role: '65% Background', sharePercent: 65 },
        { hex: '#3D271E', name: 'Walnut Timber', role: '25% Subject', sharePercent: 25 },
        { hex: '#8A5A44', name: 'Warm Umber', role: '10% Highlights', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Centered layered depth',
      whitespaceRatio: '~35% clean air around silhouette',
      summary:
        'Layering the object in front of typography turns a flat 2D layout into a tactile 3D editorial cover.',
    },
    relatedPrinciples: ['Figure-Ground Layering', 'Serif-Object Harmony', 'Visual Framing'],
    relatedModuleRoute: { label: 'Read M01: Visual Thinking', to: '/learn/chapter-01' },
    playgroundTarget: {
      tool: 'composition',
      ctaLabel: 'Explore Balance in Playground',
      promptHint: 'Experiment with overlapping shapes and opacity layers in Composition Lab.',
    },
  },
  {
    id: 'stories-in-motion-type',
    index: '03',
    category: 'typography',
    categoryLabel: 'Typography',
    tags: ['Type Exploration', 'Modular Scale'],
    title: 'Stories in Motion — Type Specimen',
    subtitle: 'Pairing crisp display weight with tabular monospace metadata.',
    curiosityHook:
      'What makes 4 lines of tiny monospace text look intentional instead of cramped?',
    aspectClass: 'aspect-[9/14]',
    visualKind: 'type-specimen',
    gridSpec: {
      columns: 4,
      gutterPx: 12,
      marginPx: 24,
      rhythm: '8pt vertical cadence',
      summary:
        'Single-column reading measure capped under 45 characters with a 1px left rule anchoring the spec block.',
    },
    typographySpec: {
      displayFont: 'Poppins Black (Tight -0.03em)',
      bodyFont: 'ui-monospace (11px / 145%)',
      scaleRatio: '1.250 Major Third',
      summary:
        'Tight tracking on large display headings paired with generous line-height (145%) on small monospace lines creates clarity.',
    },
    hierarchySpec: {
      scanPattern: 'Vertical Cascade (Top Tag → Display Hook → Monospace Specs)',
      sequence: [
        'Primary: Bold "Stories in Motion." display headline',
        'Secondary: Left-bordered monospace specification column',
        'Tertiary: Violet pill badge & modular scale progress ticks',
      ],
      zones: [
        { order: '1', label: 'Display Statement', topPercent: 24, leftPercent: 10, widthPercent: 78, heightPercent: 22 },
        { order: '2', label: 'Spec Indentation', topPercent: 49, leftPercent: 12, widthPercent: 72, heightPercent: 22 },
        { order: '3', label: 'Category Pill', topPercent: 8, leftPercent: 10, widthPercent: 80, heightPercent: 10 },
      ],
    },
    colorSpec: {
      rule: 'Clean Paper White + Single Violet Accent',
      contrastNote: 'High-contrast #0A0A0A text on #FFFFFF card (>18:1 AAA).',
      swatches: [
        { hex: '#FFFFFF', name: 'Gallery White', role: '75% Surface', sharePercent: 75 },
        { hex: '#0A0A0A', name: 'Primary Ink', role: '18% Type', sharePercent: 18 },
        { hex: '#684AFF', name: 'Royal Violet', role: '7% Accent Pill', sharePercent: 7 },
      ],
    },
    compositionSpec: {
      balance: 'Left-aligned editorial rhythm',
      whitespaceRatio: '~42% open breathing space',
      summary:
        'Strict left alignment + a subtle 1px border rail guides the eye vertically without decorative clutter.',
    },
    relatedPrinciples: ['Modular Type Scale', 'Line-Height & Tracking', 'Measure Control'],
    relatedModuleRoute: { label: 'Read M04: Type & Color', to: '/learn/chapter-04' },
    playgroundTarget: {
      tool: 'typography',
      ctaLabel: 'Test Type Scale in Playground',
      promptHint: 'Try pairing Display Poppins/Montserrat with tight tracking and 1.45 line height.',
    },
  },
  {
    id: 'amber-contrast-60-30-10',
    index: '04',
    category: 'color',
    categoryLabel: 'Color Studies',
    tags: ['Color Study', 'WCAG 4.5:1'],
    title: '60-30-10 Accessible Contrast Ratio',
    subtitle: 'Proving bold saturated grounds can still pass WCAG AA legibility.',
    curiosityHook:
      'Most saturated orange/amber cards fail readability—how does shifting luminance to #C26707 fix it?',
    aspectClass: 'aspect-square',
    visualKind: 'color-ratio',
    gridSpec: {
      columns: 4,
      gutterPx: 12,
      marginPx: 20,
      rhythm: '8pt padding',
      summary:
        'Centered circular focal dial flanked by symmetrical header pills and grounded footer rule.',
    },
    typographySpec: {
      displayFont: 'Montserrat ExtraBold',
      bodyFont: 'ui-monospace',
      scaleRatio: '2.2 : 1',
      summary:
        'High-weight white typography prevents thin strokes from bleeding against warm saturated amber.',
    },
    hierarchySpec: {
      scanPattern: 'Center-Out Radial Focus',
      sequence: [
        'Primary: Central "4.5:1" contrast dial ring',
        'Secondary: "Hue & Contrast" footer title',
        'Tertiary: Top metadata ("03 · Ratio" & "60-30-10" pill)',
      ],
      zones: [
        { order: '1', label: 'Contrast Dial', topPercent: 32, leftPercent: 25, widthPercent: 50, heightPercent: 32 },
        { order: '2', label: 'Bottom Anchor', topPercent: 77, leftPercent: 10, widthPercent: 80, heightPercent: 15 },
        { order: '3', label: 'Top Badge', topPercent: 8, leftPercent: 10, widthPercent: 80, heightPercent: 10 },
      ],
    },
    colorSpec: {
      rule: 'Luminance-Calibrated Warm Accent',
      contrastNote: 'Darkened burnt amber (#C26707) maintains crisp legibility with #FFFFFF ink.',
      swatches: [
        { hex: '#C26707', name: 'Burnt Amber', role: '70% Card Ground', sharePercent: 70 },
        { hex: '#FFFFFF', name: 'Crisp White', role: '20% Typography', sharePercent: 20 },
        { hex: '#7A3E02', name: 'Deep Umber', role: '10% Dial Well', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Radial symmetry',
      whitespaceRatio: '~40% warm surface breathing room',
      summary:
        'A dark translucent disc behind "4.5:1" boosts local contrast right where the primary metric sits.',
    },
    relatedPrinciples: ['WCAG Contrast Math', '60-30-10 Rule', 'Weight Compensation'],
    relatedModuleRoute: { label: 'Module 04: Typography & Color', to: '/learn/chapter-04' },
    playgroundTarget: {
      tool: 'color',
      ctaLabel: 'Verify Contrast in Playground',
      promptHint: 'Enter #C26707 + #FFFFFF in Color Lab and adjust lightness to see live WCAG pass/fail.',
    },
  },
  {
    id: 'multi-screen-ui-filmstrip',
    index: '05',
    category: 'ui-reference',
    categoryLabel: 'UI References',
    tags: ['UI Breakdown', 'Dark Surface'],
    title: 'Dark Studio Bento & UI Architecture',
    subtitle: 'Framing complex interface mockups inside quiet obsidian surfaces.',
    curiosityHook:
      'Why do dark UI showcases feel calmer and sharper when borders stay under 15% opacity?',
    aspectClass: 'aspect-[4/3]',
    visualKind: 'image',
    imageSrc: imgEx2,
    imageAlt: 'Dark UI bento and component filmstrip reference',
    gridSpec: {
      columns: 12,
      gutterPx: 16,
      marginPx: 24,
      rhythm: '8pt component spacing',
      summary:
        'Bento grid separates hero statement on the left from interactive inspector controls on the right.',
    },
    typographySpec: {
      displayFont: 'Plus Jakarta Sans Bold',
      bodyFont: 'Inter Regular',
      scaleRatio: '2.5 : 1',
      summary:
        'Short uppercase micro-labels paired with crisp geometric headings speed up UI scanning.',
    },
    hierarchySpec: {
      scanPattern: 'Z-Pattern Split (Left Statement → Right Control Panel)',
      sequence: [
        'Primary: Left editorial headline block',
        'Secondary: Right interactive bento panel cards',
        'Tertiary: Subtle hairline border framing and action badges',
      ],
      zones: [
        { order: '1', label: 'Hero Copy Zone', topPercent: 22, leftPercent: 6, widthPercent: 38, heightPercent: 54 },
        { order: '2', label: 'UI Component Stage', topPercent: 14, leftPercent: 48, widthPercent: 46, heightPercent: 72 },
        { order: '3', label: 'Outer Frame Rail', topPercent: 6, leftPercent: 4, widthPercent: 92, heightPercent: 10 },
      ],
    },
    colorSpec: {
      rule: 'Obsidian Elevation Ladder',
      contrastNote: 'Layering #0A0A0A → #14161A → #1E2128 creates depth without heavy shadows.',
      swatches: [
        { hex: '#0A0A0A', name: 'Deep Obsidian', role: '65% Base', sharePercent: 65 },
        { hex: '#181A20', name: 'Elevated Panel', role: '25% Surface', sharePercent: 25 },
        { hex: '#FFFFFF', name: 'Crisp UI Ink', role: '10% Labels', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Split editorial bento',
      whitespaceRatio: '~30% dark margin breathing room',
      summary:
        'Consistent 16px inner padding and hairline borders align disparate widgets into one unified system.',
    },
    relatedPrinciples: ['Surface Elevation', '8pt Auto Layout', 'Bento Hierarchy'],
    relatedModuleRoute: { label: 'Open Figma Workshop', to: '/figma' },
    playgroundTarget: {
      tool: 'grid',
      ctaLabel: 'Build UI Grid in Playground',
      promptHint: 'Configure 12 columns and 16px gutters to structure a split UI hero.',
    },
  },
  {
    id: 'urban-sands-palette-study',
    index: '06',
    category: 'color',
    categoryLabel: 'Color Studies',
    tags: ['Palette Study', 'Visual Inspiration'],
    title: 'Urban Sands — Atmospheric Harmony',
    subtitle: 'Translating architectural photography into restrained UI color roles.',
    curiosityHook:
      'Good palettes rarely use 5 bright colors—notice how 4 muted neutrals carry 1 warm accent.',
    aspectClass: 'aspect-[4/3]',
    visualKind: 'image',
    imageSrc: imgPaletteUrban,
    imageAlt: 'Urban Sands curated color palette study',
    gridSpec: {
      columns: 5,
      gutterPx: 8,
      marginPx: 16,
      rhythm: 'Equal swatch rhythm',
      summary:
        'Five proportional vertical bands display tonal progression from sunlit sand to deep architectural shadow.',
    },
    typographySpec: {
      displayFont: 'Montserrat SemiBold',
      bodyFont: 'ui-monospace',
      scaleRatio: '1.5 : 1',
      summary:
        'Monospace HEX codes sit cleanly in low-contrast corners so color bands dominate perception.',
    },
    hierarchySpec: {
      scanPattern: 'Horizontal Tonal Sweep (Light → Earth → Deep Ink)',
      sequence: [
        'Primary: Broad warm sand & taupe fields',
        'Secondary: Terracotta focal strip',
        'Tertiary: HEX token metadata',
      ],
      zones: [
        { order: '1', label: 'Neutral Anchors', topPercent: 12, leftPercent: 8, widthPercent: 52, heightPercent: 72 },
        { order: '2', label: 'Warm Accent Band', topPercent: 12, leftPercent: 62, widthPercent: 18, heightPercent: 72 },
        { order: '3', label: 'Deep Shadow', topPercent: 12, leftPercent: 82, widthPercent: 12, heightPercent: 72 },
      ],
    },
    colorSpec: {
      rule: 'Analogous Warm Neutrals',
      contrastNote: 'Pair lightest sand ground with deepest espresso shadow for effortless 10:1+ contrast.',
      swatches: [
        { hex: '#E6DFD5', name: 'Warm Sand', role: '60% Ground', sharePercent: 60 },
        { hex: '#262322', name: 'Basalt Charcoal', role: '30% Ink', sharePercent: 30 },
        { hex: '#C96E4B', name: 'Terracotta', role: '10% Accent', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Harmonic tonal gradient',
      whitespaceRatio: 'Full-bleed swatch comparison',
      summary:
        'Sampling real materials yields cohesive saturation levels that feel organic rather than synthetic.',
    },
    relatedPrinciples: ['Natural Saturation', 'Tonal Hierarchy', '60-30-10 Mapping'],
    relatedModuleRoute: { label: 'Read M04: Color Theory', to: '/learn/chapter-04' },
    playgroundTarget: {
      tool: 'color',
      ctaLabel: 'Test Palette in Playground',
      promptHint: 'Plug #E6DFD5, #262322, and #C96E4B into Color Lab to test contrast pairs.',
    },
  },
  {
    id: 'asymmetric-magazine-spread',
    index: '07',
    category: 'layout',
    categoryLabel: 'Layout & Grid',
    tags: ['Layout Composition', 'Swiss Editorial'],
    title: '68 / 32 Asymmetric Editorial Spread',
    subtitle: 'Breaking symmetry deliberately to create momentum across a canvas.',
    curiosityHook:
      'Why does offsetting content to 68% left feel more dynamic than centering everything at 50/50?',
    aspectClass: 'aspect-[4/3]',
    visualKind: 'asymmetric-spread',
    gridSpec: {
      columns: 12,
      gutterPx: 20,
      marginPx: 28,
      rhythm: '8pt / 24pt rails',
      summary:
        '8 columns hold the heavy headline and visual block; 4 columns carry quiet vertical annotations and whitespace.',
    },
    typographySpec: {
      displayFont: 'Instrument Serif',
      bodyFont: 'Plus Jakarta Sans',
      scaleRatio: '3.0 : 1',
      summary:
        'Editorial serif headline crosses the center fold intentionally while small sans copy stays confined to 4 columns.',
    },
    hierarchySpec: {
      scanPattern: 'Asymmetric L-Path',
      sequence: [
        'Primary: Giant serif statement spanning columns 1–8',
        'Secondary: Contrast dark visual block on lower-left',
        'Tertiary: Right-rail index notes & reading progress bar',
      ],
      zones: [
        { order: '1', label: 'Headline Span (8 Cols)', topPercent: 12, leftPercent: 7, widthPercent: 62, heightPercent: 28 },
        { order: '2', label: 'Anchor Block', topPercent: 46, leftPercent: 7, widthPercent: 52, heightPercent: 42 },
        { order: '3', label: 'Quiet Right Rail (4 Cols)', topPercent: 14, leftPercent: 72, widthPercent: 22, heightPercent: 74 },
      ],
    },
    colorSpec: {
      rule: 'Minimal Editorial Ink',
      contrastNote: 'Zero decorative color noise; violet reserved solely for reading marker.',
      swatches: [
        { hex: '#FFFFFF', name: 'Paper Stock', role: '65% Ground', sharePercent: 65 },
        { hex: '#0A0A0A', name: 'Editorial Ink', role: '30% Mass', sharePercent: 30 },
        { hex: '#684AFF', name: 'Index Marker', role: '5% Signal', sharePercent: 5 },
      ],
    },
    compositionSpec: {
      balance: 'Asymmetric counterbalance',
      whitespaceRatio: '~44% curated margin & rail air',
      summary:
        'A large light void on the upper-right balances a dense dark block on the lower-left.',
    },
    relatedPrinciples: ['Asymmetric Balance', 'Column Spanning', 'Active Counter-Space'],
    relatedModuleRoute: { label: 'Read M05: Layout & Composition', to: '/learn/chapter-05' },
    playgroundTarget: {
      tool: 'composition',
      ctaLabel: 'Practice Asymmetry in Playground',
      promptHint: 'Place one heavy shape off-center and balance it with two smaller elements.',
    },
  },
  {
    id: 'aura-spatial-card-ui',
    index: '08',
    category: 'ui-reference',
    categoryLabel: 'UI References',
    tags: ['Visual Inspiration', 'Depth Framing'],
    title: 'AURA 3D Spatial Card Framing',
    subtitle: 'Isolating a 3D character subject cleanly inside a light editorial card.',
    curiosityHook:
      'Notice how soft lighting and generous top/side margins make a 3D render feel calm rather than busy.',
    aspectClass: 'aspect-[3/4]',
    visualKind: 'image',
    imageSrc: imgSlideAura,
    imageAlt: 'AURA 3D character lifestyle card UI study',
    gridSpec: {
      columns: 4,
      gutterPx: 12,
      marginPx: 20,
      rhythm: '16px inner padding',
      summary:
        'Card border acts as a clean window framing the central 3D character without competing UI chrome.',
    },
    typographySpec: {
      displayFont: 'Poppins Bold',
      bodyFont: 'Montserrat Medium',
      scaleRatio: '2.0 : 1',
      summary:
        'Minimal typographic presence lets form, lighting, and posture communicate mood immediately.',
    },
    hierarchySpec: {
      scanPattern: 'Instant Center Lock',
      sequence: [
        'Primary: Central 3D figure silhouette',
        'Secondary: Subtle rim lighting & background gradient',
        'Tertiary: Edge card framing & micro-caption',
      ],
      zones: [
        { order: '1', label: 'Subject Focus', topPercent: 20, leftPercent: 18, widthPercent: 64, heightPercent: 60 },
        { order: '2', label: 'Ambient Frame', topPercent: 6, leftPercent: 6, widthPercent: 88, heightPercent: 88 },
        { order: '3', label: 'Base Anchor', topPercent: 82, leftPercent: 14, widthPercent: 72, heightPercent: 12 },
      ],
    },
    colorSpec: {
      rule: 'Neutral Stage + Focused Accent',
      contrastNote: 'Soft off-white backdrop preserves crisp silhouette edge separation.',
      swatches: [
        { hex: '#F5F5F4', name: 'Soft Alabaster', role: '65% Backdrop', sharePercent: 65 },
        { hex: '#1C1917', name: 'Charcoal Detail', role: '25% Contrast', sharePercent: 25 },
        { hex: '#684AFF', name: 'Studio Accent', role: '10% Highlight', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Centered focal isolation',
      whitespaceRatio: '~38% negative margin around subject',
      summary:
        'Ample padding inside rounded containers avoids the cramped "sticker" look common in beginner cards.',
    },
    relatedPrinciples: ['Container Padding', 'Figure-Ground Pop', 'Calm Framing'],
    relatedModuleRoute: { label: 'Read M02: Design Elements', to: '/learn/chapter-02' },
    playgroundTarget: {
      tool: 'composition',
      ctaLabel: 'Test Framing in Playground',
      promptHint: 'Adjust padding and shape scale in Composition Lab to give subjects room to breathe.',
    },
  },
  {
    id: 'liquid-chrome-monolith',
    index: '09',
    category: 'experiment',
    categoryLabel: 'Creative Experiments',
    tags: ['Creative Experiment', 'Texture vs Grid'],
    title: 'Liquid Chrome & Monolith Typography',
    subtitle: 'Combining organic 3D metallic forms with strict Swiss metadata.',
    curiosityHook:
      'How do you place sharp readable UI text over chaotic metallic reflections without muddiness?',
    aspectClass: 'aspect-[3/4]',
    visualKind: 'image',
    imageSrc: imgBg2,
    imageAlt: 'Liquid chrome abstract 3D sculpture experiment',
    gridSpec: {
      columns: 6,
      gutterPx: 12,
      marginPx: 20,
      rhythm: 'Edge-pinned corners',
      summary:
        'Metadata stays pinned to outer corners with solid scrim backing so the center sculpture stays unobstructed.',
    },
    typographySpec: {
      displayFont: 'Space Grotesk Bold',
      bodyFont: 'ui-monospace',
      scaleRatio: '1.8 : 1',
      summary:
        'Sharp geometric grotesk letterforms contrast vividly against liquid specular curves.',
    },
    hierarchySpec: {
      scanPattern: 'Center Sculpture → Corner Technical Marks',
      sequence: [
        'Primary: High-specular liquid chrome organic mass',
        'Secondary: Deep matte charcoal void',
        'Tertiary: Corner technical coordinates',
      ],
      zones: [
        { order: '1', label: 'Organic Specular Mass', topPercent: 20, leftPercent: 16, widthPercent: 68, heightPercent: 60 },
        { order: '2', label: 'Matte Void Ground', topPercent: 6, leftPercent: 6, widthPercent: 88, heightPercent: 88 },
        { order: '3', label: 'Corner Scrim Zone', topPercent: 80, leftPercent: 8, widthPercent: 84, heightPercent: 14 },
      ],
    },
    colorSpec: {
      rule: 'Achromatic Specular Range',
      contrastNote: 'Pure black-to-silver grayscale lets shape & light value do all the work.',
      swatches: [
        { hex: '#14161A', name: 'Graphite Void', role: '65% Ground', sharePercent: 65 },
        { hex: '#94A3B8', name: 'Brushed Chrome', role: '25% Midtones', sharePercent: 25 },
        { hex: '#F8FAFC', name: 'Specular Edge', role: '10% Rim Light', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Organic chaos vs. geometric frame',
      whitespaceRatio: '~40% dark negative field',
      summary:
        'Surrounding an expressive artwork with disciplined margins keeps experimental visuals feeling high-craft.',
    },
    relatedPrinciples: ['Contrast of Form', 'Scrim Protection', 'Achromatic Value'],
    relatedModuleRoute: { label: 'Read M03: Design Principles', to: '/learn/chapter-03' },
    playgroundTarget: {
      tool: 'typography',
      ctaLabel: 'Test Type Overlays in Playground',
      promptHint: 'Switch background tones and font weights in Typography Lab to test readability.',
    },
  },
  {
    id: 'spectral-8pt-cadence',
    index: '10',
    category: 'experiment',
    categoryLabel: 'Creative Experiments',
    tags: ['Creative Experiment', '8pt Cadence'],
    title: 'Spectral Cadence & 8pt Spatial Rhythm',
    subtitle: 'Using diagonal color bands to teach repeatable spacing intervals.',
    curiosityHook:
      'Every diagonal stripe has an identical 16px width—see how repetition alone turns color into rhythm.',
    aspectClass: 'aspect-[3/4]',
    visualKind: 'spectral-grid',
    gridSpec: {
      columns: 8,
      gutterPx: 8,
      marginPx: 16,
      rhythm: 'Strict 8pt / 16pt step',
      summary:
        'Consistent 8px spacing unit governs stripe thickness, corner badge inset, and footer scrim padding.',
    },
    typographySpec: {
      displayFont: 'Montserrat Bold',
      bodyFont: 'ui-monospace',
      scaleRatio: '1.6 : 1',
      summary:
        'Compact bottom scrim holds crisp white labels over bright spectral hues.',
    },
    hierarchySpec: {
      scanPattern: 'Diagonal Sweep → Bottom Anchor',
      sequence: [
        'Primary: Parallel diagonal color spectrum stripes',
        'Secondary: Dark backdrop contrast field',
        'Tertiary: Grounded bottom scrim title & 8pt badge',
      ],
      zones: [
        { order: '1', label: 'Rhythmic Spectrum', topPercent: 18, leftPercent: 16, widthPercent: 72, heightPercent: 56 },
        { order: '2', label: 'Bottom Scrim Bar', topPercent: 78, leftPercent: 4, widthPercent: 92, heightPercent: 18 },
        { order: '3', label: 'Index Tag', topPercent: 8, leftPercent: 8, widthPercent: 84, heightPercent: 10 },
      ],
    },
    colorSpec: {
      rule: 'Controlled Spectrum on Dark Void',
      contrastNote: 'Dark #18181B ground absorbs visual vibration from multi-hue stripes.',
      swatches: [
        { hex: '#18181B', name: 'Carbon Ground', role: '60% Void', sharePercent: 60 },
        { hex: '#10B981', name: 'Prism Emerald', role: '20% Rhythm', sharePercent: 20 },
        { hex: '#3B82F6', name: 'Prism Cobalt', role: '20% Rhythm', sharePercent: 20 },
      ],
    },
    compositionSpec: {
      balance: 'Diagonal kinetic rhythm',
      whitespaceRatio: '~35% dark framing field',
      summary:
        'Uniform spacing intervals create visual music—breaking even one stripe width immediately feels off.',
    },
    relatedPrinciples: ['8pt Spatial System', 'Repetition & Rhythm', 'Scrim Contrast'],
    relatedModuleRoute: { label: 'Module 05: Layout & Grid', to: '/learn/chapter-05' },
    playgroundTarget: {
      tool: 'grid',
      ctaLabel: 'Experiment with Spacing in Playground',
      promptHint: 'Adjust outer padding and gutter rhythm in multiples of 8px inside Grid Lab.',
    },
  },
  {
    id: 'retro-tv-color-mood',
    index: '11',
    category: 'layout',
    categoryLabel: 'Layout & Grid',
    tags: ['Color Study', 'UI Reference'],
    title: 'Retro TV — Nostalgic Contrast Study',
    subtitle: 'Pairing punchy mid-century hues inside structured card compartments.',
    curiosityHook:
      'How do playful retro colors stay crisp and modern instead of chaotic? Rigid grid borders.',
    aspectClass: 'aspect-[4/3]',
    visualKind: 'image',
    imageSrc: imgPaletteRetro,
    imageAlt: 'Retro TV palette & layout reference study',
    gridSpec: {
      columns: 4,
      gutterPx: 8,
      marginPx: 16,
      rhythm: 'Compartmentalized tiles',
      summary:
        'Clear rectangular dividers separate high-chroma hues so neighboring colors never bleed optically.',
    },
    typographySpec: {
      displayFont: 'Space Grotesk Bold',
      bodyFont: 'ui-monospace',
      scaleRatio: '1.75 : 1',
      summary:
        'Clean sans labels anchor playful tones with editorial discipline.',
    },
    hierarchySpec: {
      scanPattern: 'Modular Tile Sweep',
      sequence: [
        'Primary: Dominant warm/cool contrast blocks',
        'Secondary: Supporting mid-tone strips',
        'Tertiary: Hex & label annotations',
      ],
      zones: [
        { order: '1', label: 'Primary Hue Field', topPercent: 14, leftPercent: 8, widthPercent: 42, heightPercent: 72 },
        { order: '2', label: 'Secondary Tones', topPercent: 14, leftPercent: 52, widthPercent: 40, heightPercent: 72 },
        { order: '3', label: 'Reference Caption', topPercent: 88, leftPercent: 8, widthPercent: 84, heightPercent: 8 },
      ],
    },
    colorSpec: {
      rule: 'Triadic Retro Contrast',
      contrastNote: 'Separate saturated colors with neutral ink or crisp hairlines.',
      swatches: [
        { hex: '#EAE6DF', name: 'Vintage Cream', role: '50% Base', sharePercent: 50 },
        { hex: '#D94F30', name: 'Signal Vermilion', role: '25% Focal', sharePercent: 25 },
        { hex: '#1E3A5F', name: 'Broadcast Navy', role: '25% Anchor', sharePercent: 25 },
      ],
    },
    compositionSpec: {
      balance: 'Modular compartment balance',
      whitespaceRatio: '~25% outer margin',
      summary:
        'Strong structural containment allows bolder color personalities without sacrificing UI clarity.',
    },
    relatedPrinciples: ['Optical Color Separation', 'Modular Containment', 'Triadic Balance'],
    relatedModuleRoute: { label: 'Read M04: Color Harmony', to: '/learn/chapter-04' },
    playgroundTarget: {
      tool: 'color',
      ctaLabel: 'Mix Retro Contrast in Playground',
      promptHint: 'Test high-chroma accent + cream ground + navy ink inside Color Lab.',
    },
  },
  {
    id: 'sculptural-chair-lighting',
    index: '12',
    category: 'typography',
    categoryLabel: 'Typography',
    tags: ['Visual Inspiration', 'Editorial Balance'],
    title: 'Floral & Human Form — Expressive Art Direction',
    subtitle: 'Distinguishing expressive art direction from functional UI clarity.',
    curiosityHook:
      'When should a visual break the grid to evoke emotion, and when must UI stay predictable?',
    aspectClass: 'aspect-[4/5]',
    visualKind: 'image',
    imageSrc: imgEx1,
    imageAlt: 'Floral and expressive art direction poster reference',
    gridSpec: {
      columns: 6,
      gutterPx: 16,
      marginPx: 20,
      rhythm: 'Organic bleed',
      summary:
        'Full-bleed photography discards rigid internal boxes while keeping title alignment anchored cleanly.',
    },
    typographySpec: {
      displayFont: 'Instrument Serif Italic',
      bodyFont: 'Montserrat Regular',
      scaleRatio: '2.8 : 1',
      summary:
        'Expressive serif italics complement organic botanical and human silhouettes.',
    },
    hierarchySpec: {
      scanPattern: 'Focal Emotion → Edge Title',
      sequence: [
        'Primary: Central expressive photographic subject',
        'Secondary: Soft atmospheric lighting gradient',
        'Tertiary: Quiet editorial title overlay',
      ],
      zones: [
        { order: '1', label: 'Emotional Focal', topPercent: 18, leftPercent: 16, widthPercent: 68, heightPercent: 58 },
        { order: '2', label: 'Atmosphere', topPercent: 6, leftPercent: 6, widthPercent: 88, heightPercent: 88 },
        { order: '3', label: 'Editorial Mark', topPercent: 80, leftPercent: 10, widthPercent: 80, heightPercent: 14 },
      ],
    },
    colorSpec: {
      rule: 'Mood-First Tonal Contrast',
      contrastNote: 'Deep slate shadow grounds luminous highlights naturally.',
      swatches: [
        { hex: '#1E293B', name: 'Midnight Slate', role: '60% Shadow', sharePercent: 60 },
        { hex: '#CBD5E1', name: 'Soft Mist', role: '30% Midtone', sharePercent: 30 },
        { hex: '#F43F5E', name: 'Botanical Rose', role: '10% Emotion', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Organic focal weight',
      whitespaceRatio: '~30% dark atmospheric surround',
      summary:
        'Art direction prioritizes mood & feeling first; UI design adapts those emotions into navigable structure.',
    },
    relatedPrinciples: ['Art vs. Functional Design', 'Emotional Typography', 'Atmospheric Depth'],
    relatedModuleRoute: { label: 'Read M01: Design vs Art', to: '/learn/chapter-01' },
    playgroundTarget: {
      tool: 'typography',
      ctaLabel: 'Compare Expressive Fonts in Playground',
      promptHint: 'Switch between Instrument Serif and Space Grotesk in Typography Lab to feel the tone shift.',
    },
  },
  {
    id: 'emerald-chair-space-study',
    index: '13',
    category: 'layout',
    categoryLabel: 'Layout & Grid',
    tags: ['Negative Space', 'Product Framing'],
    title: 'Minimalist Chair & Quiet Space',
    subtitle: 'Letting calm studio surroundings frame a physical object.',
    curiosityHook:
      'Notice how leaving over half the frame empty gives the curved silhouette immediate sculptural authority.',
    aspectClass: 'aspect-[2/3]',
    visualKind: 'image',
    imageSrc: imgChairAesthetic,
    imageAlt: 'Minimalist sculptural chair in calm negative space',
    gridSpec: {
      columns: 6,
      gutterPx: 16,
      marginPx: 24,
      rhythm: 'Rule of thirds',
      summary: 'Subject sits slightly offset to the lower two-thirds while upper space rests uninterrupted.',
    },
    typographySpec: {
      displayFont: 'Poppins Bold',
      bodyFont: 'Plus Jakarta Sans',
      scaleRatio: '2.2 : 1',
      summary: 'Minimal overlay captioning preserves the quiet calm of the frame.',
    },
    hierarchySpec: {
      scanPattern: 'Center-Lower Subject Lock',
      sequence: [
        'Primary: Curved wooden & cushion silhouette',
        'Secondary: Soft floor shadow grounding weight',
        'Tertiary: Clean corner studio background',
      ],
      zones: [
        { order: '1', label: 'Sculptural Subject', topPercent: 26, leftPercent: 18, widthPercent: 64, heightPercent: 56 },
        { order: '2', label: 'Negative Air', topPercent: 6, leftPercent: 8, widthPercent: 84, heightPercent: 22 },
        { order: '3', label: 'Ground Contact', topPercent: 80, leftPercent: 16, widthPercent: 68, heightPercent: 14 },
      ],
    },
    colorSpec: {
      rule: 'Quiet Neutral + Timber Contrast',
      contrastNote: 'Soft off-white stone lifts dark walnut contours cleanly.',
      swatches: [
        { hex: '#E8E6E1', name: 'Gallery Stone', role: '65% Ground', sharePercent: 65 },
        { hex: '#3A2820', name: 'Walnut Frame', role: '25% Form', sharePercent: 25 },
        { hex: '#9CA3AF', name: 'Soft Shadow', role: '10% Depth', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Asymmetric breathing room',
      whitespaceRatio: '~52% open field',
      summary: 'Generous air around the subject communicates calm craftsmanship.',
    },
    relatedPrinciples: ['Active Negative Space', 'Rule of Thirds', 'Quiet Ground'],
    relatedModuleRoute: { label: 'Read M02: Design Elements', to: '/learn/chapter-02' },
    playgroundTarget: {
      tool: 'composition',
      ctaLabel: 'Test Negative Space in Playground',
      promptHint: 'Scale down one object in Composition Lab and leave 50% open canvas around it.',
    },
  },
  {
    id: 'industrial-steel-palette',
    index: '14',
    category: 'color',
    categoryLabel: 'Color Studies',
    tags: ['Palette Study', 'Cool Neutrals'],
    title: 'Industrial Steel — Cool Precision',
    subtitle: 'Using cool slate and steel grays for technical UI credibility.',
    curiosityHook:
      'Why do developer and industrial interfaces rely on cool blue-grays instead of pure neutral gray?',
    aspectClass: 'aspect-square',
    visualKind: 'image',
    imageSrc: imgPaletteIndustrial,
    imageAlt: 'Industrial steel cool neutral color palette study',
    gridSpec: {
      columns: 5,
      gutterPx: 8,
      marginPx: 16,
      rhythm: 'Swatch strip',
      summary: 'Equal vertical color strips clarify tonal steps from pale mist to gunmetal.',
    },
    typographySpec: {
      displayFont: 'Montserrat SemiBold',
      bodyFont: 'ui-monospace',
      scaleRatio: '1.6 : 1',
      summary: 'Monospace HEX codes match the technical industrial aesthetic.',
    },
    hierarchySpec: {
      scanPattern: 'Left-to-Right Value Ramp',
      sequence: [
        'Primary: Cool steel midtones',
        'Secondary: Deep charcoal anchor',
        'Tertiary: Subtle warm rust spark',
      ],
      zones: [
        { order: '1', label: 'Steel Ramp', topPercent: 12, leftPercent: 8, widthPercent: 58, heightPercent: 72 },
        { order: '2', label: 'Deep Anchor', topPercent: 12, leftPercent: 68, widthPercent: 24, heightPercent: 72 },
        { order: '3', label: 'Hex Labels', topPercent: 86, leftPercent: 8, widthPercent: 84, heightPercent: 10 },
      ],
    },
    colorSpec: {
      rule: 'Desaturated Cool Neutrals',
      contrastNote: 'Subtle blue undertone feels sharper than flat #808080 gray.',
      swatches: [
        { hex: '#E2E8F0', name: 'Mist Slate', role: '60% Canvas', sharePercent: 60 },
        { hex: '#1E293B', name: 'Gunmetal Ink', role: '30% Structure', sharePercent: 30 },
        { hex: '#EA580C', name: 'Hazard Spark', role: '10% Signal', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Disciplined tonal scale',
      whitespaceRatio: 'Full-bleed comparative ramp',
      summary: 'Desaturating neutral backgrounds makes small signal accents pop effortlessly.',
    },
    relatedPrinciples: ['Cool Neutral Undertones', 'Tonal Steps', 'Signal Accents'],
    relatedModuleRoute: { label: 'Read M04: Type & Color', to: '/learn/chapter-04' },
    playgroundTarget: {
      tool: 'color',
      ctaLabel: 'Test Slate Contrast in Playground',
      promptHint: 'Pair #1E293B ink with #E2E8F0 ground in Color Lab and inspect WCAG ratio.',
    },
  },
  {
    id: 'dark-automotive-precision',
    index: '15',
    category: 'ui-reference',
    categoryLabel: 'UI References',
    tags: ['Dark Mode', 'Dramatic Lighting'],
    title: 'Dark Studio Lighting & Depth',
    subtitle: 'Using directional rim highlights to carve shapes out of darkness.',
    curiosityHook:
      'In dark mode, you don’t outline shapes with bright white lines—let subtle specular edges define depth.',
    aspectClass: 'aspect-[9/14]',
    visualKind: 'image',
    imageSrc: imgBg1,
    imageAlt: 'Dark automotive studio lighting reference',
    gridSpec: {
      columns: 12,
      gutterPx: 16,
      marginPx: 24,
      rhythm: 'Edge-lit framing',
      summary: 'Subject sits along the lower diagonal leaving top space clean for display titles.',
    },
    typographySpec: {
      displayFont: 'Poppins Bold',
      bodyFont: 'Plus Jakarta Sans',
      scaleRatio: '3.0 : 1',
      summary: 'Crisp white headline over dark vignette guarantees effortless reading.',
    },
    hierarchySpec: {
      scanPattern: 'Highlight Contour Sweep',
      sequence: [
        'Primary: Specular metallic highlight curve',
        'Secondary: Deep matte dark environment',
        'Tertiary: Quiet technical specifications',
      ],
      zones: [
        { order: '1', label: 'Rim Highlight', topPercent: 32, leftPercent: 12, widthPercent: 76, heightPercent: 42 },
        { order: '2', label: 'Title Safe Area', topPercent: 8, leftPercent: 10, widthPercent: 80, heightPercent: 22 },
        { order: '3', label: 'Lower Spec Rail', topPercent: 78, leftPercent: 10, widthPercent: 80, heightPercent: 16 },
      ],
    },
    colorSpec: {
      rule: 'Low-Key Monochromatic Depth',
      contrastNote: 'Avoid pure #000000 void; subtle #121214 surface preserves shadow texture.',
      swatches: [
        { hex: '#121214', name: 'Matte Graphite', role: '70% Base', sharePercent: 70 },
        { hex: '#3F3F46', name: 'Steel Shadow', role: '20% Form', sharePercent: 20 },
        { hex: '#F4F4F5', name: 'Rim Light', role: '10% Edge', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Diagonal dramatic tension',
      whitespaceRatio: '~40% dark negative field',
      summary: 'Dark negative space creates immediate cinema-grade focus.',
    },
    relatedPrinciples: ['Dark Surface Elevation', 'Specular Edge', 'Title Safe Space'],
    relatedModuleRoute: { label: 'Module 03: Design Principles', to: '/learn/chapter-03' },
    playgroundTarget: {
      tool: 'color',
      ctaLabel: 'Test Dark Surfaces in Playground',
      promptHint: 'Compare #121214 vs #000000 backgrounds with #F4F4F5 text in Color Lab.',
    },
  },
  {
    id: 'cosy-warm-palette-study',
    index: '16',
    category: 'experiment',
    categoryLabel: 'Creative Experiments',
    tags: ['Color Mood', 'Editorial Warmth'],
    title: 'Cosy Terracotta & Cream Moodboard',
    subtitle: 'Building inviting warmth without losing clean editorial clarity.',
    curiosityHook:
      'How do warm earthy palettes feel soft and modern instead of muddy? Pair them with crisp charcoal ink.',
    aspectClass: 'aspect-[4/3]',
    visualKind: 'image',
    imageSrc: imgPaletteCosy,
    imageAlt: 'Cosy warm editorial color palette study',
    gridSpec: {
      columns: 4,
      gutterPx: 12,
      marginPx: 16,
      rhythm: 'Balanced blocks',
      summary: 'Warm tonal swatches sit inside disciplined rectangular compartments.',
    },
    typographySpec: {
      displayFont: 'Poppins Bold',
      bodyFont: 'Plus Jakarta Sans',
      scaleRatio: '2.0 : 1',
      summary: 'Clean sans labels keep earthy warmth structured and legible.',
    },
    hierarchySpec: {
      scanPattern: 'Warm Focal Sweep',
      sequence: [
        'Primary: Soft cream & terracotta midtones',
        'Secondary: Deep espresso anchor',
        'Tertiary: Minimal swatch notes',
      ],
      zones: [
        { order: '1', label: 'Warm Base', topPercent: 12, leftPercent: 8, widthPercent: 52, heightPercent: 72 },
        { order: '2', label: 'Earth Accent', topPercent: 12, leftPercent: 62, widthPercent: 30, heightPercent: 72 },
        { order: '3', label: 'Palette Key', topPercent: 86, leftPercent: 8, widthPercent: 84, heightPercent: 10 },
      ],
    },
    colorSpec: {
      rule: 'Warm Analogous + Dark Espresso',
      contrastNote: 'Deep espresso ink anchors soft cream backgrounds cleanly.',
      swatches: [
        { hex: '#F3ECE4', name: 'Linen Cream', role: '60% Ground', sharePercent: 60 },
        { hex: '#2D221E', name: 'Espresso Ink', role: '30% Text', sharePercent: 30 },
        { hex: '#C86D51', name: 'Baked Clay', role: '10% Accent', sharePercent: 10 },
      ],
    },
    compositionSpec: {
      balance: 'Soft harmonic warmth',
      whitespaceRatio: '~30% warm margin',
      summary: 'Warm backgrounds feel tactile and approachable when paired with disciplined alignment.',
    },
    relatedPrinciples: ['Warm Neutral Ground', 'Tonal Balance', 'Ink Anchoring'],
    relatedModuleRoute: { label: 'Read M04: Color Mood', to: '/learn/chapter-04' },
    playgroundTarget: {
      tool: 'color',
      ctaLabel: 'Test Warm Contrast in Playground',
      promptHint: 'Enter #F3ECE4 ground + #2D221E ink inside Color Lab to check readability.',
    },
  },
];

export const EXPLORE_EXTRA_ASSETS = {
  imgBg3,
};

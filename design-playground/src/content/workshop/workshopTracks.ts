export interface WorkshopStage {
  step: string;
  title: string;
  instruction: string;
  figmaAction: string;
}

export interface WorkshopCheckpoint {
  id: string;
  label: string;
  verifyHint: string;
}

export interface GuidedWorkshopProject {
  id: string;
  code: string;
  title: string;
  tagline: string;
  difficulty: 'Beginner' | 'Intermediate';
  duration: string;
  canvasSize: string;
  projectBrief: string;
  stages: WorkshopStage[];
  checkpoints: WorkshopCheckpoint[];
  finalOutcome: string;
  referenceFiles: {
    txtName: string;
    txtContent: string;
    svgName: string;
    svgMarkup: string;
  };
}

export const GUIDED_WORKSHOP_PROJECTS: GuidedWorkshopProject[] = [
  {
    id: 'ws-01-first-interface',
    code: 'Workshop 01',
    title: 'Build Your First Interface',
    tagline:
      'Start with a blank canvas. Construct a website hero using 12-col layout, 8pt spacing, type hierarchy, and reusable Auto Layout components.',
    difficulty: 'Beginner',
    duration: '45 min',
    canvasSize: 'Desktop · 1440 × 1024 px',
    projectBrief:
      'You are designing the above-the-fold hero screen for a minimalist creative portfolio ("Alex Morgan Studio"). Start from a blank 1440×1024 Desktop Frame, set a 12-column grid (64px margin, 24px gutter), establish a clear 1-2-3 typographic hierarchy, and assemble a reusable Auto Layout CTA button.',
    stages: [
      {
        step: '01',
        title: 'Setup Desktop Frame & Grid',
        instruction:
          'Press F to create a 1440×1024 Desktop Frame. Add a 12-column Layout Grid with 64px outer margin and 24px gutter.',
        figmaAction: 'F → Desktop 1440×1024 → Layout Grid (12 cols)',
      },
      {
        step: '02',
        title: 'Establish Headline & Copy Hierarchy',
        instruction:
          'Place an eyebrow tag (12px Mono), main headline (64px Bold, -0.03em tracking), and supporting summary (18px Regular, max-width 560px).',
        figmaAction: 'T → Scale 64px / 18px / 12px',
      },
      {
        step: '03',
        title: 'Construct Auto Layout Button Component',
        instruction:
          'Type "Explore Selected Work", press Shift+A to wrap in Auto Layout (24px horizontal padding, 14px vertical padding, 999px radius), then convert to a Component.',
        figmaAction: 'Shift + A → Pad 24/14 → Ctrl/Cmd + Alt + K',
      },
      {
        step: '04',
        title: 'Anchor Visual Preview & Verify Contrast',
        instruction:
          'Align a clean visual preview frame across columns 8–12 with 24px rounded corners. Check WCAG 4.5:1 contrast on all labels.',
        figmaAction: 'R → Cols 8–12 → Radius 24px',
      },
    ],
    checkpoints: [
      {
        id: 'ws1-cp1',
        label: 'All layers are nested cleanly inside the 1440×1024 Frame',
        verifyHint: 'Check Left Layers Panel — no floating orphan text outside the root frame.',
      },
      {
        id: 'ws1-cp2',
        label: 'Primary CTA uses Auto Layout (Shift+A) with Hug contents',
        verifyHint: 'Edit button label text in Figma — button width should adapt automatically.',
      },
      {
        id: 'ws1-cp3',
        label: 'Spacing follows 8pt cadence (16px, 24px, 32px, 48px)',
        verifyHint: 'Hold Alt/Option while hovering elements to verify consistent vertical gaps.',
      },
      {
        id: 'ws1-cp4',
        label: '60-30-10 color balance & >= 4.5:1 text contrast verified',
        verifyHint: '#EDEEF0 ground, #0A0A0A ink, and #684AFF accent used intentionally.',
      },
    ],
    finalOutcome:
      'An export-ready 1440×1024 Hero Screen with clean Figma layer naming, responsive Auto Layout button component, and unmistakable visual scan order.',
    referenceFiles: {
      txtName: 'workshop-01-interface-brief',
      txtContent: `WORKSHOP 01 — BUILD YOUR FIRST INTERFACE
=========================================
Canvas: Desktop 1440 x 1024 px
Grid: 12 Columns | Margin: 64px | Gutter: 24px

COLORS (60-30-10)
- 60% Canvas Ground: #EDEEF0
- 30% Primary Ink:   #0A0A0A
- 10% Accent Focus:  #684AFF
- Card Surface:      #FFFFFF (1px border #DCDDE1)

COPY DECK
- Eyebrow:   VISUAL SYSTEMS STUDIO · 2026
- Headline:  Designing clarity for modern digital products.
- Body:      Alex Morgan crafts editorial web interfaces, modular design systems, and crisp interactive prototypes.
- Primary CTA:   Explore Selected Work
- Secondary CTA: Read Process

SPACING CADENCE (8pt)
- Eyebrow -> Headline: 16px
- Headline -> Body:    24px
- Body -> CTA Row:     32px
- Button Padding:      24px horizontal / 14px vertical
`,
      svgName: 'workshop-01-hero-wireframe',
      svgMarkup: `<svg width="1440" height="1024" viewBox="0 0 1440 1024" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1440" height="1024" fill="#EDEEF0"/>
  <rect x="64" y="32" width="1312" height="64" rx="12" fill="#FFFFFF" stroke="#DCDDE1" stroke-width="2"/>
  <rect x="96" y="54" width="160" height="20" rx="6" fill="#0A0A0A"/>
  <rect x="1080" y="52" width="80" height="24" rx="12" fill="#E5E6E9"/>
  <rect x="1176" y="52" width="80" height="24" rx="12" fill="#E5E6E9"/>
  <rect x="1272" y="52" width="80" height="24" rx="12" fill="#684AFF"/>
  <rect x="64" y="210" width="220" height="28" rx="14" fill="#EEECFF" stroke="#D0C8FF"/>
  <rect x="64" y="264" width="660" height="148" rx="12" fill="#0A0A0A" opacity="0.1"/>
  <rect x="64" y="436" width="520" height="68" rx="8" fill="#737373" opacity="0.18"/>
  <rect x="64" y="536" width="220" height="52" rx="26" fill="#0A0A0A"/>
  <rect x="300" y="536" width="170" height="52" rx="26" fill="#FFFFFF" stroke="#C5C7CD" stroke-width="2"/>
  <rect x="780" y="176" width="596" height="620" rx="28" fill="#FFFFFF" stroke="#DCDDE1" stroke-width="2"/>
  <circle cx="1078" cy="486" r="140" fill="#684AFF" opacity="0.14"/>
</svg>`,
    },
  },
  {
    id: 'ws-02-component-system',
    code: 'Workshop 02',
    title: 'Components, Variants & Token Kit',
    tagline:
      'Construct a mini design system in Figma: color styles, typography scale, and a multi-variant button + card kit.',
    difficulty: 'Beginner',
    duration: '35 min',
    canvasSize: 'System Sheet · 1200 × 900 px',
    projectBrief:
      'Create a dedicated "Design System" frame in Figma. Define 4 reusable Color Styles, 3 Text Styles, and construct a Button Component Set with Primary, Secondary, and Hover variants bound to Auto Layout.',
    stages: [
      {
        step: '01',
        title: 'Register Color & Type Tokens',
        instruction:
          'Draw 4 swatch squares (#EDEEF0, #FFFFFF, #0A0A0A, #684AFF) and save each as a Color Style in the right inspector.',
        figmaAction: 'Fill → Four-Dots Icon → + Create Style',
      },
      {
        step: '02',
        title: 'Build Master Button With Auto Layout',
        instruction:
          'Create a button frame using Shift+A (Horizontal, gap 8px, padding 20/12). Bind Fill to your Primary Ink or Violet token.',
        figmaAction: 'Shift + A → Gap 8px → Bind Fill Style',
      },
      {
        step: '03',
        title: 'Add Variants (Primary / Secondary / Hover)',
        instruction:
          'Click "+ Add Variant" in the Component bar. Rename Property 1 to "Style" and set values Primary, Secondary, and Hover.',
        figmaAction: 'Create Component → + Add Variant',
      },
      {
        step: '04',
        title: 'Assemble Card Instance & Test Sync',
        instruction:
          'Drag two button instances into a vertical Auto Layout card (padding 24px, gap 16px). Update the Master corner radius and watch instances sync.',
        figmaAction: 'Assets Panel → Drag Instance → Test Sync',
      },
    ],
    checkpoints: [
      {
        id: 'ws2-cp1',
        label: 'At least 4 Color Styles saved in Figma Local Styles',
        verifyHint: 'Click empty canvas and inspect "Local Styles" in the right panel.',
      },
      {
        id: 'ws2-cp2',
        label: 'Button Component Set includes at least 2 distinct Variants',
        verifyHint: 'Select an instance and check if the Variant dropdown switches cleanly.',
      },
      {
        id: 'ws2-cp3',
        label: 'Card container uses Vertical Auto Layout with 24px padding',
        verifyHint: 'Adding a second line of description pushes the button row down smoothly.',
      },
    ],
    finalOutcome:
      'A clean single-page Design System Kit with synced tokens and variant components ready to reuse across multiple screens.',
    referenceFiles: {
      txtName: 'workshop-02-token-sheet',
      txtContent: `WORKSHOP 02 — DESIGN SYSTEM TOKEN SHEET
=======================================
Canvas: System Board 1200 x 900 px

COLOR STYLES
- color/canvas:   #EDEEF0
- color/elevated: #FFFFFF
- color/ink:      #0A0A0A
- color/accent:   #684AFF
- color/muted:    #737373

TYPE STYLES
- type/display-xl: Poppins Bold / 48px / -3% / 110%
- type/card-title: Montserrat Bold / 20px / -2% / 125%
- type/body:       Plus Jakarta Sans Regular / 16px / 0% / 160%
- type/mono-tag:   Monospace Bold / 11px / +2%

COMPONENT SPECS
- Button/Sm: Pad 16/8, Radius 999px, Gap 6px
- Button/Md: Pad 24/12, Radius 999px, Gap 8px
- Card:      Pad 24px, Gap 16px, Radius 20px, Border 1px #DCDDE1
`,
      svgName: 'workshop-02-component-board',
      svgMarkup: `<svg width="1200" height="900" viewBox="0 0 1200 900" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1200" height="900" fill="#EDEEF0"/>
  <rect x="64" y="64" width="1072" height="180" rx="20" fill="#FFFFFF" stroke="#DCDDE1" stroke-width="2"/>
  <rect x="96" y="108" width="110" height="90" rx="14" fill="#EDEEF0" stroke="#C5C7CD"/>
  <rect x="230" y="108" width="110" height="90" rx="14" fill="#FFFFFF" stroke="#C5C7CD"/>
  <rect x="364" y="108" width="110" height="90" rx="14" fill="#0A0A0A"/>
  <rect x="498" y="108" width="110" height="90" rx="14" fill="#684AFF"/>
  <rect x="64" y="280" width="520" height="240" rx="20" fill="#FFFFFF" stroke="#684AFF" stroke-dasharray="6 6" stroke-width="2"/>
  <rect x="96" y="330" width="180" height="48" rx="24" fill="#0A0A0A"/>
  <rect x="304" y="330" width="180" height="48" rx="24" fill="#684AFF"/>
  <rect x="96" y="410" width="180" height="48" rx="24" fill="#FFFFFF" stroke="#C5C7CD" stroke-width="2"/>
  <rect x="616" y="280" width="520" height="240" rx="20" fill="#FFFFFF" stroke="#DCDDE1" stroke-width="2"/>
  <rect x="648" y="316" width="240" height="24" rx="6" fill="#0A0A0A" opacity="0.12"/>
  <rect x="648" y="356" width="420" height="44" rx="6" fill="#737373" opacity="0.16"/>
  <rect x="648" y="432" width="160" height="44" rx="22" fill="#0A0A0A"/>
</svg>`,
    },
  },
  {
    id: 'ws-03-swiss-poster',
    code: 'Workshop 03',
    title: 'Swiss Editorial Event Poster',
    tagline:
      'Apply grid discipline and negative space to build a print-sharp A3 poster inside Figma.',
    difficulty: 'Intermediate',
    duration: '40 min',
    canvasSize: 'A3 Portrait · 1190 × 1684 px',
    projectBrief:
      'Construct the "CREATIVE FREQUENCY" A3 event poster. Start with an A3 Frame, apply a 12-column grid, balance oversized headline weight against 45% clean negative space, and lock schedule metadata to a structured bottom rail.',
    stages: [
      {
        step: '01',
        title: 'Create A3 Frame & Margins',
        instruction:
          'Press F and choose Paper → A3 (or set 1190×1684 px). Apply 64px margins and 12 columns.',
        figmaAction: 'F → A3 Frame → 12 Columns (64px margin)',
      },
      {
        step: '02',
        title: 'Set Oversized Display Typography',
        instruction:
          'Create "CREATIVE FREQUENCY" in Poppins ExtraBold (128px, tight line-height 94%, -4% tracking) spanning columns 1–9.',
        figmaAction: 'T → 128px Bold → Cols 1–9',
      },
      {
        step: '03',
        title: 'Place Geometric Focal Mass',
        instruction:
          'Hold Shift + O to draw a crisp #684AFF circle anchored along columns 5–9, leaving clean negative space around it.',
        figmaAction: 'O + Shift → 360×360px → Fill #684AFF',
      },
      {
        step: '04',
        title: 'Align Footer Metadata Rail & Export',
        instruction:
          'Group date, venue, and speaker notes into a 3-column Auto Layout footer aligned to the bottom 64px margin, then export PNG (2x).',
        figmaAction: 'Shift + A Footer → Export PNG 2x',
      },
    ],
    checkpoints: [
      {
        id: 'ws3-cp1',
        label: 'A3 Frame respects consistent 64px outer margin on all 4 sides',
        verifyHint: 'Toggle grid visibility (Ctrl+G / Shift+G) to verify edge alignment.',
      },
      {
        id: 'ws3-cp2',
        label: 'At least 40% of the poster canvas remains quiet negative space',
        verifyHint: 'Squint at the poster — focal title and violet disc stand out immediately.',
      },
      {
        id: 'ws3-cp3',
        label: 'Footer metadata aligns strictly to column rails with 1px top divider',
        verifyHint: 'Zoom to 100% and verify baseline alignment across all 3 footer columns.',
      },
    ],
    finalOutcome:
      'A gallery-grade Swiss Editorial A3 Poster exported cleanly at 2x PNG directly from a single disciplined Figma Frame.',
    referenceFiles: {
      txtName: 'workshop-03-poster-copy',
      txtContent: `WORKSHOP 03 — CREATIVE FREQUENCY POSTER BRIEF
=============================================
Frame: A3 Portrait (1190 x 1684 px)
Grid: 12 Columns | Margin: 64px | Gutter: 24px

COPY
- Top Kicker:   A3 · SWISS EDITORIAL SERIES
- Main Title:   CREATIVE FREQUENCY
- Subtitle:     FROM VISUAL THINKING TO DIGITAL INTERFACE
- Footer Col 1: 09:00 – 16:30 WIB
- Footer Col 2: DESIGN PLAYGROUND STUDIO
- Footer Col 3: EDITION NO. 01
`,
      svgName: 'workshop-03-a3-poster-blueprint',
      svgMarkup: `<svg width="1190" height="1684" viewBox="0 0 1190 1684" fill="none" xmlns="http://www.w3.org/2000/svg">
  <rect width="1190" height="1684" fill="#EDEEF0"/>
  <line x1="64" y1="120" x2="1126" y2="120" stroke="#0A0A0A" stroke-width="2" opacity="0.25"/>
  <rect x="64" y="180" width="840" height="240" rx="12" fill="#0A0A0A" opacity="0.12"/>
  <circle cx="560" cy="820" r="220" fill="#684AFF"/>
  <rect x="820" y="760" width="260" height="120" rx="8" fill="#0A0A0A" opacity="0.08"/>
  <line x1="64" y1="1490" x2="1126" y2="1490" stroke="#0A0A0A" stroke-width="2" opacity="0.25"/>
  <rect x="64" y="1530" width="280" height="44" rx="6" fill="#737373" opacity="0.2"/>
  <rect x="455" y="1530" width="280" height="44" rx="6" fill="#737373" opacity="0.2"/>
  <rect x="846" y="1530" width="280" height="44" rx="6" fill="#0A0A0A" opacity="0.25"/>
</svg>`,
    },
  },
];

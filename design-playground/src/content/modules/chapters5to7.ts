import type { Chapter } from '../../types/curriculum';

export const CHAPTERS_5_TO_7: Chapter[] = [
  {
    id: 'chapter-05',
    number: '05',
    slug: 'layout-and-composition',
    phase: 'phase-01',
    phaseLabel: 'Visual Foundations',
    title: 'Layout & Composition',
    subtitle: 'Structure every frame using **columns, safe margins, scan paths**, and **modern Swiss grids**',
    learningObjective:
      'Architect clean **column grids, 8pt spacing cadence**, and natural **Z/F reading paths** for both posters and responsive web screens.',
    durationMinutes: 25,
    accentColor: 'cobalt',
    introduction:
      'Strong layouts are never arranged by guessing pixel positions. Invisible **columns, margins, and 8pt spacing steps** do the heavy structural work so your typography and visuals sit effortlessly in place.',
    terminology: [
      {
        term: 'Outer Margin',
        definition:
          'Protective **breathing frame** keeping headlines and visuals comfortably away from paper or viewport edges.',
      },
      {
        term: 'Column Gutter',
        definition:
          'Consistent **empty channel** between neighboring columns so side-by-side blocks never visually collide.',
      },
      {
        term: '8pt Spatial Grid',
        definition:
          'Stepping all gaps and padding in multiples of **8px (`8, 16, 24, 32, 48`)** for instant optical harmony.',
      },
      {
        term: 'Swiss Editorial Grid',
        definition:
          'Disciplined **asymmetric columns, crisp typography**, generous negative space — and bold color is welcome.',
      },
    ],
    topics: [
      {
        id: 'm5-t1',
        number: '5.1',
        title: 'Why Grids Give You Creative Freedom',
        summary:
          'A layout grid is **not a rigid cage** — it removes guesswork so you can focus energy on hierarchy and expression.',
        details: [
          '**Match columns to medium:** Use **4–6 columns** for vertical posters/mobile, and **12 columns** for wide desktop screens.',
          '**Why 12 columns wins on web:** `12` divides evenly into **2, 3, 4, or 6 equal cards** — plus asymmetric splits like `7 + 5` or `8 + 4`.',
          '**Snap edges consistently:** Start and end elements strictly on column edges, never floating randomly inside gutters.',
        ],
        exampleNote:
          'Turning on a **12-column Layout Grid** in Figma before adding text keeps hero sections, navbars, and cards locked to the exact same rails.',
        mentorNote:
          'Think of a grid like musical tempo: musicians improvise freely *because* the underlying beat stays steady.',
        diagram: 'grid-anatomy',
      },
      {
        id: 'm5-t2',
        number: '5.2',
        title: 'Margins, Gutters & 8pt Padding Cadence',
        summary:
          'Keep three spacing roles distinct: **Margins frame the page**, **Gutters separate columns**, and **Padding cushions cards**.',
        details: [
          '**Protect outer margins:** Give desktop sections generous side margins (`48–72px`) and mobile screens at least `16–24px`.',
          '**Stick to the 8pt scale:** Use `8, 16, 24, 32, 48, 64px` instead of arbitrary numbers like `13px` or `29px`.',
          '**Horizontal button padding ≈ 2× vertical:** A button with `24px` left/right padding and `12px` top/bottom padding always looks optically balanced.',
        ],
        exampleNote:
          'Inside a card, `24px` padding around the perimeter paired with `8px` title-to-body spacing creates clean Gestalt grouping automatically.',
        mentorNote:
          'Whenever a layout looks subtly "off," inspect your gaps with Option/Alt in Figma—usually two sibling gaps differ by an accidental 5–7px.',
        diagram: 'margins-vs-gutters',
      },
      {
        id: 'm5-t3',
        number: '5.3',
        title: 'Asymmetric Column Splits Create Energy',
        summary:
          'Uneven column pairings like **7 + 5** or **8 + 4** feel far more editorial and dynamic than flat 50/50 halves.',
        details: [
          '**Give the focal point wider span:** Anchor a bold display headline across **7 columns**, and place supporting context + CTA in **5 columns**.',
          '**Leave deliberate quiet columns:** Leaving 2–3 columns empty in a poster or hero creates dramatic directional pull toward your title.',
          '**Collapse cleanly on phones:** Asymmetric desktop grids should always stack into one clean left-aligned column under `768px`.',
        ],
        exampleNote:
          'Our Home Hero pairs a **7-column display headline** on the left with a **5-column context & CTA block** aligned to the same top baseline.',
        mentorNote:
          'Never force two columns to hold identical amounts of text just to make them symmetrical. Embrace purposeful asymmetry.',
        diagram: 'grid-rhythm',
      },
      {
        id: 'm5-t4',
        number: '5.4',
        title: 'Design With Natural Scan Paths (Z & F)',
        summary:
          'Place headlines, visuals, and buttons directly along how eyes naturally move: **Z-pattern on visual heroes**, **F-pattern on reading pages**.',
        details: [
          '**Z-Pattern (Posters & Landing Heroes):** Eyes sweep Top-Left → Top-Right → diagonally across the centerpiece → finishing at the primary CTA.',
          '**F-Pattern (Articles & Dashboards):** Eyes track straight down the left margin, skimming bold subheadings and first few words.',
          '**Front-load key words:** In F-pattern reading lists, put the most meaningful concept at the **start** of every bullet or heading.',
        ],
        exampleNote:
          'Placing the primary **"Enter Playground →"** button right where the viewer’s eye lands after scanning headline and subtitle maximizes clarity.',
        mentorNote:
          'Close your eyes, open them on your design, and notice where your pupils move in the first 2 seconds. Put your primary CTA at the end of that natural path.',
        diagram: 'reading-patterns',
      },
      {
        id: 'm5-t5',
        number: '5.5',
        title: 'Poster Composition vs. Website Hero',
        summary:
          'Both share the same **Hook → Context → Action** skeleton, adapted for static distance vs. interactive screens.',
        details: [
          '**Print Poster (Tall A3):** Built for 2–3 meter viewing—huge headline scale, one unmistakable graphic anchor, crisp logistics block at the bottom.',
          '**Web Hero (Wide 16:9):** Built for interactive engagement—clear value proposition, concise 1-sentence explanation, and an immediately visible CTA above the fold.',
          '**Never overload above the fold:** Show one clear thesis and one dominant visual rather than cramming five sections into the first screen.',
        ],
        exampleNote:
          'A gallery poster hooks walkers with bold type + negative space; a studio landing page pairs that same headline discipline with an interactive stage.',
        mentorNote:
          'Test your web hero inside a `1280×720` laptop frame, not just a huge `2560px` external monitor—most real visitors see your site on laptops and phones.',
        diagram: 'poster-vs-web',
      },
      {
        id: 'm5-t6',
        number: '5.6',
        title: 'Modern Swiss Editorial Style',
        summary:
          'Swiss design is defined by **objective grid order and sharp typography** — not boring grayscale minimalism.',
        details: [
          '**Myth vs. Reality:** Swiss style does *not* restrict you to plain black-and-white—classic Swiss posters used vibrant vermilion, cobalt, and amber.',
          '**Core hallmarks:** Clean sans-serif hierarchy, crisp flush-left typography, visible mathematical rhythm, and generous open canvas.',
          '**Tone + Accent harmony:** Pair warm architectural neutrals (`#FCFCFC` / `#0A0A0A`) with one electric color accent for unmistakable studio polish.',
        ],
        exampleNote:
          'Combining crisp `#FCFCFC` ground, `#0A0A0A` bold `Poppins` headlines, and `#684AFF` Royal Violet focal accents delivers classic Swiss clarity with contemporary energy.',
        mentorNote:
          'Minimalism isn’t about deleting personality—it’s about deleting **noise** so your typography, imagery, and color hit twice as hard.',
        diagram: 'swiss-editorial',
        beforeAfter: {
          beforeTitle: 'Common Misconception',
          beforeNote:
            'Treating Swiss layout as **lifeless grayscale boxes** afraid of bold scale or focal color.',
          afterTitle: 'Authentic Swiss Editorial',
          afterNote:
            '**Strict 12-column alignment, bold typographic contrast**, open breathing canvas, and **one decisive brand color**.',
        },
      },
    ],
    interactiveDemo: 'layout-and-swiss',
    interactiveTitle: 'Explore Swiss Examples & Toggle Grid Lines',
    interactiveInstructions:
      'Toggle **Show Grid Overlay** on the colorful Swiss samples below, then test columns and padding.',
    studentActivity: {
      title: 'Peek Under the Grid',
      instructions: [
        'Turn ON **Show Grid Overlay** to inspect how headlines and badges align to tracks.',
        'Test **6-column poster grids** vs. **12-column web grids** in the Grid Lab.',
      ],
      deliverable: 'Clear **column, margin, and gutter** plan for your practical briefs.',
    },
    learningCheckpoint:
      'You know **Margins vs. Gutters**, **Z/F reading flow**, and **colorful Swiss grids**.',
    keyTakeaways: [
      '**Margins** protect outer edges, **Gutters** keep columns separate, and **8pt steps** keep spacing harmonious.',
      'Asymmetric column splits (`7 + 5`) and **Z/F scan paths** guide viewers effortlessly toward your CTA.',
      '**Swiss Editorial design** unites disciplined grid structure with confident typography and intentional accent color.',
    ],
    miniChecks: [
      {
        id: 'm5-q1',
        question: 'True or False about Swiss Editorial design?',
        options: [
          'It strictly allows black-and-white colors only',
          'It mixes neat grid structure and clear fonts with bold intentional colors',
          'It deletes outer margins completely',
        ],
        correctIndex: 1,
        explanation:
          'Swiss design relies on **clean grids and crisp type**, often paired with **bold colors**.',
      },
      {
        id: 'm5-q2',
        question: 'In a column grid, what does the Gutter do?',
        options: [
          'Keeps even empty space between side-by-side columns so text blocks do not collide',
          'Sets font size inside paragraphs',
          'Deletes hidden layers when saving PNGs',
        ],
        correctIndex: 0,
        explanation:
          '**Gutters** maintain clean separation between adjacent columns.',
      },
    ],
    linkedLabTool: 'grid',
  },
  {
    id: 'chapter-06',
    number: '06',
    slug: 'figma-essentials',
    phase: 'phase-02',
    phaseLabel: 'Figma & Interface Tooling',
    title: 'Figma Essentials',
    subtitle: 'Work like a pro from day one: **clean workspace habits, Frames (F), alignment**, and **core shortcuts**',
    learningObjective:
      'Navigate Figma smoothly, structure designs inside **Frames (F)** rather than loose groups, and export crisp production assets.',
    durationMinutes: 35,
    accentColor: 'orange',
    introduction:
      'Great interface designers rarely touch 90% of Figma’s hidden menus. Mastering **Frames (F), clean layer hierarchy, optical alignment, and 8 core shortcuts** lets your hands keep pace with your ideas.',
    terminology: [
      {
        term: 'Frame (F)',
        definition:
          'A **smart artboard or UI container** that supports Layout Grids, Auto Layout, Clip Content, and direct Export.',
      },
      {
        term: 'Group (Cmd/Ctrl + G)',
        definition:
          'A **temporary wrapper** purely for dragging loose objects together — lacks padding, grids, or real bounds.',
      },
      {
        term: 'Inspector Panel (Right)',
        definition:
          'Context-aware panel controlling **position, sizing, Auto Layout, fills, typography, and export**.',
      },
      {
        term: 'Fill vs. Stroke',
        definition:
          '**Fill** paints the inside surface of a layer; **Stroke** draws an inside, center, or outside border hairline.',
      },
    ],
    topics: [
      {
        id: 'm6-t1',
        number: '6.1',
        title: 'Mastering Figma’s 4 Workspace Zones',
        summary:
          'Keep your mental map simple: **Left = Hierarchy (Layers)**, **Center = Infinite Canvas**, **Right = Precision Controls**, **Bottom/Top = Tools**.',
        details: [
          '**Left Layers Panel:** Name major sections clearly (`Hero_Header`, `Primary_CTA`, `Card_Grid`) so teammates—and future you—never hunt through `Frame 42`.',
          '**Center Canvas:** Pan effortlessly with `Space + Drag` and zoom smoothly with `Cmd/Ctrl + Scroll` without losing focus.',
          '**Right Design Panel:** Adjust exact pixel values (`W`, `H`, `Gap`, `Padding`) numerically instead of nudging blindly by eye.',
        ],
        exampleNote:
          'Clean layer names mirror real frontend HTML structure (`Header`, `Main_Grid`, `Modal_Card`), making developer handoff effortless.',
        mentorNote:
          'A messy Layers panel slows down every revision. Take 5 seconds to name your top-level frames as soon as you create them.',
        diagram: 'figma-layers-frame',
      },
      {
        id: 'm6-t2',
        number: '6.2',
        title: 'Frames (F) Always Beat Groups',
        summary:
          'Treat **Frames (`F`) as real containers (`<div>` or pages)** — never build screens out of loose shapes on a blank canvas.',
        details: [
          '**Pick real presets immediately:** Press `F` and select **Desktop `1440×1024`**, **iPhone `390×844`**, or **Print `A3`** from the right panel.',
          '**Why Frames win over Groups:** Only Frames support **Layout Grids, Auto Layout, Clip Content, Constraints, and clean single-click Exports**.',
          '**Check nesting indentation:** Glance at the Left Panel to verify every headline and card sits indented *inside* your parent Frame.',
        ],
        exampleNote:
          'If a button accidentally sits outside your Desktop Frame in the Layers list, it will disappear completely when you export PNG/PDF or hit Present.',
        mentorNote:
          'Golden rule of senior UI engineers: **Default to Frames (`F`) for 95% of containers.** Reserve Groups (`Cmd/Ctrl + G`) only for quick vector illustrations.',
        diagram: 'frame-vs-group',
      },
      {
        id: 'm6-t3',
        number: '6.3',
        title: 'Text Box Sizing, Fills & Crisp Strokes',
        summary:
          'Match text box behavior to the text’s role: **Auto Width for short labels**, **Fixed Width + Auto Height for wrapping paragraphs**.',
        details: [
          '**Single-click `T` (Auto Width):** Ideal for navigation items, badges, and buttons so containers expand naturally as labels change.',
          '**Drag a box `T` (Auto Height):** Ideal for paragraphs and headlines so text wraps cleanly inside your column grid (`max 60ch`).',
          '**Inside Strokes stay tidy:** Set `1px` card borders to **Inside** so border thickness never adds surprise pixels to your box width.',
        ],
        exampleNote:
          'Setting a paragraph box to **Auto Height + Fill Container** ensures long copy pushes sibling elements cleanly downward instead of overlapping them.',
        mentorNote:
          'Never leave paragraphs in "Fixed Size" mode—one extra word will silently clip or collide with the element below it.',
        diagram: 'text-box-modes',
      },
      {
        id: 'm6-t4',
        number: '6.4',
        title: 'Exact Alignment & Clean Asset Export',
        summary:
          'Never eyeball spacing — use **Align tools, Option/Alt distance checks**, and verified **2× PNG / SVG exports**.',
        details: [
          '**Snap with Align controls:** Select 2+ layers and use the top-right **Align Left / Align Vertical Centers / Tidy Up** icons.',
          '**Inspect exact pixel gaps:** Select any element, hold **`Option` (Mac) or `Alt` (Windows)**, and hover neighbors to read redline pixel measurements.',
          '**Export sharp assets:** Select the outer parent Frame → Export **`PNG 2x`** for retina presentations, **`SVG`** for crisp icons/logos, or **`PDF`** for print.',
        ],
        exampleNote:
          'Checking the tiny **Export Preview thumbnail** before clicking Export catches clipped edges or transparent backgrounds immediately.',
        mentorNote:
          'Hold `Option/Alt` obsessively while reviewing your draft—clean `16px / 24px / 32px` gaps are immediately obvious to trained eyes.',
        diagram: 'align-export',
      },
      {
        id: 'm6-t5',
        number: '6.5',
        title: '8 Shortcuts That Double Your Speed',
        summary:
          'Memorize **8 single-hand shortcuts** so tool switching becomes muscle memory and your focus stays purely on design judgment.',
        details: [
          '**Creation keys:** `F` (Frame) · `T` (Text) · `R` (Rectangle) · `O` (Ellipse) · `P` (Pen tool).',
          '**Structure & control:** `V` (Return to Move tool) · `Shift + A` (Wrap in Auto Layout) · `Cmd/Ctrl + D` (Duplicate with exact step offset).',
          '**Instant zoom checks:** `Shift + 0` (True **100% real-world reading scale**) and `Shift + 1` (Zoom to fit entire canvas).',
        ],
        exampleNote:
          'Pressing **`Shift + 0`** every few minutes stops beginners from designing giant `24px` body copy or unreadable `9px` footnotes.',
        mentorNote:
          'Keep your left hand resting near `V / F / T / Shift + A / Option`—within one week, hunting through toolbar icons will feel painfully slow.',
        diagram: 'shortcut-keys',
      },
    ],
    interactiveDemo: 'figma-essentials-tour',
    interactiveTitle: 'Click Around the Figma Screen Map',
    interactiveInstructions:
      'Select any numbered zone inside the mockup to see **what it controls**, then browse **8 shortcuts**.',
    studentActivity: {
      title: 'Make Your First Clean Frame',
      instructions: [
        'Explore all **6 screen regions** in the interactive tour below.',
        'Practice in Figma: create a **Frame (F)** containing 1 box (R), 1 circle (O), and 1 title (T).',
      ],
      deliverable: 'One properly named **Frame** with shapes and text nested cleanly inside.',
    },
    learningCheckpoint:
      'You know **Figma’s workspace**, why **Frames (F) beat Groups**, and how to **Export**.',
    keyTakeaways: [
      'Build every layout inside properly named **Frames (`F`)** — never loose shapes on a blank canvas.',
      'Use **`Option/Alt`** distance inspection and **`Shift + 0` (100% zoom)** to catch spacing and scale errors early.',
      'Match text mode to intent: **Auto Width** for buttons/labels, **Auto Height** for wrapping paragraphs.',
    ],
    miniChecks: [
      {
        id: 'm6-q1',
        question: 'Why start your poster inside a Frame (F) instead of just grouping shapes with Cmd/Ctrl + G?',
        options: [
          'Frames give you real canvas size, column grids, Auto Layout, and clean single-file export',
          'Groups cannot hold text words',
          'Frames change colors automatically',
        ],
        correctIndex: 0,
        explanation:
          '**Frames** act like real pages with grids and export bounds, while Groups only bundle items.',
      },
      {
        id: 'm6-q2',
        question: 'Which keyboard keys create a Frame, Text, and Auto Layout?',
        options: [
          'F for Frame, T for Text, Shift + A for Auto Layout',
          'P for Frame, R for Text, Alt + G for Auto Layout',
          'X for Frame, T for Zoom, R for Export',
        ],
        correctIndex: 0,
        explanation:
          '**F (Frame), T (Text), and Shift + A (Auto Layout)** cover most everyday UI setup.',
      },
    ],
  },
  {
    id: 'chapter-07',
    number: '07',
    slug: 'figma-for-interface-design',
    phase: 'phase-02',
    phaseLabel: 'Figma & Interface Tooling',
    title: 'Figma for Interface Design',
    subtitle: 'Engineer real responsive UI using **Auto Layout (`Shift + A`), Components**, and **100% Present Previews**',
    learningObjective:
      'Build adaptive interfaces with **Auto Layout (Hug vs. Fill)**, scalable **Main Components**, and interactive **Prototype Previews**.',
    durationMinutes: 35,
    accentColor: 'lime',
    introduction:
      'Static mockups break the moment real copy changes or screens shrink. Mastering **Auto Layout (`Shift + A`), Hug vs. Fill sizing, and Reusable Components** turns your Figma files into living interface systems ready for engineering.',
    terminology: [
      {
        term: 'Auto Layout (Shift + A)',
        definition:
          'Figma’s equivalent of **CSS Flexbox** — automatically maintains exact padding, alignment, and gaps as content grows.',
      },
      {
        term: 'Component & Instance',
        definition:
          'One **Main Component (master)** drives unlimited **Instances** — updating the master syncs every copy instantly.',
      },
      {
        term: 'Hug vs. Fill Sizing',
        definition:
          '**Hug** wraps snugly around content (buttons/tags); **Fill** stretches smoothly across available parent width (paragraphs/cards).',
      },
      {
        term: 'Present Mode (▶)',
        definition:
          'Interactive full-screen browser simulation to verify **real scale, click flow, and above-the-fold balance**.',
      },
    ],
    topics: [
      {
        id: 'm7-t1',
        number: '7.1',
        title: 'Real Viewport Scale & Above-the-Fold Discipline',
        summary:
          'Design desktop UI inside a **`1440 × 1024` Frame** (checking the top **`800px` laptop fold**) and inspect regularly at **100% zoom**.',
        details: [
          '**Respect the laptop fold (`~760–820px`):** Make sure your navbar, headline, value prop, and primary CTA all land cleanly without scrolling.',
          '**Comfortable tap & click targets:** Keep buttons around **`40–48px` tall** with crisp `14–15px` labels so they feel effortless to hit.',
          '**Avoid zooming illusions:** Designing zoomed out at 45% tricks you into making headlines too huge and body text too tiny—tap **`Shift + 0`** often.',
        ],
        exampleNote:
          'A `44px` tall primary button with `24px` horizontal padding and `14px` SemiBold text feels immediately balanced on both desktop and mobile.',
        mentorNote:
          'Always verify your interface at **true 100% size (`Shift + 0`)** before deciding whether a font feels "too small" or "too big."',
        diagram: 'screen-containers',
      },
      {
        id: 'm7-t2',
        number: '7.2',
        title: 'Auto Layout (`Shift + A`) — Think in Stacks',
        summary:
          'Wrap every button, navbar, and card inside **Auto Layout (`Shift + A`)** so spacing stays mathematical when text edits happen.',
        details: [
          '**Buttons without rectangles:** Never draw a rectangle behind text—select your text layer, press **`Shift + A`**, add background Fill, corner radius, and `24px / 12px` padding.',
          '**Nest stacks cleanly:** Put horizontal stacks (like a CTA row) inside vertical stacks (Headline → Body → CTA Row) with deliberate `8px / 24px` gaps.',
          '**Maps 1:1 to frontend code:** Clean Auto Layout trees translate directly into Tailwind Flexbox (`flex-col gap-6 p-8`), making engineers love your handoff.',
        ],
        exampleNote:
          'Changing a button label from **"Start"** to **"Explore the Playground"** automatically stretches the pill while keeping exact `24px` side margins.',
        mentorNote:
          'If you find yourself manually dragging six elements down by `12px` every time a headline wraps to a second line, that frame is begging for Auto Layout.',
        diagram: 'auto-layout-diagram',
      },
      {
        id: 'm7-t3',
        number: '7.3',
        title: 'Components — Edit Once, Update Everywhere',
        summary:
          'Turn repeated UI blocks (**buttons, navbars, lesson cards, badges**) into **Main Components** so consistency never drifts.',
        details: [
          '**Create once (`Cmd/Ctrl + Option/Alt + K`):** Design one solid button cleanly with Auto Layout, then convert it into a purple-diamond **Main Component**.',
          '**Override content, inherit style:** Each **Instance** lets you customize text or icons while still inheriting padding, font, and color updates from the Master.',
          '**Organize Variants for states:** Group `Primary / Secondary` or `Default / Hover` inside one Component Set so switching button states takes one click.',
        ],
        exampleNote:
          'Updating the Master Button’s accent from blue to `#684AFF` Royal Violet updates all 14 buttons across 5 pages in under one second.',
        mentorNote:
          'Rule of Three: **the moment you copy-paste the same UI block a third time, turn it into a Component.**',
        diagram: 'component-reuse',
      },
      {
        id: 'm7-t4',
        number: '7.4',
        title: 'Hug vs. Fill — The Secret to Responsive UI',
        summary:
          'Master just two resizing settings: **`Hug contents`** for self-sized controls, and **`Fill container`** for fluid text and cards.',
        details: [
          '**`Hug contents` (Shrink-to-fit):** Use on buttons, category pills, and badges so their container grows or shrinks precisely around their label.',
          '**`Fill container` (Stretch-to-fit):** Use on headlines, paragraphs, and inner card rows so resizing the parent card automatically reflows text without overflow.',
          '**Test by dragging the outer edge:** Drag your card wider and narrower right inside Figma—if nothing breaks or clips, your Hug/Fill setup is production-ready.',
        ],
        exampleNote:
          'Setting a card’s outer frame to `Fixed 360px` width (`Hug` height) while setting its title and description text inside to **`Fill container`** makes resizing effortless.',
        mentorNote:
          'Whenever text overflows outside an Auto Layout card, 99% of the time the text layer is still stuck on `Fixed` or `Hug` instead of **`Fill container`**.',
        diagram: 'hug-vs-fill',
      },
      {
        id: 'm7-t5',
        number: '7.5',
        title: 'Interactive Prototypes & Present Mode Audit',
        summary:
          'Connect core flows in **Prototype mode** and click **Play (`▶`)** to experience your interface as a real user, not just a static artboard.',
        details: [
          '**Wire key journeys only:** Link primary nav items, card clicks, and primary CTAs (`On Click → Navigate To / Open Overlay`) to test real flow.',
          '**Use calm Smart Animate transitions:** Pair `Ease Out` (`250–350ms`) with subtle opacity/position moves—skip bouncy gimmicks.',
          '**Audit like a first-time visitor:** In Present mode, check whether every clickable area looks interactive and whether you ever feel lost.',
        ],
        exampleNote:
          'Clicking through your own **Explore → Modal Inspector → Close** flow in Present mode reveals cramped padding or confusing actions immediately.',
        mentorNote:
          'Never present raw zoomed-out canvas screenshots to clients or reviewers—always open **Present Mode (`▶`)** so they experience real scale and flow.',
        diagram: 'present-preview',
      },
    ],
    interactiveDemo: 'figma-interface-mini',
    interactiveTitle: 'Build a Mini Hero Card Right Here',
    interactiveInstructions:
      'Practice combining the **5 core hero parts** — Title, Intro, 2 Shapes, CTA, and **Padding/Gap sliders**.',
    studentActivity: {
      title: 'Finish the 5-Part Mini Hero Card',
      instructions: [
        'Complete all **5 parts** inside the interactive sandbox below.',
        'Tune **Edge Padding** and **Item Gap** until balanced, then click Complete Mini Exercise.',
      ],
      deliverable: 'A clean **5-part Mini Hero** ready as a template for Challenge 02.',
    },
    learningCheckpoint:
      'You can build **adaptive Auto Layout stacks, Components**, and preview screens at **100% scale**.',
    keyTakeaways: [
      'Use **Auto Layout (`Shift + A`)** for every button and stack so edits never break spacing.',
      'Pair **`Hug contents`** on buttons/pills with **`Fill container`** on paragraphs and responsive card rows.',
      'Convert repeated UI into **Components** and always audit final scale in **Present Mode (`▶`)**.',
    ],
    miniChecks: [
      {
        id: 'm7-q1',
        question: 'Which resizing setting lets an Auto Layout button expand cleanly when its text gets longer?',
        options: ['Hug contents', 'Fixed width lock', 'Hidden clip'],
        correctIndex: 0,
        explanation:
          '**Hug contents** grows or shrinks the button cleanly around any label length.',
      },
      {
        id: 'm7-q2',
        question: 'Why should you click Play (Present mode) at 100% size instead of editing zoomed way in at 300%?',
        options: [
          'To check whether titles, paragraphs, and buttons are truly easy to read for real visitors',
          'Because Figma hides color swatches otherwise',
          'Because Play mode automatically exports PDFs',
        ],
        correctIndex: 0,
        explanation:
          'Previewing at **real 100% size** catches tiny body copy and cramped CTAs right away.',
      },
    ],
  },
];

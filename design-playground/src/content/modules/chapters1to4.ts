import type { Chapter } from '../../types/curriculum';

export const CHAPTERS_1_TO_4: Chapter[] = [
  {
    id: 'chapter-01',
    number: '01',
    slug: 'introduction-to-design',
    phase: 'phase-01',
    phaseLabel: 'Visual Foundations',
    title: 'Introduction to Design',
    subtitle: 'How visual thinkers **structure clarity first** — before touching fonts, colors, or Figma',
    learningObjective:
      'Think like a **visual communicator and problem solver**: define the audience, message priority, and visual intent before decorating.',
    durationMinutes: 30,
    accentColor: 'lime',
    introduction:
      'Good design is rarely about adding more decoration. Before opening Figma, seasoned designers answer two simple questions: **What must the viewer notice first**, and **what action should feel obvious next**?',
    terminology: [
      {
        term: 'Visual Communication',
        definition:
          'Translating ideas into **scale, contrast, and layout** so viewers grasp meaning in seconds.',
      },
      {
        term: 'Design Brief',
        definition:
          'Your project compass: **the goal**, **who reads it**, and **exact copy that cannot be dropped**.',
      },
      {
        term: 'Target Audience',
        definition:
          'The **real human context** — walking past a wall poster vs. scanning on a phone.',
      },
      {
        term: 'Creative Constraint',
        definition:
          'Real boundaries (**canvas ratio, word count, viewport width**) that sharpen decisions.',
      },
    ],
    topics: [
      {
        id: 'm1-t1',
        number: '1.1',
        title: 'What Is Design?',
        summary:
          'Design is **structured decision-making**: organizing words and visuals to remove confusion.',
        details: [
          '**Clarity before style:** Decoration asks "Does this look cool?" — design asks "**Does a stranger get the point in 3 seconds?**"',
          '**Every element has a job:** Size signals priority, spacing groups related facts, and color highlights the primary action.',
          '**Invisible craft works best:** When layout feels effortless to read, the viewer focuses on the message rather than fighting the interface.',
        ],
        exampleNote:
          'An airport departure board uses **large gate numbers**, clean alignment, and high contrast so rushed travelers never miss a flight.',
        mentorNote:
          'In studio critiques, always explain **why** an element is placed where it is. If your only reason is "it felt empty there," remove it.',
        diagram: 'what-is-design',
      },
      {
        id: 'm1-t2',
        number: '1.2',
        title: 'Design vs. Art',
        summary:
          'Art opens **personal interpretation**; visual design delivers **one unmistakable shared outcome**.',
        details: [
          '**Art asks questions:** If ten people stare at a painting and walk away with ten emotions, the artwork succeeded.',
          '**Design answers questions:** If ten users stare at a checkout screen and hesitate, the layout has a communication bug.',
          '**Expression still belongs in design:** Bold typography and color give character, as long as legibility and task flow stay intact.',
        ],
        exampleNote:
          'A gallery mural invites slow reflection, whereas an **emergency EXIT sign** must communicate in under one second.',
        mentorNote:
          'Never hide critical information (date, price, or CTA button) beneath artistic effects. Serve function first, then elevate taste.',
        diagram: 'design-vs-art',
        beforeAfter: {
          beforeTitle: 'Art-First Poster (Unclear Message)',
          beforeNote:
            'Decorative swirls overlap the **event title** and bury the **date & venue** in low-contrast gray.',
          afterTitle: 'Communication-First Design',
          afterNote:
            '**Dominant event title** hits first, crisp **date/venue block** sits second, and one **clear action pill** anchors the bottom.',
        },
      },
      {
        id: 'm1-t3',
        number: '1.3',
        title: 'How Human Eyes Scan First',
        summary:
          'People do not read screens word-for-word — they **scan size jumps, contrast anchors, and edges** first.',
        details: [
          '**Visual weight directs attention:** Larger scale, darker ink, and isolated whitespace always pull eyes before dense text.',
          '**Build a 1–2–3 sequence:** Decide explicitly what hits **#1 (Headline)**, **#2 (Supporting context)**, and **#3 (Action)**.',
          '**Flat sizing creates friction:** When title, date, and body share similar sizes, viewers feel tired and leave.',
        ],
        exampleNote:
          'On a concert poster, the **artist name** grabs from across the street, the **date/city** confirms logistics, and the **ticket link** closes the scan.',
        mentorNote:
          'Run the **3-Second Step-Back Test**: step two meters back from your monitor—can you still identify the #1 focal point immediately?',
        diagram: 'eye-sequence',
      },
      {
        id: 'm1-t4',
        number: '1.4',
        title: 'Design Solves Confusion',
        summary:
          'Cluttered drafts rarely come from weak tools — they come from **unclear information priority**.',
        details: [
          '**Audit confusion points first:** Before styling shadows or borders, list the top 2 questions a new visitor will ask.',
          '**Constraints guide layout:** A fixed **A3 poster** or **390px phone screen** forces you to cut fluff and highlight essentials.',
          '**Remove before adding:** Nine times out of ten, deleting one noisy box clarifies a screen faster than adding a new ornament.',
        ],
        exampleNote:
          'Putting a workshop room number inside a **high-contrast header badge** eliminates hallway confusion immediately.',
        mentorNote:
          'Whenever a layout feels "stuck," strip all color to grayscale and fix **size and spacing** first. Software never rescues unclear hierarchy.',
        diagram: 'problem-solving',
      },
      {
        id: 'm1-t5',
        number: '1.5',
        title: 'Design for Real Viewing Context',
        summary:
          'Viewing distance and device posture dictate **type scale, density, and word length**.',
        details: [
          '**Distance changes scale:** A hallway poster must read cleanly from **3 meters away** using short, bold display headlines.',
          '**Up-close screens reward rhythm:** Laptop and phone interfaces sit 40cm away, relying on scannable copy and clear tap targets.',
          '**Match reader vocabulary:** Speak in concrete, everyday terms your audience recognizes instead of internal jargon.',
        ],
        exampleNote:
          'A billboard uses **5 words max**, while a product landing page pairs a crisp headline with a 15-word explanation and one clear CTA.',
        mentorNote:
          'Always preview mobile layouts on a real phone and web heroes at **100% zoom**—zoomed-out Figma thumbnails lie about readability.',
        diagram: 'audience-fit',
      },
      {
        id: 'm1-t6',
        number: '1.6',
        title: 'The 4-Stage Studio Workflow',
        summary:
          'Reliable designers follow a repeatable loop: **Understand → Explore → Create → Review**.',
        details: [
          '**1. Understand:** Read the real copy, audience, and constraints before sketching a single rectangle.',
          '**2. Explore:** Sketch 3 quick thumbnail compositions on paper or wireframes to test different hierarchies fast.',
          '**3. Create & 4. Review:** Build your strongest direction cleanly in Figma, then critique alignment, contrast, and spacing objectively.',
        ],
        exampleNote:
          'Spending **5 minutes sketching 3 layout thumbnails** prevents 45 minutes of aimless pixel pushing inside Figma.',
        mentorNote:
          'Never fall in love with your very first draft. Exploring 2–3 structural options early is what separates students from senior designers.',
        diagram: 'design-process',
      },
    ],
    interactiveDemo: 'communication-compare',
    interactiveTitle: 'Compare Two Posters Side by Side',
    interactiveInstructions:
      'Switch between Poster A and Poster B to see how **size, order, and space** speed up reading.',
    studentActivity: {
      title: 'Spot the Better Poster',
      instructions: [
        'Compare **Poster A** and **Poster B** in the preview below.',
        'Track what your eyes hit **1st, 2nd, and 3rd** on each version.',
        'Summarize in **one short sentence** why Poster B reads faster.',
      ],
      deliverable: 'One sentence explaining what makes **Poster B** easier to read.',
    },
    learningCheckpoint:
      'You treat design as **clear problem-solving**, not just visual decoration.',
    keyTakeaways: [
      'Define **who is reading** and **what must land first** before picking colors or fonts.',
      'Visual flair fails whenever the **core message or primary action** gets buried.',
      'Trust the studio loop: **Understand → Explore → Create → Review**.',
    ],
    miniChecks: [
      {
        id: 'm1-q1',
        question: 'What is the main difference between fine art and everyday design?',
        options: [
          'Design is never allowed to look colorful or creative',
          'Design starts with a goal so everyone understands the message clearly',
          'Art cannot use words or digital tools',
        ],
        correctIndex: 1,
        explanation:
          'Art invites **many feelings**, while design delivers **one clear message** quickly.',
      },
      {
        id: 'm1-q2',
        question: 'Before picking colors in Figma, what should you check first?',
        options: [
          'Fancy glow effects and shadows',
          'Who the design is for and the real text you need to include',
          'Image download sizes',
        ],
        correctIndex: 1,
        explanation:
          'Knowing your **audience and real text** determines every size and layout priority.',
      },
    ],
  },
  {
    id: 'chapter-02',
    number: '02',
    slug: 'elements-of-design',
    phase: 'phase-01',
    phaseLabel: 'Visual Foundations',
    title: 'Elements of Design',
    subtitle: 'Master the **7 foundational visual building blocks** behind every poster, card, and UI screen',
    learningObjective:
      'Identify all **7 core visual elements** and diagnose immediately when a layout lacks **breathing space** or **value contrast**.',
    durationMinutes: 25,
    accentColor: 'cobalt',
    introduction:
      'Every sophisticated poster, brand system, or web app reduces to the same **7 visual ingredients**. Once your eye recognizes them individually, diagnosing why a layout feels cramped or washed-out becomes second nature.',
    terminology: [
      {
        term: 'Negative Space',
        definition:
          'Intentional **empty breathing room** that frames focal points and makes content calm to scan.',
      },
      {
        term: 'Value (Luminance)',
        definition:
          'How **light or dark** a surface or ink appears — the primary engine behind readable typography.',
      },
      {
        term: 'Shape vs. Form',
        definition:
          '**Shapes** are flat 2D containers; **Form** adds overlapping depth, light, and spatial layers.',
      },
    ],
    topics: [
      {
        id: 'm2-t1',
        number: '2.1',
        title: 'Line — Quiet Structure & Direction',
        summary:
          'Lines **divide sections cleanly**, anchor alignment rails, and steer the viewer’s eye without heavy boxes.',
        details: [
          '**Subtle beats heavy:** Hairline `1px` dividers organize rows cleanly without making a screen feel caged.',
          '**Directional flow:** Horizontal lines separate content tiers; vertical rules connect headings to metadata.',
          '**Use sparingly:** If spacing alone already separates two sections, skip the extra divider line.',
        ],
        exampleNote:
          'Editorial newspapers and clean SaaS dashboards rely on **subtle hairline rules** rather than thick bordered boxes around every item.',
        mentorNote:
          'Ask yourself before drawing a border: "**Can generous whitespace do this job cleaner than a line?**" Usually, yes.',
        diagram: 'line-demo',
      },
      {
        id: 'm2-t2',
        number: '2.2',
        title: 'Shape — Containers & Visual Tone',
        summary:
          'Every card, avatar, tag, and button starts as a **geometric shape** whose corners communicate personality.',
        details: [
          '**Sharp rectangles:** Communicate architectural precision, editorial authority, and discipline.',
          '**Rounded cards & pills:** Feel approachable, tactile, and immediately recognizable as interactive controls.',
          '**Scale contrast matters:** Pairing one oversized geometric motif with crisp small UI pills creates strong focal balance.',
        ],
        exampleNote:
          'Keep **corner radii consistent** across a family — for example, `16px` cards paired with full-pill buttons.',
        mentorNote:
          'Never mix four random border-radius sizes on one screen. Pick a deliberate radius scale and stick to it.',
        diagram: 'elements-matrix',
      },
      {
        id: 'm2-t3',
        number: '2.3',
        title: 'Form — Depth Through Layering',
        summary:
          'Intentional **overlap, lighting, and surface tone steps** tell users what sits closer in priority.',
        details: [
          '**Layering signals elevation:** Placing a crisp elevated card slightly over a quiet canvas establishes clear foreground vs. background.',
          '**Restrained shadows look richer:** Soft, diffused contact shadows feel architectural; muddy dark drop shadows look dated.',
          '**Tonal separation works flat too:** A `#FFFFFF` card on a `#FCFCFC` or `#F3F4F6` surface creates quiet depth without blur.',
        ],
        exampleNote:
          'A floating modal inspector over a dimmed backdrop immediately focuses attention on the active task.',
        mentorNote:
          'If you need a heavy black drop shadow just to make a card visible, fix the **background-to-card tone step** first.',
        diagram: 'form-depth',
      },
      {
        id: 'm2-t4',
        number: '2.4',
        title: 'Color — One Deliberate Focal Accent',
        summary:
          'Restrained **neutral surfaces** make a single **brand accent** command attention effortlessly.',
        details: [
          '**Neutrals carry 80–90% of UI:** Clean off-white canvases and charcoal ink prevent eye fatigue over long reading sessions.',
          '**Reserve accent for intent:** Apply your primary accent to active states, links, and the single most important CTA.',
          '**Too many bright colors cancel out:** When every card shouts in neon, the user loses the real focal action.',
        ],
        exampleNote:
          'One **Royal Violet (`#684AFF`) accent** against `#FCFCFC` canvas and `#0A0A0A` ink draws eyes straight to active controls.',
        mentorNote:
          'Design your entire screen in black, white, and gray first. Add your brand color last—only where you want clicks or emphasis.',
        diagram: 'color-focus',
      },
      {
        id: 'm2-t5',
        number: '2.5',
        title: 'Texture — Tactile Craft Without Noise',
        summary:
          'Subtle surface grids or paper grain add warmth, while **busy patterns behind small text destroy legibility**.',
        details: [
          '**Protect reading zones:** Always keep surfaces directly behind paragraphs solid, flat, and high-contrast.',
          '**Contain atmosphere intentionally:** Place subtle studio dot grids or photography inside dedicated frames or quiet margins.',
          '**Check contrast across every pixel:** Photos with bright highlights behind white text need a clean dark scrim or solid band.',
        ],
        exampleNote:
          'A faint `24px` studio grid works nicely behind interactive diagrams while keeping explanation cards solid `#FFFFFF`.',
        mentorNote:
          'Texture is seasoning, not the main dish. If the viewer notices the background pattern before your headline, dial its opacity down by half.',
        diagram: 'texture-surface',
      },
      {
        id: 'm2-t6',
        number: '2.6',
        title: 'Space — Active Structure, Not Leftover Area',
        summary:
          'Negative space is an **active design tool** that signals confidence, hierarchy, and visual calm.',
        details: [
          '**Whitespace separates ideas:** Wide outer margins and generous section gaps let viewers breathe between concepts.',
          '**Resist filling every corner:** Cramming decorative badges into blank spaces creates cognitive overload ("pengap").',
          '**Padding upgrades perceived quality:** Increasing card inner padding from `12px` to `24–32px` makes identical content feel twice as premium.',
        ],
        exampleNote:
          'Luxury editorial spreads and modern product heroes leave **40%+ open space** so the core headline and visual command full attention.',
        mentorNote:
          'When a screen feels cramped, **increase whitespace by 25% before changing fonts or colors**. Breathing room fixes more layouts than styling ever will.',
        diagram: 'space-breathing',
      },
      {
        id: 'm2-t7',
        number: '2.7',
        title: 'Value — Dark vs. Light Clarity',
        summary:
          'Value measures **brightness contrast** — the single biggest factor determining whether text is easy to read.',
        details: [
          '**Contrast beats hue:** Two different colors with identical brightness still blur together when reading small text.',
          '**Anchor primary ink high:** Deep architectural ink (`#0A0A0A`) on `#FCFCFC` gives crisp effortless scanning.',
          '**Soften secondary metadata carefully:** Keep muted captions readable (`#525256`–`#737373`) so accessibility never breaks.',
        ],
        exampleNote:
          'Passing **WCAG 4.5:1 luminance contrast** guarantees body copy remains legible on bright sunlit phone screens.',
        mentorNote:
          'Always run the **Grayscale Squint Test**: convert your screen mentally (or in Figma) to black-and-white. If hierarchy disappears, value contrast is too weak.',
        diagram: 'value-scale',
      },
    ],
    interactiveDemo: 'elements-explorer',
    interactiveTitle: 'Play With Basic Shapes & Space',
    interactiveInstructions:
      'Select shapes below, adjust **scale, rotation, and color**, and watch empty space spotlight one hero shape.',
    studentActivity: {
      title: 'Make a 3-Shape Balance Card',
      instructions: [
        'Arrange **1 circle, 1 square, and 1 line** in the composition canvas.',
        'Keep about **one-third empty background** so the frame breathes.',
        'Make one piece the **clear star** using size or a vivid fill.',
      ],
      deliverable: 'A balanced **3-shape layout** with one obvious focal point.',
    },
    learningCheckpoint:
      'You can spot the **7 visual elements** and balance **open space** with **Value contrast**.',
    keyTakeaways: [
      'Every visual artifact is composed of the same **7 elements** — diagnose them one by one.',
      '**Negative space** is active structure; protect breathing room before adding ornaments.',
      'Lock in strong **dark-vs-light Value contrast** before refining brand hues.',
    ],
    miniChecks: [
      {
        id: 'm2-q1',
        question: 'Which basic element is about lightness vs. darkness (helping words stay easy to read)?',
        options: ['Texture', 'Value', 'Line'],
        correctIndex: 1,
        explanation:
          '**Value** measures lightness vs. darkness — the foundation of readable type.',
      },
      {
        id: 'm2-q2',
        question: 'Why should beginners leave empty space around titles and buttons?',
        options: [
          'It gives eyes breathing room and makes main elements easy to spot',
          'Because Figma deletes items near corners automatically',
          'Because buttons disappear without empty margins',
        ],
        correctIndex: 0,
        explanation:
          '**Open space** separates sections cleanly so your main CTA stands out.',
      },
    ],
    linkedLabTool: 'composition',
  },
  {
    id: 'chapter-03',
    number: '03',
    slug: 'principles-of-design',
    phase: 'phase-01',
    phaseLabel: 'Visual Foundations',
    title: 'Principles of Design',
    subtitle: 'Practical **composition laws** that turn scattered elements into calm, unmistakable reading flow',
    learningObjective:
      'Audit and rescue messy layouts quickly using **Contrast, Balance, Hierarchy, Alignment, and Proximity**.',
    durationMinutes: 15,
    accentColor: 'orange',
    introduction:
      'Elements are your raw ingredients; **Principles are the cooking rules**. Mastering the **5 core layout laws** below lets you critique and fix almost any weak draft in under two minutes.',
    terminology: [
      {
        term: 'Visual Hierarchy',
        definition:
          'Deliberate jumps in scale and weight that guide eyes strictly from **#1 Headline → #2 Details → #3 Action**.',
      },
      {
        term: 'Gestalt Proximity',
        definition:
          'Grouping related facts **closely together** (`6–10px`) while giving separate sections **wider gaps** (`28–48px`).',
      },
      {
        term: 'Optical Alignment',
        definition:
          'Anchoring titles, body text, and buttons to one **shared invisible rail** so layouts feel disciplined.',
      },
    ],
    topics: [
      {
        id: 'm3-t1',
        number: '3.1 · CORE',
        title: 'Contrast — Make Differences Decisive',
        summary:
          'Subtle differences look accidental; **bold, unmistakable contrast** signals intentional design.',
        details: [
          '**Jump scales confidently:** A `16px` paragraph next to an `18px` title feels muddy; pairing `16px` body with a `44–56px` headline reads cleanly.',
          '**Separate primary vs. secondary actions:** Make your main CTA a solid dark pill, and demote secondary choices to clean inline text links.',
          '**Combine weight + tone:** Pair bold dark headlines (`#0A0A0A`) with lighter regular body copy (`#525256`) for effortless layer separation.',
        ],
        exampleNote:
          'A solid `#0A0A0A` primary CTA beside an understated text link tells users immediately which action matters most.',
        mentorNote:
          'Remember Robin Williams’ classic studio rule: "**If two items are not meant to be the same, make them very different.**"',
        diagram: 'principles-diagram',
      },
      {
        id: 'm3-t2',
        number: '3.2 · CORE',
        title: 'Balance — Visual Weight Equilibrium',
        summary:
          'Distribute visual mass evenly across the frame — either **centered for formality** or **asymmetric for modern energy**.',
        details: [
          '**Symmetrical balance:** Mirrors weight around a center axis—ideal for ceremonial titles, galleries, and calm focal frames.',
          '**Asymmetrical balance:** Counterweights a large bold headline on the left with a concise text + CTA stack or visual object on the right.',
          '**Weight isn’t just size:** A small vivid accent or dark solid block carries as much visual pull as a much larger pale shape.',
        ],
        exampleNote:
          'Modern Swiss web heroes pair a **heavy left-column headline** with a compact right-column explanation + button for dynamic equilibrium.',
        mentorNote:
          'Imagine your canvas balanced on a central fulcrum. If the left half feels like it would tip downward, shift mass or add a counterweight on the right.',
        diagram: 'balance-compare',
      },
      {
        id: 'm3-t3',
        number: '3.3 · CORE',
        title: 'Hierarchy — Orchestrate 1 → 2 → 3',
        summary:
          'Guide every reader effortlessly through **exactly three visual tiers** so nothing competes for attention.',
        details: [
          '**One dominant star per screen:** Every viewport should have one clear #1 headline or visual anchor that wins at first glance.',
          '**If everything shouts, nothing is heard:** Making four lines bold and colorful flattens hierarchy back to zero.',
          '**Test scan speed:** Readers should grasp **Title (#1) → Core Value (#2) → Action (#3)** without backtracking.',
        ],
        exampleNote:
          'Event card order: **Event Name (`36px` Bold)** → **Date & Venue (`15px` Medium)** → **Reserve Seat (Solid CTA)**.',
        mentorNote:
          'During desk critique, point to your screen and count aloud: "One, two, three." If your eyes bounce randomly, tone down competing elements.',
        diagram: 'hierarchy-pyramid',
        beforeAfter: {
          beforeTitle: 'Flat Visual Hierarchy',
          beforeNote:
            'Every line sits centered at **15px** in similar medium gray—forcing readers to hunt for the title and CTA.',
          afterTitle: 'Clear 1–2–3 Scan Order',
          afterNote:
            '**Bold Display Title** leads first → **Structured Date Block** supports second → **Solid Action Pill** closes third.',
        },
      },
      {
        id: 'm3-t4',
        number: '3.4 · CORE',
        title: 'Alignment — Share One Invisible Rail',
        summary:
          'Every element should visually connect to **at least one other element** along a straight horizontal or vertical edge.',
        details: [
          '**Consistent left edges read fastest:** Left-aligning headings, body copy, and buttons creates a clean ruler rail for Western reading.',
          '**Avoid mixed alignments in one card:** Centering a heading above left-aligned bullets breaks structural tension.',
          '**Align top baselines across columns:** In multi-column rows, starting headings on the exact same horizontal datum line looks crisp and architectural.',
        ],
        exampleNote:
          'Snapping a card’s category label, headline, body paragraph, and button to **one shared left margin** upgrades tidiness instantly.',
        mentorNote:
          'Turn on vertical guides in Figma and check how many stray X-coordinates exist. Fewer alignment rails almost always means a cleaner layout.',
        diagram: 'principles-mistakes',
      },
      {
        id: 'm3-t5',
        number: '3.5 · CORE',
        title: 'Proximity — Group by Distance',
        summary:
          'Items that belong together must sit **tightly grouped**; unrelated blocks need **visibly wider separation**.',
        details: [
          '**Inner gaps < Outer gaps:** Keep a heading closer to its own paragraph (`8–12px`) than to the section above it (`32–56px`).',
          '**Eliminate "floating" captions:** Equal spacing between every row leaves readers guessing which label belongs to which card.',
          '**Grouping reduces borders:** Smart proximity organizes complex screens cleanly without wrapping every block in a box.',
        ],
        exampleNote:
          'Keep **Event Date + Time** `6px` apart as one unified metadata unit, separated by `28px` from the Register button below.',
        mentorNote:
          'Double-check your section headers: a common beginner bug is leaving equal margin above and below a subheading. Always tighten space below it so it hugs its own content.',
        diagram: 'proximity-grouping',
      },
      {
        id: 'm3-t6',
        number: '3.6 · BONUS',
        title: 'Emphasis — One Focal Action',
        summary:
          'Spotlight **one primary call-to-action** per viewport so users never hesitate between equal-looking buttons.',
        details: [
          '**One solid primary button:** Give your top action the highest contrast fill (`#0A0A0A` or brand accent).',
          '**Demote secondary paths:** Style alternative options as quiet text links or subtle outlined buttons.',
          '**Name the exact outcome:** Clear verbs like "Enter Playground" beat vague labels like "Click Here."',
        ],
        exampleNote:
          'Pairing one solid **"Start Module 01"** pill with a quiet **"View Overview →"** link clarifies the next step instantly.',
        mentorNote:
          'If a hero has three identical bright buttons side by side, users experience decision paralysis. Pick one winner.',
        diagram: 'emphasis-spotlight',
      },
      {
        id: 'm3-t7',
        number: '3.7 · BONUS',
        title: 'Repetition — Build Visual Memory',
        summary:
          'Repeating **type styles, spacing units, and card anatomy** helps users scan screens effortlessly.',
        details: [
          '**Teach once, reuse everywhere:** Once a reader decodes Card 01, identical layout anatomy lets them scan Cards 02–07 at 3× speed.',
          '**Lock system tokens:** Keep border thickness, corner radius, and badge styles consistent across sibling components.',
          '**Break repetition only for emphasis:** A single dark summary card stands out precisely because surrounding cards stay light.',
        ],
        exampleNote:
          'Every learning path card shares the same visual thumbnail ratio, bold title scale, and hover arrow cue.',
        mentorNote:
          'Inconsistency feels amateur faster than simplicity ever does. Reuse existing component patterns before inventing a new card variant.',
        diagram: 'repetition-cards',
      },
      {
        id: 'm3-t8',
        number: '3.8 · BONUS',
        title: 'Rhythm — Pacing Long Pages',
        summary:
          'Alternate **dense information blocks with calm visual pauses** so long scrolls feel engaging rather than tiring.',
        details: [
          '**Vary visual cadence:** Follow an interactive lab or multi-column grid with a high-contrast dark summary strip.',
          '**Repeat spacing intervals:** Consistent `48px` or `64px` section breaks act like musical beats guiding scroll speed.',
          '**Avoid monotonous wall grids:** Repeating ten identical gray boxes in a row puts readers to sleep.',
        ],
        exampleNote:
          'A crisp `#0A0A0A` **"3 Studio Rules"** summary band provides a clean mental breather between hands-on demos and quiz questions.',
        mentorNote:
          'Zoom your whole page out to 25% in Figma—does the vertical scroll show a deliberate rhythm of light, visual, and focal bands?',
        diagram: 'rhythm-bands',
      },
      {
        id: 'm3-t9',
        number: '3.9 · BONUS',
        title: 'Unity — One Cohesive Family',
        summary:
          'Step back and verify that **every page, modal, and button feels authored by the same studio**.',
        details: [
          '**Shared DNA across pages:** Consistent typography pairing (`Poppins` + `Montserrat` + `Plus Jakarta Sans`) ties every route together.',
          '**One palette system:** Ground (`#FCFCFC`), Ink (`#0A0A0A`), Surface (`#F3F4F6`), and Accent (`#684AFF`) unify the whole experience.',
          '**Trim orphan styles:** Remove stray shadows, gradients, or icon styles that contradict your core visual language.',
        ],
        exampleNote:
          'Unifying the Hero, Explore modal, and Learn header onto the same `#FCFCFC` studio canvas makes navigation feel seamless.',
        mentorNote:
          'Before shipping, open three pages side by side. If one section looks borrowed from another website, bring its spacing and colors back in line.',
        diagram: 'unity-check',
      },
    ],
    interactiveDemo: 'principles-before-after',
    interactiveTitle: 'Fix a Messy Poster Step by Step',
    interactiveInstructions:
      'Start on Ineffective (Before), then toggle **Hierarchy, Alignment, Proximity, and Contrast** to watch each fix transform clarity.',
    studentActivity: {
      title: 'Spot & Fix 4 Layout Bugs',
      instructions: [
        'Switch to **Ineffective (Before)** in the demo below.',
        'Spot four bugs: **flat hierarchy, scattered edges, equal gaps, and weak contrast**.',
        'Toggle all **4 fixes on** and note which rule clarified the poster fastest.',
      ],
      deliverable: 'Identify which single fix gave the **biggest readability boost**.',
    },
    learningCheckpoint:
      'You can diagnose messy layouts and fix **hierarchy, alignment, and spacing**.',
    keyTakeaways: [
      'Master the core 5 first: **Contrast, Balance, Hierarchy, Alignment, and Proximity**.',
      'Anchor content to **shared straight edges** and make **inner gaps tighter than section gaps**.',
      'Commit to a clear **1 → 2 → 3 scan order** before adding visual polish.',
    ],
    miniChecks: [
      {
        id: 'm3-q1',
        question: 'A title sits far away from its own paragraph and super close to the box above it. Which rule did it break?',
        options: ['Proximity (Grouping)', 'Repetition', 'Unity'],
        correctIndex: 0,
        explanation:
          '**Proximity** groups related titles close to their own paragraphs.',
      },
      {
        id: 'm3-q2',
        question: 'Why is left alignment usually easier for beginners than centering everything?',
        options: [
          'A straight left edge gives eyes one clean rail to follow down the page',
          'Figma cannot center text',
          'Centered text loses colors automatically',
        ],
        correctIndex: 0,
        explanation:
          'A **straight left rail** gives every text block instant structure.',
      },
    ],
  },
  {
    id: 'chapter-04',
    number: '04',
    slug: 'typography-and-color-theory',
    phase: 'phase-01',
    phaseLabel: 'Visual Foundations',
    title: 'Typography & Color Theory',
    subtitle: 'Set **readable type scales, breathing line-height**, and **high-contrast color systems** with confidence',
    learningObjective:
      'Build clean typographic hierarchy, calibrate **line-height and line length**, and verify **WCAG 4.5:1 color contrast**.',
    durationMinutes: 35,
    accentColor: 'lime',
    introduction:
      'Over **85% of interface design is typography and surface tone**. Learning a few disciplined rules for font scale, line spacing, and color proportion immediately makes your work look intentional and easy to read.',
    terminology: [
      {
        term: 'Typeface vs. Font',
        definition:
          '**Typeface** is the whole family (e.g., Poppins); **Font** is one specific weight/cut (e.g., Poppins Bold 700).',
      },
      {
        term: 'Tracking (Letter Spacing)',
        definition:
          'Horizontal gap between characters — slightly **tight (`-0.03em`)** on big titles, neutral on body text.',
      },
      {
        term: 'Leading (Line Height)',
        definition:
          'Vertical distance between lines — **tight (`1.05–1.15`)** on display headlines, **airy (`1.55–1.7`)** on paragraphs.',
      },
      {
        term: 'WCAG 4.5:1 Contrast',
        definition:
          'Accessibility benchmark ensuring foreground text stays crisp and legible against its background.',
      },
    ],
    topics: [
      {
        id: 'm4-t1',
        number: '4.1',
        title: 'Typeface vs. Font Weight',
        summary:
          'Start with **one versatile typeface family** and create hierarchy through **size and weight** before adding a second font.',
        details: [
          '**Weight contrast does heavy lifting:** Pairing `Bold (700)` headlines with `Regular (400)` or `Medium (500)` body creates instant order.',
          '**Check x-height for UI:** Clean grotesks like **Plus Jakarta Sans, Inter, or Montserrat** stay sharp even at `14–16px` on phones.',
          '**Avoid thin weights on small copy:** `Light (300)` text under `16px` vanishes on lower-resolution screens.',
        ],
        exampleNote:
          'Using **Poppins Bold** for display headlines and **Plus Jakarta Sans Regular** for reading copy keeps headings bold while paragraphs feel effortless.',
        mentorNote:
          'If you struggle picking fonts, limit yourself to **one strong sans-serif family** with 3 weights (`400`, `600`, `700`)—you can build world-class UI with just that.',
        diagram: 'type-anatomy',
      },
      {
        id: 'm4-t2',
        number: '4.2',
        title: 'Sans Serif, Serif & Display Roles',
        summary:
          'Match font category to its job: **Sans Serif for UI clarity**, **Serif for editorial voice**, and **Display for large hooks only**.',
        details: [
          '**Sans Serif:** Clean stroke terminals built for navigation bars, forms, labels, and crisp screen paragraphs.',
          '**Serif:** Classic bookish contrast suited for long-form essays, fashion, architecture, and expressive pull quotes.',
          '**Display:** High personality—reserve strictly for **32px+ hero titles**, never for body paragraphs or buttons.',
        ],
        exampleNote:
          'A magazine spread can pair an expressive **Serif headline** with clean **Sans-Serif body copy** so articles stay comfortable to read.',
        mentorNote:
          'Never set `12–14px` body paragraphs in a decorative Display font—expressiveness should never slow down reading speed.',
        diagram: 'font-styles',
      },
      {
        id: 'm4-t3',
        number: '4.3',
        title: '4 Essential Typographic Levers',
        summary:
          'Control **Size, Weight, Line Height, and Measure (Line Width)** to make any page pleasant to read.',
        details: [
          '**Scale ratio:** Keep primary headlines at least **2.5× to 3.5× larger** than your `15–16px` body text.',
          '**Opposite line-heights:** Set large stacked headlines tight (`1.04–1.12`) so lines lock together, and body copy airy (`1.6–1.7`) so eyes track easily.',
          '**Protect line length (Measure):** Cap paragraphs around **45–65 characters (`max-w-[60ch]`)** so eyes never lose their place sweeping across wide monitors.',
        ],
        exampleNote:
          'Tightening a `52px` headline’s line height from `1.5` down to `1.06` immediately turns loose words into a cohesive graphic block.',
        mentorNote:
          'Wide full-screen paragraphs (`100+` characters per line) are the #1 readability killer on desktop websites. Always constrain text width with `max-w`!',
        diagram: 'type-levers',
      },
      {
        id: 'm4-t4',
        number: '4.4',
        title: 'Font Pairing Without Guesswork',
        summary:
          'Cap every project at **two typefaces max**: one distinct heading voice + one ultra-clean reading workhorse.',
        details: [
          '**Pair by contrast, not similarity:** Two nearly identical sans-serifs look like a mistake; pair distinct geometry or serif + sans.',
          '**Assign strict roles:** Document clearly which face handles `H1–H2`, UI buttons, and long-form body prose.',
          '**Use monospace purposefully:** Reserve monospace strictly for **technical specs, step numbers, or code values**.',
        ],
        exampleNote:
          'This studio pairs **Poppins** (geometric display headlines), **Montserrat** (crisp UI labels), and **Plus Jakarta Sans** (calm body prose).',
        mentorNote:
          'If a viewer cannot immediately tell why you added a third font, delete it.',
        diagram: 'font-pairing',
      },
      {
        id: 'm4-t5',
        number: '4.5',
        title: 'The 60–30–10 Color Proportion Rule',
        summary:
          'Keep **60% calm canvas**, **30% structural surfaces & ink**, and **10% vivid accent** for balanced visual harmony.',
        details: [
          '**60% Dominant Canvas:** Light off-white (`#FCFCFC`) or deep charcoal ground that gives everything breathing room.',
          '**30% Secondary Structure:** Elevated cards (`#FFFFFF`), recessed surfaces (`#F3F4F6`), borders, and primary dark text (`#0A0A0A`).',
          '**10% Focal Accent:** One signature hue (`#684AFF` violet or `#FF8A3D` amber) reserved strictly for active states and primary focal points.',
        ],
        exampleNote:
          'Notice how a tiny `#684AFF` badge feels crisp and energetic on `#FCFCFC`, whereas painting the whole screen purple would exhaust the eye.',
        mentorNote:
          'Beginners use too much accent color. Cut your accent usage in half and watch your entire interface feel immediately more sophisticated.',
        diagram: 'color-wheel',
      },
      {
        id: 'm4-t6',
        number: '4.6',
        title: 'Accessible Contrast & Surface Pairing',
        summary:
          'Test every text-on-surface pair for **WCAG 4.5:1 contrast** so labels stay legible for every eye.',
        details: [
          '**Check button ink carefully:** Bright yellow, lime, or light orange buttons demand **dark ink (`#0A0A0A`)**, not white text.',
          '**Avoid pale gray on white:** Light `#A3A3A3` captions fail contrast on white backgrounds—darken body/meta copy to `#525256` or `#737373`.',
          '**Large text gets slightly more leeway:** Headlines above `24px` Bold pass AA at `3:1`, while normal body copy needs `4.5:1+`.',
        ],
        exampleNote:
          'Deep `#0A0A0A` on `#FCFCFC` achieves **`19.5:1` contrast**, keeping reading fatigue near zero even across long modules.',
        mentorNote:
          'Never judge contrast purely on a maxed-out MacBook Pro display in a dark room. Lower your screen brightness to 30%—if text fades, darken it.',
        diagram: 'color-contrast',
      },
      {
        id: 'm4-t7',
        number: '4.7',
        title: 'Color Meaning Depends on Context',
        summary:
          'Colors do not carry rigid universal meanings — **surrounding layout, saturation, and brand voice** shape emotion.',
        details: [
          '**Context rewrites emotion:** Bright red on a concert poster feels bold and iconic; red inside a form input signals an error.',
          '**Saturation shifts mood:** Desaturated muted tones feel calm and editorial; high-chroma accents feel energetic and kinetic.',
          '**Always judge inside real layouts:** A swatch that looks great on a palette card can feel overwhelming once stretched across a full navbar.',
        ],
        exampleNote:
          'Preview every chosen HEX directly on **real headline text, buttons, and cards** before finalizing your palette.',
        mentorNote:
          'Skip generic "red = anger, blue = trust" internet charts. Judge every color strictly by **contrast, proportion, and audience fit**.',
        diagram: 'color-context',
      },
    ],
    interactiveDemo: 'typography-and-color',
    interactiveTitle: 'Test Fonts, Spacing & Color Contrast Live',
    interactiveInstructions:
      'Experiment with **headline scale and line height** up top, then verify **text contrast ratios** below.',
    studentActivity: {
      title: 'Test a Title & Color Pair',
      instructions: [
        'Type **CREATIVE FREQUENCY** in the font playground and tighten headline spacing (~**1.0**).',
        'Test two color swatches below until body copy earns a passing **4.5:1 badge**.',
      ],
      deliverable: 'One clean **font pair** + **high-contrast palette** ready for Figma.',
    },
    learningCheckpoint:
      'You can set **tight headline leading**, limit font families cleanly, and test **4.5:1 contrast**.',
    keyTakeaways: [
      'Use **tight line-height (~1.08)** on huge display titles and **airy spacing (~1.65)** with `max 65ch` width on body text.',
      'Follow **60–30–10 color proportion**: calm neutral canvas, clean structural surfaces, restrained accent.',
      'Verify **4.5:1 contrast** inside the real layout—never pick colors from isolated swatches alone.',
    ],
    miniChecks: [
      {
        id: 'm4-q1',
        question: 'How should line spacing differ between a huge 56px title and a normal 16px paragraph?',
        options: [
          'Big titles need tighter line spacing (~1.0); small paragraphs need comfy extra space (~1.5)',
          'Both should always use tight 0.9 spacing',
          'Paragraphs should have zero space between lines',
        ],
        correctIndex: 0,
        explanation:
          '**Tight line height** locks big headlines together; **open spacing** keeps body lines readable.',
      },
      {
        id: 'm4-q2',
        question: 'Does red ALWAYS mean danger, or does blue ALWAYS mean corporate?',
        options: [
          'Yes, colors never change meaning anywhere in the world',
          'No — color feeling changes depending on context, culture, and how you pair it',
          'Only warm colors can ever be readable',
        ],
        correctIndex: 1,
        explanation:
          'Color mood shifts with **context and layout** — always test inside your design.',
      },
    ],
    linkedLabTool: 'typography',
  },
];

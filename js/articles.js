/* Local illustrated images (index 0-3). Custom/database articles can still use a full URL. */
const IMG = [
  "themulbeleaf/img-sketching.webp", "themulbeleaf/img-journaling.webp",
  "themulbeleaf/img-pens.webp", "themulbeleaf/img-paper.webp"
];

const u = (i, w = 1000) => {
  if (typeof i === "string" && (i.startsWith("http") || i.startsWith("data:") || i.startsWith("themulbeleaf/"))) return i;
  const idx = typeof i === "number" ? i : 0;
  return IMG[idx % IMG.length];
};


// ---- Affiliate links: put YOUR Amazon Associates tag here (one place) ----
const AMAZON_TAG = "YOUR-TAG-20";
const aff = (label, query) =>
  `<a href="https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMAZON_TAG}" target="_blank" rel="sponsored nofollow noopener noreferrer">${label}</a>`;

// Builds the body of a "best X" buying guide from a simple description.
const guide = (g) => [
  ["p", g.intro],
  ["h", "Quick Picks: Which One Should You Choose?"],
  ["ul", g.quick.map(([label, name]) => `${label}: ${aff(name, name)}`)],
  ["img", g.img, g.caption],
  ...g.items.flatMap((it, i) => [
    ["h", `${i + 1}. ${it.name}`],
    ["p", `${it.text} ${aff(`${it.cta} ${it.name}`, it.name)}.`],
    ["p", `Who it suits: this option is worth considering if its main strengths match the way you plan to use your supplies. Look at the exact version, size, colour selection, tip or nib details, and what is included in the package before ordering. Product names can cover several variations, so check the listing carefully rather than assuming every version is identical.`]
  ]),
  ["h", g.tableTitle],
  ["table", [g.cols, ...g.rows]],
  ["h", g.chooseTitle],
  ["ul", g.choose],
  ["h", "What to Look for Before You Buy"],
  ["p", `Before choosing, think about how you will actually use this item rather than buying the biggest set or the most expensive version. Consider comfort, the paper or surface you use it on, how often you expect to reach for it, and whether replacement supplies are easy to find. A product that fits your routine is usually more useful than one with lots of features you never use.`],
  ["h", "A Practical Way to Test Your Supplies"],
  ["p", `If possible, test the item on the kind of page or material you plan to use. For writing tools, try a few lines, check drying time, and notice whether the tip feels comfortable. For art supplies, make a small sample using light pressure and then darker layers. For notebooks and paper, test on a back page to check show-through, bleed-through, texture, and how easily the page lies flat. These small checks can help you avoid buying something that does not suit your habits.`],
  ["h", "Common Beginner Buying Mistakes"],
  ["ul", ["Buying a large bundle before you know which colours, sizes, or features you use most.", "Choosing based only on online photos without checking dimensions, tip size, paper details, or refill availability.", "Expecting every tool to work equally well on every paper surface.", "Keeping supplies unused because you feel you need a perfect project first. Try them on practice pages and learn as you go."]],
  ["h", "Frequently Asked Questions"],
  ...g.faq.map(([q, a]) => ["p", `<strong>${q}</strong> ${a}`]),
  ["hr"],
  ["p", "<em>Some links may be affiliate links. Prices and availability change, so check the current listing before you buy.</em>"]
];

const link = (id, text) => `<a href="article.html?id=${id}">${text}</a>`;

// Default articles array with author and date
const DEFAULT_ARTICLES = [
  {
    id: "beginner-sketching-starter-kit",
    seo_title: "Drawing Supplies for Beginners: 5 Essentials to Start Sketching",
    seo_description: "A simple sketching starter kit for beginners: a few graphite pencils, an eraser, a sharpener and a sketchbook. What to buy first and what can wait.",
    cat: "sketching",
    tags: ["beginners", "pencils", "sketchbook"],
    img: 0,
    min: 6,
    author: "The Day Diary Editorial",
    date: "October 15, 2026",
    title: "Drawing Supplies for Beginners: 5 Essentials You Actually Need",
    ex: "Starting drawing? These five affordable essentials are enough for beginner sketches, plus the supplies you can skip until you need them.",
    body: [
      ["p", "You can begin sketching without buying a large art set. A few graphite pencils, a sketchbook, an eraser and a sharpener cover the basics for learning lines, shapes and shading. Start with tools you will use regularly, then add specialist supplies when a drawing technique calls for them."],
      ["h", "5 Essential Drawing Supplies for Beginners"],
      ["ul", [
        `<strong>Graphite pencils (HB, 2B, 4B):</strong> a small range gives you light construction lines and darker shading. ${aff("Browse graphite sketching pencil sets", "graphite sketching pencil set")}.`,
        `<strong>A sketchbook:</strong> choose general-purpose paper that feels good under your hand. ${aff("See beginner sketchbooks", "sketchbook for beginners")}.`,
        `<strong>A kneaded eraser:</strong> it lifts graphite gently without leaving crumbs. ${aff("Check kneaded erasers", "kneaded eraser")}.`,
        `<strong>A precision eraser:</strong> useful for crisp highlights and small corrections. ${aff("See precision erasers", "Tombow Mono Zero eraser")}.`,
        `<strong>A good sharpener:</strong> a sharp point makes every pencil feel better. ${aff("Browse pencil sharpeners", "pencil sharpener for artists")}.`
      ]],
      ["img", 0, "A small, versatile kit often goes further than a full drawer of supplies."],
      ["h", "Drawing Supplies You Can Skip at First"],
      ["p", "Skip the giant 72-piece sets, the full range of blending stumps and expensive markers for now. Spend your first few weeks learning how pressure, grip and different pencil grades change a line, because that skill matters more than any tool. Once you know you love drawing, you can add fineliners, markers or watercolor with a clear idea of why you want them."],
      ["q", "The best sketchbook is the one you are happy to fill with bad drawings."],
      ["h", "Easy Drawing Practice Ideas for Beginners"],
      ["ul", [
        "Draw for ten minutes a day, even if it is just a mug or your hand.",
        "Fill pages without tearing them out. Progress is easier to see in a full book.",
        "Date each page so you can look back and notice how much you have improved."
      ]],
      ["p", `When you are ready to upgrade, our guides to the ${link("best-drawing-pencils-for-beginners", "best drawing pencils for beginners")} and the ${link("best-sketchbooks-for-beginners", "best sketchbooks for beginners")} are a good next step.`]
    ]
  },
  {
    id: "how-to-start-a-bullet-journal",
    seo_title: "How to Start a Bullet Journal for Beginners: Simple Setup",
    seo_description: "How to start a bullet journal: the few supplies you need, the pages to set up first and simple habits that make journaling easy to keep up.",
    cat: "journaling",
    tags: ["bullet-journal", "beginners", "notebooks"],
    img: 1,
    min: 6,
    author: "Amina R.",
    date: "October 18, 2026",
    title: "How to Start a Bullet Journal: A Simple Beginner Setup",
    ex: "Learn the simple bullet journal setup, what pages to create first, and how to keep planning without making it complicated.",
    body: [
      ["p", "A bullet journal is a customizable notebook for keeping tasks, plans, notes and reminders in one place. The easiest beginner setup is intentionally simple: use a notebook and pen, create a few practical pages, and adjust the system as you discover what helps you."],
      ["h", "Bullet Journal Supplies: What You Need to Start"],
      ["ul", [
        `<strong>A dotted notebook:</strong> the dots guide your lines without getting in the way. ${aff("Browse dotted notebooks", "dotted notebook A5")}.`,
        `<strong>A pen you love writing with:</strong> a smooth gel pen or fineliner works well. ${aff("See gel pens for journaling", "gel pens for journaling")}.`,
        `<strong>A ruler:</strong> handy for tidy boxes and columns. ${aff("Check clear rulers", "clear ruler 30cm")}.`,
        `<strong>Optional extras:</strong> ${aff("washi tape", "washi tape set")}, ${aff("pastel highlighters", "pastel highlighters")} and ${aff("sticky tabs", "page flags sticky tabs")}.`
      ]],
      ["img", 1, "Start simple. You can always add colour and decoration later."],
      ["h", "4 Bullet Journal Pages to Create First"],
      ["ul", [
        "<strong>Index:</strong> a running list of what is on each page, so you can find things later.",
        "<strong>Future log:</strong> a bird’s-eye view of the months ahead for dates and deadlines.",
        "<strong>Monthly spread:</strong> a calendar page plus a short task list.",
        "<strong>Daily log:</strong> quick notes, tasks and events, written as the day goes."
      ]],
      ["q", "A journal that gets used beats a journal that looks perfect."],
      ["h", "How to Keep Your Bullet Journal Easy to Maintain"],
      ["p", "Keep your setup time short. Two or three minutes each evening to plan the next day is more useful than an hour of decorating once a month. If you miss a few days, simply start again on a fresh page without trying to catch up. There is no wrong way to do this, and a slightly messy journal that gets used will always beat a beautiful one that sits unopened."],
      ["p", `Ready to pick a notebook? Our comparison of the ${link("best-notebooks-for-bullet-journaling", "best notebooks for bullet journaling")} shows how three popular options differ in paper and feel.`]
    ]
  },
  {
    id: "sketchbook-paper-weight-explained",
    seo_title: "Sketchbook Paper GSM Guide: What Weight Is Best for Drawing?",
    seo_description: "What paper weight means for sketchbooks, how gsm and lb compare, and which weight suits pencil, pen, markers and light watercolor washes.",
    cat: "paper",
    tags: ["paper", "paper-weight", "sketchbook"],
    img: 3,
    min: 7,
    author: "The Day Diary Editorial",
    date: "October 20, 2026",
    title: "Sketchbook Paper GSM Explained: Choose the Right Paper for Your Art",
    ex: "Confused by sketchbook GSM? Learn what paper weight means and choose paper for pencils, ink, markers, and watercolor.",
    body: [
      ["p", "Paper weight is commonly shown as GSM (grams per square metre) or pounds (lb), and it gives you a useful clue about how substantial a sheet is. Heavier paper often handles more wet media, but the best choice depends on your tools: pencil sketches do not need the same paper as watercolor. Paper texture and coating matter, too."],
      ["h", "Sketchbook Paper Weights: Which GSM Is Best?"],
      ["table", [
        ["Weight (approx.)", "Feels like", "Best for"],
        ["Under 100 gsm", "Light, everyday paper", "Pencil, charcoal, quick pen sketches"],
        ["100–150 gsm", "Medium, sturdier", "Fineliners: Precise Lines for Drawing and Notes, light markers, mixed practice"],
        ["150–200 gsm", "Heavy drawing paper", "Heavier markers and light watercolor washes"],
        ["300 gsm and up", "Thick, board-like", "Watercolor and wet techniques"]
      ]],
      ["img", 3, "The right paper makes the same pencil or pen feel completely different."],
      ["h", "Paper Texture, Finish and Binding Matter Too"],
      ["ul", [
        "<strong>Texture (tooth):</strong> a little texture grabs graphite and charcoal; smooth paper suits fineliners and markers.",
        "<strong>Colour:</strong> bright white feels crisp, while cream is gentler on the eyes.",
        "<strong>Binding:</strong> spiral books lie flat, while sewn or hardbound books look neat and feel more like a keepsake."
      ]],
      ["h", "Choose Paper Based on Your Drawing Medium"],
      ["p", `For graphite and charcoal, a general-purpose sketchbook is plenty. For fineliners and ink, look for smoother, medium-weight paper to reduce feathering. For alcohol markers, choose paper made for markers or place a backing sheet underneath to protect the next page. See how this plays out in our guide to the ${link("best-sketchbooks-for-beginners", "best sketchbooks for beginners")}.`],
      ["p", "If you are unsure, test a small area on the last page of a sketchbook before committing your best drawing. A quick test with your favourite pen or marker will tell you more than any number on the label."]
    ]
  },
  {
    id: "pen-types-explained",
    seo_title: "Gel vs Ballpoint vs Fountain Pens: Which Pen Should You Choose?",
    seo_description: "A beginner guide to pen types: gel, ballpoint, fineliner, fountain and brush pens, what each does best and which to try first.",
    cat: "pens",
    tags: ["pens", "beginners", "fineliner", "gel-pens", "fountain-pens", "brush-pens"],
    img: 2,
    min: 6,
    author: "The Day Diary Editorial",
    date: "October 22, 2026",
    title: "Gel vs Ballpoint vs Fountain Pen: Differences and Best Uses",
    ex: "Compare gel, ballpoint, fountain, fineliner, and brush pens by writing feel, ink, and best uses before choosing one.",
    body: [
      ["p", "Gel, ballpoint, fountain and fineliner pens can feel very different on paper. The right choice depends on what you are writing, whether you need quick-drying ink, how much line control you want, and whether you are using the pen for notes, journaling or drawing."],
      ["h", "Gel Pens: Smooth, Vivid Writing"],
      ["p", `Smooth, vivid and comfortable for long writing sessions, gel pens are a favourite for journaling and colour coding. The trade-off is that they can smudge on glossy paper and may take a moment to dry, especially if you are left-handed. ${aff("Browse gel pens", "gel pens set")}.`],
      ["h", "Fineliners"],
      ["p", `Felt or plastic-tip pens that give a clean, consistent line. Many use pigment ink, which tends to resist water and fading better than ordinary ink, making fineliners a strong choice for sketching and outlining. ${aff("See fineliners", "fineliner pens set")}.`],
      ["h", "Fountain Pens: Refillable and Expressive"],
      ["p", `Refillable pens with a metal nib and a very light touch. They reward you with smooth, expressive writing, but they need ink and some basic care, and paper quality matters a lot because thin paper can feather or show through. ${aff("Browse beginner fountain pens", "fountain pen beginner")}.`],
      ["h", "Brush Pens: Flexible Lettering Strokes"],
      ["p", `Flexible tips that make thick and thin strokes depending on how hard you press. They are perfect for hand lettering and bold headings, though they take a little practice to control. ${aff("Check brush pens", "brush pen set")}.`],
      ["img", 2, "Try a few types before you commit to a big set."],
      ["h", "Which Pen Type Should You Choose?"],
      ["ul", [
        "Journaling and everyday notes: start with a gel pen.",
        "Sketching and outlining: start with a pigment fineliner.",
        "Lettering and bold titles: start with a brush pen.",
        "A more traditional writing experience: try a beginner fountain pen."
      ]],
      ["p", `Want specifics? Our picks for the ${link("best-gel-pens-for-journaling", "best gel pens for journaling")} and the ${link("best-fineliners-for-sketching", "best fineliners for sketching")} are a good place to start.`]
    ]
  },
  {
    id: "journaling-supplies-on-a-budget",
    seo_title: "Cheap Journaling Supplies: What to Buy and What to Skip",
    seo_description: "A budget-friendly journaling supply list: one good notebook, a reliable pen and a few small extras that make journaling feel special without spending much.",
    cat: "journaling",
    tags: ["budget", "beginners", "notebooks", "gel-pens"],
    img: 1,
    min: 5,
    author: "Amina R.",
    date: "October 25, 2026",
    title: "Affordable Journaling Supplies: A Beginner’s Shopping List",
    ex: "Start journaling with a notebook and pen. Here are affordable supplies worth buying, optional extras, and easy ways to avoid overspending.",
    body: [
      ["p", "Journaling can be as simple as writing a few lines in any notebook. You do not need a matching stationery set to begin. Choose a notebook and pen that feel comfortable to use; add decorative supplies only if you genuinely enjoy them."],
      ["h", "What Is Worth Spending On?"],
      ["ul", [
        `<strong>A notebook with decent paper:</strong> this is where a few extra dollars help most. ${aff("Browse affordable journals", "dotted journal notebook")}.`,
        `<strong>One dependable pen:</strong> a smooth gel pen is hard to beat. ${aff("See popular gel pens", "Pilot G2 gel pen")}.`
      ]],
      ["h", "Optional Journaling Extras"],
      ["ul", [
        `<strong>Highlighters and pastel markers:</strong> a small set is enough. ${aff("Check pastel highlighters", "Zebra Mildliner highlighters")}.`,
        `<strong>Washi tape:</strong> one or two rolls add colour to a page. ${aff("Browse washi tape", "washi tape set")}.`,
        "<strong>Stickers and stamps:</strong> optional, and easy to skip."
      ]],
      ["img", 1, "A few simple tools are plenty."],
      ["q", "Start with less. Add something only when you notice you are missing it."],
      ["h", "A Simple Starter Kit"],
      ["table", [
        ["Item", "Why it earns its place"],
        ["Dotted notebook", "Flexible for lists, trackers and notes"],
        ["Gel pen", "Smooth, reliable daily writing"],
        ["Pastel highlighter", "Quick colour coding"],
        ["Washi tape", "Cheap way to decorate a page"]
      ]],
      ["p", `For notebook ideas at different price points, see the ${link("best-notebooks-for-bullet-journaling", "best notebooks for bullet journaling")}, which compares three popular options.`]
    ]
  },
  {
    id: "simple-desk-stationery-setup",
    seo_title: "Desk Stationery Essentials: What to Keep on Your Desk",
    seo_description: "How to build a tidy, useful desk stationery setup: the few tools to keep within reach, and the ones that only add clutter.",
    cat: "journaling",
    tags: ["desk", "planner", "everyday"],
    img: 3,
    min: 5,
    author: "The Day Diary Editorial",
    date: "October 28, 2026",
    title: "Desk Stationery Essentials: 7 Useful Items for Everyday Work",
    ex: "Keep your desk practical and clutter-free with these useful stationery essentials for planning, studying, writing, and everyday tasks.",
    body: [
      ["p", "A useful desk does not need a large stationery collection. Keep the items you reach for most often easy to find—your notebook, everyday pens, reminders and a place to store small supplies. A simple setup makes it easier to start studying, planning or writing without searching for things."],
      ["h", "7 Desk Stationery Essentials to Keep Nearby"],
      ["ul", [
        `<strong>A daily notebook or planner:</strong> one place for tasks and notes. ${aff("Browse planners", "undated daily planner")}.`,
        `<strong>Two or three go-to pens:</strong> a gel pen, a fineliner and a highlighter cover most needs. ${aff("See pen sets", "pen set gel fineliner")}.`,
        `<strong>Sticky notes or page flags:</strong> for quick reminders. ${aff("Check sticky notes", "pastel sticky notes")}.`,
        `<strong>A pen cup or tray:</strong> keeps everything visible and tidy. ${aff("Browse desk organizers", "desk pen organizer")}.`
      ]],
      ["img", 3, "Keep only what you reach for every week."],
      ["h", "What to Store Away to Reduce Clutter"],
      ["p", "Specialty tools such as spare ink, extra tape and rarely used markers can live in a drawer or box. Bringing them onto the desk only when you need them keeps the space calm and your attention on the page."],
      ["h", "A Quick Desk Reset"],
      ["ul", [
        "Return pens to the cup at the end of the day.",
        "Clear sticky notes you have already acted on.",
        "Open tomorrow’s page so it is ready when you sit down."
      ]],
      ["p", `New to journaling? Start with our guide on ${link("how-to-start-a-bullet-journal", "how to start a bullet journal")}, which walks through the first pages to set up.`]
    ]
  },
  {
    id: "best-drawing-pencils-for-beginners",
    cat: "sketching", tags: ["products", "pencils", "beginners"], img: 0, min: 6,
    author: "The Day Diary Editorial", date: "November 2, 2026",
    title: "Best Drawing Pencils for Beginners in 2026: Staedtler, Faber-Castell & Derwent Compared",
    ex: "Looking for the best drawing pencils for beginners? We compare Staedtler Mars Lumograph, Faber-Castell 9000 and Derwent Graphic.",
    seo_title: "Best Drawing Pencils for Beginners: 3 Popular Options",
    seo_description: "The best drawing pencils for beginners in 2026. Compare Staedtler Mars Lumograph, Faber-Castell 9000 and Derwent Graphic, with who each one suits.",
    body: guide({
      intro: "The best drawing pencils for beginners cover a clear range from light to dark, hold a point well and do not cost much. We looked at three widely loved graphite lines and explain who each suits, so you can start sketching with confidence.",
      quick: [["Best all-rounder", "Staedtler Mars Lumograph"], ["Best classic feel", "Faber-Castell 9000 Graphite Pencils"], ["Best for sketching variety", "Derwent Graphic Pencils"]],
      img: 0, caption: "A handful of grades is all you need to learn light, medium and dark.",
      items: [
        { name: "Staedtler Mars Lumograph", cta: "Check the current price of", text: "A long-standing favourite among students and professionals. It comes in a wide range of grades, and the leads are known for being smooth and consistent. A great first set if you want reliable results across both sketching and shading." },
        { name: "Faber-Castell 9000 Graphite Pencils", cta: "See", text: "A classic with a comfortable, familiar feel. The 9000 line also comes in a broad range of grades and is popular for everyday drawing. A good pick if you like a traditional wooden pencil that sharpens cleanly." },
        { name: "Derwent Graphic Pencils", cta: "Browse", text: "A set with a good spread from soft to hard grades, usually sold in a tidy tin. It suits people who want more range for shading and tone, and the tin makes it easy to carry in a bag." }
      ],
      tableTitle: "Drawing pencil comparison at a glance",
      cols: ["Pencil", "Best for", "Feel", "Worth knowing"],
      rows: [
        ["Staedtler Mars Lumograph", "All-round beginners", "Smooth, consistent", "Wide range of grades"],
        ["Faber-Castell 9000", "Everyday drawing", "Classic, comfortable", "Sharpens cleanly"],
        ["Derwent Graphic", "Shading and tone", "Soft to hard spread", "Often sold in a tin"]
      ],
      chooseTitle: "How to choose drawing pencils",
      choose: [
        "Start with a small set covering roughly HB to 6B instead of a huge range.",
        "Softer grades (B) are darker and smudge more; harder grades (H) are lighter and crisper.",
        "Pair your pencils with a good sharpener and a kneaded eraser.",
        "Test a pencil on your sketchbook paper if you can, since paper changes the feel."
      ],
      faq: [
        ["Which grade should I use first?", "HB is a good all-purpose pencil for outlines, 2B suits softer lines and 4B to 6B is great for deep shading. Start there and add more grades as you need them."],
        ["Do I need a sketchbook too?", `Yes, and the paper makes a real difference. Our guide to the ${link("best-sketchbooks-for-beginners", "best sketchbooks for beginners")} covers easy starter options.`]
      ]
    })
  },
  {
    id: "best-sketchbooks-for-beginners",
    cat: "sketching", tags: ["products", "sketchbook", "paper"], img: 3, min: 7,
    author: "The Day Diary Editorial", date: "November 4, 2026",
    title: "Best Sketchbooks for Beginners in 2026: Strathmore, Canson & Moleskine Compared",
    ex: "We compare the Strathmore 400 Series, Canson XL and Moleskine Art sketchbooks and explain which suits pencil, ink and light markers.",
    seo_title: "Best Sketchbooks for Beginners: 3 Options Compared",
    seo_description: "The best sketchbooks for beginners in 2026. Compare Strathmore 400 Series, Canson XL and Moleskine Art, with who each one suits.",
    body: guide({
      intro: "A beginner sketchbook should feel inviting enough to fill, take pencil and pen well, and cost little enough that you are not afraid of making mistakes. These three popular options cover most starting needs.",
      quick: [["Best everyday sketchbook", "Strathmore 400 Series Sketch Pad"], ["Best for mixed tools", "Canson XL Mix Media Pad"], ["Best for carrying around", "Moleskine Art Sketchbook"]],
      img: 3, caption: "Choose a size you will actually carry with you.",
      items: [
        { name: "Strathmore 400 Series Sketch Pad", cta: "Check the current price of", text: "A dependable, general-purpose pad that works well with pencil, charcoal and pen. It is easy to find in several sizes, which makes it a sensible first choice if you mostly draw with dry media." },
        { name: "Canson XL Mix Media Pad", cta: "See", text: "A heavier paper aimed at artists who like to combine pencil, ink and light washes. A good pick if you want to experiment with markers or a little watercolor without the page buckling too much." },
        { name: "Moleskine Art Sketchbook", cta: "Browse", text: "A compact, hardbound book that slips easily into a bag. It suits quick sketches on the go and looks neat on a shelf. Check the paper description for your preferred medium before buying, since not every sketchbook suits wet techniques." }
      ],
      tableTitle: "Sketchbook comparison at a glance",
      cols: ["Sketchbook", "Best for", "Format", "Worth knowing"],
      rows: [
        ["Strathmore 400 Series", "Pencil, charcoal, pen", "Pad", "Reliable all-rounder"],
        ["Canson XL Mix Media", "Mixed techniques", "Pad", "Sturdier paper"],
        ["Moleskine Art Sketchbook", "Sketching on the go", "Hardbound book", "Compact and portable"]
      ],
      chooseTitle: "How to choose a beginner sketchbook",
      choose: [
        "Match the paper to your main tool: pencil and pen need less weight than wet media.",
        "Pick a size you will carry daily, such as A5 or similar.",
        "Choose a binding that lies flat if you like drawing across the spread.",
        "Do not buy an expensive book you are afraid to mark up."
      ],
      faq: [
        ["Is thicker paper always better?", `Not always. Our guide to ${link("sketchbook-paper-weight-explained", "sketchbook paper weight")} explains which weight suits which tools.`],
        ["Which pencils pair well with these?", `Our ${link("best-drawing-pencils-for-beginners", "best drawing pencils for beginners")} are an easy match for any of these.`]
      ]
    })
  },
  {
    id: "best-fineliners-for-sketching",
    cat: "pens", tags: ["products", "fineliner", "pens"], img: 0, min: 6,
    author: "The Day Diary Editorial", date: "November 6, 2026",
    title: "Best Fineliners for Sketching and Inking in 2026: Sakura, Staedtler & uni Compared",
    ex: "The best fineliners for sketching and inking: Sakura Pigma Micron, Staedtler Pigment Liner and uni Pin compared.",
    seo_title: "Best Fineliner Pens for Drawing and Inking",
    seo_description: "The best fineliner pens for sketching and inking in 2026. Compare Sakura Pigma Micron, Staedtler Pigment Liner and uni Pin Fine Line.",
    body: guide({
      intro: "A good fineliner gives you a clean, consistent line for outlining sketches, adding detail and lettering. We compared three widely used pigment-ink options and explain who each one suits.",
      quick: [["Best all-rounder", "Sakura Pigma Micron"], ["Best for wide size range", "Staedtler Pigment Liner"], ["Best for smooth, bold lines", "uni Pin Fine Line"]],
      img: 2, caption: "Different tip sizes let you vary line weight in a single drawing.",
      items: [
        { name: "Sakura Pigma Micron", cta: "Check the current price of", text: "A popular choice among illustrators. According to the brand, the pigment ink is archival and waterproof, which makes it suitable for outlining before you add watercolor or markers. It comes in several tip sizes, so one set can cover both fine detail and bolder outlines." },
        { name: "Staedtler Pigment Liner", cta: "See", text: "A well-loved alternative with a wide choice of tip widths. It has a sturdy metal-clad tip and works well for technical detail, notes and clean outlines." },
        { name: "uni Pin Fine Line", cta: "Browse", text: "A smooth-flowing fineliner that many sketchers enjoy for confident, even lines. It is available in a range of sizes and often comes in multi-pen sets, which is handy for trying different widths." }
      ],
      tableTitle: "Fineliner comparison at a glance",
      cols: ["Pen", "Best for", "Ink", "Worth knowing"],
      rows: [
        ["Sakura Pigma Micron", "Inking and illustration", "Pigment", "Popular with artists"],
        ["Staedtler Pigment Liner", "Detail and technical lines", "Pigment", "Wide range of widths"],
        ["uni Pin Fine Line", "Smooth, even outlines", "Pigment", "Often sold in sets"]
      ],
      chooseTitle: "How to choose a fineliner",
      choose: [
        "Look for pigment ink if you plan to add watercolor or markers over your lines.",
        "Start with 0.1, 0.3 and 0.5 sizes for fine detail, outlines and bolder lines.",
        "Hold the pen upright and use light pressure to protect the tip.",
        "Let the ink dry before you erase pencil lines underneath."
      ],
      faq: [
        ["Will these work in my sketchbook?", `Usually yes on smooth, medium-weight paper. See our guide to the ${link("best-sketchbooks-for-beginners", "best sketchbooks for beginners")}.`],
        ["How do I stop the tips from fraying?", "Use gentle pressure and avoid dragging the pen sideways across rough paper. Capping the pen after each use also helps."]
      ]
    })
  },
  {
    id: "best-notebooks-for-bullet-journaling",
    cat: "journaling", tags: ["products", "bullet-journal", "notebooks"], img: 1, min: 7,
    author: "The Day Diary Editorial", date: "November 8, 2026",
    title: "Best Notebooks for Bullet Journaling in 2026: Leuchtturm1917, Moleskine & Rhodia Compared",
    ex: "We compare Leuchtturm1917, Moleskine Classic and Rhodia Webnotebook dotted notebooks for bullet journaling.",
    seo_title: "Best Bullet Journal Notebooks: 3 Popular Choices",
    seo_description: "The best dotted notebooks for bullet journaling in 2026. Compare Leuchtturm1917, Moleskine Classic and Rhodia Webnotebook.",
    body: guide({
      intro: "The best bullet journal notebook lies flat, has paper that suits your pens and feels good enough that you want to open it every day. These three dotted notebooks are popular for good reason.",
      quick: [["Best for beginners", "Leuchtturm1917 A5 Dotted Notebook"], ["Best classic look", "Moleskine Classic Dotted Notebook"], ["Best for smooth paper", "Rhodia Webnotebook Dot Grid"]],
      img: 1, caption: "A dotted notebook gives structure without feeling rigid.",
      items: [
        { name: "Leuchtturm1917 A5 Dotted Notebook", cta: "Check the current price of", text: "A favourite among bullet journalers. It has numbered pages and an index built in, which saves you from setting those up yourself. A strong first choice if you like a ready-made structure." },
        { name: "Moleskine Classic Dotted Notebook", cta: "See", text: "A recognisable notebook with an elastic closure and a ribbon bookmark. It is slim, portable and easy to find in shops. Test your pens first, as thicker inks can show through on some papers." },
        { name: "Rhodia Webnotebook Dot Grid", cta: "Browse", text: "Known for very smooth paper that many people enjoy for fine pens and fountain pens. A lovely pick if the feel of writing matters most to you." }
      ],
      tableTitle: "Notebook comparison at a glance",
      cols: ["Notebook", "Best for", "Feel", "Worth knowing"],
      rows: [
        ["Leuchtturm1917 A5", "Beginners", "Structured", "Numbered pages and index"],
        ["Moleskine Classic", "Portability", "Classic, slim", "Elastic closure"],
        ["Rhodia Webnotebook", "Smooth writing", "Refined", "Great for fine pens"]
      ],
      chooseTitle: "How to choose a bullet journal notebook",
      choose: [
        "Choose A5 if you want a comfortable balance of space and portability.",
        "Test your favourite pens on a back page to check for ghosting or bleed.",
        "Look for a notebook that lies flat when open.",
        "An index and numbered pages save a lot of setup time."
      ],
      faq: [
        ["Do I need a dotted notebook?", "Not at all, but dots give you gentle guides for lines and boxes without the busy look of a full grid, which is why most bullet journalers prefer them."],
        ["Which pens work best?", `Smooth gel pens and fineliners are a good match. See our guide to the ${link("best-gel-pens-for-journaling", "best gel pens for journaling")}.`]
      ]
    })
  },
  {
    id: "best-gel-pens-for-journaling",
    cat: "pens", tags: ["products", "gel-pens", "pens"], img: 2, min: 6,
    author: "The Day Diary Editorial", date: "November 10, 2026",
    title: "Best Gel Pens for Journaling in 2026: Pilot G2, Zebra Sarasa & Sakura Gelly Roll",
    ex: "The best gel pens for journaling: Pilot G2, Zebra Sarasa Clip and Sakura Gelly Roll compared for everyday writing and colour.",
    seo_title: "Best Gel Pens for Journaling: 3 Picks Compared",
    seo_description: "The best gel pens for journaling in 2026. Compare Pilot G2, Zebra Sarasa Clip and Sakura Gelly Roll, and see who each one suits.",
    body: guide({
      intro: "The best gel pen for journaling writes smoothly, dries quickly enough that you do not smudge, and stays comfortable through longer entries. These three are easy to find and enjoyable to use.",
      quick: [["Best everyday pen", "Pilot G2 Gel Pen"], ["Best for neat, quick-dry writing", "Zebra Sarasa Clip Gel Pen"], ["Best for colour and accents", "Sakura Gelly Roll"]],
      img: 2, caption: "A smooth pen can make you look forward to writing.",
      items: [
        { name: "Pilot G2 Gel Pen", cta: "Check the current price of", text: "A widely available, retractable gel pen with a comfortable grip. It is a dependable daily writer for journals, to-do lists and notes, and it comes in several tip sizes and colours." },
        { name: "Zebra Sarasa Clip Gel Pen", cta: "See", text: "A neat, retractable pen with a handy clip. Many people enjoy it for tidy handwriting and for how comfortably it sits in the hand during longer writing sessions." },
        { name: "Sakura Gelly Roll", cta: "Browse", text: "Famous for its fun range of colours, including pastel and metallic styles. A lovely choice for headings, doodles and decorative touches, especially on darker or coloured paper." }
      ],
      tableTitle: "Gel pen comparison at a glance",
      cols: ["Pen", "Best for", "Feel", "Worth knowing"],
      rows: [
        ["Pilot G2", "Everyday journaling", "Smooth, reliable", "Widely available"],
        ["Zebra Sarasa Clip", "Neat writing", "Light, comfortable", "Clip-on, retractable"],
        ["Sakura Gelly Roll", "Colour and accents", "Bold, vibrant", "Pastel and metallic options"]
      ],
      chooseTitle: "How to choose a gel pen",
      choose: [
        "A 0.5 mm tip suits small, neat handwriting; 0.7 mm is bolder and smoother.",
        "Test for smudging if you are left-handed or write quickly.",
        "Choose a pen with a comfortable grip for longer entries.",
        "Keep one pen for writing and one or two for colour accents."
      ],
      faq: [
        ["Will gel ink show through the page?", "It can on thin paper. Test a line on a back page of your notebook before you start writing."],
        ["Where should I write them?", `They work best on smooth, fairly sturdy paper. See the ${link("best-notebooks-for-bullet-journaling", "best notebooks for bullet journaling")}.`]
      ]
    })
  },
  {
    id: "best-alcohol-markers-for-beginners",
    cat: "sketching", tags: ["products", "markers", "beginners"], img: 0, min: 7,
    author: "The Day Diary Editorial", date: "November 12, 2026",
    title: "Best Alcohol Markers for Beginners in 2026: Ohuhu, Prismacolor & Copic",
    ex: "Alcohol markers can transform a sketch. We compare Ohuhu Honolulu, Prismacolor Premier and Copic Sketch for beginners.",
    seo_title: "Best Alcohol Markers for Beginners: 3 Sets Compared",
    seo_description: "The best alcohol markers for beginners in 2026. Compare Ohuhu Honolulu, Prismacolor Premier and Copic Sketch, with who each suits.",
    body: guide({
      intro: "Alcohol markers blend smoothly and give sketches a bright, polished finish. They range from budget-friendly sets to premium refillable pens, so here is how three popular options compare for someone just starting out.",
      quick: [["Best budget set", "Ohuhu Honolulu Alcohol Markers"], ["Best mid-range classic", "Prismacolor Premier Double-Ended Art Markers"], ["Best long-term investment", "Copic Sketch Markers"]],
      img: 2, caption: "Marker colours look best when they are blended and layered gently.",
      items: [
        { name: "Ohuhu Honolulu Alcohol Markers", cta: "Check the current price of", text: "A budget-friendly option often sold in large colour sets. A sensible way to try alcohol markers without a big investment, with a brush tip on one end and a chisel tip on the other." },
        { name: "Prismacolor Premier Double-Ended Art Markers", cta: "See", text: "A well-known option with two tips per marker and a wide colour range. A good middle ground if you want a recognised brand without going premium." },
        { name: "Copic Sketch Markers", cta: "Browse", text: "A premium, refillable marker with a flexible brush tip and a huge colour range. It costs more up front, but the refillable design suits long-term use if you fall in love with markers." }
      ],
      tableTitle: "Alcohol marker comparison at a glance",
      cols: ["Marker", "Best for", "Price level", "Worth knowing"],
      rows: [
        ["Ohuhu Honolulu", "Trying markers on a budget", "Lower", "Big colour sets"],
        ["Prismacolor Premier", "Mid-range brand", "Medium", "Double-ended"],
        ["Copic Sketch", "Long-term use", "Premium", "Refillable"]
      ],
      chooseTitle: "How to choose and use alcohol markers",
      choose: [
        "Use marker-friendly paper, or slide a backing sheet under your page to catch bleed-through.",
        "Start with a small set and learn to blend two or three tones.",
        "Layer light colours first and darken gradually.",
        "Store markers flat or horizontally and cap them firmly."
      ],
      faq: [
        ["Will they bleed through my sketchbook?", `Often yes on thin paper. Our guide to ${link("sketchbook-paper-weight-explained", "sketchbook paper weight")} explains what to look for.`],
        ["What should I outline with?", `A pigment fineliner usually holds up well under marker, but test it first. See the ${link("best-fineliners-for-sketching", "best fineliners for sketching")}.`]
      ]
    })
  },
  {
    id: "best-fountain-pens-for-beginners",
    cat: "pens", tags: ["products", "fountain-pens", "pens"], img: 2, min: 7,
    author: "The Day Diary Editorial", date: "November 14, 2026",
    title: "Best Fountain Pens for Beginners in 2026: Lamy Safari, Pilot Metropolitan & TWSBI Eco",
    ex: "Curious about fountain pens? We compare the Lamy Safari, Pilot Metropolitan and TWSBI Eco for easy first-time use.",
    seo_title: "Best Beginner Fountain Pens: 3 Starter Options",
    seo_description: "The best fountain pens for beginners in 2026. Compare Lamy Safari, Pilot Metropolitan and TWSBI Eco, with who each one suits.",
    body: guide({
      intro: "A first fountain pen should be easy to use, durable and reasonably priced. These three are popular starter pens that make the switch from ballpoint or gel feel simple.",
      quick: [["Best all-rounder", "Lamy Safari Fountain Pen"], ["Best slim, classic pen", "Pilot Metropolitan Fountain Pen"], ["Best for large ink capacity", "TWSBI Eco Fountain Pen"]],
      img: 2, caption: "A fountain pen asks for a light touch and rewards it with smooth lines.",
      items: [
        { name: "Lamy Safari Fountain Pen", cta: "Check the current price of", text: "A sturdy plastic pen with a distinctive triangular grip that guides your fingers into a comfortable position. It is a common first fountain pen and comes in many colours." },
        { name: "Pilot Metropolitan Fountain Pen", cta: "See", text: "A slim metal-bodied pen with a classic look. It is a popular, reasonably priced and smooth-writing option, and a nice choice if you prefer a slimmer pen in the hand." },
        { name: "TWSBI Eco Fountain Pen", cta: "Browse", text: "A transparent pen with a built-in ink reservoir, so you can see how much ink is left. A good pick if you plan to write a lot and want a larger ink capacity." }
      ],
      tableTitle: "Fountain pen comparison at a glance",
      cols: ["Pen", "Best for", "Body", "Worth knowing"],
      rows: [
        ["Lamy Safari", "Easy first pen", "Plastic", "Triangular grip"],
        ["Pilot Metropolitan", "Slim and classic feel", "Metal", "Smooth everyday writer"],
        ["TWSBI Eco", "Heavy writers", "Clear plastic", "Large ink capacity"]
      ],
      chooseTitle: "Getting started with a fountain pen",
      choose: [
        "Hold the pen lightly and let the nib do the work.",
        "Use smoother, ink-friendly paper to reduce feathering and bleed.",
        "Start with a fine or medium nib depending on your handwriting.",
        "Store the pen with the cap on and flush it with water before changing inks."
      ],
      faq: [
        ["Do fountain pens work in any notebook?", `Not always, and smoother paper helps a lot. See our ${link("best-notebooks-for-bullet-journaling", "notebook guide")} for paper that handles fine pens well.`],
        ["Are they hard to maintain?", `Not really. Capping the pen and flushing it when you change inks is usually enough. Our overview of ${link("pen-types-explained", "pen types")} compares them with other options.`]
      ]
    })
  }
];

// Additional editorial sections to make the informational articles genuinely more useful and comprehensive.
const ARTICLE_EXPANSIONS = {
  "beginner-sketching-starter-kit": [
    ["h", "How to Use Each Drawing Supply"],
    ["p", "Begin with the HB pencil for outlines and simple shapes. Move to a softer 2B or 4B pencil when you want darker shadows, and build tone gradually instead of pressing hard immediately. Keep the sharpener nearby so you can switch between a fine point for details and a slightly rounded point for softer shading. A kneaded eraser can lift graphite in small areas, while a precision eraser is helpful when you need a cleaner edge."],
    ["h", "A Beginner-Friendly Sketching Routine"],
    ["p", "Choose one everyday object and spend a few minutes looking at its overall shape before drawing details. Lightly mark the height and width, compare the angles, and then add the larger forms. Finish by identifying one light source and shading only the areas that would naturally be darker. This simple order helps you focus on observation instead of trying to make the first line perfect."],
    ["h", "How to Build Your Art Kit Over Time"],
    ["p", "After you have used the basic kit for a while, add supplies based on a specific interest. If you enjoy clean outlines, try a fineliner. If you like soft tonal drawings, explore charcoal or blending tools. If you want colour, experiment with a small coloured-pencil set before committing to a large collection. Buying one new tool at a time also makes it easier to understand what it contributes to your work."]
  ],
  "how-to-start-a-bullet-journal": [
    ["h", "Bullet Journal Symbols: Keep Them Simple"],
    ["p", "You can create a small key that makes your notes easy to scan: a dot for a task, a dash for a note, and a circle for an event. Use a star for an important item only when it genuinely needs attention. The purpose of symbols is to make writing faster, not to create another complicated system to remember. Change your key whenever a symbol stops being useful."],
    ["h", "A Simple Monthly Review"],
    ["p", "At the end of the month, look over unfinished tasks and decide whether they still matter. Move important tasks forward, remove things that no longer need doing, and note any dates that belong in the next month. A short review keeps the notebook from becoming a pile of old lists. You can also write a few lines about what worked and what you want to make easier next month."],
    ["h", "Bullet Journaling Without Decoration"],
    ["p", "You do not need artistic lettering, stickers, elaborate layouts, or a colour-coded system to bullet journal. A plain page with a date, a short list, and a few notes is a complete spread. Decoration can be enjoyable when you have time, but it should not become a reason to avoid writing or planning. Start with function, then personalize the notebook naturally."]
  ],
  "sketchbook-paper-weight-explained": [
    ["h", "Why GSM Does Not Tell the Whole Story"],
    ["p", "GSM measures paper mass per square metre, but two sheets with the same GSM can feel and perform differently. One may be smoother, more absorbent, more textured, or more tightly pressed. A marker-friendly sheet may have a coating that changes how ink sits on the surface, while watercolor paper is designed to tolerate water. Always consider the paper's intended medium as well as the number on the label."],
    ["h", "How to Check a Sketchbook Before Using It"],
    ["p", "Test a small sample near the back of the book. Make a light pencil sketch, a darker shaded patch, a fineliner stroke, and—if you use markers—a small colour swatch. Check whether the page buckles, whether ink spreads, whether the reverse side shows marks, and whether the surface erases cleanly. Testing helps you learn the paper's limits without risking a finished drawing."],
    ["h", "Choose Paper for the Medium You Use Most"],
    ["p", "If pencil is your main medium, prioritize a pleasant texture and easy erasing. For fine ink work, smoother paper can make tiny details cleaner. For alcohol markers, use marker paper or a suitable thick sheet with a protective backing because bleed-through is common. For watercolor, choose paper specifically made for water-based painting; ordinary sketchbook paper can warp when it becomes wet. If you mix media, look for a paper description that clearly mentions the techniques you plan to combine."]
  ],
  "pen-types-explained": [
    ["h", "How the Three Pen Types Feel on Paper"],
    ["p", "Gel pens tend to feel smooth and produce vivid lines, making them popular for notes and colourful journaling. Ballpoint pens usually use a thicker, oil-based ink and can be practical for everyday writing because they are often quick to dry and work on many kinds of paper. Fountain pens use a nib and liquid ink; they can feel very smooth with a light touch, but paper and ink choice have a bigger effect on the result. These are general tendencies, not guarantees—individual models vary."],
    ["h", "Which Pen Is Best for School, Journaling, or Drawing?"],
    ["p", "For everyday notes, choose a pen that starts reliably and does not make your hand uncomfortable. For journaling, look for a line width and ink colour that you enjoy, and test for smudging on your notebook. For drawing, a fineliner or fountain pen may give you more control over line variation, while a ballpoint can be useful for light sketching. Your own paper and writing style matter as much as the pen category."],
    ["h", "Try a Pen Before Choosing a Favourite"],
    ["p", "Write a short paragraph, draw a few curves, and make quick marks with each pen. Notice whether the ink skips, whether the tip feels scratchy, how quickly the line dries, and whether the grip feels comfortable. If you write left-handed, check drying time and page smudging especially carefully. A small test is more useful than choosing only by appearance."]
  ],
  "journaling-supplies-on-a-budget": [
    ["h", "A Budget Journaling Kit That Covers the Basics"],
    ["p", "A notebook, one dependable pen, and a pencil are enough to begin. If you enjoy planning, add a ruler or a single highlighter. If you like decorating, choose a small pack of stickers or washi tape that you will actually use rather than buying many themed sets at once. The aim is to make journaling easy to start and easy to continue."],
    ["h", "Where It Is Worth Spending a Little More"],
    ["p", "Comfort and paper quality can make a noticeable difference when you use a notebook every day. If a pen is uncomfortable or a notebook's pages frustrate you, a modest upgrade may be worthwhile. For decorative supplies, inexpensive options are often perfectly fine; you do not need premium materials to make a page personal. Think about how frequently you use each item when deciding what deserves your budget."],
    ["h", "Avoid Buying Supplies You Will Not Use"],
    ["p", "Before buying a new item, imagine a specific page or task where you would use it. If you cannot think of one, save it for later. Start with a small collection, notice what you reach for repeatedly, and make a short wishlist for your next purchase. This helps prevent duplicate supplies and keeps the hobby manageable."]
  ],
  "simple-desk-stationery-setup": [
    ["h", "Arrange Your Desk for the Way You Work"],
    ["p", "Keep the supplies you use every day within easy reach, and store occasional items a little farther away. A pen cup, a small tray, and a notebook can make the main work area feel organized without taking up much room. If your desk is small, use a compact pouch or vertical organizer and return items to it after each session. The best setup is one that is easy to reset."],
    ["h", "Keep a Small Everyday Stationery Set"],
    ["p", "A practical daily set might include two writing pens, a pencil, an eraser, a highlighter, sticky notes, and a ruler. Add scissors, tape, or clips only if your work regularly needs them. Keeping fewer items on the surface makes it easier to find what you need and gives you more room for writing, drawing, or a laptop."],
    ["h", "A Five-Minute Desk Reset"],
    ["p", "At the end of a study or work session, put loose pens back in their holder, collect paper scraps, return the notebook to its place, and leave the next task visible. This quick reset can make starting again feel less overwhelming. You do not need to reorganize the whole desk every day; a small repeatable routine is enough."]
  ]
};

for (const article of DEFAULT_ARTICLES) {
  const extra = ARTICLE_EXPANSIONS[article.id];
  if (extra && Array.isArray(article.body)) article.body = [...article.body, ...extra];
}

// Load articles from Supabase
// Newest first. Database rows carry published_at; the built-in articles use their date text.
const articleTime = (a) => {
  const t = new Date(a.published_at || a.date).getTime();
  return Number.isNaN(t) ? 0 : t;
};
const sortNewest = (list) => [...list].sort((a, b) => articleTime(b) - articleTime(a));
const isPublic = (a) => a.status !== "draft" || window.skinoraIsAdmin;
const esc = (v) => String(v == null ? "" : v).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

let ARTICLES = sortNewest(DEFAULT_ARTICLES);

/* ---------------------------------------------------------------------
   PAGE TOPICS
   A listing page declares what it is about with data-topic="..." on #a-list.
   The topic follows the page HEADING (e.g. "Sketching, made simpler"), not the
   .html file name. An article belongs to a topic when its category, one of its
   tags, or a keyword in its title/tags matches. Add tags/keywords here to
   widen a topic.
   --------------------------------------------------------------------- */
const TOPICS = {
  all: null,
  sketching: {
    cats: ["sketching"],
    tags: ["pencils", "sketchbook", "drawing", "markers", "fineliner", "erasers"],
    words: ["sketch", "draw", "pencil", "eraser", "marker"]
  },
  journaling: {
    cats: ["journaling"],
    tags: ["bullet-journal", "planner", "washi", "notebooks", "journaling"],
    words: ["journal", "planner", "notebook", "washi"]
  },
  pens: {
    cats: ["pens"],
    tags: ["pens", "fineliner", "gel-pens", "fountain-pens", "brush-pens", "markers"],
    words: ["pens", "fineliner", "marker", "fountain pen", "gel pen", "brush pen"]
  },
  paper: {
    cats: ["paper"],
    tags: ["paper", "paper-weight", "sketchbook", "notebooks", "planner"],
    words: ["paper", "sketchbook", "notebook", "planner"]
  }
};
const TOPIC_NAMES = { sketching: "sketching", journaling: "journaling", pens: "pens and markers", paper: "paper and notebook" };

function inTopic(a, key) {
  const t = TOPICS[key];
  if (!t) return true;
  const cat = String(a.cat || "").toLowerCase().trim();
  const tags = (a.tags || []).map((x) => String(x).toLowerCase());
  if (t.cats.includes(cat)) return true;
  if (tags.some((x) => t.tags.includes(x))) return true;
  const hay = `${a.title || ""} ${tags.join(" ")}`.toLowerCase();
  return t.words.some((w) => hay.includes(w) && new RegExp("(^|[^a-z])" + w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).test(hay));
}
// Tracks whether the Supabase fetch has finished, so an article that only
// exists in the database is not reported as "not found" while still loading.
let articlesReady = false;
let articlesFailed = false;
let articlesLoading = null;
window.skinoraIsAdmin = false;

function formatArticleDate(value) {
  if (!value) return "";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric"
  });
}

function mapDatabaseArticle(row) {
  const image = row.featured_image || 0;

  return {
    id: row.slug,
    cat: row.category || "sketching",
    tags: row.tags || [],
    img: !Number.isNaN(Number(image)) && String(image).trim() !== ""
      ? Number(image)
      : image,
    min: parseInt(row.read_time, 10) || 5,
    author: (!row.author || /^skinora/i.test(row.author)) ? "The Day Diary Editorial" : row.author,
    date: formatArticleDate(row.published_at || row.created_at),
    published_at: row.published_at || row.created_at || "",
    title: row.title,
    ex: row.excerpt || "",
    body: row.content || [],
    status: row.status || "published",
    updated: row.updated_at || row.published_at || row.created_at || "",
    seo_title: row.seo_title || "",
    seo_description: row.seo_description || ""
  };
}

function loadSkinoraArticles() {
  if (articlesLoading) return articlesLoading;
  articlesLoading = loadSkinoraArticlesOnce().finally(() => { articlesLoading = null; });
  return articlesLoading;
}

async function loadSkinoraArticlesOnce() {
  const client = window.supabaseClient;

  if (!client) {
    console.error("Supabase client not found. Check js/supabase.js.");
    articlesReady = true;
    articlesFailed = true;
    if (typeof window.skinoraRenderPost === "function") window.skinoraRenderPost();
    return;
  }

  try {
    const { data: sessionData } = await client.auth.getSession();
    window.skinoraIsAdmin = !!sessionData.session;

    const { data, error } = await client
      .from("articles")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) throw error;

    const databaseArticles = (data || []).map(mapDatabaseArticle);

    // Keep the original six articles until they are imported into Supabase.
    const databaseSlugs = new Set(databaseArticles.map(article => article.id));
    const remainingDefaults = DEFAULT_ARTICLES.filter(
      article => !databaseSlugs.has(article.id)
    );

    ARTICLES = sortNewest([...databaseArticles, ...remainingDefaults]);
    articlesReady = true;
    articlesFailed = false;

    console.log("Articles loaded:", ARTICLES.length);

    if (typeof window.skinoraRenderList === "function") {
      window.skinoraRenderList();
    }

    if (typeof window.skinoraRenderPost === "function") {
      window.skinoraRenderPost();
    }

  } catch (error) {
    console.error("Could not load Skinora articles:", error);
    articlesReady = true;
    articlesFailed = true;
    if (typeof window.skinoraRenderPost === "function") {
      window.skinoraRenderPost();
    }
  }
}

const cardHTML = (a) => `<article class="a-card">
  <a class="a-img" href="article.html?id=${a.id}"><img src="${u(a.img, 640)}" alt="${esc(a.title)}" loading="lazy" decoding="async"></a>
  <div class="card-meta"><span>${a.cat ? a.cat.toUpperCase() : ''}</span><span>${(a.tags && a.tags[0] ? a.tags[0] : 'GENERAL').toUpperCase()} · ${a.min || 5} MIN</span></div>
  <h3><a href="article.html?id=${a.id}">${a.title}</a></h3><p>${a.ex || ''}</p>
  <div style="font-size:12px; color:var(--muted); margin-top:10px;">By ${a.author || 'The Day Diary Editorial'} • ${a.date || ''}</div>
  <a class="text-link" href="article.html?id=${a.id}" style="margin-top:10px;">Read article <span>→</span></a></article>`;

// ---- Featured cards on the home page: always the two newest articles ----
const featureHTML = (a, i) => {
  const tag = (a.tags && a.tags[0] ? a.tags[0] : "guide");
  const cat = a.cat || "guide";
  return `<article class="feature-card">
  <a class="feature-image${i % 2 ? " feature-image-peach" : ""}" href="article.html?id=${a.id}" aria-label="Read: ${esc(a.title)}">
    <img src="${u(a.img, 1000)}" alt="${esc(a.title)}" loading="lazy" decoding="async">
    <span class="image-arrow">↗</span>
  </a>
  <div class="card-meta"><span>${cat.toUpperCase()}</span><span>${tag.toUpperCase()}</span></div>
  <h3><a href="article.html?id=${a.id}">${a.title}</a></h3>
  <p>${a.ex || ""}</p>
  <a class="text-link" href="article.html?id=${a.id}">Read the ${cat} guide <span>→</span></a>
</article>`;
};

function renderFeatured() {
  const box = document.getElementById("featured-list");
  if (!box) return;
  const latest = sortNewest(ARTICLES.filter(isPublic)).slice(0, 2);
  if (latest.length) box.innerHTML = latest.map(featureHTML).join("");
}

// ---- Listing pages (articles / sketching / journaling / pens / paper) ----
function renderList() {
  renderFeatured();
  const list = document.getElementById("a-list");
  if (!list) return;
  // Already set up on this page: just redraw with the latest data (keeps search text and chosen chip).
  if (list._draw) { list._draw(); return; }

  // data-topic is the new attribute; data-cat / data-base-tag still work as a fallback.
  const topic = (list.dataset.topic || "").toLowerCase();
  const legacyCat = list.dataset.cat || "";
  const legacyTag = list.dataset.baseTag || "";
  const params = new URLSearchParams(location.search);
  const q = document.getElementById("a-search"), chips = document.querySelectorAll(".chip");
  let tag = params.get("tag") || "";
  if (q) q.value = params.get("q") || params.get("search") || "";

  const pageArticles = () => ARTICLES.filter(isPublic).filter((a) => {
    if (topic) return inTopic(a, topic);
    return (!legacyCat || String(a.cat || "").toLowerCase().trim() === legacyCat.toLowerCase()) &&
           (!legacyTag || (a.tags && a.tags.includes(legacyTag)));
  });

  const draw = () => {
    const term = (q ? q.value : "").toLowerCase().trim();
    const base = pageArticles();
    const out = base.filter((a) => (!tag || (a.tags && a.tags.includes(tag))) &&
      (!term || ((a.title || "") + " " + (a.ex || "") + " " + (a.cat || "") + " " + (a.tags ? a.tags.join(" ") : "")).toLowerCase().includes(term)));
    if (out.length) {
      list.innerHTML = out.map(cardHTML).join("");
    } else if (!base.length && topic && TOPIC_NAMES[topic]) {
      list.innerHTML = `<p class="empty">New ${TOPIC_NAMES[topic]} guides are on the way. In the meantime, <a class="text-link" href="articles.html">browse all articles <span>→</span></a></p>`;
    } else {
      list.innerHTML = '<p class="empty">No articles found. Try a different search.</p>';
    }
    // Only show topic chips that actually have articles on this page.
    chips.forEach((c) => {
      const t = c.dataset.tag;
      c.style.display = t && !base.some((a) => a.tags && a.tags.includes(t)) ? "none" : "";
      c.classList.toggle("on", t === tag);
    });
  };
  chips.forEach((c) => c.addEventListener("click", () => { tag = c.dataset.tag; draw(); }));
  if (q) q.addEventListener("input", draw);
  list._draw = draw;
  draw();
}
window.skinoraGetSearchArticles = () =>
  ARTICLES.filter(article => article.status !== "draft");
window.skinoraRenderList = renderList;
renderList();
loadSkinoraArticles();

/* =====================================================================
   ADMIN BLOG POST CREATOR & EDITOR MODAL (CONSOLE UNLOCK)
   ===================================================================== */
(() => {


let isAuthed = false;

async function refreshAdminAuth() {
  const { data, error } =
    await window.supabaseClient.auth.getSession();

  if (error) {
    console.error("Could not check admin session:", error.message);
    return;
  }

  isAuthed = !!data.session;

  const adminButton = document.getElementById("admin-plus-btn");
const logoutButton = document.getElementById("admin-logout-btn");

if (logoutButton) {
  logoutButton.style.display = isAuthed ? "block" : "none";
}
  if (typeof window.skinoraRenderPost === "function") {
    window.skinoraRenderPost();
  }
}

window.supabaseClient.auth.onAuthStateChange(
  (_event, session) => {
    isAuthed = !!session;

    const adminButton = document.getElementById("admin-plus-btn");

    if (adminButton) {
      adminButton.style.display = isAuthed ? "flex" : "none";
    }
const logoutButton = document.getElementById("admin-logout-btn");

if (logoutButton) {
  logoutButton.style.display = isAuthed ? "block" : "none";
}
    if (typeof window.skinoraRenderPost === "function") {
      window.skinoraRenderPost();
    }
  }
);


  const adminMarkup = `
<button id="admin-logout-btn" style="
  display:none;
  position:fixed;
  bottom:24px;
  right:24px;
  z-index:9998;
  padding:12px 20px;
  border:0;
  border-radius:8px;
  background:#383331;
  color:white;
  cursor:pointer;
">
  Log Out
</button>
    <button id="admin-login-btn" style="
      position:fixed; bottom:24px; right:24px; z-index:9998;
      padding:12px 20px; border:0; border-radius:8px;
      background:#383331; color:white; cursor:pointer;
    ">Admin Login</button>

    <div id="admin-login-modal" style="
      display:none; position:fixed; inset:0; z-index:10000;
      background:rgba(0,0,0,.65); align-items:center;
      justify-content:center; padding:20px;
    ">
      <form id="admin-login-form" style="
        background:white; padding:28px; border-radius:12px;
        width:100%; max-width:380px; color:#383331;
      ">
        <h2>The Day Diary Admin Login</h2>

        <label>Email</label>
        <input id="admin-email" type="email" required
          style="display:block;width:100%;padding:12px;margin:8px 0 16px;">

        <label>Password</label>
        <input id="admin-password" type="password" required
          style="display:block;width:100%;padding:12px;margin:8px 0 16px;">

        <p id="admin-login-error" style="color:red;"></p>

        <button type="submit">Log In</button>
        <button type="button" id="admin-login-close">Cancel</button>
      </form>
    </div>

    <button id="admin-plus-btn" title="Add New Post" style="display:${isAuthed ? 'flex' : 'none'};">+</button>
    <div id="admin-modal" class="admin-modal-overlay">
      <div class="admin-modal-content">
        <div class="admin-modal-header">
          <h2 id="admin-modal-title">Create New Post</h2>
          <button id="admin-modal-close">&times;</button>
        </div>
        <form id="admin-post-form">
          <input type="hidden" id="adm-edit-id" value="" />
          <div class="admin-field-group">
            <label>Article Title</label>
            <input type="text" id="adm-title" placeholder="e.g. Morning Glow Essentials" required />
          </div>
          <div class="admin-form-row" style="grid-template-columns: 1fr 1fr;">
            <div class="admin-field-group">
              <label>Author Name</label>
              <input type="text" id="adm-author" placeholder="e.g. The Day Diary Editorial" value="The Day Diary Editorial" required />
            </div>
            <div class="admin-field-group">
              <label>Publish Date</label>
              <input type="text" id="adm-date" placeholder="e.g. November 10, 2026" required />
            </div>
          </div>
          <div class="admin-form-row">
            <div class="admin-field-group">
              <label>Category</label>
              <select id="adm-cat">
                <option value="sketching">Sketching</option>
                <option value="journaling">Journaling</option>
                <option value="pens">Pens &amp; Markers</option>
                <option value="paper">Paper &amp; Notebooks</option>
              </select>
            </div>
            <div class="admin-field-group">
              <label>Tags (comma separated)</label>
              <input type="text" id="adm-tags" placeholder="pencils, beginners" required />
            </div>
            <div class="admin-field-group">
              <label>Read Time (Mins)</label>
              <input type="number" id="adm-min" value="5" min="1" required />
            </div>
          </div>
          
          <div class="admin-field-group">
            <label>Featured Image (URL/Index OR Upload from Device)</label>
            <div style="display:flex; gap:10px; align-items:center;">
              <input type="text" id="adm-img" placeholder="https://... or 0" value="1" style="flex:1;" required />
              <input type="file" id="adm-img-file" accept="image/*" style="flex:1; font-size:12px;" />
            </div>
          </div>

          <div class="admin-field-group">
            <label>Short Excerpt</label>
            <textarea id="adm-ex" rows="2" placeholder="Brief summary for the card view..." required></textarea>
          </div>

          <hr style="margin:20px 0; border:0; border-top:1px solid var(--color-neutral);"/>
          <h3>Article Content Blocks</h3>
          <div id="adm-blocks-container"></div>

          <div class="admin-block-controls">
            <button type="button" class="chip" data-add="h">+ Heading</button>
            <button type="button" class="chip" data-add="p">+ Paragraph</button>
            <button type="button" class="chip" data-add="ul">+ Bullet List</button>
            <button type="button" class="chip" data-add="q">+ Quote</button>
            <button type="button" class="chip" data-add="img">+ Image</button>
            <button type="button" class="chip" data-add="hr">+ Divider Line</button>
            <button type="button" class="chip" data-add="table">+ Table</button>
            <button type="button" class="chip" data-add="a">+ Link Block</button>
          </div>

          <div style="margin-top:25px; text-align:right;">
            <button type="submit" class="button button-primary" id="adm-submit-btn">Publish Article ↗</button>
          </div>
        </form>
      </div>
    </div>
  `;
  document.body.insertAdjacentHTML("beforeend", adminMarkup);
// Admin logout
document.getElementById("admin-logout-btn").addEventListener("click", async () => {
  const { error } = await window.supabaseClient.auth.signOut();

  if (error) {
    console.error("Logout failed:", error.message);
    alert("Could not log out: " + error.message);
    return;
  }

  location.reload();
});
  // Admin login modal
  // Keep admin login hidden from public visitors
const loginModal = document.getElementById("admin-login-modal");

document.getElementById("admin-login-btn").style.display = "none";

// Private keyboard shortcut: Ctrl + Shift + A
document.addEventListener("keydown", (e) => {
  if (e.ctrlKey && e.shiftKey && e.key.toLowerCase() === "a") {
    e.preventDefault();
    loginModal.style.display = "flex";
  }
});
  document.getElementById("admin-login-close").addEventListener("click", () => {
    loginModal.style.display = "none";
  });

  document.getElementById("admin-login-form").addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = document.getElementById("admin-email").value.trim();
    const password = document.getElementById("admin-password").value;
    const errorBox = document.getElementById("admin-login-error");

    errorBox.textContent = "Logging in...";

    const result = await window.unlockAdmin(email, password);

    if (result !== "Login successful!") {
      errorBox.textContent = result;
    }
  });

  const renderPost = () => {
    // Sidebar Mini Articles Renderer inside renderPost function:
    const sidebarList = document.getElementById("sidebar-articles-list");
    if (sidebarList) {
      const miniArticles = sortNewest(ARTICLES.filter(isPublic)).slice(0, 3); // 3 newest articles
      sidebarList.innerHTML = miniArticles.map(art => `
        <div class="mini-article-item">
          <div class="mini-thumb"><img src="${u(art.img, 200)}" alt="${esc(art.title)}" loading="lazy"></div>
          <div class="mini-info">
            <h4><a href="article.html?id=${art.id}">${art.title}</a></h4>
            <p>${art.ex || ''}</p>
          </div>
        </div>
      `).join("");
    }

    // Sidebar Search Handler
    const sideSearch = document.getElementById("sidebar-search");
    if (sideSearch) {
      sideSearch.addEventListener("keypress", (e) => {
        if (e.key === "Enter") {
          const query = sideSearch.value.trim();
          if (query) {
            location.href = `articles.html?q=${encodeURIComponent(query)}`;
          }
        }
      });
    }
    const post = document.getElementById("post");
    if (post) {
      const articleId = new URLSearchParams(location.search).get("id");
      const a = ARTICLES.find((x) => x.id === articleId);
      if (!a && !articlesReady) {
        // Database articles are still loading: do not show "not found" yet.
        post.innerHTML = '<p>Loading article…</p>';
      } else if (!a && articlesFailed) {
        post.innerHTML = '<h1>We could not load this article</h1><p>Please check your connection and <a class="text-link" href="" onclick="location.reload();return false;">try again <span>→</span></a></p>';
      } else if (!a) {
        document.title = "Article not found | The Day Diary";
        const robots = document.querySelector('meta[name="robots"]');
        if (robots) robots.content = "noindex, follow";
        post.innerHTML = '<h1>Article not found</h1><p><a class="text-link" href="articles.html">Back to all articles <span>→</span></a></p>';
      } else {
        const articleTitle = `${a.seo_title || a.title} | The Day Diary`;
        const articleDescription = a.seo_description || a.ex || `Read ${a.title} on The Day Diary.`;
        const articleUrl = `https://themulbeleaf.com/article.html?id=${encodeURIComponent(a.id)}`;
        const articleImage = new URL(u(a.img, 1400), "https://themulbeleaf.com/").href;
        document.title = articleTitle;
        const setMeta = (selector, attr, key, value) => {
          let node = document.head.querySelector(selector);
          if (!node) { node = document.createElement("meta"); node.setAttribute(attr, key); document.head.appendChild(node); }
          node.content = value;
        };
        setMeta('meta[name="description"]', "name", "description", articleDescription);
        setMeta('meta[name="robots"]', "name", "robots", "index, follow");
        setMeta('meta[property="og:type"]', "property", "og:type", "article");
        setMeta('meta[property="og:site_name"]', "property", "og:site_name", "The Day Diary");
        setMeta('meta[property="og:url"]', "property", "og:url", articleUrl);
        setMeta('meta[property="og:title"]', "property", "og:title", articleTitle);
        setMeta('meta[property="og:description"]', "property", "og:description", articleDescription);
        setMeta('meta[property="og:image"]', "property", "og:image", articleImage);
        setMeta('meta[name="twitter:card"]', "name", "twitter:card", "summary_large_image");
        setMeta('meta[name="twitter:title"]', "name", "twitter:title", articleTitle);
        setMeta('meta[name="twitter:description"]', "name", "twitter:description", articleDescription);
        setMeta('meta[name="twitter:image"]', "name", "twitter:image", articleImage);
        let canonical = document.querySelector('link[rel="canonical"]');
        if (!canonical) { canonical = document.createElement("link"); canonical.rel = "canonical"; document.head.appendChild(canonical); }
        canonical.href = articleUrl;
        let ld = document.getElementById("article-ld");
        if (!ld) { ld = document.createElement("script"); ld.type = "application/ld+json"; ld.id = "article-ld"; document.head.appendChild(ld); }
        const publishedDate = a.date ? new Date(a.date) : null;
        ld.textContent = JSON.stringify({
          "@context": "https://schema.org", "@type": "Article",
          headline: a.seo_title || a.title, description: articleDescription, image: [articleImage],
          author: { "@type": /editorial/i.test(a.author || "") ? "Organization" : "Person", name: a.author || "The Day Diary Editorial" },
          articleSection: a.cat || "sketching", keywords: (a.tags || []).join(", "), inLanguage: "en",
          publisher: { "@type": "Organization", name: "The Day Diary", url: "https://themulbeleaf.com/" },
          mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
          ...(publishedDate && !Number.isNaN(publishedDate.getTime()) ? { datePublished: publishedDate.toISOString().slice(0, 10), dateModified: (() => { const m = a.updated ? new Date(a.updated) : null; return (m && !Number.isNaN(m.getTime()) ? m : publishedDate).toISOString().slice(0, 10); })() } : {})
        });
        let crumbs = document.getElementById("breadcrumb-ld");
        if (!crumbs) { crumbs = document.createElement("script"); crumbs.type = "application/ld+json"; crumbs.id = "breadcrumb-ld"; document.head.appendChild(crumbs); }
        const sectionPage = { sketching: ["Sketching", "sketching.html"], journaling: ["Journaling", "journaling.html"], pens: ["Pens & Markers", "pens.html"], paper: ["Paper & Notebooks", "paper.html"] }[String(a.cat || "").toLowerCase()] || ["Articles", "articles.html"];
        crumbs.textContent = JSON.stringify({
          "@context": "https://schema.org", "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://themulbeleaf.com/" },
            { "@type": "ListItem", position: 2, name: sectionPage[0], item: "https://themulbeleaf.com/" + sectionPage[1] },
            { "@type": "ListItem", position: 3, name: a.title, item: articleUrl }
          ]
        });
        setMeta('meta[property="og:image:alt"]', "property", "og:image:alt", a.title);
        const body = (a.body || []).map((item) => {
          if (!Array.isArray(item)) return "";
          const t = item[0];
          if (t === "h") return `<h2>${item[1]}</h2>`;
          if (t === "p") return `<p>${item[1]}</p>`;
          if (t === "q") return `<blockquote>${item[1]}</blockquote>`;
          if (t === "hr") return `<hr style="margin:30px 0; border:0; border-top:1px solid var(--color-neutral);"/>`;
          if (t === "a") return `<p><a href="${item[1]}" target="_blank" rel="noopener noreferrer" class="text-link">${item[2] || item[1]} <span>↗</span></a></p>`;
          if (t === "ul" && Array.isArray(item[1])) return `<ul>${item[1].map((i) => `<li>${i}</li>`).join("")}</ul>`;
          if (t === "img") {
            const imgSrc = u(item[1], 900);
            const caption = item[2] || "";
            return `<figure><img src="${imgSrc}" alt="${esc(caption || a.title)}" loading="lazy" decoding="async"><figcaption>${caption}</figcaption></figure>`;
          }
          if (t === "table" && Array.isArray(item[1])) {
            const rows = item[1];
            if (!rows.length) return "";
            const headerRow = rows[0];
            const bodyRows = rows.slice(1);
            const ths = headerRow.map(h => `<th>${h}</th>`).join("");
            const trs = bodyRows.map(row => `<tr>${row.map(cell => `<td>${cell}</td>`).join("")}</tr>`).join("");
            return `<div class="table-wrap"><table><thead><tr>${ths}</tr></thead><tbody>${trs}</tbody></table></div>`;
          }
          return "";
        }).join("");
        
        const adminButtonsHTML = isAuthed ? `
          <div>
            <button id="edit-article-btn" class="chip" data-id="${a.id}">✏️ Edit</button>
            <button id="delete-article-btn" class="chip" data-id="${a.id}" style="background:#e74c3c; color:white; border-color:#e74c3c; margin-left:8px;">🗑️ Delete</button>
          </div>` : '';

        const fmtDate = (() => { const d = a.date ? new Date(a.date) : null; return d && !Number.isNaN(d.getTime()) ? d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" }) : (a.date || ""); })();
        const authorName = a.author || "The Day Diary Editorial";
        const tagsHTML = (a.tags || []).slice(0, 5).map((t) => `<span class="post-tag">${esc(t)}</span>`).join("");
        const catLink = { sketching: "sketching.html", journaling: "journaling.html", pens: "pens.html", paper: "paper.html" }[String(a.cat || "").toLowerCase()] || "articles.html";

        post.innerHTML = `
          <header class="post-head">
            <div class="post-head-top">
              <a class="post-cat" href="${catLink}">${esc((a.cat || "General").toUpperCase())}</a>
              ${adminButtonsHTML}
            </div>
            <h1>${a.title}</h1>
            <div class="post-meta">
              <span class="post-avatar" aria-hidden="true">${esc(authorName.trim().charAt(0).toUpperCase())}</span>
              <span class="post-meta-text">
                <strong>${esc(authorName)}</strong>
                <span>${esc(fmtDate)}${fmtDate ? " · " : ""}${a.min || 5} min read</span>
              </span>
            </div>
            ${tagsHTML ? `<div class="post-tags">${tagsHTML}</div>` : ""}
          </header>
          <div class="post-hero"><img src="${u(a.img, 1400)}" alt="${esc(a.title)}" fetchpriority="high" decoding="async"></div>
          <div class="post-body">${body}</div>
          <div class="note"><strong>Good to know</strong>Prices, colours and availability can change. Check the current listing before you buy. This article may contain affiliate links.</div>
          <div class="post-foot">
            <a class="text-link" href="articles.html">← All articles</a>
            <button type="button" class="post-share" id="post-share-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/></svg><span>Share</span></button>
          </div>`;

        const shareBtn = document.getElementById("post-share-btn");
        if (shareBtn) shareBtn.addEventListener("click", async () => {
          const label = shareBtn.querySelector("span");
          try {
            if (navigator.share) await navigator.share({ title: a.title, url: location.href });
            else { await navigator.clipboard.writeText(location.href); label.textContent = "Link copied"; setTimeout(() => (label.textContent = "Share"), 2000); }
          } catch (e) {}
        });

        const relatedContainer = document.getElementById("related");
        if (relatedContainer) {
          // Most closely related first (shared tags, same category), then newest.
          const score = (x) => (x.tags || []).filter((t) => (a.tags || []).includes(t)).length * 2 + (x.cat === a.cat ? 1 : 0);
          relatedContainer.innerHTML = sortNewest(ARTICLES.filter((x) => x.id !== a.id && isPublic(x)))
            .sort((x, y) => score(y) - score(x)).slice(0, 3).map(cardHTML).join("");
        }
      }
    }
  };
window.skinoraRenderPost = renderPost;
renderPost();

refreshAdminAuth();
loadSkinoraArticles();

  const plusBtn = document.getElementById("admin-plus-btn");
  const modal = document.getElementById("admin-modal");
  const closeBtn = document.getElementById("admin-modal-close");
  const blocksContainer = document.getElementById("adm-blocks-container");
  const postForm = document.getElementById("admin-post-form");


window.unlockAdmin = async function(email, password) {
  const { data, error } =
    await window.supabaseClient.auth.signInWithPassword({
      email: email,
      password: password
    });

  if (error) {
    console.error("Login failed:", error.message);
    return "Login failed: " + error.message;
  }


  console.log("Supabase login successful! Reloading...");
  location.reload();

  return "Login successful!";
};  


  const imgFileInput = document.getElementById("adm-img-file");
  if (imgFileInput) {
    imgFileInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        const reader = new FileReader();
        reader.onload = (uploadEvent) => {
          document.getElementById("adm-img").value = uploadEvent.target.result;
        };
        reader.readAsDataURL(file);
      }
    });
  }

  plusBtn.addEventListener("click", () => {
    openModalForCreate();
  });

 document.addEventListener("click", async (e) => {
    if (e.target && e.target.id === "edit-article-btn") {
      const articleId = e.target.dataset.id;
      const articleToEdit = ARTICLES.find(x => x.id === articleId);
      if (articleToEdit) {
        openModalForEdit(articleToEdit);
      }
    }

    if (e.target && e.target.id === "delete-article-btn") {
      const articleId = e.target.dataset.id;
      if (confirm("Are you sure you want to delete this article?")) {
        try {
          const { error } = await window.supabaseClient
            .from("articles")
            .delete()
            .eq("slug", articleId);

          if (error) throw error;

          alert("Article deleted successfully!");
          location.href = "articles.html";
        } catch (err) {
          console.error("Delete error:", err);
          alert("Could not delete article: " + err.message);
        }
      }
    }
  });
  closeBtn.addEventListener("click", () => modal.classList.remove("open"));

  const openModalForCreate = () => {
    document.getElementById("admin-modal-title").textContent = "Create New Post";
    document.getElementById("adm-edit-id").value = "";
    document.getElementById("adm-title").value = "";
    document.getElementById("adm-author").value = "The Day Diary Editorial";
    const options = { year: 'numeric', month: 'long', day: 'numeric' };
    document.getElementById("adm-date").value = new Date().toLocaleDateString('en-US', options);
    document.getElementById("adm-cat").value = "sketching";
    document.getElementById("adm-tags").value = "";
    document.getElementById("adm-min").value = "5";
    document.getElementById("adm-img").value = "1";
    if (document.getElementById("adm-img-file")) document.getElementById("adm-img-file").value = "";
    document.getElementById("adm-ex").value = "";
    document.getElementById("adm-submit-btn").textContent = "Publish Article ↗";
    blocksContainer.innerHTML = "";
    addBlock("p", "");
    modal.classList.add("open");
  };

  const openModalForEdit = (art) => {
    document.getElementById("admin-modal-title").textContent = "Edit Article: " + art.title;
    document.getElementById("adm-edit-id").value = art.id;
    document.getElementById("adm-title").value = art.title;
    document.getElementById("adm-author").value = art.author || "The Day Diary Editorial";
    document.getElementById("adm-date").value = art.date || "";
    document.getElementById("adm-cat").value = art.cat;
    document.getElementById("adm-tags").value = (art.tags || []).join(", ");
    document.getElementById("adm-min").value = art.min;
    document.getElementById("adm-img").value = art.img;
    if (document.getElementById("adm-img-file")) document.getElementById("adm-img-file").value = "";
    document.getElementById("adm-ex").value = art.ex;
    document.getElementById("adm-submit-btn").textContent = "Update Article ↗";
    
    blocksContainer.innerHTML = "";
    if (art.body && art.body.length > 0) {
      art.body.forEach(block => {
        if (!Array.isArray(block)) return;
        const type = block[0];
        if (type === "ul") {
          addBlock(type, (block[1] || []).join("\n"));
        } else if (type === "img") {
          addBlock(type, block[1], block[2] || "");
        } else if (type === "a") {
          addBlock(type, block[1], block[2] || "");
        } else if (type === "table") {
          const csvText = (block[1] || []).map(r => r.join(",")).join("\n");
          addBlock(type, csvText);
        } else if (type === "hr") {
          addBlock(type, "");
        } else {
          addBlock(type, block[1]);
        }
      });
    } else {
      addBlock("p", "");
    }
    
    modal.classList.add("open");
  };

  const addBlock = (type, val1 = "", val2 = "") => {
    const div = document.createElement("div");
    div.className = "adm-block-row";
    div.dataset.type = type;
    
    if (type === "hr") {
      div.innerHTML = `
        <div style="flex:1;">
          <label style="font-size:12px; font-weight:bold; color:var(--color-primary);">Divider Line (Horizontal Rule)</label>
          <p style="margin:5px 0; font-size:13px; color:var(--muted);">A clean dividing line will be inserted here.</p>
        </div>
        <div style="display:flex; gap:4px;">
          <button type="button" class="adm-move-up" title="Move Up">↑</button>
          <button type="button" class="adm-move-down" title="Move Down">↓</button>
          <button type="button" class="adm-del-btn">&times;</button>
        </div>
      `;
    } else if (type === "a") {
      div.innerHTML = `
        <div style="flex:1; display:flex; flex-direction:column; gap:8px;">
          <label style="font-size:12px; font-weight:bold; color:var(--color-primary);">Link Block (URL & Text)</label>
          <input type="url" class="adm-input-link-url" placeholder="https://amazon.com/dp/example" value="${val1}" required />
          <input type="text" class="adm-input-link-text" placeholder="Link Display Text (e.g., Buy Product on Amazon)" value="${val2}" required />
        </div>
        <div style="display:flex; gap:4px;">
          <button type="button" class="adm-move-up" title="Move Up">↑</button>
          <button type="button" class="adm-move-down" title="Move Down">↓</button>
          <button type="button" class="adm-del-btn">&times;</button>
        </div>
      `;
    } else if (type === "img") {
      div.innerHTML = `
        <div style="flex:1; display:flex; flex-direction:column; gap:8px;">
          <label style="font-size:12px; font-weight:bold; color:var(--color-primary);">Inline Image & Caption</label>
          <div style="display:flex; gap:10px;">
            <input type="text" class="adm-input-img-src" placeholder="URL or index" value="${val1 && val1.toString().startsWith('data:') ? '' : val1}" style="flex:1;" required />
            <input type="file" class="adm-input-img-file" accept="image/*" style="flex:1; font-size:12px;" />
          </div>
          <input type="text" class="adm-input-img-cap" placeholder="Image caption..." value="${val2}" required />
        </div>
        <div style="display:flex; gap:4px;">
          <button type="button" class="adm-move-up" title="Move Up">↑</button>
          <button type="button" class="adm-move-down" title="Move Down">↓</button>
          <button type="button" class="adm-del-btn">&times;</button>
        </div>
      `;
      const fileInput = div.querySelector(".adm-input-img-file");
      const textInput = div.querySelector(".adm-input-img-src");
      fileInput.addEventListener("change", (ev) => {
        const file = ev.target.files[0];
        if (file) {
          const reader = new FileReader();
          reader.onload = (e) => {
            textInput.value = e.target.result;
          };
          reader.readAsDataURL(file);
        }
      });
    } else if (type === "table") {
      div.innerHTML = `
        <div style="flex:1;">
          <label style="font-size:12px; font-weight:bold; color:var(--color-primary);">Table (Comma-separated rows, 1st row is header)</label>
          <textarea class="adm-input" rows="3" placeholder="Header1, Header2\nRow1Col1, Row1Col2" required>${val1}</textarea>
        </div>
        <div style="display:flex; gap:4px;">
          <button type="button" class="adm-move-up" title="Move Up">↑</button>
          <button type="button" class="adm-move-down" title="Move Down">↓</button>
          <button type="button" class="adm-del-btn">&times;</button>
        </div>
      `;
    } else {
      let labelText = type === "h" ? "Heading (H2)" : type === "p" ? "Paragraph" : type === "q" ? "Quote" : "Bullet Points (one item per line)";
      div.innerHTML = `
        <div style="flex:1;">
          <label style="font-size:12px; font-weight:bold; color:var(--color-primary);">${labelText}</label>
          ${type === "p" || type === "ul" ? `<textarea class="adm-input" rows="3" required>${val1}</textarea>` : `<input type="text" class="adm-input" value="${val1}" required />`}
        </div>
        <div style="display:flex; gap:4px;">
          <button type="button" class="adm-move-up" title="Move Up">↑</button>
          <button type="button" class="adm-move-down" title="Move Down">↓</button>
          <button type="button" class="adm-del-btn">&times;</button>
        </div>
      `;
    }

    div.querySelector(".adm-del-btn").addEventListener("click", () => div.remove());
    div.querySelector(".adm-move-up").addEventListener("click", () => {
      const prev = div.previousElementSibling;
      if (prev) blocksContainer.insertBefore(div, prev);
    });
    div.querySelector(".adm-move-down").addEventListener("click", () => {
      const next = div.nextElementSibling;
      if (next) blocksContainer.insertBefore(next, div);
    });

    blocksContainer.appendChild(div);
  };

  document.querySelectorAll(".admin-block-controls button").forEach(btn => {
    btn.addEventListener("click", () => addBlock(btn.dataset.add));
  });

 postForm.addEventListener("submit", async (e) => {
    e.preventDefault();
    const editId = document.getElementById("adm-edit-id").value;
    const title = document.getElementById("adm-title").value.trim();
    const author = document.getElementById("adm-author").value.trim();
    const date = document.getElementById("adm-date").value.trim();
    const cat = document.getElementById("adm-cat").value;
    const tags = document.getElementById("adm-tags").value.split(",").map(t => t.trim().toLowerCase()).filter(Boolean);
    const min = parseInt(document.getElementById("adm-min").value, 10);
    const rawImg = document.getElementById("adm-img").value.trim();
    const img = isNaN(rawImg) ? rawImg : parseInt(rawImg, 10);
    const ex = document.getElementById("adm-ex").value.trim();

    const body = [];
    document.querySelectorAll(".adm-block-row").forEach(row => {
      const type = row.dataset.type;
      if (type === "hr") {
        body.push(["hr"]);
      } else if (type === "a") {
        const linkUrl = row.querySelector(".adm-input-link-url").value.trim();
        const linkText = row.querySelector(".adm-input-link-text").value.trim();
        if (linkUrl) body.push(["a", linkUrl, linkText]);
      } else if (type === "img") {
        const imgSrcRaw = row.querySelector(".adm-input-img-src").value.trim();
        const imgCap = row.querySelector(".adm-input-img-cap").value.trim();
        const imgSrc = isNaN(imgSrcRaw) ? imgSrcRaw : parseInt(imgSrcRaw, 10);
        if (imgSrc !== "") body.push(["img", imgSrc, imgCap]);
      } else if (type === "table") {
        const val = row.querySelector(".adm-input").value.trim();
        if (val) {
          const rows = val.split("\n").map(r => r.split(",").map(c => c.trim()));
          body.push(["table", rows]);
        }
      } else {
        const val = row.querySelector(".adm-input").value.trim();
        if (!val) return;
        if (type === "ul") {
          const items = val.split("\n").map(i => i.trim()).filter(Boolean);
          body.push(["ul", items]);
        } else {
          body.push([type, val]);
        }
      }
    });

    
    try {
      // Confirm that an admin session exists.
      const { data: sessionData, error: sessionError } =
        await window.supabaseClient.auth.getSession();

      if (sessionError || !sessionData.session) {
        alert("Please log in with your admin account first.");
        return;
      }

      // Create or preserve the article URL slug.
      let slug = editId ||
        title.toLowerCase()
          .replace(/[^a-z0-9]+/g, "-")
          .replace(/(^-|-$)/g, "") ||
        `article-${Date.now()}`;

      // Look for an existing database article.
      const { data: existing, error: lookupError } =
        await window.supabaseClient
          .from("articles")
          .select("id")
          .eq("slug", slug)
          .maybeSingle();

      if (lookupError) throw lookupError;

      // Avoid duplicate slugs when creating a new article.
      if (!editId && existing) {
        slug = `${slug}-${Date.now()}`;
      }

      const parsedDate = new Date(date);

      const articleData = {
        slug,
        title,
        author,
        category: cat,
        tags,
        read_time: String(min),
        featured_image: String(img),
        excerpt: ex,
        content: body,
        status: "published",
        seo_title: title,
        seo_description: ex,
        published_at: isNaN(parsedDate.getTime())
          ? new Date().toISOString()
          : parsedDate.toISOString(),
        updated_at: new Date().toISOString()
      };

      let saveResult;

      if (editId && existing) {
        saveResult = await window.supabaseClient
          .from("articles")
          .update(articleData)
          .eq("id", existing.id);
      } else {
        saveResult = await window.supabaseClient
          .from("articles")
          .insert(articleData);
      }

      if (saveResult.error) throw saveResult.error;

      alert(editId
        ? "Article updated successfully!"
        : "Article published successfully!");

      modal.classList.remove("open");
      location.reload();

    } catch (err) {
      console.error("Supabase article save error:", err);
      alert("Could not save article: " + err.message);
    }
  });
})();
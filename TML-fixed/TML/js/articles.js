/* Local illustrated images (index 0-3). Custom/database articles can still use a full URL. */
const IMG = [
  "/thedaydiary/img-sketching.webp", "/thedaydiary/img-journaling.webp",
  "/thedaydiary/img-pens.webp", "/thedaydiary/img-paper.webp"
];

const u = (i, w = 1000) => {
  if (typeof i === "string" && (i.startsWith("http") || i.startsWith("data:") || i.startsWith("thedaydiary/"))) return i;
  const idx = typeof i === "number" ? i : 0;
  return IMG[idx % IMG.length];
};


// ---- Affiliate links: put YOUR Amazon Associates tag here (one place) ----
const AMAZON_TAG = "";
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
  ]),
  ["h", g.tableTitle],
  ["table", [g.cols, ...g.rows]],
  ["h", g.chooseTitle],
  ["ul", g.choose],
  ["h", "Frequently Asked Questions"],
  ...g.faq.map(([q, a]) => ["p", `<strong>${q}</strong> ${a}`]),
  ["hr"],
  ["p", "<em>Some links may be affiliate links. Prices and availability change, so check the current listing before you buy.</em>"]
];

const link = (id, text) => `<a href="article.html?id=${encodeURIComponent(id)}">${text}</a>`;

// Long-form buying-guide builder (unique content per article, no filler)
const pro = (g) => [
  ["p", g.intro[0]],
  ["p", g.intro[1]],
  ["h", "Quick Picks: Which Option Fits Your Needs?"],
  ["ul", g.quick.map(([l, n]) => `<strong>${l}:</strong> ${aff(n, n)}`)],
  ["img", g.img, g.caption],
  ["h", `How to Compare These ${g.noun}`],
  ["p", g.how],
  ["p", "This is an editorial comparison based on product information, listed features, intended uses, and value—not a claim that we personally tested every item. Product specifications, prices, and availability can change; check the current seller listing and, where possible, try a sample before committing."],
  ...g.items.flatMap((it, i) => [
    ["h", `${i + 1}. ${it.name}`],
    ["p", `${it.a} ${aff(`${it.cta} ${it.name}`, it.name)}.`],
    ["p", it.b],
    ["ul", [`<strong>Pros:</strong> ${it.pro}`, `<strong>Cons:</strong> ${it.con}`]]
  ]),
  ["h", g.tableTitle],
  ["table", [g.cols, ...g.rows]],
  ...g.sections.flatMap(([h, ...ps]) => [["h", h], ...ps.map((p) => ["p", p])]),
  ["h", "Frequently Asked Questions"],
  ...g.faq.map(([q, a]) => ["p", `<strong>${q}</strong> ${a}`]),
  ["h", "Final Verdict"],
  ["p", g.verdict],
  ["hr"],
  ["p", "<em>Disclosure: some links on this page are affiliate links, so we may earn a small commission if you buy through them, at no extra cost to you. Prices, availability and product versions change, so always check the current listing before you order.</em>"]
];

const AUTHOR = "The Day Diary Editorial";

const DEFAULT_ARTICLES = [
/* ===================== 1. FOUNTAIN PENS UNDER $25 ===================== */
{
  id: "best-fountain-pens-under-25",
  cat: "pens", tags: ["products", "fountain-pens", "pens", "beginners"], img: 2, min: 11,
  author: AUTHOR, date: "November 28, 2026",
  title: "Best Fountain Pens Under $25 in 2026: 5 Smooth Writers That Cost Less Than Lunch",
  ex: "You do not need to spend a fortune to enjoy fountain pen ink. We compare five budget fountain pens under $25, from the $5 Platinum Preppy to the Pilot Metropolitan.",
  seo_title: "Best Fountain Pens Under $25 (2026): 5 Budget Picks",
  seo_description: "The best fountain pens under $25 in 2026. Compare Pilot Metropolitan, Platinum Preppy, Pilot Kakuno, Lamy Safari and Pilot Varsity, with features, pros, cons and buying tips.",
  body: pro({
    intro: [
      "A fountain pen can feel like a luxury hobby, but the entry price is far lower than most people expect. For the cost of a sandwich you can own a pen that glides across the page with almost no pressure, lets you choose from thousands of ink colours, and is refillable for years. Some of the best-loved starter pens in the world cost between $5 and $25.",
      "This guide covers the best fountain pens under $25 for students, journalers, sketchers and anyone curious about trying one. We explain how each pen feels in the hand, who it suits, what to watch out for, and how to avoid the most common beginner frustrations such as skipping, scratchiness and leaking."
    ],
    take: [
      "The Pilot Metropolitan is the best all-round pick for most people: metal body, reliable nib and a price that stays under $25 at most retailers.",
      "The Platinum Preppy is the cheapest way to try a fountain pen and is surprisingly good, but it is a lightweight plastic pen.",
      "The Pilot Kakuno is the easiest pen for children, left-handers and anyone who wants a comfortable, guided grip.",
      "The Lamy Safari is often a few dollars above $25, so treat it as a stretch pick and watch for sales.",
      "Paper matters as much as the pen. Smooth, ink-friendly paper prevents feathering and bleed-through."
    ],
    quick: [["Best overall", "Pilot Metropolitan Fountain Pen"], ["Cheapest way to start", "Platinum Preppy Fountain Pen"], ["Best for kids and comfort", "Pilot Kakuno Fountain Pen"], ["Best disposable-style pen", "Pilot Varsity Fountain Pen"], ["Best stretch pick", "Lamy Safari Fountain Pen"]],
    img: 2, caption: "A good budget fountain pen needs a light touch, decent paper and a little patience.",
    noun: "Budget Fountain Pens",
    how: "Key comparison points are beginner-friendly nibs, cartridge or converter compatibility, grip comfort, refill availability, and typical price. The shortlist includes options for different priorities—low-cost experimentation, a more substantial body, or a pen that can grow with a writing habit. Prices fluctuate, so the $25 ceiling should be checked against the current listing.",
    items: [
      { name: "Pilot Metropolitan Fountain Pen", cta: "Check the current price of",
        a: "The Pilot Metropolitan is the pen most fountain pen communities recommend first, and for good reason. It has a slim metal barrel that feels more expensive than it is, a steel nib that is available in fine and medium widths, and a dependable feed that rarely skips. It ships with a cartridge and a squeeze converter, so you can try bottled ink right away.",
        b: "The pen is lightweight but well balanced, which makes it comfortable for long notes or journaling sessions. The nib has a little feedback, which many writers like because it gives a sense of control. Choose a fine nib for small handwriting and planners, or a medium nib for a smoother, wetter line in a journal.",
        pro: "Metal body, reliable nib, converter included, many colour and pattern options.", con: "The slim grip can feel thin if you prefer chunky pens. Fine nibs may feel scratchy on rough paper." },
      { name: "Platinum Preppy Fountain Pen", cta: "See",
        a: "At roughly the price of a coffee, the Platinum Preppy is the lowest-risk way to find out whether you enjoy fountain pens. It is a clear plastic pen with a cap that is designed to seal tightly, which helps keep the ink from drying out between uses. It is available in extra fine, fine and medium sizes, and it accepts cartridges and, with a separate converter, bottled ink.",
        b: "Because it is so inexpensive, the Preppy is also useful as a dedicated pen for testing new ink colours or for carrying in a bag where a nicer pen might get damaged. It can be refilled with an inexpensive converter, but many people simply enjoy it as a cartridge pen. The extra fine nib is a good choice for detailed writing and sketch annotations.",
        pro: "Extremely cheap, dependable, good cap seal, great for testing inks.", con: "Light plastic feel, not as durable as metal pens." },
      { name: "Pilot Kakuno Fountain Pen", cta: "Browse",
        a: "The Pilot Kakuno was designed for younger writers, but it suits any beginner who wants an easy, comfortable pen. The grip section has a small triangular shape that encourages a relaxed hold, and the nib is available in fine and medium. It also has a friendly design with a playful face on the clip, which makes it easy to spot in a pencil case.",
        b: "The nib is smooth and forgiving, and the pen tends to start reliably even after being left for a few days. It uses Pilot cartridges, and a converter can be added if you want to use bottled ink. For students switching from ballpoint or gel pens, the Kakuno is one of the least intimidating ways to start.",
        pro: "Comfortable guided grip, forgiving nib, good for left-handers and kids.", con: "Plastic body, and the playful design is not for everyone." },
      { name: "Pilot Varsity Fountain Pen", cta: "Look at",
        a: "The Pilot Varsity is a disposable fountain pen: you use it until the ink runs out and then replace it. It writes with a fine to medium line and is a convenient way to try fountain pen writing without buying cartridges or a converter.",
        b: "It is not the most environmentally friendly choice, and it is not refillable, so it is best treated as a trial pen or a spare for a desk drawer. If you like how it writes, move up to a refillable pen such as the Metropolitan or Kakuno and keep the Varsity for travel.",
        pro: "Zero setup, widely available, light and portable.", con: "Disposable, limited colour choices, produces more waste." },
      { name: "Lamy Safari Fountain Pen", cta: "Check the price of",
        a: "The Lamy Safari is one of the most recognisable fountain pens in the world. It has a sturdy plastic body, a triangular grip section and an easy-to-swap steel nib. Retail prices can sit a few dollars above $25, so it is worth watching for discounts, but it is common enough to find on sale.",
        b: "The triangular grip guides your fingers into a good position, which many beginners find helpful, while other people find it restrictive. The nib is available in several widths, including extra fine and broad, and nibs can be replaced individually. Lamy cartridges are easy to find, and a converter can be added.",
        pro: "Durable, swappable nibs, available in many colours.", con: "Grip is not for everyone, and the price is often just above $25." }
    ],
    tableTitle: "Budget fountain pens compared",
    cols: ["Pen", "Body", "Nib sizes", "Best for", "Refill options"],
    rows: [
      ["Pilot Metropolitan", "Metal", "F, M", "All-round daily use", "Cartridge or converter"],
      ["Platinum Preppy", "Plastic", "EF, F, M", "Cheap trial and testing inks", "Cartridge or separate converter"],
      ["Pilot Kakuno", "Plastic", "F, M", "Kids and comfort", "Cartridge or converter"],
      ["Pilot Varsity", "Plastic", "F-M", "Disposable trial", "None (disposable)"],
      ["Lamy Safari", "Plastic", "EF to B", "Style and durability", "Cartridge or converter"]
    ],
    sections: [
      ["How to Use a Fountain Pen Without Frustration",
        "Hold the pen with a relaxed grip and let the weight of the pen do the work. Fountain pens write with very little pressure, and pressing too hard is the most common reason beginners find them scratchy. Keep the nib at roughly a forty-five degree angle to the page, with the tines of the nib facing straight down.",
        "If the pen skips when you first start, gently draw a small figure eight to bring the ink to the tip. If it keeps skipping, check that the nib and feed are seated correctly and that the converter or cartridge is fully pushed in. A quick rinse with lukewarm water often clears a dry or stubborn new pen."],
      ["Which Paper Works Best With Budget Fountain Pens?",
        "Fountain pen ink behaves very differently on different paper. Standard notebook paper can feather, which means the ink spreads into tiny hairs around each letter, or bleed through to the other side of the page. Smoother, coated and fountain-pen-friendly papers help the ink sit on the page and dry cleanly. Read our guide to the " + link("best-paper-for-fountain-pens", "best paper for fountain pens") + " before you commit to a notebook, and pair your pen with one of the " + link("best-journals-for-daily-writing", "best journals for daily writing") + ".",
        "If you are not sure, test a small corner of a page first. Write a few lines, draw a short swatch, and leave it to dry. Then check the back of the page for show-through."],
      ["Cartridges vs Converters: Which Should You Use?",
        "Cartridges are the simplest option because they are sealed, clean and easy to swap. Converters let you fill from a bottle, which opens up a huge choice of colours and is cheaper per millilitre of ink. For most beginners, start with cartridges, then add a converter when you want to experiment with bottled inks.",
        "When you move to bottled ink, choose ink that is designed for fountain pens and avoid india ink, drawing ink or waterproof pigment inks, which can clog the feed. Flush the pen with water whenever you switch colours."],
      ["Common Beginner Mistakes to Avoid",
        "The biggest mistakes are pressing too hard, using very absorbent paper, leaving the cap off for long periods and mixing inks without flushing the pen. Another mistake is buying a very broad nib for small handwriting, which can make text look blotchy. Start with a fine or medium nib and adjust later.",
        "If you plan to use your pen for notes in class or meetings, test how fast your ink dries. Left-handed writers often prefer fast-drying inks and pens that deposit less ink, such as the Pilot Kakuno or a fine Metropolitan."]
    ],
    faq: [
      ["Can you really get a good fountain pen for under $25?", "Yes. Pens such as the Pilot Metropolitan and Platinum Preppy are well made, reliable and used by experienced pen fans as everyday writers."],
      ["Is a fountain pen better than a gel pen?", "It depends on what you value. Fountain pens give you a smoother, lighter writing feel, line variation and a huge ink palette. Gel pens are lower maintenance. Our " + link("best-gel-pens-for-students", "best gel pens for students") + " guide covers the easy-care side."],
      ["Do fountain pens leak on planes?", "Changing air pressure can push ink out of a pen. Fill the pen almost full or almost empty and keep it nib-up for flights to reduce the chance of leaks."],
      ["Which nib size should a beginner choose?", "A fine nib suits small handwriting and planners. A medium nib feels smoother and shows off ink colour in larger journals."]
    ],
    verdict: "For most people, the Pilot Metropolitan is the best fountain pen under $25: it is durable, reliable and refillable. If you simply want to try the hobby for as little as possible, buy a Platinum Preppy. If you want a comfortable, forgiving pen for a student, choose the Pilot Kakuno. Whichever pen you pick, pair it with good paper and a light touch and you will quickly see why fountain pens have such devoted fans."
  })
},

/* ===================== 2. JOURNALS FOR DAILY WRITING ===================== */
{
  id: "best-journals-for-daily-writing",
  cat: "journaling", tags: ["products", "journals", "notebooks", "journaling", "paper"], img: 1, min: 11,
  author: AUTHOR, date: "November 27, 2026",
  title: "Best Journals for Daily Writing in 2026: 5 Notebooks Worth Filling",
  ex: "The right journal makes daily writing feel inviting. We compare Leuchtturm1917, Moleskine, Rhodia, Clairefontaine and a budget pick on paper, binding and durability.",
  seo_title: "Best Journals for Daily Writing (2026): 5 Top Picks",
  seo_description: "The best journals for daily writing in 2026. We compare Leuchtturm1917, Rhodia, Moleskine, Clairefontaine and Paperage on paper quality, binding and price.",
  body: pro({
    intro: [
      "A daily writing habit is easier to keep when the notebook in front of you is a pleasure to use. The paper should feel good under your pen, the binding should stay open without a fight, and the size should be small enough to carry but large enough to write in comfortably. Choose well and your journal becomes something you look forward to opening.",
      "Below are five journals that work well for daily writing, from classic hardcover notebooks to budget-friendly options. For each one we explain the paper, the layout, the binding and the type of writer it suits, so you can pick the right journal without buying several to find out."
    ],
    take: [
      "Leuchtturm1917 is the best all-round journal for most people, thanks to numbered pages, an index and a sturdy binding.",
      "Rhodia Webnotebook has some of the smoothest paper in this price range, especially if you use fountain pens or gel pens.",
      "Moleskine Classic is iconic and portable, but the thinner paper can show ghosting with wet inks.",
      "Paperage is a good budget choice for gel pens and ballpoints.",
      "A dot grid layout is the most flexible option for writing, lists and quick sketches."
    ],
    quick: [["Best overall", "Leuchtturm1917 Hardcover Notebook A5 Dotted"], ["Best paper feel", "Rhodia Webnotebook A5"], ["Best classic", "Moleskine Classic Notebook Large"], ["Best French-style paper", "Clairefontaine Basics Notebook"], ["Best budget pick", "Paperage Lined Journal Notebook"]],
    img: 1, caption: "A journal you enjoy opening is a journal you will actually write in.",
    noun: "Journals for Daily Writing",
    how: "The comparison focuses on paper feel and likely pen compatibility, binding and lay-flat behaviour, portability, and useful features such as page numbers, an index, ribbon markers, and pockets. The choices represent different formats and price levels; paper performance can vary with the exact pen and ink, so use a sample page if that matters to you.",
    items: [
      { name: "Leuchtturm1917 Hardcover Notebook A5", cta: "Check the current price of",
        a: "The Leuchtturm1917 is a favourite among journalers and planners. It has a hardcover, a ribbon bookmark, an elastic closure, numbered pages, a table of contents and a pocket in the back. The A5 size is large enough for a full page of writing but still fits in most bags.",
        b: "The paper is smooth with a pleasant amount of tooth. Most gel pens, ballpoints and fineliners work well, and lighter fountain pens usually behave nicely. Very wet inks and heavy markers may show through, so test a small area first. It is available in lined, dotted, grid and blank layouts.",
        pro: "Numbered pages, index, bookmark, pen-friendly paper, many colours.", con: "Wet inks and markers can show through. Priced higher than basic notebooks." },
      { name: "Rhodia Webnotebook A5", cta: "See",
        a: "The Rhodia Webnotebook has a long reputation among pen lovers for its very smooth ivory paper. The pages are thick and coated, which helps fountain pen ink and gel ink sit cleanly on the surface.",
        b: "The sewn binding keeps the book open comfortably, and the soft touch cover feels good in the hand. It includes a ribbon, a pocket and an elastic band. The smooth paper may feel almost slippery with pencil, so this is a better choice for ink writers than for sketchers.",
        pro: "Superb paper for ink, durable binding, elegant design.", con: "Smooth paper does not suit everyone. Page count is modest." },
      { name: "Moleskine Classic Notebook Large", cta: "Browse",
        a: "Moleskine is the best-known notebook brand in the world, and the Classic is the one most people picture. It is slim, tough and easy to carry, with rounded corners, an elastic band and a pocket for loose notes.",
        b: "The paper is thinner than some alternatives, so fountain pens and markers may ghost or show through. Gel pens, ballpoints and pencils work well. If you mostly write quick daily entries with a gel pen, it remains a practical and attractive choice.",
        pro: "Compact, durable, widely available, classic look.", con: "Thinner paper, ghosting with wet inks." },
      { name: "Clairefontaine Basics Notebook", cta: "Look at",
        a: "Clairefontaine is known for its smooth, fountain-pen-friendly paper, and the Basics notebook is an affordable way to try it. It has a sturdy cover and a stitched or stapled binding depending on the version.",
        b: "The paper is heavier than ordinary school notebooks and handles most inks well. It is a particularly nice choice for long handwritten entries, morning pages and gratitude lists. It lacks the extras of a Leuchtturm, such as an index, but the writing surface is excellent.",
        pro: "Excellent paper at a reasonable price, great for ink.", con: "Fewer organisational features. Cover design is simple." },
      { name: "Paperage Lined Journal Notebook", cta: "Check",
        a: "Paperage offers a hardcover lined journal with a similar look and layout to more expensive notebooks. It is a good option if you want a larger notebook at a lower price.",
        b: "The paper works well with ballpoint and gel pens, though very wet ink may show through. It makes a sensible starter journal while you work out how much you will use it, and a good choice if you plan to fill several notebooks a year.",
        pro: "Low price, hardcover, good for gel pens.", con: "Paper is less refined, and ink may show through." }
    ],
    tableTitle: "Daily writing journals compared",
    cols: ["Journal", "Layout options", "Best with", "Standout feature"],
    rows: [
      ["Leuchtturm1917 A5", "Lined, dot, grid, blank", "Gel, fineliner, light fountain", "Numbered pages and index"],
      ["Rhodia Webnotebook", "Lined, dot, grid, blank", "Fountain pens, gel pens", "Very smooth paper"],
      ["Moleskine Classic", "Lined, dot, grid, blank", "Gel pens, pencils", "Portable and iconic"],
      ["Clairefontaine Basics", "Lined, grid, blank", "Fountain and gel pens", "Great paper per dollar"],
      ["Paperage Lined", "Lined, dot", "Gel pens, ballpoints", "Budget price"]
    ],
    sections: [
      ["How to Choose a Journal You Will Actually Use",
        "Start by considering where you write. A desk journal can be larger and heavier, while a journal you carry in a bag should be slimmer and sturdy. Next, think about your pens. If you love fountain pens, prioritise smooth coated paper. If you use gel pens or ballpoints, most quality notebooks will work.",
        "Finally, choose a layout you find inviting. Lined pages feel familiar and encourage longer paragraphs. Dot grid pages are flexible for lists, habit trackers and small sketches. Blank pages offer freedom but can feel intimidating on a low-energy day."],
      ["Paper Weight and Ghosting Explained",
        "Paper weight is measured in grams per square metre, or gsm. Heavier paper is generally less likely to show through, but gsm is not the whole story. Coating, texture and finish affect how ink behaves. A smooth 90 gsm sheet can handle fountain pens better than a rougher heavier sheet. Learn more in our " + link("sketchbook-paper-weight-explained", "paper weight explainer") + ".",
        "Ghosting is when you can see the shadow of your writing from the other side. Show-through is more severe, and bleed-through means the ink has soaked through. If it bothers you, write on one side of the page or choose a thicker paper."],
      ["Build a Simple Daily Writing Habit",
        "Pick a time and keep it small. Writing three lines every morning is better than planning an hour you never find. Keep the journal and pen in the same place, and use a simple prompt such as one thing you are grateful for, one thing you want to do today, and one thing you noticed.",
        "If you like planning, you can turn the same notebook into a simple bullet journal. Our " + link("best-bullet-journaling-supplies", "bullet journaling supplies guide") + " explains which pens and tools make that easy."],
      ["Take Care of Your Journal",
        "Let ink dry before closing the book, avoid carrying it in a bag with liquids, and use an elastic closure if there is one. If you use fountain pens, test inks on a back page first and consider a blotter sheet. A good journal can last for years, and filling it is the best way to appreciate it."]
    ],
    faq: [
      ["What is the best size for a daily journal?", "A5 is the most popular size because it offers a comfortable writing area and still fits in most bags. Smaller pocket sizes are useful for quick notes."],
      ["Is dot grid or lined better for journaling?", "Lined paper suits longer writing, while dot grid is better if you want lists, tables and small drawings in the same notebook."],
      ["Can I use a fountain pen in any journal?", "Not always. Look for smooth, coated paper such as Rhodia or Clairefontaine. See our " + link("best-paper-for-fountain-pens", "fountain pen paper guide") + "."],
      ["How many pages should a journal have?", "For daily writers, 200 or more pages is a good target. Smaller notebooks fill quickly, which can be motivating."]
    ],
    verdict: "If you want one journal that does nearly everything, the Leuchtturm1917 A5 dotted is the best choice. If paper feel matters most, choose the Rhodia Webnotebook. If you are on a budget, the Paperage or Clairefontaine Basics offers good value. Whichever you choose, the best journal is the one you open every day."
  })
},

/* ===================== 3. SKETCHBOOKS FOR BEGINNERS ===================== */
{
  id: "best-sketchbooks-for-beginners",
  cat: "sketching", tags: ["products", "sketchbook", "beginners", "paper", "drawing"], img: 0, min: 11,
  author: AUTHOR, date: "November 26, 2026",
  title: "Best Sketchbooks for Beginners in 2026: 5 Reliable Picks for Pencil, Ink and Markers",
  ex: "Choosing a first sketchbook can be confusing. We compare Strathmore, Canson, Moleskine and Stillman & Birn sketchbooks by paper weight, texture and price.",
  seo_title: "Best Sketchbooks for Beginners (2026): 5 Top Picks",
  seo_description: "The best sketchbooks for beginners in 2026. Compare Strathmore 400, Canson XL Mix Media, Strathmore 300 and more by paper weight, texture and value.",
  body: pro({
    intro: [
      "A sketchbook is the most important tool you will buy as a beginner. The wrong paper can make pencil feel greasy, ink bleed and erasing a struggle, while the right paper makes drawing enjoyable from the first page. Fortunately, there are several excellent sketchbooks at friendly prices.",
      "This guide explains which sketchbooks work best for beginners and why. We cover pencil, pen, marker and light wash use, how to read paper specifications, and how to avoid buying an expensive book you are afraid to use."
    ],
    take: [
      "Strathmore 400 Series is the best all-round sketchbook for pencil, pen and charcoal.",
      "Canson XL Mix Media is the best budget choice if you want to try lighter washes and markers.",
      "Strathmore 300 Series is a very affordable sketch pad for practice and daily drawing.",
      "Stillman & Birn is a premium option with thick, durable paper for ink and light washes.",
      "Choose a sketchbook you are willing to fill with imperfect drawings."
    ],
    quick: [["Best overall", "Strathmore 400 Series Sketch Pad"], ["Best for mixed media", "Canson XL Mix Media Pad"], ["Best budget", "Strathmore 300 Series Sketch Pad"], ["Best portable hardbound", "Moleskine Art Sketchbook"], ["Best premium", "Stillman and Birn Alpha Sketchbook"]],
    img: 0, caption: "The best beginner sketchbook is one you are happy to fill with practice drawings.",
    noun: "Sketchbooks",
    how: "The criteria are paper weight and surface, binding and portability, suitability for common beginner media, and price per page. Sketchbooks differ in how they handle wet media, so recommendations are matched to intended tools; a sketchbook described as mixed-media still may not suit heavy washes.",
    items: [
      { name: "Strathmore 400 Series Sketch Pad", cta: "Check the current price of",
        a: "The Strathmore 400 Series is a dependable general-purpose sketchbook with a medium tooth that holds graphite well and handles erasing without fuzzing. It is a favourite in classrooms and a natural first sketchbook.",
        b: "The paper is a good weight for pencil, charcoal, pen and light marker. Heavy wet media will warp it, but for everyday sketching it is hard to beat. It comes in spiral and glue-bound formats and several sizes.",
        pro: "Versatile, durable, good with graphite and ink, fair price.", con: "Not ideal for wet media or heavy marker layering." },
      { name: "Canson XL Mix Media Pad", cta: "See",
        a: "Canson XL Mix Media paper is thicker than ordinary sketch paper and designed to take pencil, ink, light marker and gentle washes. It is a flexible choice if you are still discovering what you like.",
        b: "The surface has a light texture that grips graphite and colour pencil. Alcohol markers will bleed through, so use marker paper for those. It is good value for the thickness, and the pad format makes it easy to remove sheets.",
        pro: "Thicker paper, flexible for mixed media, affordable.", con: "Not ideal for alcohol markers." },
      { name: "Strathmore 300 Series Sketch Pad", cta: "Browse",
        a: "The Strathmore 300 Series is a lighter, more economical option for practice. It is a good choice for quick gesture drawings, thumbnails and daily warm-ups.",
        b: "The paper is thinner, so it suits pencil and dry media more than heavy ink. Because the price is low, many beginners feel free to experiment and make mistakes, which is exactly what you need.",
        pro: "Very affordable, great for practice, widely available.", con: "Thin paper, limited for wet media." },
      { name: "Moleskine Art Sketchbook", cta: "Look at",
        a: "A hardbound sketchbook that is easy to carry and feels special. It is useful for outdoor sketching and urban drawing, with a rigid cover that gives you a surface to draw on while standing.",
        b: "The paper handles pencil and fineliner well. It is a good option if you want a neat, durable sketchbook for travel. Wet media can buckle the pages.",
        pro: "Portable, hardbound, attractive.", con: "Higher price for the paper, limited for wet media." },
      { name: "Stillman & Birn Alpha Sketchbook", cta: "Check",
        a: "Stillman & Birn offers premium hardbound sketchbooks that use thick, durable paper. The Alpha series has a slightly toothy surface that suits pencil, pen and light washes.",
        b: "It is more expensive, but the paper quality is noticeably higher. If you are committed to sketching and want a book that will handle ink, wash and pencil in a single volume, it is a worthwhile investment.",
        pro: "Thick, high-quality paper, durable binding, handles ink and wash.", con: "Premium price may feel intimidating." }
    ],
    tableTitle: "Beginner sketchbooks compared",
    cols: ["Sketchbook", "Best for", "Wet media", "Price level"],
    rows: [
      ["Strathmore 400", "Pencil, pen, charcoal", "Light only", "Moderate"],
      ["Canson XL Mix Media", "Mixed media practice", "Light washes", "Budget"],
      ["Strathmore 300", "Daily practice", "No", "Budget"],
      ["Moleskine Art", "Travel sketching", "Limited", "Moderate to high"],
      ["Stillman & Birn Alpha", "Ink and wash", "Yes", "Premium"]
    ],
    sections: [
      ["How to Read Sketchbook Paper Specs",
        "Paper weight is shown in gsm or pounds. Heavier paper is usually sturdier, but surface texture matters too. Smooth paper suits fine ink lines, while toothy paper grips graphite and colour pencil. Our " + link("sketchbook-paper-weight-explained", "paper weight guide") + " covers this in more detail.",
        "Look at whether the paper is acid-free, whether it is designed for dry or wet media, and whether the binding lets the book lie flat."],
      ["Spiral, Hardbound or Pad?",
        "Spiral books lie flat and let you fold pages back. Hardbound books look neat and are good for travel. Pads let you remove pages, which is helpful for sharing or framing. Choose the format that matches how you draw.",
        "If you often draw across a spread, avoid a tight glued binding that makes the gutter hard to use."],
      ["Matching Your Sketchbook to Your Tools",
        "If you use pencils, read our guide to the " + link("best-mechanical-pencils-for-drawing", "best mechanical pencils for drawing") + ". If you want colour, check which paper holds " + link("best-alcohol-markers-for-artists", "alcohol markers") + " before buying. Marker paper is different from general sketch paper.",
        "Test new tools on the back page of a sketchbook, and note which tools work in a margin so you remember later."],
      ["Fill the Sketchbook Without Fear",
        "Beginners often hold back because a book feels too nice. Pick a price you are comfortable with and give yourself permission to fill pages badly. Date every drawing, include small studies, and keep going. Progress shows up faster than you expect."]
    ],
    faq: [
      ["What size sketchbook is best for beginners?", "A5 or 9 x 12 inches are popular. Smaller books are easier to finish."],
      ["Can I use markers in a sketchbook?", "Light markers are fine on most mixed-media paper. Alcohol markers usually bleed, so use marker paper."],
      ["Is expensive paper worth it?", "It can be if you use ink or wash. For pencil practice, an affordable sketchbook works well."],
      ["Should I buy a spiral sketchbook?", "Spiral books lie flat and are easy to draw in, though the wire can get in the way for spreads."]
    ],
    verdict: "For most beginners, the Strathmore 400 Series is the best sketchbook because it handles pencil, pen and charcoal with ease. If you want to experiment with light washes, pick the Canson XL Mix Media. If you want to practise daily at a low price, buy a Strathmore 300 pad. Choose a book that makes you want to draw."
  })
},

/* ===================== 4. ALCOHOL MARKERS FOR ARTISTS ===================== */
{
  id: "best-alcohol-markers-for-artists",
  cat: "sketching", tags: ["products", "markers", "alcohol-markers", "drawing"], img: 0, min: 12,
  author: AUTHOR, date: "November 25, 2026",
  title: "Best Alcohol Markers for Artists in 2026: Copic, Ohuhu, Prismacolor & More Compared",
  ex: "Alcohol markers can transform illustrations, manga and sketches. We compare Copic, Ohuhu, Prismacolor, ProMarker and Chartpak AD on blending, nibs, refills and value.",
  seo_title: "Best Alcohol Markers for Artists (2026): 5 Compared",
  seo_description: "The best alcohol markers for artists in 2026. Compare Copic Sketch, Ohuhu Honolulu, Prismacolor Premier, ProMarker and Chartpak AD on blending, nibs and value.",
  body: pro({
    intro: [
      "Alcohol markers are loved for their smooth blends, vivid colour and quick drying time. They let illustrators and designers build rich layers without the streaks that water-based markers can leave. The trade-off is cost, because a full set can be a major purchase, which makes choosing the right markers important.",
      "This guide compares five of the most popular alcohol marker brands for artists. We look at nib types, blending, refillability, colour range and value so you can decide whether to invest in professional markers or start with an affordable set."
    ],
    take: [
      "Copic Sketch is the professional standard thanks to refills, replaceable nibs and a huge colour range.",
      "Ohuhu Honolulu offers the best value for artists who want large sets at a lower price.",
      "Prismacolor Premier markers blend nicely, but they are not refillable.",
      "ProMarker and Chartpak AD markers are strong options for design and illustration.",
      "Always use marker paper, because standard sketch paper can bleed or feather."
    ],
    quick: [["Best professional", "Copic Sketch Markers"], ["Best value set", "Ohuhu Honolulu Alcohol Markers"], ["Best for blending", "Prismacolor Premier Double-Ended Art Markers"], ["Best for illustration", "Winsor and Newton ProMarker"], ["Best for design", "Chartpak AD Markers"]],
    img: 0, caption: "Alcohol markers reward smooth layering, quality paper and a light touch.",
    noun: "Alcohol Markers",
    how: "The comparison considers available nib styles, colour range and set sizes, refill or replacement options, and the practical cost of building a palette. Marker paper is a major factor in blending and bleed, so performance depends on the surface and technique; these are product-feature comparisons rather than firsthand test results. and design work.",
    items: [
      { name: "Copic Sketch Markers", cta: "Check the current price of",
        a: "Copic Sketch markers are the professional favourite, and they are popular with manga artists and illustrators. They offer a flexible brush nib and a medium broad chisel nib, with a very wide colour range. They are refillable and the nibs can be replaced.",
        b: "The ink blends smoothly and layers beautifully on marker paper. Because each marker can be refilled, the long-term cost can be lower than disposable markers. The main drawback is the high upfront price per marker.",
        pro: "Refillable, replaceable nibs, huge colour range, excellent blending.", con: "Expensive, and buying a full set is a big investment." },
      { name: "Ohuhu Honolulu Alcohol Markers", cta: "See",
        a: "Ohuhu markers have become a favourite for artists who want affordable, large sets. The Honolulu line offers a brush nib and a chisel nib, with a broad colour range and a comfortable barrel.",
        b: "They blend well and perform strongly for the price. They are a great choice for learning layering and colour theory without a professional price. Colour consistency can vary slightly between batches, but most artists find them excellent value.",
        pro: "Affordable, large sets, brush and chisel nibs.", con: "Not as refinable or long-lasting as pro-level markers." },
      { name: "Prismacolor Premier Double-Ended Art Markers", cta: "Browse",
        a: "Prismacolor Premier markers are known for smooth blending and a vivid palette. They have a fine bullet tip and a chisel tip and are popular with illustrators who want rich colour.",
        b: "They are not refillable, so you replace markers when they run out. They are a good choice if you want strong colour and a reliable brand without moving to Copic.",
        pro: "Smooth blending, vibrant colour, familiar brand.", con: "Not refillable, and some sets are pricey." },
      { name: "Winsor and Newton ProMarker", cta: "Look at",
        a: "ProMarkers are double-ended markers with a fine tip and a broad chisel. They are widely used for illustration and graphic design, and they offer a good colour range.",
        b: "They blend smoothly and produce even coverage. They are a solid middle-ground option for artists who want a professional feel at a more moderate price.",
        pro: "Even coverage, professional quality, good colour range.", con: "No brush nib on the standard line." },
      { name: "Chartpak AD Markers", cta: "Check",
        a: "Chartpak AD markers are popular with designers and architects, and they have a strong reputation for rich, saturated colour and fast coverage.",
        b: "They are very pigmented and dry quickly. They are best for artists who want bold colour and clear results, particularly in product and concept design.",
        pro: "Rich colour, strong coverage, designer favourite.", con: "Smaller colour ranges and higher price." }
    ],
    tableTitle: "Alcohol markers compared",
    cols: ["Marker", "Nib types", "Refillable", "Best for"],
    rows: [
      ["Copic Sketch", "Brush and chisel", "Yes", "Professional illustration"],
      ["Ohuhu Honolulu", "Brush and chisel", "No", "Value and learning"],
      ["Prismacolor Premier", "Fine and chisel", "No", "Blending and colour"],
      ["ProMarker", "Fine and chisel", "No", "Illustration and design"],
      ["Chartpak AD", "Dual", "Limited", "Bold design work"]
    ],
    sections: [
      ["Why Paper Matters for Alcohol Markers",
        "Alcohol ink soaks through ordinary paper and can bleed into the next page. Marker paper has a coated surface that keeps ink on the top layer and allows smooth blending. Use a sheet of scrap paper behind your drawing and consider a dedicated marker pad. If you are still choosing a pad, start with our " + link("best-sketchbooks-for-beginners", "sketchbook guide") + "."],
      ["How to Blend Alcohol Markers",
        "Blending works best when you move quickly and keep the ink wet. Start with your lightest colour, add a medium tone while the first layer is still wet, and finish with the darkest shade. Use a colourless blender to soften edges. Work in small sections so the ink does not dry before you blend.",
        "Avoid pressing too hard, which damages nibs and can leave streaks. Light, overlapping strokes give smoother results."],
      ["Building a Starter Colour Palette",
        "You do not need a full set. A small palette with a few skin tones, greys, a warm and cool shade of each primary and a few darks is enough to learn. Choose a cool grey and a warm grey set for shading, and add colours as you complete projects.",
        "Pair your markers with fineliners such as the ones in our " + link("best-bullet-journaling-supplies", "supplies guide") + " for crisp outlines that will not smudge."],
      ["Caring for Your Markers",
        "Store markers horizontally so ink stays evenly distributed. Always cap them firmly, avoid leaving them in direct sunlight, and keep spare markers for the colours you use most. If you use Copic, buy ink refills and replacement nibs to extend their life."]
    ],
    faq: [
      ["Are alcohol markers better than water-based markers?", "They blend more smoothly and dry fast, but they are more expensive and smell stronger. Water-based markers are easier for beginners."],
      ["Do alcohol markers work on sketchbook paper?", "They usually bleed through, so use marker paper or a thick mixed-media paper."],
      ["Are Ohuhu markers good enough for artists?", "Yes, many professionals use them. They are an excellent way to get a wide palette at a reasonable price."],
      ["Can I mix brands?", "Generally yes, but blending can vary. Test combinations on scrap paper."]
    ],
    verdict: "If you want the professional standard and plan to use markers for years, Copic Sketch is the best investment. For most learners, Ohuhu Honolulu offers the best value. Prismacolor, ProMarker and Chartpak AD each suit a particular style. Buy a small set first, use proper marker paper and build your palette gradually."
  })
},

/* ===================== 5. BULLET JOURNALING SUPPLIES ===================== */
{
  id: "best-bullet-journaling-supplies",
  cat: "journaling", tags: ["products", "bullet-journal", "journaling", "pens", "beginners"], img: 1, min: 12,
  author: AUTHOR, date: "November 24, 2026",
  title: "Best Bullet Journaling Supplies in 2026: The Complete Starter Kit",
  ex: "Everything you actually need to bullet journal: a dotted notebook, fineliners, highlighters, brush pens, a ruler and washi tape, with honest advice on what to skip.",
  seo_title: "Best Bullet Journaling Supplies (2026): Starter Kit",
  seo_description: "The best bullet journaling supplies for 2026: Leuchtturm1917, Micron pens, Zebra Mildliner, Tombow brush pens, rulers and washi tape. A complete starter kit guide.",
  body: pro({
    intro: [
      "Bullet journaling is flexible and forgiving, which is part of its charm. You can use it as a simple task list or a creative planner with monthly spreads, habit trackers and decorative headers. The supplies you choose will shape how enjoyable the process feels.",
      "This guide breaks down the best bullet journaling supplies for beginners and enthusiasts. We cover notebooks, pens, highlighters, brush pens, rulers and decorative extras, and explain which items are essential and which can wait."
    ],
    take: [
      "A dotted notebook with good paper is the foundation of a bullet journal.",
      "Sakura Pigma Micron pens are reliable fineliners for headers, boxes and writing.",
      "Zebra Mildliner highlighters offer soft, muted colours that suit journal pages.",
      "Tombow Dual Brush Pens are excellent for lettering and colour blocking.",
      "You do not need many tools to start. A notebook, one pen and a ruler are enough."
    ],
    quick: [["Best notebook", "Leuchtturm1917 A5 Dotted Notebook"], ["Best fineliner", "Sakura Pigma Micron Pen Set"], ["Best highlighters", "Zebra Mildliner Double-Ended Highlighters"], ["Best brush pens", "Tombow Dual Brush Pens"], ["Best for neat layouts", "Clear Ruler and Stencil Set for Journaling"]],
    img: 1, caption: "A bullet journal works best with a small kit that you actually enjoy using.",
    noun: "Bullet Journaling Supplies",
    how: "The starter-kit criteria are versatility, ease of learning, replacement availability, and whether each item serves a clear purpose in a simple journal. Paper compatibility varies by notebook, so pen and marker choices should be checked on the actual paper before making a full layout.",
    items: [
      { name: "Leuchtturm1917 A5 Dotted Notebook", cta: "Check the current price of",
        a: "The Leuchtturm1917 dotted notebook is the classic bullet journal choice. It has numbered pages, an index, two ribbon bookmarks and a back pocket, which are all useful for bullet journaling.",
        b: "The dot grid gives you structure without lines getting in the way, and the paper handles most fineliners, gel pens and light highlighters. Very wet markers can ghost, so test first.",
        pro: "Numbered pages, index, ribbons, great dot grid.", con: "Ghosting with wet markers." },
      { name: "Sakura Pigma Micron Pen Set", cta: "See",
        a: "Pigma Micron pens are archival fineliners with waterproof, fade-resistant ink. They are a staple for headers, boxes, borders and detailed lettering.",
        b: "A set with a few sizes, such as 01, 03 and 05, covers writing, outlines and bold headings. They dry quickly and are less likely to smear when you add highlighter on top.",
        pro: "Waterproof, precise, many sizes, reliable.", con: "Tips can wear down if you press hard." },
      { name: "Zebra Mildliner Double-Ended Highlighters", cta: "Browse",
        a: "Mildliners are soft-toned highlighters with a chisel tip and a fine tip. Their muted colours look attractive on journal pages and do not overwhelm your writing.",
        b: "They are a great way to colour-code tasks, habits or categories. They rarely bleed on good journal paper, though heavy layering can cause some show-through.",
        pro: "Muted colours, double-ended, pretty palette.", con: "Show-through is possible with repeated layering." },
      { name: "Tombow Dual Brush Pens", cta: "Look at",
        a: "Tombow Dual Brush Pens have a flexible brush tip and a fine tip, which makes them popular for hand lettering and decorative headers. The water-based ink blends smoothly.",
        b: "They are a creative addition, though not essential for a simple bullet journal. Use them sparingly for titles and accents to keep your layout clean.",
        pro: "Great for lettering, blendable, vibrant.", con: "Can bleed on thin paper." },
      { name: "Clear Ruler and Stencil Set for Journaling", cta: "Check",
        a: "A clear ruler helps you draw straight lines for weekly spreads, tables and trackers. Stencils add circles, boxes and icons without free-hand effort.",
        b: "A simple 6 or 8 inch clear ruler is enough, and stencils are a fun addition if you like symbols. They make pages neat and save time.",
        pro: "Neat layouts, fast, beginner-friendly.", con: "Stencils can encourage over-decorating." }
    ],
    tableTitle: "Bullet journaling supplies compared",
    cols: ["Supply", "Purpose", "Essential?", "Notes"],
    rows: [
      ["Dotted notebook", "Foundation of the journal", "Yes", "Choose smooth, durable paper"],
      ["Fineliner pens", "Writing and borders", "Yes", "Pigment ink resists smudging"],
      ["Highlighters", "Colour coding", "Optional", "Soft colours work best"],
      ["Brush pens", "Lettering and colour", "Optional", "Use sparingly"],
      ["Ruler and stencils", "Neat layouts", "Helpful", "Keep it simple"]
    ],
    sections: [
      ["The Minimum Kit You Really Need",
        "A dotted notebook, a single black fineliner and a ruler are enough to start. Add a pencil if you like to sketch layouts before inking. Everything else is optional and can be added as your style develops. For a deeper walkthrough, read our guide on " + link("how-to-start-a-bullet-journal", "how to start a bullet journal") + "."],
      ["Choosing Pens That Will Not Ghost",
        "Ghosting happens when ink shows through on the other side of the page. Choose fineliners and gel pens for everyday writing and test highlighters and markers on the back page. If you love fountain pens, look at our " + link("best-paper-for-fountain-pens", "fountain pen paper guide") + " for notebooks that handle wet ink. A reliable gel pen from our " + link("best-gel-pens-for-students", "gel pen guide") + " also works well for daily logging."],
      ["Simple Layouts to Try First",
        "A monthly calendar, a weekly spread and a habit tracker cover most needs. Keep each layout simple, and use your ruler to keep lines tidy. If a layout is too fussy, replace it with a plain list. Your bullet journal should save time, not take it.",
        "Create a key on the first page so you remember your symbols, such as a dot for tasks, a circle for events and a dash for notes."],
      ["Keep It Sustainable",
        "Many people abandon bullet journals because layouts become too elaborate. Set a time limit for setting up each spread, reuse layouts that work, and skip decoration on busy weeks. Over time you will discover which supplies you actually use, and you can invest in those."]
    ],
    faq: [
      ["What notebook is best for bullet journaling?", "A dotted A5 notebook with numbered pages and thick paper, such as the Leuchtturm1917, is the classic choice."],
      ["What pens are best for bullet journals?", "Pigment fineliners and gel pens work well, and highlighters add colour. Test on the back page first."],
      ["Do I need washi tape and stickers?", "No. They are fun decorations but not necessary. Add them when you feel like it."],
      ["How much does a bullet journal kit cost?", "A basic kit can cost less than the price of a few coffees, and you can build gradually."]
    ],
    verdict: "A great bullet journal does not need a large kit. Start with a Leuchtturm1917 dotted notebook, a few Micron pens and a clear ruler. Add Mildliners and brush pens when you want colour. Keep the system simple enough to use every day, and your journal will stay useful."
  })
},

/* ===================== 6. MECHANICAL PENCILS FOR DRAWING ===================== */
{
  id: "best-mechanical-pencils-for-drawing",
  cat: "sketching", tags: ["products", "pencils", "mechanical-pencils", "drawing", "beginners"], img: 0, min: 11,
  author: AUTHOR, date: "November 23, 2026",
  title: "Best Mechanical Pencils for Drawing in 2026: 5 Precision Picks for Sketching and Detail",
  ex: "Mechanical pencils give you consistent lines and no sharpening. We compare the Pentel GraphGear 1000, Staedtler 925 25, Rotring 600, Pentel P205 and Uni Kuru Toga for artists.",
  seo_title: "Best Mechanical Pencils for Drawing (2026): 5 Picks",
  seo_description: "The best mechanical pencils for drawing in 2026. Compare Pentel GraphGear 1000, Staedtler 925 25, Rotring 600, Pentel P205 and Uni Kuru Toga for sketching and detail work.",
  body: pro({
    intro: [
      "Mechanical pencils are a favourite for technical drawing, detailed sketching and clean linework. They keep a consistent line width, never need sharpening and are available in many lead sizes. For artists who like precision, a good mechanical pencil is a very satisfying tool.",
      "This guide compares five mechanical pencils that suit drawing, from budget-friendly options to premium metal pencils. We also explain lead sizes, lead grades and how to choose the right pencil for sketching, comic art or detailed illustration."
    ],
    take: [
      "The Pentel GraphGear 1000 is a favourite for artists who want a comfortable, retractable-tip pencil.",
      "The Staedtler 925 25 is a classic drafting pencil with a lead hardness indicator.",
      "The Rotring 600 is a durable all-metal pencil with a premium feel.",
      "The Pentel P205 is the best budget option.",
      "Use 0.5 mm for detail and 0.7 or 0.9 mm for broader sketching."
    ],
    quick: [["Best overall", "Pentel GraphGear 1000 Mechanical Pencil"], ["Best drafting pencil", "Staedtler 925 25 Mechanical Pencil"], ["Best premium metal", "Rotring 600 Mechanical Pencil"], ["Best budget", "Pentel P205 Mechanical Pencil"], ["Best for long sessions", "Uni Kuru Toga Mechanical Pencil"]],
    img: 0, caption: "A good mechanical pencil lets you focus on line and shape instead of sharpening.",
    noun: "Mechanical Pencils",
    how: "The criteria include grip and balance, lead-size options, lead protection, mechanism type, durability, and replacement-lead availability. Pencil feel is personal, and line darkness depends on lead grade and pressure; these comparisons focus on design features and drawing use-cases, not hands-on testing.",
    items: [
      { name: "Pentel GraphGear 1000", cta: "Check the current price of",
        a: "The Pentel GraphGear 1000 is a drafting pencil with a knurled metal grip, a retractable lead pipe and a built-in eraser. It is comfortable, well balanced and sturdy.",
        b: "The retractable tip protects the pencil in a pocket or case, which is handy for travel. It is a good choice for artists who want a reliable, tactile pencil without the premium price of luxury brands.",
        pro: "Comfortable grip, retractable tip, durable.", con: "Heavier than plastic pencils." },
      { name: "Staedtler 925 25", cta: "See",
        a: "The Staedtler 925 25 is a long-standing drafting pencil with a metal body and a lead hardness indicator. It has a fixed lead sleeve that gives precise lines.",
        b: "Its balanced weight makes it good for technical drawing and clean linework. The lead grade indicator helps you keep track of which hardness is loaded.",
        pro: "Precise, lead grade indicator, classic design.", con: "Fixed sleeve is not retractable." },
      { name: "Rotring 600", cta: "Browse",
        a: "The Rotring 600 is an all-metal drafting pencil with a premium feel. It has a knurled grip, a firm tip and a solid weight that suits drafting and detailed illustration.",
        b: "It is a long-lasting tool for artists who prefer a heavier pencil. The price is higher, but it is a durable investment.",
        pro: "Durable, premium, excellent balance.", con: "More expensive, heavier." },
      { name: "Pentel P205", cta: "Look at",
        a: "The Pentel P205 is a simple, inexpensive mechanical pencil with a plastic body and a metal tip. It is a favourite of students and sketchers on a budget.",
        b: "It is lightweight and dependable, and it is a good starter option. If you lose or break one, replacing it is easy.",
        pro: "Very affordable, light, reliable.", con: "Plastic body, less premium feel." },
      { name: "Uni Kuru Toga", cta: "Check",
        a: "The Uni Kuru Toga rotates the lead as you write, which helps keep the line even and the tip sharp. It is a clever mechanism for long writing and drawing sessions.",
        b: "Because the lead rotates, you get consistent lines without turning the pencil. It is a good choice for artists who like clean, regular line widths.",
        pro: "Rotating lead, consistent lines, comfortable.", con: "Rotation is less useful when pressing very hard." }
    ],
    tableTitle: "Mechanical pencils for drawing compared",
    cols: ["Pencil", "Body", "Standout feature", "Best for"],
    rows: [
      ["Pentel GraphGear 1000", "Metal and plastic", "Retractable tip", "General drawing"],
      ["Staedtler 925 25", "Metal", "Lead grade indicator", "Technical drawing"],
      ["Rotring 600", "All metal", "Weight and durability", "Premium use"],
      ["Pentel P205", "Plastic", "Low price", "Budget practice"],
      ["Uni Kuru Toga", "Plastic and metal", "Rotating lead", "Even lines"]
    ],
    sections: [
      ["Choosing Lead Size and Grade",
        "A 0.5 mm lead is popular for detail and writing. A 0.7 mm lead is more durable and good for sketching, while 0.9 mm gives bolder lines. For grades, HB is a balanced choice, 2B is softer and darker, and H or 2H is harder and lighter. Many artists keep two pencils with different grades so they do not have to change lead."],
      ["Mechanical Pencils vs Wooden Pencils",
        "Mechanical pencils give consistent line widths and are convenient for details. Wooden pencils offer broader shading and more variety in line thickness. Many artists use both. For beginners comparing options, our guide to the " + link("beginner-sketching-starter-kit", "beginner sketching starter kit") + " explains how to build a small, versatile toolkit."],
      ["Techniques for Better Line Control",
        "Use light pressure to avoid snapping the lead, rotate the pencil occasionally, and keep a spare lead refill nearby. Practice cross-hatching and contour lines to build control. Pair your pencil with a good sketchbook, such as one from our " + link("best-sketchbooks-for-beginners", "sketchbook guide") + ", for smooth, comfortable drawing."],
      ["Maintenance and Care",
        "Store your pencil with the tip retracted if possible, clean the lead sleeve gently if it clogs, and keep spare erasers. A well-looked-after pencil can last for years."]
    ],
    faq: [
      ["Are mechanical pencils good for drawing?", "Yes, especially for line work, technical drawing and small details. They are less suited to broad shading."],
      ["What lead size is best for drawing?", "0.5 mm is popular for detail, while 0.7 mm is a good all-round size."],
      ["Which lead grade should I use?", "HB is a good start. Use 2B for darker marks and H for light construction lines."],
      ["Do mechanical pencils smudge?", "Softer leads smudge more than harder leads. Rest your hand on a clean sheet of paper to protect your drawing."]
    ],
    verdict: "For most artists, the Pentel GraphGear 1000 is the best mechanical pencil for drawing thanks to its comfort and retractable tip. If you want a classic drafting tool, choose the Staedtler 925 25. For a luxury feel, the Rotring 600 is excellent, and for a budget pick, the Pentel P205 is hard to beat."
  })
},

/* ===================== 7. GEL PENS FOR STUDENTS ===================== */
{
  id: "best-gel-pens-for-students",
  cat: "pens", tags: ["products", "gel-pens", "pens", "students", "beginners"], img: 2, min: 10,
  author: AUTHOR, date: "November 22, 2026",
  title: "Best Gel Pens for Students in 2026: 6 Smooth, Fast-Drying Pens for Notes and Exams",
  ex: "A good gel pen makes note-taking faster and neater. We compare the Pilot G2, Uni-ball Signo 207, Zebra Sarasa Clip, Pentel EnerGel, Paper Mate InkJoy and Sakura Gelly Roll.",
  seo_title: "Best Gel Pens for Students (2026): 6 Top Picks",
  seo_description: "The best gel pens for students in 2026. Compare Pilot G2, Uni-ball Signo 207, Zebra Sarasa Clip, Pentel EnerGel, Paper Mate InkJoy and Sakura Gelly Roll for notes and exams.",
  body: pro({
    intro: [
      "Students write a lot, and the pen you choose can make a big difference to comfort, neatness and speed. Gel pens offer a smooth glide, bold lines and rich colour, which is why they are so popular for lecture notes, study guides and exam preparation.",
      "This guide compares six of the best gel pens for students. We cover writing feel, drying time, smudge resistance, grip comfort, refills and price, so you can pick the right pen for your notes."
    ],
    take: [
      "The Pilot G2 is the best all-round gel pen for most students.",
      "The Uni-ball Signo 207 is a smooth, reliable choice with fade-resistant ink claims from the maker.",
      "The Zebra Sarasa Clip is a quick-drying pen with a handy clip.",
      "The Pentel EnerGel dries fast and is helpful for left-handed writers.",
      "Choose a 0.5 mm tip for small handwriting and 0.7 mm for a bolder line."
    ],
    quick: [["Best overall", "Pilot G2 Gel Pens"], ["Best smooth writer", "Uni-ball Signo 207 Gel Pens"], ["Best quick-drying clip pen", "Zebra Sarasa Clip Gel Pens"], ["Best for lefties", "Pentel EnerGel Gel Pens"], ["Best budget", "Paper Mate InkJoy Gel Pens"], ["Best for colour and fun", "Sakura Gelly Roll Pens"]],
    img: 2, caption: "A comfortable gel pen can make long study sessions feel a little easier.",
    noun: "Gel Pens",
    how: "The shortlist weighs tip size, refill availability, stated ink type, grip design, and value for frequent note-taking. Drying and smudge behaviour can differ with paper and writing speed—especially for left-handed writers—so check those factors with your own notebook rather than assuming one pen works identically for everyone.",
    items: [
      { name: "Pilot G2 Gel Pens", cta: "Check the current price of",
        a: "The Pilot G2 is one of the most popular gel pens in the world. It has a comfortable rubber grip, a retractable design and a smooth, consistent line. It is widely available and comes in several tip sizes.",
        b: "It is refillable, which reduces waste and cost over time. It is a safe choice for most students, especially for everyday lecture notes.",
        pro: "Comfortable, refillable, widely available.", con: "Can smear on some papers if you write slowly." },
      { name: "Uni-ball Signo 207 Gel Pens", cta: "See",
        a: "The Uni-ball Signo 207 offers a very smooth feel and bold, consistent colour. The maker advertises a fade-resistant ink formula, which is useful for documents you want to keep.",
        b: "It is a comfortable pen that feels precise on the page. Students who like a crisp, dark line often prefer it.",
        pro: "Smooth, dark line, reliable.", con: "Tip can feel slightly wet." },
      { name: "Zebra Sarasa Clip Gel Pens", cta: "Browse",
        a: "The Zebra Sarasa Clip is a quick-drying gel pen with a sturdy clip that works well on notebooks and folders. It is available in many colours.",
        b: "The ink dries quickly, so it is a good choice for students who write fast or who are left-handed. The clip makes it easy to attach to a notebook cover.",
        pro: "Quick-drying, sturdy clip, many colours.", con: "Grip is slim for some hands." },
      { name: "Pentel EnerGel Gel Pens", cta: "Look at",
        a: "The Pentel EnerGel uses a quick-drying liquid gel ink that is popular with left-handed writers. It writes smoothly with a bold line.",
        b: "It is comfortable and reliable for long sessions. The ink is designed to resist smearing, so notes stay neat.",
        pro: "Fast drying, smooth, good for lefties.", con: "Price can be higher than basic pens." },
      { name: "Paper Mate InkJoy Gel Pens", cta: "Check",
        a: "The Paper Mate InkJoy offers a comfortable grip and smooth writing at a budget-friendly price. It is a good option for students who buy pens in bulk.",
        b: "It is a practical everyday pen that is easy to find in stores. It works well for general notes and homework.",
        pro: "Affordable, comfortable, easy to find.", con: "Less refined than premium pens." },
      { name: "Sakura Gelly Roll Pens", cta: "Check",
        a: "Sakura Gelly Roll pens are known for vibrant colours, including metallic and glitter inks. They are a favourite for study notes, headings and creative journals.",
        b: "They are a fun way to colour-code notes. They may smudge on some papers, so test before using them for important work.",
        pro: "Bold colours, creative, great for headings.", con: "Not ideal for fast writing." }
    ],
    tableTitle: "Gel pens for students compared",
    cols: ["Pen", "Tip sizes", "Refillable", "Best for"],
    rows: [
      ["Pilot G2", "0.38 to 1.0 mm", "Yes", "Everyday notes"],
      ["Uni-ball Signo 207", "0.38 to 1.0 mm", "Yes", "Dark, smooth line"],
      ["Zebra Sarasa Clip", "0.3 to 1.0 mm", "Yes", "Quick-drying notes"],
      ["Pentel EnerGel", "0.5 to 1.0 mm", "Yes", "Left-handed writers"],
      ["Paper Mate InkJoy", "0.5 to 0.7 mm", "No", "Budget bulk"],
      ["Sakura Gelly Roll", "0.3 to 1.0 mm", "No", "Colourful headings"]
    ],
    sections: [
      ["How to Choose the Right Tip Size",
        "A 0.5 mm tip gives a fine line that suits small handwriting and detailed notes. A 0.7 mm tip is bolder and smoother, which works well for general writing. If you write quickly or in large letters, a 0.7 mm tip may feel more comfortable."],
      ["Preventing Smudges and Ghosting",
        "Gel ink can smear if you drag your hand through wet lines. Choose fast-drying pens and let ink dry before turning the page. Left-handed writers can rotate their paper slightly and write from a more comfortable angle. If you use notebooks with thin paper, consider heavier paper from our " + link("best-journals-for-daily-writing", "journal guide") + "."],
      ["Study Techniques That Pair Well With Gel Pens",
        "Use one colour for main points, another for definitions and another for examples. Keep your colour system simple so it does not become distracting. Highlight sparingly to keep pages clear. If you want to explore ink further, our " + link("best-fountain-pens-under-25", "fountain pens under $25") + " guide covers an alternative that many students enjoy."],
      ["Save Money With Refills",
        "Many gel pens accept refills, which reduces cost and waste. Buy a few refills of your favourite pen and keep the body. If you carry pens in a bag, use a pen case to protect the tips."]
    ],
    faq: [
      ["Are gel pens good for exams?", "Yes, if they dry quickly and do not smudge. Test your pen before exam day."],
      ["Which gel pen is best for left-handers?", "Fast-drying pens such as the Pentel EnerGel and Zebra Sarasa are popular choices."],
      ["Do gel pens fade?", "Some inks fade over time. For documents you want to keep, check the manufacturer's information on fade resistance."],
      ["What is the difference between gel and ballpoint?", "Gel ink is smoother and bolder, while ballpoint ink is more water-resistant and lasts longer."]
    ],
    verdict: "For most students, the Pilot G2 is the best gel pen thanks to its comfort, reliability and refills. If you want a darker, smoother line, choose the Uni-ball Signo 207. For quick drying and left-handed writing, the Pentel EnerGel and Zebra Sarasa are excellent. Test a few and pick the one that suits your hand."
  })
},

/* ===================== 8. PAPER FOR FOUNTAIN PENS ===================== */
{
  id: "best-paper-for-fountain-pens",
  cat: "paper", tags: ["products", "paper", "fountain-pens", "notebooks", "pens"], img: 3, min: 12,
  author: AUTHOR, date: "November 21, 2026",
  title: "Best Paper for Fountain Pens in 2026: 6 Notebooks and Pads That Reduce Feathering",
  ex: "Fountain pens only shine on the right paper. We compare Rhodia, Clairefontaine, Tomoe River, Midori MD, Leuchtturm1917 and HP Premium32 for feathering, bleed-through and drying time.",
  seo_title: "Best Paper for Fountain Pens (2026): 6 Top Picks",
  seo_description: "The best paper for fountain pens in 2026. Compare Rhodia, Clairefontaine, Tomoe River, Midori MD, Leuchtturm1917 and HP Premium32 for feathering, bleed-through and ink performance.",
  body: pro({
    intro: [
      "Many beginners blame their pen when the real problem is the paper. Fountain pen ink is wet, and on the wrong paper it feathers, bleeds through and looks muddy. On the right paper, the same pen writes crisp lines and shows off ink colour and shading.",
      "This guide covers the best paper for fountain pens, from famous premium brands to affordable options. We explain what makes paper fountain-pen friendly, how to test it and which notebooks and pads suit different writing styles."
    ],
    take: [
      "Rhodia and Clairefontaine are the best everyday papers for fountain pens, with smooth, coated surfaces.",
      "Tomoe River paper is very thin and shows ink sheen beautifully, but it takes longer to dry.",
      "Midori MD paper is a favourite for its soft texture and good ink behaviour.",
      "Leuchtturm1917 is a good option for light to medium inks.",
      "HP Premium32 is an inexpensive paper that handles fountain pen ink surprisingly well."
    ],
    quick: [["Best overall", "Rhodia Dot Pad"], ["Best French-style smoothness", "Clairefontaine Triomphe Notebook"], ["Best for ink sheen", "Tomoe River Paper Notebook"], ["Best soft-feel paper", "Midori MD Notebook"], ["Best everyday journal", "Leuchtturm1917 A5 Notebook"], ["Best budget paper", "HP Premium32 Printer Paper"]],
    img: 3, caption: "The right paper lets fountain pen ink sit crisply on the page instead of spreading.",
    noun: "Fountain Pen Papers",
    how: "The comparison looks at paper descriptions and formats, surface feel, and the trade-offs writers care about: feathering, bleed-through, show-through, and drying time. These results are strongly affected by ink, nib width, and how much ink a pen lays down, so no paper can guarantee identical results with every setup.",
    items: [
      { name: "Rhodia Dot Pad", cta: "Check the current price of",
        a: "Rhodia is a classic choice for fountain pen users. The paper is smooth, coated and thick, so ink sits cleanly on the surface with sharp lines and good shading.",
        b: "The pads are practical for daily writing and drafting. The paper is so smooth that pencil can feel slippery, but for ink writing it is hard to beat.",
        pro: "Smooth, crisp lines, excellent for fountain pens.", con: "Ink may take a little longer to dry." },
      { name: "Clairefontaine Triomphe Notebook", cta: "See",
        a: "Clairefontaine paper is known for being smooth and ink-friendly. The Triomphe notebook has thick paper and a sturdy cover and is popular among pen lovers.",
        b: "It handles most fountain pen inks well, with minimal feathering. It is a good choice for long handwritten entries.",
        pro: "Smooth, thick paper, resistant to feathering.", con: "Slightly higher price." },
      { name: "Tomoe River Paper Notebook", cta: "Browse",
        a: "Tomoe River paper is famous for being extremely thin yet able to handle fountain pen ink without bleeding. It shows ink sheen and shading beautifully.",
        b: "It takes longer to dry, so be careful to avoid smearing. The thin paper can show ghosting from the other side, but many users love the way it makes ink look.",
        pro: "Superb ink sheen, light, handles wet inks.", con: "Slow drying, ghosting." },
      { name: "Midori MD Notebook", cta: "Look at",
        a: "Midori MD paper has a soft, creamy feel that many writers enjoy. It is smooth but retains a pleasant bit of texture.",
        b: "It works well with most inks and gives a natural writing experience. It is a good choice for simple, minimalist journaling.",
        pro: "Pleasant texture, good ink behaviour.", con: "Cream color changes how some inks look." },
      { name: "Leuchtturm1917 A5 Notebook", cta: "Check",
        a: "Leuchtturm1917 is widely available and offers a good all-round paper that handles many fountain pen inks, especially fine to medium nibs.",
        b: "Very wet inks may show through, but for everyday writing it is a good option. It also has helpful organisational features. See our " + link("best-journals-for-daily-writing", "journals guide") + " for more notebook comparisons.",
        pro: "Widely available, useful features, solid paper.", con: "Very wet inks can ghost." },
      { name: "HP Premium32 Printer Paper", cta: "Check",
        a: "HP Premium32 is a heavier, smooth printer paper that is popular with fountain pen users who want an inexpensive option.",
        b: "It is not a notebook, but you can use it for practice, drafts or to make your own notebooks. It handles ink surprisingly well for the price.",
        pro: "Inexpensive, smooth, good for practice.", con: "Loose sheets, less portable." }
    ],
    tableTitle: "Fountain pen papers compared",
    cols: ["Paper", "Feel", "Drying time", "Best for"],
    rows: [
      ["Rhodia", "Very smooth", "Moderate", "Everyday ink writing"],
      ["Clairefontaine", "Smooth", "Moderate", "Long entries"],
      ["Tomoe River", "Smooth and thin", "Slow", "Ink sheen and shading"],
      ["Midori MD", "Soft, slight texture", "Moderate", "Minimalist journaling"],
      ["Leuchtturm1917", "Smooth with tooth", "Moderate", "Daily journaling"],
      ["HP Premium32", "Smooth", "Moderate", "Budget practice"]
    ],
    sections: [
      ["What Makes Paper Fountain-Pen Friendly?",
        "Fountain-pen-friendly paper is sized or coated so ink stays on the surface. It resists feathering, which is the spidery spread of ink, and bleed-through. Smooth surfaces tend to give crisp lines, while very absorbent paper pulls ink into the fibres. Weight helps, but coating and finish matter just as much. Our " + link("sketchbook-paper-weight-explained", "paper weight guide") + " explains how gsm relates to performance."],
      ["How to Test Paper Before You Commit",
        "Write a few lines with a fine and medium nib, draw a swatch, and leave it to dry. Check the back for show-through and bleed. Try a dark, saturated ink, since pale inks hide problems. If you are testing pens, our " + link("best-fountain-pens-under-25", "budget fountain pen guide") + " lists pens that are easy to try."],
      ["Ink and Paper Pairings",
        "Wet inks and broad nibs are harder on paper, while dry inks and fine nibs are gentler. Choose Tomoe River for sheen, Rhodia for crisp lines and Midori MD for a natural feel. If you use lots of shading inks, choose paper that dries slowly enough to show them off."],
      ["Using Fountain Pens in Bullet Journals",
        "Bullet journals benefit from smooth paper and quick-drying ink. If you plan to use fountain pens, choose a paper with a coated surface and test your layouts. Our " + link("best-bullet-journaling-supplies", "bullet journaling supplies") + " guide offers more options for layouts and companion tools."]
    ],
    faq: [
      ["Why does my fountain pen feather on paper?", "Absorbent paper pulls ink into its fibres. Choose coated or sized paper and a drier ink or finer nib."],
      ["Is Tomoe River paper worth it?", "If you love ink sheen and shading, yes. It is thin and slow to dry, so it is not ideal for everyone."],
      ["Can I use printer paper with fountain pens?", "Some printer papers, such as HP Premium32, work well. Plain office paper often feathers."],
      ["What is the best paper for beginners?", "Rhodia or Clairefontaine is a safe starting point because of its smooth, forgiving surface."]
    ],
    verdict: "For most fountain pen users, Rhodia and Clairefontaine offer the most reliable results. If you love ink sheen, try Tomoe River. For a natural writing feel, choose Midori MD, and for budget practice, HP Premium32 is surprisingly good. Test a few sheets with your favourite ink to find the paper that matches your pen."
  })
}
];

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

// Cache public database articles so returning visitors see them immediately.
// Supabase remains the source of truth and refreshes this cache in the background.
const PUBLIC_ARTICLES_CACHE_KEY = "tdd-public-articles-v1";
function readCachedPublicArticles() {
  try {
    const cached = JSON.parse(localStorage.getItem(PUBLIC_ARTICLES_CACHE_KEY) || "[]");
    return Array.isArray(cached) ? cached.filter(a => a && a.id && a.status !== "draft") : [];
  } catch (_) { return []; }
}
function writeCachedPublicArticles(articles) {
  try {
    const publicArticles = sortNewest(articles.filter(a => a.status !== "draft")).slice(0, 20);
    localStorage.setItem(PUBLIC_ARTICLES_CACHE_KEY, JSON.stringify(publicArticles));
  } catch (_) { /* Cache is optional; network-loaded articles still work. */ }
}
function hydratePublicArticleCache() {
  const cached = readCachedPublicArticles();
  if (!cached.length) return;
  const cachedIds = new Set(cached.map(a => a.id));
  ARTICLES = sortNewest([...cached, ...DEFAULT_ARTICLES.filter(a => !cachedIds.has(a.id))]);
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
    // Fetch public articles independently from authentication. Public visitors
    // should never wait for the admin-session check before the list is rendered.
    const requestedArticleId = new URLSearchParams(location.search).get("id");
    const isArticleDetailPage = !!document.getElementById("post") && !!requestedArticleId;

    // Listing pages only need card metadata. Downloading every long article body
    // on the listing page unnecessarily delays the cards. Detail pages request
    // the full content because they actually need it.
    const listingColumns = "slug,title,category,tags,featured_image,read_time,author,published_at,created_at,excerpt,status,updated_at,seo_title,seo_description";
    const detailColumns = `${listingColumns},content`;

    // The list always uses the light columns for every article. On an article page
    // only the article being read also downloads its full content (filtered by slug),
    // so one heavy article can no longer slow down or break every other article.
    const listingQuery = client
      .from("articles")
      .select(listingColumns)
      .order("published_at", { ascending: false, nullsFirst: false })
      .order("created_at", { ascending: false });
    const detailQuery = isArticleDetailPage
      ? client.from("articles").select(detailColumns).eq("slug", requestedArticleId).maybeSingle()
      : Promise.resolve({ data: null, error: null });

    const [listingResult, detailResult] = await Promise.all([listingQuery, detailQuery]);
    if (listingResult.error) throw listingResult.error;
    if (detailResult.error) console.warn("Article content could not be loaded:", detailResult.error);

    let data = listingResult.data || [];
    if (detailResult.data) {
      data = data.filter(row => row.slug !== requestedArticleId).concat(detailResult.data);
    }
    const error = null;

    const databaseArticles = (data || []).map(mapDatabaseArticle);
    writeCachedPublicArticles(databaseArticles);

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

    // Authentication is only needed for admin controls/draft visibility.
    // Run it after the public articles have rendered, without blocking them.
    client.auth.getSession()
      .then(({ data: sessionData, error: sessionError }) => {
        if (sessionError) throw sessionError;
        window.skinoraIsAdmin = !!sessionData?.session;
        if (typeof window.skinoraRenderList === "function") window.skinoraRenderList();
        if (typeof window.skinoraRenderPost === "function") window.skinoraRenderPost();
      })
      .catch((sessionError) => console.warn("Admin session check delayed:", sessionError));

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
  <a class="a-img" href="article.html?id=${encodeURIComponent(a.id)}"><img src="${u(a.img, 640)}" alt="${esc(a.title)}" loading="lazy" decoding="async"></a>
  <div class="card-meta"><span>${a.cat ? a.cat.toUpperCase() : ''}</span><span>${(a.tags && a.tags[0] ? a.tags[0] : 'GENERAL').toUpperCase()} · ${a.min || 5} MIN</span></div>
  <h3><a href="article.html?id=${encodeURIComponent(a.id)}">${a.title}</a></h3><p>${a.ex || ''}</p>
  <div style="font-size:12px; color:var(--muted); margin-top:10px;">By ${a.author || 'The Day Diary Editorial'} • ${a.date || ''}</div>
  <a class="text-link" href="article.html?id=${encodeURIComponent(a.id)}" style="margin-top:10px;">Read article <span>→</span></a></article>`;

// ---- Featured cards on the home page: always the two newest articles ----
const featureHTML = (a, i) => {
  const tag = (a.tags && a.tags[0] ? a.tags[0] : "guide");
  const cat = a.cat || "guide";
  return `<article class="feature-card">
  <a class="feature-image${i % 2 ? " feature-image-peach" : ""}" href="article.html?id=${encodeURIComponent(a.id)}" aria-label="Read: ${esc(a.title)}">
    <img src="${u(a.img, 1000)}" alt="${esc(a.title)}" loading="lazy" decoding="async">
    <span class="image-arrow">↗</span>
  </a>
  <div class="card-meta"><span>${cat.toUpperCase()}</span><span>${tag.toUpperCase()}</span></div>
  <h3><a href="article.html?id=${encodeURIComponent(a.id)}">${a.title}</a></h3>
  <p>${a.ex || ""}</p>
  <a class="text-link" href="article.html?id=${encodeURIComponent(a.id)}">Read the ${cat} guide <span>→</span></a>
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
hydratePublicArticleCache();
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
            <h4><a href="article.html?id=${encodeURIComponent(art.id)}">${art.title}</a></h4>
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
     post.innerHTML = `
  <div class="article-loading">
    <span>Loading article</span>
    <span class="loading-dots">
      <span>.</span><span>.</span><span>.</span>
    </span>
  </div>
`;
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
        const articleUrl = `https://thedaydiary.com/article.html?id=${encodeURIComponent(a.id)}`;
        const articleImage = new URL(u(a.img, 1400), "https://thedaydiary.com/").href;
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
          publisher: { "@type": "Organization", name: "The Day Diary", url: "https://thedaydiary.com/" },
          mainEntityOfPage: { "@type": "WebPage", "@id": articleUrl },
          ...(publishedDate && !Number.isNaN(publishedDate.getTime()) ? { datePublished: publishedDate.toISOString().slice(0, 10), dateModified: (() => { const m = a.updated ? new Date(a.updated) : null; return (m && !Number.isNaN(m.getTime()) ? m : publishedDate).toISOString().slice(0, 10); })() } : {})
        });
        let crumbs = document.getElementById("breadcrumb-ld");
        if (!crumbs) { crumbs = document.createElement("script"); crumbs.type = "application/ld+json"; crumbs.id = "breadcrumb-ld"; document.head.appendChild(crumbs); }
        const sectionPage = { sketching: ["Sketching", "sketching.html"], journaling: ["Journaling", "journaling.html"], pens: ["Pens & Markers", "pens.html"], paper: ["Paper & Notebooks", "paper.html"] }[String(a.cat || "").toLowerCase()] || ["Articles", "articles.html"];
        crumbs.textContent = JSON.stringify({
          "@context": "https://schema.org", "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: "https://thedaydiary.com/" },
            { "@type": "ListItem", position: 2, name: sectionPage[0], item: "https://thedaydiary.com/" + sectionPage[1] },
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
         <div class="post-body">${(!body && !articlesReady) ? `
  <div class="article-loading">
    <span>Loading article</span>
    <span class="loading-dots"><span>.</span><span>.</span><span>.</span></span>
  </div>
` : body}</div>
          <div class="note"><strong>Good to know</strong>Prices, colours and availability can change. Check the current listing before you buy. This article may contain affiliate links.</div>
          <div class="post-foot">
            <a class="text-link" href="articles.html">← All articles</a>
            <button type="button" class="post-share" id="post-share-btn"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="18" cy="5" r="2.6"/><circle cx="6" cy="12" r="2.6"/><circle cx="18" cy="19" r="2.6"/><path d="M8.3 10.8l7.4-4.3M8.3 13.2l7.4 4.3"/></svg><span>Share</span></button>
          </div>`;

        const shareBtn = document.getElementById("post-share-btn");
        if (shareBtn) shareBtn.addEventListener("click", async () => {
          const label = shareBtn.querySelector("span");
          const flash = (text) => { label.textContent = text; clearTimeout(shareBtn._t); shareBtn._t = setTimeout(() => (label.textContent = "Share"), 2200); };
          const shareUrl = location.href.split("#")[0];
          const shareData = { title: a.title.replace(/<[^>]+>/g, ""), text: a.ex || "", url: shareUrl };
          // 1) Native share sheet (phones, Safari, Edge) – works on https / localhost
          if (navigator.share) {
            try { await navigator.share(shareData); return; }
            catch (e) { if (e && e.name === "AbortError") return; /* user cancelled */ }
          }
          // 2) Modern clipboard API (needs https)
          try {
            if (navigator.clipboard && window.isSecureContext) { await navigator.clipboard.writeText(shareUrl); flash("Link copied ✓"); return; }
          } catch (e) {}
          // 3) Old-school copy fallback (works on http / file:// too)
          try {
            const ta = document.createElement("textarea");
            ta.value = shareUrl; ta.setAttribute("readonly", "");
            ta.style.cssText = "position:fixed;top:0;left:0;opacity:0";
            document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, 99999);
            const ok = document.execCommand("copy");
            ta.remove();
            if (ok) { flash("Link copied ✓"); return; }
          } catch (e) {}
          // 4) Last resort: show the link so the visitor can copy it manually
          window.prompt("Copy this link:", shareUrl);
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

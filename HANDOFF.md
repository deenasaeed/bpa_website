# Marlowby site: handoff notes (Dec 18, 2026)

## What this is
- A demo website for the BPA event 365 (Website Design and Development Team) brief: **"Marlowby: Explore Your City, One Box at a Time."**
- Marlowby is a fictional, pre-launch subscription box. Each month's box holds local goods, small businesses and a cultural experience from one US city.
  - The first box ships **January 4, 2027** from Austin.
  - The route runs Austin (January) to Seattle (December), 12 cities in all.
  - Use "Order" wording (the user asked on Dec 18 to drop "Pre-order" everywhere); never "subscribe now". Only the hidden schema.org `PreOrder` availability in plans.html JSON-LD keeps the term.
- Plans, cheapest first: **Petite $29, Signature $44, Reserve $69**.
  - Signature is the featured plan ("Founders' pick").
  - Each box gives a fixed $1 / $1 / $2 to a local nonprofit.
- The rubric is the official BPA PDF at `~/Downloads/bpa rubric.pdf`, scored /300:
  - Layout 60, Graphics 60, Content 60, Technical 60, Navigation 50, Submission 10.
  - It also asks for accessibility, responsive design, search, SEO, original code (Python and JavaScript count as innovative), team roles, and copyright/AI citations.
  - Submission deadline: April 1, 2027.

## Client (user) direction, in their words and decisions
- Professional, sleek, with a hero section. Not a generic AI-template look.
- Burgundy and earthy tones; no orange.
- Navigation lives in a hamburger menu on the left.
- Vintage **travel-notebook** theme, but realistic and professional "for business adults":
  - real photos, not cartoon or illustrated art;
  - no doodles or bouncy animations;
  - refined scroll-driven sections are fine.
- Fonts:
  - The user disliked handwriting and slanted script fonts. They chose "elegant serif italic" for accents.
  - Later they asked for a font like **Primorsa** (a paid vintage condensed sans).
  - Then they said the fonts looked "AI", and later that Libre Caslon was not business-like enough. **Current font (v5): Archivo** (Google Fonts), one grotesk family for headings (600, tight tracking), body and labels.
- The user asked to "loop": improve the site, have a separate agent grade it, then improve it again.

## How the project works
- Folder: `/Users/deenasaeed/Desktop/bpa website demo`.
- Edit only **`src/pages/*.html`**, **`src/layout.html`** (shared header, menu, footer and dialogs), `src/postcard.html`, `css/styles.css`, `js/data.js` (all content) and `js/main.js` (all behavior).
- Then run **`python3 build.py`**. It builds the top-level `.html` files and cache-busts the CSS and JS. Never edit the top-level `.html` files directly.
- Preview with `python3 -m http.server 8080 --bind 127.0.0.1`, then open http://127.0.0.1:8080. Opening files directly (`file://`) breaks the scripts.
- Photos:
  - Stored in the `PHOTOS` object in `js/data.js`, built into links with `photoURL(key, width)`.
  - They are Wikimedia Commons thumbnails from `thumb.wikimedia.org`. The width must be a standard size: 330, 500, 960 or 1280.
  - All are openly licensed, and the Credits page builds its photo-credits table from `PHOTOS`.
  - Avoid photos that show real brand labels.
- Pages:
  - home (hero, scroll-driven "unpack the box" section, pinned route map, plans, quotes)
  - how-it-works (steps, calendar, packaging)
  - plans (billing toggle, compare table, quiz, gift builder)
  - route (map, city cards, passport stamps)
  - makers (directory, story, nomination form)
  - about (mission, money donut, timeline)
  - faq (topics, search, contact form)
  - credits, 404
- Also in the folder: `robots.txt`, `sitemap.xml` (placeholder domain marlowby.example.com) and `HOSTING-PLAN.md`.

## Status
- **First grade:** 224/300.
- **Since then:** a full redesign that fixed most of the first grader's points:
  - real photos everywhere and the new fonts;
  - flight-arc map with fixed label positions;
  - contrast and keyboard-focus fixes;
  - donut chart math corrected;
  - upcoming calendar dates (first look Dec 21, pre-orders lock Dec 28);
  - search keywords and word-ending matching;
  - gift checkout with recipient fields;
  - renamed makers that matched real brands;
  - JSON-LD structured data (FAQPage, Product);
  - "Menu" label on the hamburger and a next-box teaser in the menu;
  - shorter pinned scroll sections.
- **Checked:** no console errors on any page. The home page has no sideways scrolling at phone width.
- **Not done:** the **re-grade was stopped before it finished**, so the redesign has no score yet.

## v4 progress (done in the previous account)

**Typography.** The user said the old fonts looked "AI". They were Big Shoulders in uppercase, Cormorant italics and mono labels. The new pairing:
- **Libre Caslon Display** for headings, in sentence case.
- **Source Sans 3** for body text and the interface.
- Italics are used rarely.

The font link is in `src/layout.html`, and the CSS variables are in `css/styles.css`.

**Look.** A `v4: SLEEK + PROFESSIONAL` block at the end of `css/styles.css` overrides the older styles:
- light cream background and a light, frosted header;
- white rounded cards;
- tape, pins, rings, binder holes and stamps hidden;
- plan cards with no boarding-pass band;
- tickets without notches;
- box-section photos shown straight, not tilted.

**Home hero (`src/pages/index.html`).** It is now a product showcase:
- headline: "Local goods from a different American city, delivered every month";
- facts row: From $29 / Free shipping / $0 today;
- buttons: "Pre-order the January box" and "Compare plans";
- an "Austin Box $44" product card with 4 photo tiles of the items and their makers.

The old hero elements are gone: the notebook spread, the luggage tag, the stats strip and the city-cycling card. The home-page headings were also rewritten in plain language.

**v5 (latest turn): box hero + business font**
- The user said it was not clear we sell a box. The hero's right side is now `.hero-box`: a top-down open kraft box built in HTML/CSS (noise texture, inset wall shadows), with the real item photos in its compartments, a printed field-guide card, a branded lid behind it ("Marlowby · Box No. 01 · Austin, Texas · January 2027") and a dark "$44 Signature" price tag. Styles are in the `v5:` block at the end of `css/styles.css`; it scales with container units (`cqi`).
- No openly licensed photo of a branded subscription box exists on Wikimedia Commons (searched). The best upgrade is still for the team to photograph a real mock box and swap it in.
- Font switched site-wide to **Archivo**; Credits updated.
- Checked at 1280px and 375px: no sideways scroll.

**Inner pages (done, previous turn):**
- A `v4: inner-page leftovers` block in `css/styles.css` restyles the passport, stamp cards, timeline, gift tag, maker cards, tables, calendar and toast as clean cards. Unbox prints are straight.
- Inner-page headings rewritten in plain language (About, FAQ, How it works, Makers, Plans, Route).
- Fixed a broken makers grid: deleted orphaned CSS lines from removed `.box-art` and `.announce` rules. Braces are balanced again.
- Saved-city cards on the Route page are now the same height, and long names like Minneapolis fit at phone width.
- Credits page lists the v4 fonts.
- Checked at 1280px: makers, how-it-works and faq. At 375px no inner page scrolls sideways; wide tables and tab rows scroll inside their own wrappers on purpose.

**Still to do in v4:**
- Remove dead CSS: the older blocks are now overridden.
- Run an independent re-grade.
- The best upgrade is still a real photo of a mock Marlowby box for the hero, taken by the team.

**v6: logo (Dec 18)**
- New box-and-pin icon (inline SVG, `.brand-icon`) and a "Marlowby" wordmark traced from the team's logo art, `img/marlowby-wordmark.png`, drawn as a CSS mask (`.wordmark`, so it takes `currentColor`). Used in the header, menu drawer, footer, favicon and the hero box lid. Styles are in the `v6:` block at the end of `css/styles.css`.
- `deploy.yml` now copies `img/` too.
- Preview note: macOS blocks `python3` from reading the Desktop folder, so `preview_start` fails. Workaround: `rsync -a --exclude .git ./ <scratchpad>/site/`, then serve that copy on port 8090 and re-sync after each build.

**Re-grade (Dec 18): 218/300.** Layout 47, Graphics 40, Content 44, Technical 45, Navigation 42, Submission 0 (all-or-nothing: placeholder team names, photo citations lack URLs).

**v7 (Dec 18), fixes from that grade plus a user request**
- Hero box rebuilt at the user's request, modelled on a photo they sent of an open kraft mailer: a true 3D CSS box (`.mb-*`, `v7` block at the end of `css/styles.css`). It is burgundy with a cream Marlowby print outside and kraft inside, and the lid is hinged at the back with "Welcome to Austin." printed inside it. The January goods stand up out of the box as photo cards. On load the lid opens once, then the goods rise (turned off for reduced-motion users). It animates `transform` and `translate` directly; animating `@property` variables left Chrome showing a stale frame. A numbered item list sits under the box. At ≤960px the box sits between the h1 and the lead, so it shows above the fold on phones.
- "Order" became "Pre-order" everywhere; later the same day the user asked for plain "Order" instead, and every visible "Pre-order" was changed back.
- Checkout asks for a street, city, state and ZIP address (the recipient's for gifts). Consent text changes for monthly, prepaid and gift orders, and links to the new `terms.html` (terms of sale, damaged items, refunds, privacy). Gift confirmation mentions the card only when there is a note.
- One item count everywhere: Petite 3 goods, Signature 4–5 (one full-size), Reserve 6–8. The January Signature box = 4 goods + listening card + field guide = 6 items.
- 12-month toggle shows the total ("$295.80 billed every 12 months"). The quiz price follows the billing toggle; the quiz stamp is gone.
- Rewrote the AI-sounding copy: all 12 city taglines and blurbs now list real items; also the mission, values, quote, plans, how-it-works and newsletter copy. The newsletter label is now "Email address" and it links to the privacy policy.
- Canonical tags (built by `build.py` from `SITE`), `terms.html` in the sitemap and footer, and 2 new FAQs (damaged items, refunds).
- Tested: no console errors on any page, monthly/3-month/gift checkout end to end, no sideways scroll at 375px on the home page.

**v8 (Dec 18)**
- Menu and footer: background is the espresso brown #1F1813 (same as body text, price tag, dark buttons). Menu links have no numbers; the menu button says "Order your first box".
- Hero box now holds real products, not photo cards: `img/products/coffee-bag.png`, `salsa-jar.png` and `candle.png`. These were cut out of openly licensed photos (downloaded with the user's OK) using macOS Vision's subject cut-out, via a small Swift tool kept in the session scratchpad, not the project. Our own maker labels are drawn over the bag (`.bag-label`) and the jar (`.jar-label`), so no real brand shows. The postcard is a hotlinked public-domain scan; the field guide is HTML. The sources are credited on the Credits page through `PRODUCT_PHOTOS` in `js/data.js`.

**Grader items still open**
- Offline: photos load from Wikimedia and Archivo from Google Fonts; NLC has no internet. Needs the user's OK to download them into `img/` and `fonts/`.
- Credits: real team names; MLA citations with URL and access date; the logo line wrongly says it was built in SVG (the wordmark is `img/marlowby-wordmark.png`); the "Graphics & media" role mentions drawings and stamps.
- Inner-page hero photos don't match their captions (how-it-works camera "Everything in one box", plans postcards, about produce stall, FAQ honey).
- Off-palette navy/blue (`--navy`, `--blue`, `#3D5A80` in `SPLIT`), plus the default blue clear-✕ in the search inputs.
- Scroll-reveal cards look blank while scrolling; the pinned unbox section is 2,600px on phones.
- Dead CSS (`--unused-photo-scene`, the old Libre Caslon/Source Sans variables), eyebrows that repeat the h1, the gift 6-box 10% discount mentioned nowhere else, and the passport stamps on the route page.
- Commit `img/` (still untracked).

## Latest user feedback (most important)
The user says the site **still looks too cartoony**. They want it to look like a real company actually selling a product. They also say too much of the copy **sounds AI-written**, and that **the hero doesn't show the product clearly**.

Plan agreed in chat:

1. **Hero = product page.**
   - Use one large photo of an open Marlowby box with its goods. Best option: the team photographs a real mock box (a kraft box, 4–6 local items, a printed card). Original photos score higher under the rubric.
   - Next to it:
     - a plain headline that says what is sold, e.g. "A box of local goods from a different US city, every month";
     - "From $29/month · Free shipping · First box ships Jan 4";
     - one Pre-order button;
     - a short "In the January box" list with item thumbnails.
   - Remove the notebook-spread hero, the ring binder, the luggage tag and the stat strip.
2. **Tone down the props.**
   - Keep the paper colors and one or two notebook cues, such as a subtle paper background and maybe one stamp.
   - Remove the tape strips, tilted prints, dashed borders, binder holes, the map-blob texture, boarding-pass card bands, passport and stamp cards, and the uppercase condensed font on every heading.
   - Use the display font for h1/h2 only, in normal case or with restrained capitals.
   - Keep italics rare.
   - Square, clean product cards, real e-commerce patterns, more white space.
3. **Rewrite copy like a real brand.**
   - Cut the cute slogans and triads: "Taste a town, not a chain", "Small business first. Always.", "Three sizes. Same city.", "weird in the best way".
   - Cut the eyebrow label over every heading.
   - Use concrete facts: item counts, sizes, prices, ship dates, maker names.
   - Write short, plain sentences.
4. **Selling sections in order:**
   1. Hero product
   2. What's inside (product photos, item names, maker, retail value)
   3. How it works (3 steps)
   4. Plans
   5. The 2027 route
   6. Makers
   7. FAQ teaser
   8. Footer CTA
   - Consider adding "Retail value $60+" and a satisfaction or cancel-anytime guarantee line.

## Next steps
1. Re-run an independent grader agent with the rubric and the client direction above. Have it test at 1280x800 and 375x812 in its own browser tab, then fix its findings and rebuild.
2. Check the inner pages at phone width, the checkout, gift mode, the quiz and the forms.
3. The team must put real names in the Credits page's team-roles table and confirm the AI-usage statement.
4. Optional:
   - Save the fonts and photos into the project so the site works offline. Ask the user before downloading anything.
   - Update `HOSTING-PLAN.md`.

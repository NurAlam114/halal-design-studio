# Halal Design Studio (হালাল ডিজাইন স্টুডিও) — MVP

Standalone product (separate from FoxBiz) competing with prompt-copy design
tools for Bangladeshi online entrepreneurs. Product name chosen by the
user on 2026-12-11: **Halal Design Studio (হালাল ডিজাইন স্টুডিও)**.
Domain not yet chosen.

**Business model (decided 2026-12-11): same proven model as the competitor —
a prompt/command generator.** The customer picks a style, fills short fields,
copies the generated English command into their own free ChatGPT/Gemini
(attaching product photo + logo there) and gets the design. **Zero API cost
for us**. **Launch decision (2026-12-12): completely free, unlimited, no
limit system at all** — no trial cap, no paywall, no membership gate.
In-app AI generation was rejected: quality image APIs cost ~৳4–8.5/design.

**How we beat the competitor:**
- **162 original styles** across 10 categories (incl. কম্পারিজন comparison photo-card category, 12 styles with photorealistic samples: glass vs steel, ours vs ordinary, before/after, premium vs cheap, inside-outside, VS, small vs big, light vs heavy, new vs old, real vs fake, combo, diagonal — honest comparison, no fake rust/dirt; and new বই মার্কেটিং book-marketing category, 26 styles: new release, cover hero 3D mockup, quote card, author intro (name typography only, no face), pre-order, bundle, reading mood, Islamic book, novel, kids book, textbook/guide, bestseller, plus 14 warm-graded book-SELLING styles (two-book bundle offer, language cover hero, price offer, cash on delivery, nationwide delivery, inside-pages preview, contents, reader review, why this book, limited stock/order, gift, signed edition, student offer, combo discount — warm ivory #F7F1E3 / deep pine #1E4A38 / rationed brick #A62B1F grading on background only; lesson/word cards removed 2026-12-14 at user request) — cover stays exactly as provided) (incl. 1 no-person fashion-editorial watch style inside ফ্যাশন) with **search + favourites + category filters** (competitor's
  123-style catalogue has no search/favourites and is imbalanced).
- **Multi-brand kit** (competitor: 1 brand per account).
- **Completely free + unlimited** (competitor: paid, no free generation).
- **Multiple designs at once**: step 3 lets the user pick 1–4 variations;
  each variation command has a different layout/background/composition
  (same product/brand/headline, all strict rules), its own copy button,
  plus copy-all that instructs ChatGPT/Gemini to make separate images.
- **Owner usage counter** (footer): total visits, unique visitors
  (once per browser) and commands created, via the free
  abacus.jasoncameron.dev counter API (namespace
  `halal-design-studio-nuralam114`); aggregate numbers only, no personal
  data, approximate, hidden if the API is down.
- **"ঠিক করুন" fix-it commands** for common failures (Bangla spelling,
  product changed, overlap, crowded, too dark, figure appeared) — paste in
  the same ChatGPT chat instead of starting over.
- **Product-dependent suggestion chips**: typing a product name (মধু,
  ব্লেন্ডার, honey, blender…) live-updates headline + sub-line suggestions
  and placeholders from a 39-product Bangla dictionary
  (`js/product-suggestions.js`); unknown products fall back to category
  chips. Short-headline guidance (৩–৬ শব্দ) with live word count.
- **Simple brand flow**: write form shows the saved brand name with one
  "আপনার ব্র্যান্ডের নাম দিন / ব্র্যান্ড বদলান" button → smooth-scrolls to
  brand setup (highlight + focus) → save persists (localStorage), scrolls
  back to the write form with the brand selected; brand-switch dropdown
  only appears with 2+ brands.
- **Caption + hashtag generator**, command history, permanent halal
  (always on, disabled checkbox — no opt-out in UI or command builder).
- **Brand logo**: upload with preview/change/remove in brand setup,
  downscaled to max 512px and saved per brand in localStorage
  (quota-safe); write form shows logo thumbnail + name; step 3 has a
  "লোগো ডাউনলোড করুন" button so the customer attaches the logo next
  to the product photo. Commands order premium placement of the exact
  attached logo (no redraw/retype/recolor/distort/crop/effects,
  transparent bg kept, top corner, balanced size, never overlapping
  product/headline); without a logo the brand name (+tagline) is
  elegantly typeset. Phone/web only enter the command with the
  price/contact option (editorial watch: website in maroon strip).
- Approved design direction: premium-simple-minimal (huge product hero,
  splash/steam movement, bright clean background, whitespace, only brand +
  one headline + one sub-line; no feature lists/price badges/clutter).
  Quality bar: `prompts/premium-simple-kettle.md`; sample output shown on
  the landing hero (`assets/kettle-poster.webp`, our own generated sample).
- **Before/after comparison slider** (সাধারণ ChatGPT vs আমাদের ডিজাইন) using
  our two kettle posters, drag/touch/keyboard accessible.
- **Realistic sample thumbnails**: 162 finished-poster samples
  (one per style in `assets/samples/`, 640px webp), explicitly mapped in
  `js/prompt-styles.js` (`SAMPLE_MAP`) so each card's photo, style name
  and headline are about the same product — no repeats, no placeholders.
  9 layout archetypes (headline-left, centre-hero, product-left,
  dark-premium, bold-colour, flat-lay, close-up, minimal-whitespace,
  diagonal-dynamic) rotate across styles so adjacent cards never share
  a layout; each style's command carries its archetype composition.
  Catalogue sits in a scrollable box (all matching styles inside,
  category/search/favourites above it).

## Run / deploy

No build step, no dependencies. Any static host works (Vercel, Netlify,
Cloudflare Pages, cPanel, GitHub Pages).

```bash
cd design-studio-mvp
python3 -m http.server 8080
# open http://localhost:8080
```

Or open `preview-single-file.html` (bundled one-file preview; CSS/JS and all
images inlined, ~1.2MB) or `index.html` directly in a browser.

## Files

| File | What |
|---|---|
| `index.html` | Landing, 3-step flow (স্টাইল → লিখুন → কমান্ড), brands, history, bonus tool, free launch offer, footer usage stats |
| `css/styles.css` | All styling, mobile-responsive |
| `js/prompt-styles.js` | 162 original prompt styles (scene/movement/props/mood/composition), categories, headline chips, search |
| `js/product-suggestions.js` | 39-product Bangla/English keyword dictionary → headline + sub-line suggestions per product, Node-testable |
| `js/command.js` | Command builder (strict premium-simple rules), fix-it prompts, caption+hashtag generator — pure logic, Node-testable |
| `js/app.js` | Catalogue UI, search/favourites, write form, variation picker, usage counter, multi-brand kit, history, bonus tool wiring |
| `js/templates.js` + `js/render.js` | Bonus in-app canvas template designer (secondary tool, collapsed section) |
| `assets/kettle-poster.webp` | Our own premium sample poster (hero + comparison "after") |
| `assets/kettle-ordinary.webp` | Cluttered ordinary poster (comparison "before") |
| `assets/samples/*.webp` | 162 realistic sample posters (one per style) for style cards |
| `build-preview.py` | Rebuilds `preview-single-file.html` (inlines CSS/JS/images) |
| `prompts/premium-simple-kettle.md` | Approved reference prompt / quality bar |
| `preview-single-file.html` | Bundled one-file preview (CSS/JS/all images inlined) |

## What is real vs placeholder

**Real (works now, client-side):**
- 162 prompt styles (incl. 1 fashion-editorial watch style inside ফ্যাশন:
  no person at all, serif brand label + Shop Now + maroon strip),
  category filters with counts, search, favourites
- Command generation with exact Bangla headline/sub-line/brand inserted,
  strict rules (product unchanged, permanent halal/no-figure, no
  price/features/badges unless the user enables price — default OFF)
- One-tap copy, ChatGPT/Gemini open buttons, step-by-step Bangla instructions
- 6 fix-it correction commands, caption+hashtag generator with copy
- Multi-brand kit (logo upload/preview/download, name, tagline,
  phone/web, colours — each brand keeps its own logo), command
  history (copy/reopen/delete), all persisted in `localStorage`
- Unlimited free commands (no limit/paywall anywhere); 1–4 design
  variations per generation with per-variation + copy-all buttons
- Footer usage counter (visits / unique visitors / commands created)
- Bonus canvas template designer (36 templates, PNG download)

**Placeholder (needs backend, only if monetisation returns later):**
- Accounts/login — state is per-browser `localStorage`, not per-user cloud
- Style library is client-side; no admin panel or remote style updates yet

## Economics (zero-API-cost model)

- Design generation happens on the customer's own free ChatGPT/Gemini
  account → **our marginal cost per design is ৳0**.
- Our costs: static hosting (near-zero), domain, support time. Currently
  free/unlimited for market launch; pricing can be revisited later.
- Known limits we inherit from the model: free ChatGPT allows roughly
  2–3 image generations/day per customer account; output quality/spelling
  is outside our control (mitigated by strict-rule commands + fix-it
  prompts). Never promise unlimited *designs* — promise unlimited
  *commands*.

## Roadmap to production

1. **Backend + auth** — phone/WhatsApp OTP login, cloud storage for
   brands/history/favourites (e.g. Supabase), device limits if desired.
2. **Payments (only if pricing returns)** — bKash/Nagad/card via a local
   gateway (EPS, SSLCommerz, aamarPay); instant activation, renewals.
3. **Style library growth** — 162 → 200+ styles, seasonal/Eid packs,
   story (9:16) and cover formats, admin panel to add styles without
   deploys, most-used-style analytics.
4. **Community & trust** — Facebook group, weekly live design class,
   Bangla video guides, customer design showcase, PWA install prompt.
5. **Retention** — referral credits, renewal offers, new-style alerts
   (WhatsApp/email), support via WhatsApp with published hours.
6. **Optional later upsell** — paid in-app AI generation credits for users
   who want to skip ChatGPT (per-design API cost ~৳4–8.5, sold as credit
   packs only, never bundled unlimited into a flat yearly price).

## Notes

- All styles, names, scenes and copy are original; no competitor assets,
  style names or text were copied.
- Brand/history state can be reset by clearing site data — expected
  until real accounts exist. Usage counter is approximate (free API,
  unique = once per browser).
- Nothing here is connected to FoxBiz; keep the products separate.

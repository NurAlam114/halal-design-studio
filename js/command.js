/* Halal Design Studio (হালাল ডিজাইন স্টুডিও) — command (prompt) builder + fix-it prompts + caption.
   Pure logic, no DOM: also loadable in Node for tests.
   Quality bar: prompts/premium-simple-kettle.md (user-approved "perfect"). */
(function (global) {
  'use strict';

  function clean(s) { return String(s == null ? '' : s).trim(); }

  /* 9 layout archetypes — must mirror ARCHETYPES in prompt-styles.js.
     Each style carries one archetype; the command spells out that exact
     composition so customer posters vary in layout, not only thumbnails. */
  var COMPOSITION = {
    A: { hero: 'LAYOUT (headline-left): the product is the huge hero on the right half, standing on a glossy light surface with a soft realistic reflection, bright light background.', text: 'left side, left-aligned, elegant bold Bangla typography, dark ink colour, lots of whitespace around it' },
    B: { hero: 'LAYOUT (centre-hero): the product is huge and centred in the lower two-thirds, symmetrical studio composition, soft spotlight from above, glossy surface reflection.', text: 'top centre, centre-aligned, elegant bold Bangla typography, dark ink colour, clear space above the product' },
    C: { hero: 'LAYOUT (product-left): the product is the huge hero on the left half, standing on a glossy light surface with a soft realistic reflection, bright light background.', text: 'right side, left-aligned, elegant bold Bangla typography, dark ink colour, lots of whitespace around it' },
    D: { hero: 'LAYOUT (dark-premium): dark premium background (deep ink-teal, charcoal or deep maroon), product centre-right under a dramatic soft spotlight, cinematic shadows, luxurious night-studio mood.', text: 'left side, elegant bold Bangla typography in cream and gold, glowing softly against the dark background' },
    E: { hero: 'LAYOUT (bold-colour): bold solid colour background (deep green, maroon, navy or mustard — choose the one that suits the product best), product large across the bottom half on a matching colour surface, strong colour-block composition.', text: 'top, centre-aligned, bold Bangla typography in cream or white with strong contrast against the colour background' },
    F: { hero: 'LAYOUT (flat-lay): top-down flat-lay photographed directly from above, the product arranged diagonally on a styled surface with the props around it, soft even daylight, no horizon line.', text: 'top corner in the empty surface space, elegant bold Bangla typography, dark ink colour, compact and refined' },
    G: { hero: 'LAYOUT (close-up): extreme close-up crop — the product fills one half of the frame edge-to-edge, shallow depth of field, fine detail and texture visible, premium macro photography.', text: 'in the clean whitespace of the other half, vertically centred, elegant bold Bangla typography, dark ink colour' },
    H: { hero: 'LAYOUT (minimal-whitespace): ultra-minimal composition with vast empty whitespace, the product small and refined in the bottom-right corner with one soft shadow, gallery-like calm.', text: 'top-left, very large elegant bold Bangla headline, dark ink colour, generous empty space below it' },
    I: { hero: 'LAYOUT (diagonal-dynamic): dynamic diagonal composition — product placed along a diagonal axis, the movement element sweeping across the frame corner to corner, energetic motion, premium advertising energy.', text: 'bottom, left-aligned, elegant bold Bangla typography, dark ink colour on the clean lower area' },
    /* legacy keys */
    right: null, left: null, center: null
  };
  COMPOSITION.right = COMPOSITION.A;
  COMPOSITION.left = COMPOSITION.C;
  COMPOSITION.center = COMPOSITION.B;

  /**
   * Build the English command the customer pastes into ChatGPT/Gemini
   * together with their product photo (+ logo).
   * input: {brand, product, headline, sub, priceOn, price, oldPrice,
   *         extra, hasLogo, tagline, phone, web}
   * Halal is permanent: every command is figure-free, no opt-out.
   * hasLogo=true means the customer attaches their saved logo file as
   * the second image; the command then orders premium placement of
   * that exact logo. Without a logo, the brand name is typeset.
   */

  /* Premium logo placement — the attached logo must survive untouched. */
  /* Bangla typography accuracy — AI image models often draw a stray
     horizontal stroke through letters (e.g. ব, র) or break conjuncts.
     Spell this out in every command and demand a proofread pass. */
  var TEXT_RULE = '- BANGLA TEXT ACCURACY (very important): render every Bangla word EXACTLY as written below, with correct spelling and clean, correct letterforms like a real Bangla font (e.g. Noto Serif Bengali). NO horizontal line or stroke through the middle of any letter, no strikethrough effect, no extra marks inside letters, no broken or wrong conjunct letters (যুক্তাক্ষর), no missing or added vowel signs (কার), no invented letter shapes. Before finishing, proofread every single letter against the text given below; if any letter is wrong, redraw that text correctly.';

  var LOGO_RULE = '- BRAND LOGO (second attached image, very important): place the attached logo EXACTLY as provided — it is the real brand logo, not something to recreate. Do NOT redraw it, do NOT retype its letters, do NOT recolor, distort, stretch, crop, rotate or add any effect, shadow, outline or background box to it. Keep its transparent background transparent. Place it in the top corner on a clean empty area with generous padding from the edges, at a balanced premium size — clearly readable but never too big, never too small — blended naturally with the design like a high-end brand campaign. It must NEVER overlap the product, the headline or any text. Do not type the brand name as separate text anywhere; the logo itself is the brand signature.';

  function contactLine(input) {
    var parts = [];
    if (clean(input.phone)) parts.push(clean(input.phone));
    if (clean(input.web)) parts.push(clean(input.web).replace(/^https?:\/\//, '').replace(/\/$/, ''));
    return parts.join('  ·  ');
  }

  /* Fashion-editorial command (watch style inside ফ্যাশন).
     No person at all — halal is always on, for every style. */
  function buildEditorialCommand(style, input) {
    var brand = clean(input.brand) || 'আপনার ব্র্যান্ড';
    var product = clean(input.product);
    var headline = clean(input.headline) || style.headline;
    var sub = clean(input.sub);
    var web = clean(input.web);
    var hasLogo = !!input.hasLogo;
    var tagline = clean(input.tagline);
    var priceOn = !!input.priceOn && clean(input.price);
    var extra = clean(input.extra);
    var spacedWeb = web ? web.replace(/^https?:\/\//, '').replace(/\/$/, '').split('').join(' ') : '';

    var lines = [];
    lines.push('Create a premium vertical (4:5) fashion-editorial brand poster using the attached product photo' +
      (product ? ' of "' + product + '"' : '') +
      (hasLogo ? ' and the attached brand logo (second attached image)' : '') +
      ', in the style of a high-end fashion magazine advertisement. Photorealistic, elegant, NOT a crowded sales post and NOT obviously AI-generated.');
    lines.push('');
    lines.push('STRICT RULES:');
    lines.push('- Keep the product EXACTLY as in the attached photo: same shape, same label, same logo and markings unchanged. Do not redesign or replace the product.');
    lines.push('- COLOUR FIDELITY (very important): the product must keep its REAL original colours exactly as in the attached photo. Do not change, shift, enhance, saturate, tint or filter the product colour in any way — no colour grading on the product, no making it brighter, darker, warmer or cooler. Only the background, props and lighting around the product may change; the product itself stays true to its real colour.');
    lines.push('- NO people at all (very important, always applies — halal design): no person, no model, no face, no hands, no skin, no body parts, no animals anywhere in the image. The product alone is the hero.');
    if (hasLogo) lines.push(LOGO_RULE);
    lines.push('- ONLY the exact text below, spelled exactly as written. NO feature list, NO checkmarks, NO badges, NO discount stickers, NO watermark, NO extra words' +
      (priceOn ? '.' : ', NO price.'));
    lines.push(TEXT_RULE);
    lines.push('');
    lines.push('DESIGN:');
    lines.push('- Scene: ' + style.scene + '.');
    lines.push('- Layout: premium fashion-editorial composition — the product is the large sharp hero in the foreground; ' +
      (hasLogo ? 'the attached brand logo placed premium-style in the top corner on the clean cream area' : 'elegant serif brand label in the top corner on a small cream label') +
      '; small "Shop Now" pill label in the opposite top corner; thin floral line art in the bottom corners; dark maroon strip across the very bottom.');
    lines.push('- Movement element: ' + style.movement + '.');
    lines.push('- Props: ' + style.props + '.');
    lines.push('- Mood: ' + style.mood + '. Cinematic soft shadows, photorealistic, calm and luxurious.');
    lines.push('');
    lines.push('TEXT (elegant serif typography, exact spelling):');
    if (hasLogo) {
      lines.push('- Brand logo (second attached image) in the top corner, placed exactly as provided per the logo rule above. No typed brand name.');
    } else {
      lines.push('- Brand label, top corner, letter-spaced elegant serif, exactly as written: "' + brand + '"');
      if (tagline) lines.push('- Tiny elegant tagline directly under the brand label, exactly as written: "' + tagline + '"');
    }
    lines.push('- Small pill label, opposite top corner: "Shop Now"');
    lines.push('- One big elegant serif headline, exactly as written: "' + headline + '"');
    if (sub) lines.push('- One short sub-line below in smaller serif: "' + sub + '"');
    if (spacedWeb) {
      lines.push('- Bottom maroon strip with spaced-out website text: "' + spacedWeb + '"');
    } else {
      lines.push('- Bottom maroon strip left blank (no website text).');
    }
    if (priceOn) {
      var priceLine = '- One small elegant price line: "' + clean(input.price) + '"';
      if (clean(input.oldPrice)) priceLine += ' with the old price "' + clean(input.oldPrice) + '" struck through beside it';
      priceLine += '. Keep it subtle and premium, not a sales sticker.';
      lines.push(priceLine);
      var contact = contactLine(input);
      if (contact) lines.push('- One small elegant contact line near the price, exactly as written: "' + contact + '"');
    }
    if (extra) lines.push('- Extra instruction from the shop owner: ' + extra);
    lines.push('- Nothing else. No other text anywhere in the image.');
    return lines.join('\n');
  }

  /* Multiple-design variations: same product/brand/headline and every
     strict rule, but visibly different layout, background and
     composition per variation so the customer gets real choices. */
  var VARIATIONS = [
    {
      title: 'ভ্যারিয়েশন 1 · মূল লেআউট',
      directive: 'VARIATION 1 (original layout): use the layout, background and composition exactly as described above. Bright, clean, premium.'
    },
    {
      title: 'ভ্যারিয়েশন 2 · উল্টো লেআউট, নতুন ব্যাকগ্রাউন্ড',
      directive: 'VARIATION 2 (mirrored layout, new background): mirror the composition — put the product on the OPPOSITE side from the layout above and the text in the opposite empty area. Use a clearly different background tone (soft pastel or warm cream gradient) and rearrange the props and movement element so it looks like a different campaign, not a copy.'
    },
    {
      title: 'ভ্যারিয়েশন 3 · সেন্টার হিরো, গাঢ় প্রিমিয়াম',
      directive: 'VARIATION 3 (centre hero, dark premium): centre the product huge in the lower two-thirds under a soft spotlight on a dark premium background (deep ink-teal, charcoal or deep maroon — whichever suits the product), cinematic shadows, headline at the top centre in cream/gold. Keep every strict rule above, including the exact text and logo placement in the top corner.'
    },
    {
      title: 'ভ্যারিয়েশন 4 · মিনিমাল ডায়াগোনাল',
      directive: 'VARIATION 4 (minimal diagonal): ultra-minimal composition with vast empty whitespace — product placed along a diagonal axis in one corner area, the movement element sweeping corner to corner, headline large in the opposite clean area, bright airy background in a different colour family from the other variations. Gallery-like calm, clearly different from the other designs.'
    }
  ];

  function buildCommand(style, input, variationIndex, variationTotal) {
    input = input || {};
    var variation = (typeof variationIndex === 'number' && variationTotal > 1)
      ? VARIATIONS[Math.max(0, Math.min(VARIATIONS.length - 1, variationIndex))]
      : null;
    if (style && style.editorial) {
      var editorial = buildEditorialCommand(style, input);
      return variation ? editorial + '\n\n' + variation.directive +
        '\nThis is design ' + (variationIndex + 1) + ' of ' + variationTotal +
        ' separate designs for the same product. Make THIS one visibly different in layout/background/composition from the others, while keeping the product, exact text, logo, Shop Now pill, maroon strip and every strict rule unchanged.' : editorial;
    }
    var brand = clean(input.brand) || 'আপনার ব্র্যান্ড';
    var product = clean(input.product);
    var headline = clean(input.headline) || style.headline;
    var sub = clean(input.sub);
    var priceOn = !!input.priceOn && clean(input.price);
    var hasLogo = !!input.hasLogo;
    var tagline = clean(input.tagline);
    var extra = clean(input.extra);
    var comp = COMPOSITION[style.archetype || style.composition] || COMPOSITION.A;

    var lines = [];
    lines.push('Create a premium, minimal, square (1:1) brand campaign poster using the attached product photo' +
      (product ? ' of "' + product + '"' : '') +
      (hasLogo ? ' and the attached brand logo (second attached image)' : '') +
      '. This must look like a high-end brand advertisement shot by a professional studio, NOT like a typical crowded Facebook sales post and NOT obviously AI-generated.');
    lines.push('');
    lines.push('STRICT RULES:');
    lines.push('- Keep the product EXACTLY as in the attached photo: same shape, same label, same logo and markings unchanged. Do not redesign or replace the product.');
    lines.push('- COLOUR FIDELITY (very important): the product must keep its REAL original colours exactly as in the attached photo. Do not change, shift, enhance, saturate, tint or filter the product colour in any way — no colour grading on the product, no making it brighter, darker, warmer or cooler. The product colour in the poster must match the attached photo pixel-for-pixel in appearance, so the customer receives exactly the colour they see. Only the background, props and lighting around the product may change; the product itself stays true to its real colour.');
    lines.push('- No people, no faces, no hands, no skin, no animals — always. Halal, figure-free advertising only; this rule can never be switched off.');
    if (hasLogo) lines.push(LOGO_RULE);
    lines.push('- ONLY the exact text below, spelled exactly as written. Absolutely NO feature list, NO checkmarks, NO badges, NO discount stickers, NO order button, NO bottom strip, NO watermark, NO extra words' +
      (priceOn ? '.' : ', NO website, NO phone number, NO price.'));
    lines.push(TEXT_RULE);
    lines.push('');
    lines.push('DESIGN:');
    lines.push('- Scene: ' + style.scene + ' (adapt the background brightness/colour to the layout below).');
    lines.push('- ' + comp.hero);
    lines.push('- Movement element: ' + style.movement + '.');
    lines.push('- Props: ' + style.props + '. Lots of empty breathing space everywhere.');
    lines.push('- Mood: ' + style.mood + '. Cinematic soft shadows, photorealistic, calm and luxurious.');
    lines.push('');
    lines.push('TEXT (' + comp.text + '):');
    if (hasLogo) {
      lines.push('- Brand logo (second attached image) in the top corner on the clean empty area, placed exactly as provided per the logo rule above — balanced premium size, generous padding, never overlapping the product or headline. No typed brand name.');
    } else {
      lines.push('- Small letter-spaced brand name, elegantly typeset in the top corner, exactly as written: "' + brand + '"');
      if (tagline) lines.push('- Tiny elegant tagline directly under the brand name, exactly as written: "' + tagline + '"');
    }
    lines.push('- One big headline only: "' + headline + '"');
    if (sub) lines.push('- One short sub-line below in smaller regular weight: "' + sub + '"');
    if (priceOn) {
      var priceLine = '- One small elegant price line below the sub-line: "' + clean(input.price) + '"';
      if (clean(input.oldPrice)) priceLine += ' with the old price "' + clean(input.oldPrice) + '" struck through beside it';
      priceLine += '. Keep it subtle and premium, not a sales sticker.';
      lines.push(priceLine);
      var contact2 = contactLine(input);
      if (contact2) lines.push('- One small elegant contact line below the price, exactly as written: "' + contact2 + '"');
    }
    if (extra) lines.push('- Extra instruction from the shop owner: ' + extra);
    lines.push('- Nothing else. No other text anywhere in the image.');
    if (variation) {
      lines.push('');
      lines.push(variation.directive);
      lines.push('This is design ' + (variationIndex + 1) + ' of ' + variationTotal +
        ' separate designs for the same product. Make THIS one visibly different in layout, background and composition from the others, while keeping the product, exact text, logo and every strict rule above unchanged.');
    }
    return lines.join('\n');
  }

  /* Build 1–4 distinct variation commands for the same style/input. */
  function buildVariationCommands(style, input, count) {
    var n = Math.max(1, Math.min(4, parseInt(count, 10) || 1));
    var out = [];
    for (var i = 0; i < n; i++) {
      out.push({
        index: i,
        title: VARIATIONS[i].title,
        command: buildCommand(style, input, i, n)
      });
    }
    return out;
  }

  /* One combined text for "copy all": tells ChatGPT/Gemini to create
     each design as a SEPARATE image, one after another — never a
     collage/grid in a single image. Individual commands stay primary. */
  function buildCombinedCommand(variations) {
    if (!variations || variations.length <= 1) {
      return variations && variations[0] ? variations[0].command : '';
    }
    var parts = [
      'Create ' + variations.length + ' SEPARATE poster images for the attached product photo (and attached brand logo, if provided) — one design at a time, each as its own complete image. Do NOT combine them into one collage, grid or split-screen image. Each design below has its own layout/background/composition; follow each one separately and keep every strict rule in each design.',
      ''
    ];
    variations.forEach(function (v, i) {
      parts.push('===== DESIGN ' + (i + 1) + ' OF ' + variations.length + ' =====');
      parts.push(v.command);
      parts.push('');
    });
    return parts.join('\n').trim();
  }

  /* "ঠিক করুন" — correction commands to paste in the same ChatGPT chat. */
  var FIX_PROMPTS = [
    {
      id: 'fix-spelling',
      title: 'বাংলা বানান ভুল হয়েছে',
      hint: 'হেডলাইন বা সাব-লাইনে বানান ভুল থাকলে',
      text: 'The Bangla text has errors — wrong spelling and/or broken letterforms, including stray horizontal lines drawn through the middle of letters. Regenerate the same poster and write the Bangla text EXACTLY as I gave it, letter by letter, with clean correct letterforms like a real Bangla font: NO line or stroke through any letter, no strikethrough, no broken conjunct letters (যুক্তাক্ষর), no missing or added vowel signs. Proofread every letter before finishing. Keep everything else — product, background, layout, colours — exactly the same.'
    },
    {
      id: 'fix-product',
      title: 'প্রোডাক্টটা বদলে গেছে',
      hint: 'আসল প্রোডাক্টের আকার/লেবেল বদলে গেলে',
      text: 'You changed my product. Regenerate using my attached product photo again and keep the product EXACTLY as in the photo: same shape, same REAL original colours (do not change, shift, enhance or filter the product colour at all), same label, same logo and markings. Only change the background, lighting and text layout around it.'
    },
    {
      id: 'fix-overlap',
      title: 'লেখা প্রোডাক্টের উপর উঠে গেছে',
      hint: 'টেক্সট আর প্রোডাক্ট গায়ে গায়ে লেগে থাকলে',
      text: 'The text is overlapping the product. Regenerate the same poster with more empty space: move all text fully to the empty side, keep a clear gap between the text and the product, and make the product the huge hero. Keep the exact same text and product.'
    },
    {
      id: 'fix-crowded',
      title: 'ডিজাইনটা ভিড়ভাট্টা লাগছে',
      hint: 'বেশি লেখা/ব্যাজ এসে গেলে, প্রিমিয়াম লাগছে না',
      text: 'This looks crowded like a typical sales post. Regenerate it premium and minimal: remove all badges, feature lists, stickers and extra text. Keep only the brand name, one big headline and one short sub-line, with lots of whitespace and the product as the huge hero, keeping the same layout and background style.'
    },
    {
      id: 'fix-dark',
      title: 'ছবিটা বেশি অন্ধকার/মলিন',
      hint: 'ব্রাইট প্রিমিয়াম লুক না আসলে',
      text: 'The image is too dark and dull. Regenerate the same poster much brighter and airier: soft morning window light, clean light background, fresh colours, soft shadows, premium studio look. Keep the exact same product and text.'
    },
    {
      id: 'fix-figure',
      title: 'মানুষ/হাত এসে গেছে',
      hint: 'হালাল ডিজাইনে মানুষ বা প্রাণী চলে আসলে',
      text: 'Remove all people, faces, hands, skin and animals from the image. Regenerate the same poster completely figure-free and halal: the product alone as the hero. Keep the exact same product, background style and text.'
    },
    {
      id: 'fix-logo',
      title: 'লোগোটা ঠিকমতো বসেনি',
      hint: 'লোগো বদলে গেলে, বড়/ছোট বা ভুল জায়গায় বসলে',
      text: 'You changed my logo. Regenerate the same poster and place my attached logo EXACTLY as provided: do not redraw it, do not retype its letters, do not recolor, distort, crop or add any effect or background box; keep its transparent background. Put it in the top corner on a clean empty area with generous padding, at a balanced premium size — readable but not too big — never overlapping the product or headline. Keep everything else exactly the same.'
    }
  ];

  function buildCaption(input) {
    input = input || {};
    var brand = clean(input.brand);
    var product = clean(input.product);
    var headline = clean(input.headline);
    var sub = clean(input.sub);
    var phone = clean(input.phone);
    var web = clean(input.web);
    var category = clean(input.category);

    var lines = [];
    if (headline) lines.push(headline);
    if (product && product !== headline) lines.push(product + (brand ? ' — ' + brand : ''));
    if (sub) lines.push(sub);
    if (input.priceOn && clean(input.price)) {
      lines.push('দাম: ' + clean(input.price) + (clean(input.oldPrice) ? ' (আগে ' + clean(input.oldPrice) + ')' : ''));
    }
    lines.push('');
    lines.push('অর্ডার করতে ইনবক্স করুন। সারা দেশে হোম ডেলিভারি।');
    if (phone) lines.push('কল/হোয়াটসঅ্যাপ: ' + phone);
    if (web) lines.push(web);

    var tags = ['#অনলাইনশপ', '#বাংলাদেশ', '#হোমডেলিভারি', '#ক্যাশঅনডেলিভারি'];
    var catTags = {
      'খাবার ও অর্গানিক': ['#খাঁটিখাবার', '#অর্গানিক', '#ভেজালমুক্ত'],
      'গ্যাজেট': ['#গ্যাজেট', '#স্মার্টলাইফ', '#টেক'],
      'কিচেন ও হোম': ['#রান্নাঘর', '#হোম', '#ঘরসাজানো'],
      'ফ্যাশন': ['#ফ্যাশন', '#নতুনকালেকশন', '#স্টাইল'],
      'স্কিনকেয়ার ও বিউটি': ['#স্কিনকেয়ার', '#বিউটি', '#ত্বকেরযত্ন'],
      'ট্রাভেল': ['#ভ্রমণ', '#ট্যুর', '#ছুটি'],
      'জুয়েলারি': ['#গহনা', '#জুয়েলারি', '#সোনা'],
      'সার্ভিস ও অন্যান্য': ['#সার্ভিস', '#বিশ্বাস', '#ঢাকা']
    };
    if (catTags[category]) tags = catTags[category].concat(tags);
    if (brand) {
      var brandTag = '#' + brand.replace(/[\s\-]+/g, '');
      if (brandTag.length > 1) tags.push(brandTag);
    }
    lines.push('');
    lines.push(tags.join(' '));
    return lines.join('\n');
  }

  var api = {
    buildCommand: buildCommand,
    buildVariationCommands: buildVariationCommands,
    buildCombinedCommand: buildCombinedCommand,
    VARIATIONS: VARIATIONS,
    FIX_PROMPTS: FIX_PROMPTS,
    buildCaption: buildCaption
  };
  global.DSCommand = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

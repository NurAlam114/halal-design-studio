/* Halal Design Studio (হালাল ডিজাইন স্টুডিও) — prompt-command app.
   Flow: স্টাইল বাছুন → লিখুন → কমান্ড কপি করুন (ChatGPT/Gemini-তে পেস্ট).
   State (brands, favourites, history) lives in localStorage. No limits: unlimited free commands. */
(function () {
  'use strict';

  var Styles = window.DSPromptStyles;
  var Cmd = window.DSCommand;
  var Suggest = window.DSProductSuggestions;
  var BN = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9'];

  function bn(n) { return String(n); } /* numerals: clean English digits site-wide (premium, consistent) */
  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }

  /* ---------- state ---------- */
  var store = {
    get: function (k, fallback) {
      try { var v = localStorage.getItem('ds2-' + k); return v ? JSON.parse(v) : fallback; }
      catch (e) { return fallback; }
    },
    set: function (k, v) {
      try { localStorage.setItem('ds2-' + k, JSON.stringify(v)); return true; }
      catch (e) { return false; } /* quota full — caller decides */
    }
  };

  var state = {
    category: 'সব',
    query: '',
    favOnly: false,
    favs: store.get('favs', []),
    brands: store.get('brands', []),
    activeBrandId: store.get('activeBrandId', ''),
    history: store.get('history', []),
    variationCount: 1,
    lastGenerated: null, /* {styleId, input, variations} for re-render on count change */
    styleId: store.get('styleId', Styles.STYLES[18].id),
    commandStale: true,
    returnToWrite: false
  };
  if (!state.brands.length) {
    state.brands = [{
      id: 'brand-1', name: 'আমার শপ', tagline: '', phone: '', web: '',
      color1: '#0e7a5f', color2: '#f5b301', logo: '', setupDone: false
    }];
    state.activeBrandId = 'brand-1';
    persistBrands();
  }
  function persistBrands() {
    var ok = store.set('brands', state.brands);
    store.set('activeBrandId', state.activeBrandId);
    return ok;
  }
  function activeBrand() {
    for (var i = 0; i < state.brands.length; i++) if (state.brands[i].id === state.activeBrandId) return state.brands[i];
    return state.brands[0];
  }
  function currentStyle() { return Styles.byId(state.styleId); }

  /* ---------- toast ---------- */
  var toastTimer = null;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.hidden = true; }, 2600);
  }

  function copyText(text, okMsg) {
    function done() { toast(okMsg || 'কপি হয়েছে!'); }
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      try { document.execCommand('copy'); done(); }
      catch (e) { toast('কপি হয়নি — লেখাটা সিলেক্ট করে নিজে কপি করুন'); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done, fallback);
    } else fallback();
  }

  /* ---------- usage counter + live-now indicator ----------
     Lightweight free counter API (abacus.jasoncameron.dev), no backend,
     no personal data: only aggregate numbers. Total visits / unique
     visitors / commands created are counted silently in the background
     (not displayed). The live-now pill is OWNER-ONLY: it stays hidden
     for every visitor unless owner mode is on in that browser
     (visit ?owner=halal-owner-2026 once -> localStorage hds_owner=1;
     ?owner=off clears it). Everyone's presence is still counted:
     each browser hits a per-minute bucket key (live-YYYYMMDDHHMM, UTC)
     at most once per minute, and the pill shows ONLY the current
     minute bucket — so people who leave drop out within at most 60s
     and no previous-minute "ghosts" inflate the number (minimum 1
     while you are viewing). Polls every 15s; pauses while hidden. */
  var COUNTER_BASE = 'https://abacus.jasoncameron.dev';
  var COUNTER_NS = 'halal-design-studio-nuralam114';
  var OWNER_KEY = 'halal-owner-2026';
  var isOwner = false;

  /* Owner mode: ?owner=<key> turns it on for this browser (persisted),
     ?owner=off turns it off. Without the flag the pill stays hidden. */
  function initOwnerMode() {
    try {
      var ownerParam = new URLSearchParams(window.location.search).get('owner');
      if (ownerParam === OWNER_KEY) localStorage.setItem('hds_owner', '1');
      else if (ownerParam === 'off') localStorage.removeItem('hds_owner');
      isOwner = localStorage.getItem('hds_owner') === '1';
    } catch (e) { isOwner = false; }
    var pill = $('liveNow');
    if (pill) pill.hidden = !isOwner;
    return isOwner;
  }

  function counterCall(action, key) {
    if (!window.fetch) return Promise.reject(new Error('no fetch'));
    return fetch(COUNTER_BASE + '/' + action + '/' + COUNTER_NS + '/' + key)
      .then(function (r) { return r.json(); })
      .then(function (data) {
        if (!data || typeof data.value !== 'number') throw new Error('bad counter response');
        return data.value;
      });
  }
  function initCounter() {
    /* silent totals (not shown anywhere) */
    counterCall('hit', 'visits').catch(function () {});
    if (!store.get('visitorCounted', false)) {
      counterCall('hit', 'users').then(function () {
        store.set('visitorCounted', true);
      }).catch(function () {});
    }
    initLiveNow();
  }
  /* Increment the silent "commands created" count (one per variation). */
  function countCommandsCreated(n) {
    var chain = Promise.resolve(null);
    for (var i = 0; i < n; i++) {
      chain = chain.then(function () { return counterCall('hit', 'commands'); });
    }
    chain.catch(function () { /* counting is best-effort only */ });
  }

  /* ----- live-now: people on the site right now (approx.) ----- */
  var liveLastHitBucket = null;
  function liveBucketKey(date) {
    function pad(x) { return (x < 10 ? '0' : '') + x; }
    return 'live-' + date.getUTCFullYear() + pad(date.getUTCMonth() + 1) +
      pad(date.getUTCDate()) + pad(date.getUTCHours()) + pad(date.getUTCMinutes());
  }
  function renderLiveNow(n) {
    if (!isOwner) return; /* pill is owner-only; counting still runs for all */
    var count = Math.max(1, n || 1);
    var el = $('liveNowCount');
    if (el) el.textContent = bn(count);
    var pill = $('liveNow');
    if (pill) {
      var label = 'এখন লাইভে ' + bn(count) + ' জন';
      pill.title = label;
      pill.setAttribute('aria-label', label);
    }
  }
  function refreshLiveNow() {
    if (document.hidden) return;
    var now = new Date();
    var cur = liveBucketKey(now);
    /* hit the current minute bucket at most once per browser
       (localStorage flag also dedupes multiple tabs) */
    var alreadyHit = liveLastHitBucket === cur || store.get('liveBucket', '') === cur;
    var ensureHit;
    if (alreadyHit) {
      liveLastHitBucket = cur;
      ensureHit = Promise.resolve(null);
    } else {
      liveLastHitBucket = cur;
      store.set('liveBucket', cur);
      ensureHit = counterCall('hit', cur).catch(function () { return null; });
    }
    ensureHit.then(function (hitValue) {
      return typeof hitValue === 'number' ? hitValue
        : counterCall('get', cur).catch(function () { return 0; });
    }).then(function (value) {
      /* current minute only: departed visitors disappear within <=60s */
      renderLiveNow(value);
    }).catch(function () { /* pill keeps showing at least 1 (you) */ });
  }
  function initLiveNow() {
    initOwnerMode();
    renderLiveNow(1);
    refreshLiveNow();
    setInterval(refreshLiveNow, 15000);
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) refreshLiveNow();
    });
  }

  /* ---------- style catalogue ---------- */
  /* Realistic finished-poster sample thumbnails: each style has an
     explicit sample whose subject matches its name/headline
     (js/prompt-styles.js SAMPLE_MAP) — 156 styles, 156 distinct samples. */
  function sampleUrl(file) {
    var path = 'assets/samples/' + file + '.webp';
    return (window.DS_SAMPLE_DATA && window.DS_SAMPLE_DATA[path]) || path;
  }
  function sampleFor(style) { return sampleUrl(style.sample); }
  function stylePreviewHTML(style) {
    var src = sampleFor(style);
    return '<img class="sp-img" src="' + src + '" alt="' + esc(style.name) +
      ' স্টাইলে বানানো ডিজাইনের উদাহরণ" width="640" height="640" loading="lazy" decoding="async"' +
      ' onerror="this.onerror=null;this.src=\'' + src + '\'">';
  }

  function renderCategories() {
    var counts = Styles.countByCategory();
    var wrap = $('catPills');
    wrap.innerHTML = '';
    Styles.CATEGORIES.forEach(function (cat) {
      var n = cat === 'সব' ? Styles.STYLES.length : (counts[cat] || 0);
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'cat-pill' + (state.category === cat ? ' active' : '');
      b.innerHTML = cat + ' <span class="count">' + bn(n) + '</span>';
      b.setAttribute('role', 'tab');
      b.setAttribute('aria-selected', state.category === cat ? 'true' : 'false');
      b.addEventListener('click', function () { state.category = cat; renderCategories(); renderStyles(true); });
      wrap.appendChild(b);
    });
  }

  function renderStyles(resetScroll) {
    var list = Styles.search(state.query, state.category, state.favs, state.favOnly);
    var grid = $('styleGrid');
    grid.innerHTML = '';
    $('styleEmpty').hidden = list.length > 0;
    $('catalogueCount').textContent = bn(Styles.STYLES.length) + 'টি প্রিমিয়াম স্টাইল — এই তালিকায় ' + bn(list.length) + 'টি। বক্সের ভেতরে স্ক্রল করে সব দেখুন, পছন্দেরটায় ক্লিক করলেই লেখার ধাপে যাবেন।';
    $('catalogueScrollHint').textContent = list.length > 6
      ? bn(list.length) + 'টি স্টাইল — বক্সের ভেতরে স্ক্রল করে সব দেখুন ↓'
      : bn(list.length) + 'টি স্টাইল দেখাচ্ছে।';
    if (resetScroll) $('catalogueBox').scrollTop = 0;
    list.forEach(function (style) {
      var isFav = state.favs.indexOf(style.id) !== -1;
      var card = document.createElement('article');
      card.className = 'style-card' + (style.id === state.styleId ? ' selected' : '');
      card.innerHTML =
        '<button type="button" class="style-main" aria-label="' + esc(style.name) + ' স্টাইল বাছুন">' +
          '<span class="style-preview">' + stylePreviewHTML(style) + '</span>' +
          '<span class="style-name">' + esc(style.name) + '</span>' +
          '<span class="style-cat">' + esc(style.category) + '</span>' +
          '<span class="style-headline">“' + esc(style.headline) + '”</span>' +
        '</button>' +
        '<button type="button" class="fav-btn' + (isFav ? ' on' : '') + '" aria-label="ফেভারিট" aria-pressed="' + isFav + '">' + (isFav ? '♥' : '♡') + '</button>';
      card.querySelector('.style-main').addEventListener('click', function () { selectStyle(style.id, true); });
      card.querySelector('.fav-btn').addEventListener('click', function () {
        var i = state.favs.indexOf(style.id);
        if (i === -1) state.favs.push(style.id); else state.favs.splice(i, 1);
        store.set('favs', state.favs);
        renderStyles();
      });
      grid.appendChild(card);
    });
  }

  function selectStyle(id, scroll) {
    state.styleId = id;
    store.set('styleId', id);
    var style = currentStyle();
    $('selectedStyleName').textContent = style.name;
    $('selectedStyleTitle').textContent = style.name + ' · ' + style.category;
    $('selectedStyleMeta').textContent = 'মুড: ' + style.mood;
    $('selectedStylePreview').innerHTML = stylePreviewHTML(style);
    /* comparison styles: show the two-side label fields with this
       style's defaults (user can edit), and explain the two-photo
       attach step */
    $('compareFields').hidden = !style.comparison;
    if (style.comparison) {
      $('fLeftLabel').value = style.leftLabel || 'সাধারণটা';
      $('fRightLabel').value = style.rightLabel || 'আমাদেরটা';
    }
    /* book styles: show book title + author fields; cover attaches
       exactly as provided, author by name typography only */
    $('bookFields').hidden = !style.book;
    $('selectedStyleNote').textContent = style.comparison
      ? 'কম্পারিজন কার্ডে থাকবে: দুই পাশে দুই প্রোডাক্ট, পরিষ্কার ভাগ আর দুই পাশের লেবেল, উপরে একটা হেডলাইন। তুলনা সৎভাবে হবে — অন্য পাশে ভুয়া মরিচা/ময়লা বসবে না, দুই প্রোডাক্টের আসল রঙই থাকবে।'
      : style.book
      ? 'বইয়ের কার্ডে থাকবে: আপনার বইয়ের কভার হুবহু (রঙ/লেখা বদলাবে না), রিয়েলিস্টিক 3D মকআপ আর প্রিমিয়াম আলো, উপরে একটা হেডলাইন, বই ও লেখকের নাম সুন্দর টাইপোগ্রাফিতে। লেখকের ছবি/মুখ থাকবে না।'
      : 'ডিজাইনে থাকবে: বড় প্রোডাক্ট, একটা মুভমেন্ট (স্প্ল্যাশ/ধোঁয়া/আলো), প্রচুর ফাঁকা জায়গা, শুধু ব্র্যান্ড + হেডলাইন + সাব-লাইন। ফিচারের লিস্ট, ব্যাজ, ভিড়ভাট্টা — কিছুই না।';
    renderLogoDownload();
    renderChips();
    renderStyles();
    markStale();
    updateCaption();
    if (scroll) $('write').scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  var GENERIC_SUBS = [
    'মানসম্মত পণ্য, সারা দেশে ক্যাশ অন ডেলিভারি।',
    'অর্ডার করতে এখনই ইনবক্স করুন।',
    'পরিবারের সবার জন্য যত্নে বাছাই করা।'
  ];

  function chipRow(wrapId, label, texts, targetId) {
    var wrap = $(wrapId);
    wrap.innerHTML = '<span class="chip-label">' + esc(label) + '</span>';
    texts.forEach(function (text) {
      var b = document.createElement('button');
      b.type = 'button';
      b.className = 'chip';
      b.textContent = text;
      b.addEventListener('click', function () {
        $(targetId).value = text;
        if (targetId === 'fHeadline') updateHeadlineCount();
        markStale(); updateCaption();
      });
      wrap.appendChild(b);
    });
  }

  /* Suggestions follow the product name first (মধু → honey headlines,
     ব্লেন্ডার → blender headlines); unknown product falls back to the
     selected style's category. Placeholders follow the same source,
     so kettle text never shows for other products. */
  function renderChips() {
    var style = currentStyle();
    var found = Suggest ? Suggest.match($('fProduct').value) : null;
    if (found) {
      chipRow('headlineChips', 'প্রোডাক্ট অনুযায়ী সাজেশন:', found.headlines, 'fHeadline');
      chipRow('subChips', 'সাব-লাইন সাজেশন:', found.subs, 'fSub');
      $('fHeadline').placeholder = 'যেমন: ' + found.headlines[0];
      $('fSub').placeholder = 'যেমন: ' + found.subs[0];
    } else {
      var chips = (Styles.HEADLINE_CHIPS[style.category] || []).concat([style.headline]);
      chipRow('headlineChips', 'সাজেশন:', chips, 'fHeadline');
      chipRow('subChips', 'সাব-লাইন সাজেশন:', GENERIC_SUBS, 'fSub');
      $('fHeadline').placeholder = 'যেমন: ' + style.headline;
      $('fSub').placeholder = 'যেমন: ' + GENERIC_SUBS[0];
    }
  }

  function updateHeadlineCount() {
    var words = $('fHeadline').value.trim().split(/\s+/).filter(Boolean).length;
    var el = $('headlineCount');
    if (!words) { el.textContent = ''; el.classList.remove('warn'); return; }
    if (words <= 6) {
      el.textContent = 'এখন ' + bn(words) + ' শব্দ — ঠিক আছে ✓';
      el.classList.remove('warn');
    } else {
      el.textContent = 'এখন ' + bn(words) + ' শব্দ — একটু ছোট করলে ডিজাইন আরো সুন্দর হবে।';
      el.classList.add('warn');
    }
  }

  /* ---------- write form / command ---------- */
  function formInput() {
    var brand = activeBrand();
    return {
      brand: brand ? brand.name : '',
      product: $('fProduct').value,
      product2: $('fProduct2').value,
      leftLabel: $('fLeftLabel').value,
      rightLabel: $('fRightLabel').value,
      bookTitle: $('fBookTitle').value,
      author: $('fAuthor').value,
      headline: $('fHeadline').value,
      sub: $('fSub').value,
      halal: true, /* permanent — halal can never be switched off */
      hasLogo: !!(brand && brand.logo),
      tagline: brand ? brand.tagline : '',
      priceOn: $('fPriceOn').checked,
      price: $('fPrice').value,
      oldPrice: $('fOldPrice').value,
      extra: $('fExtra').value,
      phone: brand ? brand.phone : '',
      web: brand ? brand.web : '',
      category: currentStyle().category
    };
  }

  function markStale() {
    state.commandStale = true;
    if ($('commandText').value) {
      $('commandState').textContent = 'লেখা বদলেছে — আবার “কমান্ড তৈরি করুন” চাপুন';
      $('commandCopy').disabled = true;
      document.querySelectorAll('.variation-copy').forEach(function (b) { b.disabled = true; });
    }
  }

  /* Render the generated variation commands: main box holds the
     combined copy-all text; each variation also gets its own card
     with its own copy button (primary way to use them). */
  function renderVariations(variations) {
    var list = $('variationList');
    list.innerHTML = '';
    if (!variations || variations.length <= 1) { list.hidden = true; return; }
    list.hidden = false;
    variations.forEach(function (v, i) {
      var card = document.createElement('article');
      card.className = 'variation-card';
      card.innerHTML =
        '<div class="caption-head"><h4>' + esc(v.title) + '</h4>' +
        '<button type="button" class="btn btn-ghost btn-sm variation-copy">এই কমান্ড কপি করুন</button></div>' +
        '<textarea rows="8" readonly aria-label="' + esc(v.title) + ' কমান্ড"></textarea>';
      card.querySelector('textarea').value = v.command;
      card.querySelector('.variation-copy').addEventListener('click', function () {
        if (state.commandStale) { toast('আগে আবার কমান্ড তৈরি করুন'); return; }
        copyText(v.command, 'ডিজাইন ' + bn(i + 1) + '-এর কমান্ড কপি হয়েছে! ChatGPT-তে ছবিসহ পেস্ট করুন');
      });
      list.appendChild(card);
    });
  }

  function setVariationCount(n, regenerate) {
    state.variationCount = Math.max(1, Math.min(4, n || 1));
    document.querySelectorAll('#variationBtns .variation-btn').forEach(function (b) {
      var on = parseInt(b.getAttribute('data-count'), 10) === state.variationCount;
      b.classList.toggle('active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
    $('commandCopy').textContent = state.variationCount > 1
      ? 'সব ' + bn(state.variationCount) + 'টা কমান্ড একসাথে কপি করুন'
      : 'কমান্ড কপি করুন';
    /* Changing the count after generating re-renders instantly from
       the same input — no need to press generate again. Not counted
       again in stats (same generation, different count view). */
    if (regenerate && state.lastGenerated && !state.commandStale) {
      var style = Styles.byId(state.lastGenerated.styleId);
      var variations = Cmd.buildVariationCommands(style, state.lastGenerated.input, state.variationCount);
      state.lastGenerated.variations = variations;
      $('commandText').value = Cmd.buildCombinedCommand(variations);
      renderVariations(variations);
      $('commandState').textContent = state.variationCount > 1
        ? bn(state.variationCount) + 'টা আলাদা ডিজাইনের কমান্ড রেডি — একটা একটা করে কপি করুন, অথবা সব একসাথে'
        : 'রেডি — কপি করে ChatGPT-তে ছবিসহ পেস্ট করুন';
    }
  }

  function updateCaption() {
    $('captionText').value = Cmd.buildCaption(formInput());
  }

  function generateCommand() {
    var input = formInput();
    if (!input.headline.trim()) { toast('আগে একটা হেডলাইন লিখুন'); $('fHeadline').focus(); return; }
    /* No limit system: unlimited free commands for everyone. */
    var style = currentStyle();
    var variations = Cmd.buildVariationCommands(style, input, state.variationCount);
    var combined = Cmd.buildCombinedCommand(variations);
    state.lastGenerated = { styleId: style.id, input: input, variations: variations };
    $('commandText').value = combined;
    $('commandCopy').disabled = false;
    state.commandStale = false;
    renderVariations(variations);
    $('commandState').textContent = variations.length > 1
      ? bn(variations.length) + 'টা আলাদা ডিজাইনের কমান্ড রেডি — একটা একটা করে কপি করুন, অথবা সব একসাথে'
      : 'রেডি — কপি করে ChatGPT-তে ছবিসহ পেস্ট করুন';
    $('commandHint').textContent = (style.comparison
      ? 'মনে রাখুন: কম্পারিজন কার্ডের জন্য কমান্ডের সাথে দুইটা প্রোডাক্টের ছবি' + (input.hasLogo ? ' আর আপনার লোগো — তিনটাই' : '') + ' অ্যাটাচ করতে হবে। প্রথম ছবিটা বাম/উপরের পাশে, দ্বিতীয় ছবিটা ডান/নিচের পাশে বসবে।'
      : style.book
      ? 'মনে রাখুন: বইয়ের কার্ডের জন্য কমান্ডের সাথে বইয়ের কভারের ছবি' + (input.hasLogo ? ' আর আপনার লোগো — দুটোই' : '') + ' অ্যাটাচ করতে হবে। কভারটা হুবহু আপনার দেওয়া কভারই থাকবে — রঙ বা লেখা বদলাবে না।'
      : input.hasLogo
      ? 'মনে রাখুন: কমান্ডের সাথে প্রোডাক্টের ছবি আর আপনার লোগো — দুটোই অ্যাটাচ করতে হবে। লোগোটা নিচের “লোগো ডাউনলোড করুন” বাটন থেকে নামিয়ে নিন।'
      : 'মনে রাখুন: কমান্ডের সাথে প্রোডাক্টের ছবি অ্যাটাচ করতে হবে। ব্র্যান্ড সেটআপে লোগো দিলে ডিজাইনে আপনার আসল লোগোটাই প্রিমিয়ামভাবে বসবে।') +
      (variations.length > 1
        ? ' প্রতিটা ভ্যারিয়েশন আলাদা করে পেস্ট করলে আলাদা আলাদা ডিজাইন পাবেন; “সব একসাথে” কপি করলে ChatGPT-কে বলা আছে প্রতিটা ডিজাইন আলাদা ছবি হিসেবে বানাতে।'
        : '');

    countCommandsCreated(variations.length);
    state.history.unshift({
      id: 'h-' + Date.now(),
      at: new Date().toISOString(),
      styleId: style.id,
      styleName: style.name,
      brand: input.brand,
      product: input.product,
      headline: input.headline,
      command: combined,
      variations: variations,
      variationCount: variations.length,
      input: input
    });
    state.history = state.history.slice(0, 60);
    store.set('history', state.history);
    renderHistory();
    updateCaption();
    $('command').scrollIntoView({ behavior: 'smooth', block: 'start' });
    toast(variations.length > 1 ? bn(variations.length) + 'টা ডিজাইনের কমান্ড রেডি!' : 'কমান্ড রেডি! এখন কপি করুন');
  }

  /* ---------- fix-it prompts ---------- */
  function renderFix() {
    var grid = $('fixGrid');
    grid.innerHTML = '';
    Cmd.FIX_PROMPTS.forEach(function (fix) {
      var card = document.createElement('article');
      card.className = 'fix-card';
      card.innerHTML = '<h4>' + esc(fix.title) + '</h4><p class="hint">' + esc(fix.hint) + '</p>' +
        '<button type="button" class="btn btn-ghost btn-sm">ঠিক করুন কমান্ড কপি</button>';
      card.querySelector('button').addEventListener('click', function () {
        copyText(fix.text, '“ঠিক করুন” কমান্ড কপি হয়েছে — একই চ্যাটে পেস্ট করুন');
      });
      grid.appendChild(card);
    });
  }

  /* ---------- brands ---------- */
  function brandIsSetUp(brand) {
    return !!brand && (brand.setupDone || (brand.name && brand.name !== 'আমার শপ'));
  }

  function flash(el) {
    if (!el) return;
    el.classList.remove('flash');
    void el.offsetWidth; /* restart animation */
    el.classList.add('flash');
    setTimeout(function () { el.classList.remove('flash'); }, 3400);
  }

  /* Write-form brand field: saved brand name shown plainly, one clear
     setup button; the switch dropdown only appears with 2+ brands. */
  function renderBrandSelect() {
    var sel = $('brandSelect');
    sel.innerHTML = '';
    state.brands.forEach(function (b) {
      var o = document.createElement('option');
      o.value = b.id; o.textContent = b.name;
      if (b.id === state.activeBrandId) o.selected = true;
      sel.appendChild(o);
    });
    var brand = activeBrand();
    var setUp = brandIsSetUp(brand);
    var logoImg = $('brandCurrentLogo');
    if (brand && brand.logo) { logoImg.src = brand.logo; logoImg.hidden = false; }
    else { logoImg.removeAttribute('src'); logoImg.hidden = true; }
    renderLogoDownload();
    var nameEl = $('brandCurrentName');
    nameEl.textContent = setUp ? brand.name : 'এখনো ব্র্যান্ড সেটআপ করা হয়নি';
    nameEl.classList.toggle('not-set', !setUp);
    $('brandSetupBtn').textContent = setUp ? 'ব্র্যান্ড বদলান' : 'আপনার ব্র্যান্ডের নাম দিন';
    $('brandFieldHint').textContent = setUp
      ? (brand.logo
          ? 'আপনার লোগো আর ব্র্যান্ডের তথ্য সেভ করা আছে — ডিজাইনে লোগোটা হুবহু, প্রিমিয়ামভাবে বসবে।'
          : 'ব্র্যান্ডের নাম সেভ করা আছে। লোগো যোগ করলে ডিজাইনে আপনার আসল লোগোটাই প্রিমিয়ামভাবে বসবে।')
      : 'ব্র্যান্ডের লোগো, নাম আর প্রয়োজনীয় তথ্য একবার দিয়ে রাখুন — ভালো আউটপুটের জন্য এগুলোই ডিজাইনে সুন্দরভাবে বসে যাবে। একবার সেটআপ করলেই সেভ হয়ে থাকবে।';
    $('brandSwitchWrap').hidden = state.brands.length < 2;
  }

  /* From the write form: scroll down to brand setup, highlight it,
     focus the name field. Save returns to the write form. */
  function goToBrandSetup() {
    state.returnToWrite = true;
    openBrandForm(activeBrand(), true);
  }

  /* Step 3: let the customer download the saved logo to attach it
     in ChatGPT/Gemini alongside the product photo. */
  function renderLogoDownload() {
    var brand = activeBrand();
    var btn = $('logoDownloadBtn');
    var hint = $('attachLogoHint');
    if (!btn || !hint) return;
    var isCompare = !!(currentStyle() && currentStyle().comparison);
    var isBook = !!(currentStyle() && currentStyle().book);
    if (brand && brand.logo) {
      btn.hidden = false;
      hint.textContent = isCompare
        ? 'কম্পারিজন কার্ড: ChatGPT/Gemini-তে দুইটা প্রোডাক্টের ছবি আর এই লোগো — তিনটাই অ্যাটাচ করুন। ডিজাইনে হুবহু এই লোগোটাই প্রিমিয়ামভাবে বসবে।'
        : isBook
        ? 'বইয়ের কার্ড: ChatGPT/Gemini-তে বইয়ের কভারের ছবি আর এই লোগো — দুটোই অ্যাটাচ করুন। কভার আর লোগো দুটোই হুবহু বসবে।'
        : 'আপনার লোগো সেভ করা আছে: ChatGPT/Gemini-তে প্রোডাক্টের ছবির পাশাপাশি এই লোগোটাও অ্যাটাচ করুন — ডিজাইনে হুবহু এই লোগোটাই প্রিমিয়ামভাবে বসবে।';
    } else {
      btn.hidden = true;
      hint.textContent = isCompare
        ? 'কম্পারিজন কার্ড: ChatGPT/Gemini-তে দুইটা প্রোডাক্টের ছবি অ্যাটাচ করুন — প্রথমটা বাম/উপরের পাশে, দ্বিতীয়টা ডান/নিচের পাশে বসবে।'
        : isBook
        ? 'বইয়ের কার্ড: ChatGPT/Gemini-তে বইয়ের কভারের ছবি অ্যাটাচ করুন — কভারটা হুবহু আপনার দেওয়া কভারই থাকবে, রঙ বা লেখা বদলাবে না।'
        : 'টিপস: ব্র্যান্ড সেটআপে লোগো সেভ করে রাখলে এখান থেকে ডাউনলোড করে প্রোডাক্টের ছবির সাথে অ্যাটাচ করতে পারবেন, আর ডিজাইনে আপনার আসল লোগোটাই বসবে।';
    }
  }
  function downloadLogo() {
    var brand = activeBrand();
    if (!brand || !brand.logo) { toast('আগে ব্র্যান্ড সেটআপে লোগো দিন'); return; }
    var m = /^data:image\/(\w+)/.exec(brand.logo);
    var ext = m ? (m[1] === 'jpeg' ? 'jpg' : m[1]) : 'png';
    var a = document.createElement('a');
    a.href = brand.logo;
    a.download = 'brand-logo.' + ext;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    toast('লোগো ডাউনলোড হচ্ছে — ChatGPT-তে প্রোডাক্টের ছবির সাথে অ্যাটাচ করুন');
  }

  function renderBrands() {
    renderBrandSelect();
    var grid = $('brandGrid');
    grid.innerHTML = '';
    state.brands.forEach(function (b) {
      var card = document.createElement('article');
      card.className = 'brand-card' + (b.id === state.activeBrandId ? ' active' : '');
      card.innerHTML =
        (b.logo ? '<img class="brand-logo" src="' + b.logo + '" alt="">' :
          '<span class="brand-dot" style="background:linear-gradient(135deg,' + esc(b.color1) + ',' + esc(b.color2) + ')"></span>') +
        '<div class="brand-info"><strong>' + esc(b.name) + '</strong>' +
        (b.tagline ? '<span>' + esc(b.tagline) + '</span>' : '') +
        (b.phone || b.web ? '<span class="hint">' + esc([b.phone, b.web].filter(Boolean).join(' · ')) + '</span>' : '') +
        '</div>' +
        '<div class="brand-actions">' +
          (b.id === state.activeBrandId ? '<span class="chip chip-on">ব্যবহার হচ্ছে</span>' :
            '<button type="button" class="btn btn-ghost btn-sm" data-act="use">ব্যবহার করুন</button>') +
          '<button type="button" class="btn btn-ghost btn-sm" data-act="edit">বদলান</button>' +
          (state.brands.length > 1 ? '<button type="button" class="btn btn-ghost btn-sm" data-act="del">মুছুন</button>' : '') +
        '</div>';
      card.querySelectorAll('button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var act = btn.getAttribute('data-act');
          if (act === 'use') {
            state.activeBrandId = b.id; persistBrands(); renderBrands(); markStale(); updateCaption();
            toast('ব্র্যান্ড বদলে গেছে: ' + b.name);
          } else if (act === 'edit') {
            state.returnToWrite = false;
            openBrandForm(b, true);
          } else if (act === 'del') {
            state.brands = state.brands.filter(function (x) { return x.id !== b.id; });
            if (state.activeBrandId === b.id) state.activeBrandId = state.brands[0].id;
            persistBrands(); renderBrands(); markStale(); updateCaption();
          }
        });
      });
      grid.appendChild(card);
    });
  }

  var pendingLogo = '';
  function openBrandForm(brand, highlight) {
    $('brandForm').hidden = false;
    $('brandFormTitle').textContent = !brand ? 'নতুন ব্র্যান্ড'
      : brandIsSetUp(brand) ? 'ব্র্যান্ড বদলান' : 'আপনার ব্র্যান্ডের নাম দিন';
    $('bId').value = brand ? brand.id : '';
    /* placeholder brand: leave the name empty so the user types their own */
    $('bName').value = brand && brandIsSetUp(brand) ? brand.name : '';
    $('bTagline').value = brand ? brand.tagline : '';
    $('bPhone').value = brand ? brand.phone : '';
    $('bWeb').value = brand ? brand.web : '';
    $('bColor1').value = brand ? brand.color1 : '#0e7a5f';
    $('bColor2').value = brand ? brand.color2 : '#f5b301';
    pendingLogo = brand ? (brand.logo || '') : '';
    $('bLogo').value = '';
    renderLogoPreview();
    $('brandForm').scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (highlight) flash($('brandForm'));
    setTimeout(function () {
      $('bName').focus({ preventScroll: true });
      $('bName').select();
    }, 650);
  }

  function renderLogoPreview() {
    var img = $('bLogoPreview'), empty = $('bLogoEmpty');
    if (pendingLogo) { img.src = pendingLogo; img.hidden = false; empty.hidden = true; }
    else { img.removeAttribute('src'); img.hidden = true; empty.hidden = false; }
    $('bLogoRemove').hidden = !pendingLogo;
    $('bLogoPickBtn').textContent = pendingLogo ? 'লোগো বদলান' : 'লোগো আপলোড করুন';
  }

  /* Downscale the logo to max 512px before saving (localStorage quota),
     keeping transparency. Falls back to the raw file if canvas fails. */
  function processLogoFile(file, done) {
    var reader = new FileReader();
    reader.onerror = function () { done(''); };
    reader.onload = function () {
      var raw = String(reader.result || '');
      var img = new Image();
      img.onerror = function () { done(raw); };
      img.onload = function () {
        try {
          var max = 512;
          var scale = Math.min(1, max / Math.max(img.width, img.height));
          var w = Math.max(1, Math.round(img.width * scale));
          var h = Math.max(1, Math.round(img.height * scale));
          var canvas = document.createElement('canvas');
          canvas.width = w; canvas.height = h;
          canvas.getContext('2d').drawImage(img, 0, 0, w, h);
          var out = canvas.toDataURL('image/png');
          if (out.length > 600000) out = canvas.toDataURL('image/webp', 0.9);
          done(out);
        } catch (e) { done(raw); }
      };
      img.src = raw;
    };
    reader.readAsDataURL(file);
  }

  /* ---------- history ---------- */
  function renderHistory() {
    var list = $('historyList');
    list.innerHTML = '';
    $('historyEmpty').hidden = state.history.length > 0;
    state.history.forEach(function (h) {
      var row = document.createElement('article');
      row.className = 'history-row';
      var when = '';
      try { when = new Date(h.at).toLocaleDateString('bn-BD'); } catch (e) {}
      row.innerHTML =
        '<div class="history-info"><strong>' + esc(h.headline || h.styleName) + '</strong>' +
        '<span class="hint">' + esc(h.styleName) + (h.brand ? ' · ' + esc(h.brand) : '') + (when ? ' · ' + esc(when) : '') + '</span></div>' +
        '<div class="brand-actions">' +
          '<button type="button" class="btn btn-ghost btn-sm" data-act="copy">কমান্ড কপি</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-act="open">আবার খুলুন</button>' +
          '<button type="button" class="btn btn-ghost btn-sm" data-act="del">মুছুন</button>' +
        '</div>';
      row.querySelectorAll('button').forEach(function (btn) {
        btn.addEventListener('click', function () {
          var act = btn.getAttribute('data-act');
          if (act === 'copy') copyText(h.command, 'কমান্ড কপি হয়েছে!');
          else if (act === 'del') {
            state.history = state.history.filter(function (x) { return x.id !== h.id; });
            store.set('history', state.history); renderHistory();
          } else if (act === 'open') {
            var inp = h.input || {};
            $('fProduct').value = inp.product || '';
            $('fHeadline').value = inp.headline || '';
            $('fSub').value = inp.sub || '';
            $('fPriceOn').checked = !!inp.priceOn;
            $('priceFields').hidden = !inp.priceOn;
            $('fPrice').value = inp.price || '';
            $('fOldPrice').value = inp.oldPrice || '';
            $('fExtra').value = inp.extra || '';
            selectStyle(h.styleId, false);
            if (inp.leftLabel) $('fLeftLabel').value = inp.leftLabel;
            if (inp.rightLabel) $('fRightLabel').value = inp.rightLabel;
            $('fProduct2').value = inp.product2 || '';
            $('fBookTitle').value = inp.bookTitle || '';
            $('fAuthor').value = inp.author || '';
            updateHeadlineCount();
            var restored = (h.variations && h.variations.length)
              ? h.variations
              : [{ index: 0, title: 'ভ্যারিয়েশন 1 · মূল লেআউট', command: h.command }];
            state.lastGenerated = { styleId: h.styleId, input: inp, variations: restored };
            setVariationCount(restored.length, false);
            $('commandText').value = h.command;
            renderVariations(restored);
            $('commandCopy').disabled = false;
            state.commandStale = false;
            $('commandState').textContent = 'হিস্ট্রি থেকে খোলা হয়েছে — কপি করতে পারবেন';
            updateCaption();
            $('write').scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        });
      });
      list.appendChild(row);
    });
  }

  /* ---------- bonus template tool ---------- */
  var bonusImg = null;
  function renderBonus() {
    if (!window.DSTemplates || !window.DSRender) return;
    var tpl = window.DSTemplates.byId($('bonusTemplate').value);
    var brand = activeBrand();
    window.DSRender.drawDesign($('bonusCanvas'), tpl, {
      product: $('bonusProduct').value,
      headline: $('bonusHeadline').value || tpl.name,
      sub: '', price: '', oldPrice: '', points: []
    }, brand || {}, { productImg: bonusImg });
  }
  function initBonus() {
    if (!window.DSTemplates) return;
    var sel = $('bonusTemplate');
    window.DSTemplates.TEMPLATES.forEach(function (t) {
      var o = document.createElement('option');
      o.value = t.id; o.textContent = t.name + ' · ' + t.category;
      sel.appendChild(o);
    });
    ['bonusTemplate', 'bonusProduct', 'bonusHeadline'].forEach(function (id) {
      $(id).addEventListener('input', renderBonus);
      $(id).addEventListener('change', renderBonus);
    });
    $('bonusProductInput').addEventListener('change', function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        bonusImg = img;
        $('bonusUploadLabel').textContent = 'ছবি দেওয়া হয়েছে: ' + file.name;
        renderBonus();
      };
      img.src = url;
    });
    $('bonusDownload').addEventListener('click', function () {
      renderBonus();
      var a = document.createElement('a');
      a.download = 'halal-design-studio-template.png';
      a.href = $('bonusCanvas').toDataURL('image/png');
      a.click();
      toast('PNG ডাউনলোড হচ্ছে');
    });
    renderBonus();
  }

  /* ---------- before/after comparison slider ---------- */
  function initCompare() {
    var box = $('compareSlider'), range = $('compareRange');
    if (!box || !range) return;
    function setPos(pct) {
      pct = Math.max(0, Math.min(100, pct));
      box.style.setProperty('--pos', pct + '%');
      range.value = pct;
      box.classList.toggle('at-start', pct <= 2);
      box.classList.toggle('at-end', pct >= 98);
    }
    function posFromEvent(ev) {
      var r = box.getBoundingClientRect();
      return r.width ? ((ev.clientX - r.left) / r.width) * 100 : 50;
    }
    var dragging = false;
    box.addEventListener('pointerdown', function (ev) {
      dragging = true;
      if (box.setPointerCapture) { try { box.setPointerCapture(ev.pointerId); } catch (e) {} }
      setPos(posFromEvent(ev));
      ev.preventDefault();
    });
    box.addEventListener('pointermove', function (ev) { if (dragging) setPos(posFromEvent(ev)); });
    ['pointerup', 'pointercancel'].forEach(function (t) {
      box.addEventListener(t, function () { dragging = false; });
    });
    range.addEventListener('input', function () { setPos(parseFloat(range.value)); });
    setPos(50);
  }

  /* ---------- wire up ---------- */
  function init() {
    initCompare();
    renderCategories();
    renderStyles();
    selectStyle(state.styleId, false);
    renderBrands();
    renderHistory();
    renderFix();
    initCounter();
    setVariationCount(1, false);
    updateCaption();
    initBonus();

    $('styleSearch').addEventListener('input', function (ev) { state.query = ev.target.value; renderStyles(true); });
    $('favToggle').addEventListener('click', function () {
      state.favOnly = !state.favOnly;
      $('favToggle').setAttribute('aria-pressed', state.favOnly ? 'true' : 'false');
      $('favToggle').classList.toggle('on', state.favOnly);
      renderStyles(true);
    });

    ['fProduct', 'fProduct2', 'fLeftLabel', 'fRightLabel', 'fBookTitle', 'fAuthor', 'fHeadline', 'fSub', 'fPrice', 'fOldPrice', 'fExtra'].forEach(function (id) {
      $(id).addEventListener('input', function () { markStale(); updateCaption(); });
    });
    /* product name drives headline/sub suggestions + placeholders live */
    $('fProduct').addEventListener('input', renderChips);
    $('fHeadline').addEventListener('input', updateHeadlineCount);
    updateHeadlineCount();
    /* halal checkbox is disabled + always checked in the HTML; no listener, no off switch */
    $('logoDownloadBtn').addEventListener('click', downloadLogo);
    $('fPriceOn').addEventListener('change', function () {
      $('priceFields').hidden = !$('fPriceOn').checked;
      markStale(); updateCaption();
    });
    $('brandSelect').addEventListener('change', function (ev) {
      state.activeBrandId = ev.target.value;
      persistBrands(); renderBrands(); markStale(); updateCaption(); renderBonus();
    });

    $('generateBtn').addEventListener('click', generateCommand);
    document.querySelectorAll('#variationBtns .variation-btn').forEach(function (b) {
      b.addEventListener('click', function () {
        setVariationCount(parseInt(b.getAttribute('data-count'), 10), true);
      });
    });
    $('commandCopy').addEventListener('click', function () {
      if (state.commandStale || !$('commandText').value) { toast('আগে কমান্ড তৈরি করুন'); return; }
      copyText($('commandText').value, 'কমান্ড কপি হয়েছে! ChatGPT-তে ছবিসহ পেস্ট করুন');
    });
    $('captionCopy').addEventListener('click', function () {
      copyText($('captionText').value, 'ক্যাপশন কপি হয়েছে!');
    });

    $('brandSetupBtn').addEventListener('click', goToBrandSetup);
    $('brandAddBtn').addEventListener('click', function () {
      state.returnToWrite = false;
      openBrandForm(null, true);
    });
    $('brandFormCancel').addEventListener('click', function () {
      $('brandForm').hidden = true;
      if (state.returnToWrite) {
        state.returnToWrite = false;
        $('write').scrollIntoView({ behavior: 'smooth', block: 'start' });
        flash($('brandCurrent'));
      }
    });
    $('bLogo').addEventListener('change', function (ev) {
      var file = ev.target.files && ev.target.files[0];
      if (!file) return;
      processLogoFile(file, function (dataUrl) {
        if (!dataUrl) { toast('লোগোটা পড়া যায়নি — অন্য ছবি দিয়ে চেষ্টা করুন'); return; }
        pendingLogo = dataUrl;
        renderLogoPreview();
        toast('লোগো দেওয়া হয়েছে — সেভ করলেই প্রতিটা ডিজাইনে বসবে');
      });
    });
    $('bLogoRemove').addEventListener('click', function () {
      pendingLogo = '';
      $('bLogo').value = '';
      renderLogoPreview();
    });
    $('brandForm').addEventListener('submit', function (ev) {
      ev.preventDefault();
      var id = $('bId').value;
      var data = {
        id: id || 'brand-' + Date.now(),
        name: $('bName').value.trim() || 'আমার শপ',
        tagline: $('bTagline').value.trim(),
        phone: $('bPhone').value.trim(),
        web: $('bWeb').value.trim(),
        color1: $('bColor1').value,
        color2: $('bColor2').value,
        logo: pendingLogo,
        setupDone: true
      };
      if (id) {
        state.brands = state.brands.map(function (b) { return b.id === id ? data : b; });
      } else {
        state.brands.push(data);
      }
      /* saved brand becomes the one used in the write form */
      state.activeBrandId = data.id;
      if (!persistBrands() && data.logo) {
        /* storage full (logo too big): keep the brand, drop only the logo */
        data.logo = '';
        persistBrands();
        toast('জায়গা কম থাকায় লোগোটা সেভ হয়নি — ছোট সাইজের লোগো দিয়ে আবার চেষ্টা করুন');
      }
      $('brandForm').hidden = true;
      renderBrands(); markStale(); updateCaption(); renderBonus();
      if (state.returnToWrite) {
        state.returnToWrite = false;
        $('write').scrollIntoView({ behavior: 'smooth', block: 'start' });
        flash($('brandCurrent'));
        toast('ব্র্যান্ড সেভ হয়েছে: ' + data.name + ' — এখন প্রোডাক্টের নাম আর হেডলাইন লিখুন');
        setTimeout(function () {
          var next = $('fProduct').value.trim() ? $('fHeadline') : $('fProduct');
          next.focus({ preventScroll: true });
        }, 650);
      } else {
        toast('ব্র্যান্ড সেভ হয়েছে: ' + data.name);
      }
    });

  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();

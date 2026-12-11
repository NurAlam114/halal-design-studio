/* Halal Design Studio (হালাল ডিজাইন স্টুডিও) — original template catalogue.
   Every template is defined by layout + palette + pattern and rendered
   programmatically on Canvas (see render.js). No external artwork. */
(function (global) {
  'use strict';

  var CATEGORIES = [
    'সব',
    'খাবার ও অর্গানিক',
    'গ্যাজেট',
    'কিচেন ও হোম',
    'ফ্যাশন',
    'স্কিনকেয়ার ও বিউটি',
    'ট্রাভেল',
    'জুয়েলারি',
    'সার্ভিস'
  ];

  /* palette: bg, bg2 (gradient end), accent, ink (main text), sub (secondary text), card */
  var PALETTES = {
    forest:  { bg:'#0c3b2e', bg2:'#116149', accent:'#f5b301', ink:'#ffffff', sub:'#cfe8dc', card:'rgba(255,255,255,0.10)' },
    cream:   { bg:'#faf3e3', bg2:'#f3e2bd', accent:'#b3541e', ink:'#3d2b12', sub:'#7a5c33', card:'rgba(255,255,255,0.65)' },
    honey:   { bg:'#fff6df', bg2:'#ffe3a1', accent:'#d97706', ink:'#4a2f04', sub:'#8a6224', card:'rgba(255,255,255,0.7)' },
    berry:   { bg:'#4a1030', bg2:'#7c1d4e', accent:'#ffb3c8', ink:'#ffffff', sub:'#f3c9da', card:'rgba(255,255,255,0.10)' },
    midnight:{ bg:'#101623', bg2:'#1d2b4a', accent:'#38bdf8', ink:'#ffffff', sub:'#b9c8e4', card:'rgba(255,255,255,0.08)' },
    slate:   { bg:'#1c2321', bg2:'#2e3a36', accent:'#7ee0b8', ink:'#ffffff', sub:'#c2d4cb', card:'rgba(255,255,255,0.08)' },
    coral:   { bg:'#fff1ec', bg2:'#ffd9cc', accent:'#e64c2e', ink:'#4a1f12', sub:'#8a5540', card:'rgba(255,255,255,0.7)' },
    sky:     { bg:'#e8f4ff', bg2:'#c4e2ff', accent:'#0b6bcb', ink:'#0d2c4a', sub:'#41648a', card:'rgba(255,255,255,0.7)' },
    mint:    { bg:'#e9f7ef', bg2:'#c8ecd8', accent:'#0e7a5f', ink:'#0d3327', sub:'#41705e', card:'rgba(255,255,255,0.7)' },
    rose:    { bg:'#fdf0f3', bg2:'#f9d7e0', accent:'#c2185b', ink:'#4a1226', sub:'#8a4a61', card:'rgba(255,255,255,0.7)' },
    lavender:{ bg:'#f1edfd', bg2:'#ddd2fb', accent:'#6d4fc2', ink:'#2c1e57', sub:'#5f5291', card:'rgba(255,255,255,0.7)' },
    sand:    { bg:'#f6efe4', bg2:'#e8d9bf', accent:'#8a6d2f', ink:'#3a2f16', sub:'#75653f', card:'rgba(255,255,255,0.65)' },
    teal:    { bg:'#07332f', bg2:'#0d5a52', accent:'#ffd166', ink:'#ffffff', sub:'#bfe3dd', card:'rgba(255,255,255,0.10)' },
    maroon:  { bg:'#3d0c14', bg2:'#6b1420', accent:'#f2c14e', ink:'#ffffff', sub:'#ecc9cd', card:'rgba(255,255,255,0.10)' },
    ocean:   { bg:'#06304d', bg2:'#0b5e8a', accent:'#ffd166', ink:'#ffffff', sub:'#bcdcf0', card:'rgba(255,255,255,0.10)' },
    charcoal:{ bg:'#232323', bg2:'#3a3a3a', accent:'#f5b301', ink:'#ffffff', sub:'#d8d8d8', card:'rgba(255,255,255,0.08)' },
    ivory:   { bg:'#fdfbf6', bg2:'#f2ead8', accent:'#a67c2e', ink:'#33302a', sub:'#6f6a5c', card:'rgba(255,255,255,0.8)' },
    plum:    { bg:'#2c1440', bg2:'#4a2470', accent:'#f0abfc', ink:'#ffffff', sub:'#dcc7f2', card:'rgba(255,255,255,0.10)' }
  };

  /* [name, category, layout, pattern, palette, keywords] */
  var RAW = [
    // খাবার ও অর্গানিক (6)
    ['সবুজ বাজার প্রিমিয়াম', 'খাবার ও অর্গানিক', 'bottom', 'circles', 'forest', 'মধু তেল ঘি অর্গানিক খাবার honey oil'],
    ['মধুর সোনালি ছোঁয়া', 'খাবার ও অর্গানিক', 'arch', 'dots', 'honey', 'মধু honey মিষ্টি'],
    ['গ্রামের খাঁটি স্বাদ', 'খাবার ও অর্গানিক', 'side', 'waves', 'cream', 'চাল ডাল মসলা খাবার গ্রাম'],
    ['মসলা বাজারের রঙ', 'খাবার ও অর্গানিক', 'split', 'rays', 'coral', 'মসলা ঝাল রান্না spice'],
    ['চায়ের আড্ডা', 'খাবার ও অর্গানিক', 'top', 'dots', 'sand', 'চা কফি tea coffee'],
    ['ফলের ঝুড়ি ফ্রেশ', 'খাবার ও অর্গানিক', 'minimal', 'circles', 'mint', 'ফল আম লিচু fruit fresh'],

    // গ্যাজেট (6)
    ['টেক নিওন নাইট', 'গ্যাজেট', 'bottom', 'grid', 'midnight', 'গ্যাজেট ফোন gadget phone tech'],
    ['স্মার্ট লাইফ স্টাইল', 'গ্যাজেট', 'side', 'circles', 'slate', 'স্মার্ট ওয়াচ ইয়ারবাড smart watch'],
    ['পাওয়ার আপ অফার', 'গ্যাজেট', 'split', 'rays', 'charcoal', 'চার্জার পাওয়ারব্যাংক charger power'],
    ['মিনিমাল টেক কার্ড', 'গ্যাজেট', 'minimal', 'none', 'ivory', 'গ্যাজেট মিনিমাল gadget minimal'],
    ['গেমিং জোন', 'গ্যাজেট', 'arch', 'grid', 'plum', 'গেমিং হেডফোন gaming headphone'],
    ['সাউন্ড ওয়েভ প্রো', 'গ্যাজেট', 'top', 'waves', 'midnight', 'স্পিকার সাউন্ড speaker sound'],

    // কিচেন ও হোম (5)
    ['উষ্ণ রান্নাঘর', 'কিচেন ও হোম', 'bottom', 'dots', 'coral', 'কিচেন রান্না kitchen kettle'],
    ['ঘর সাজানো সহজে', 'কিচেন ও হোম', 'side', 'circles', 'cream', 'ঘর হোম ডেকর home decor'],
    ['স্মার্ট কিচেন হেল্পার', 'কিচেন ও হোম', 'arch', 'grid', 'teal', 'ব্লেন্ডার কুকার blender cooker'],
    ['পরিষ্কার ঘর, শান্ত মন', 'কিচেন ও হোম', 'minimal', 'waves', 'sky', 'ক্লিনার ঘর cleaner home'],
    ['আলোর উৎসব', 'কিচেন ও হোম', 'top', 'rays', 'maroon', 'লাইট বাতি ল্যাম্প light lamp'],

    // ফ্যাশন (5)
    ['ঈদ কালেকশন রয়্যাল', 'ফ্যাশন', 'arch', 'dots', 'maroon', 'ঈদ পাঞ্জাবি শাড়ি eid fashion'],
    ['গ্রীষ্মের হালকা পোশাক', 'ফ্যাশন', 'side', 'waves', 'sky', 'পোশাক টি-শার্ট fashion summer'],
    ['বুটিক এলিগ্যান্স', 'ফ্যাশন', 'minimal', 'none', 'ivory', 'বুটিক শাড়ি থ্রিপিস boutique'],
    ['স্ট্রিট স্টাইল ড্রপ', 'ফ্যাশন', 'split', 'grid', 'charcoal', 'জুতা স্নিকার shoes street'],
    ['রঙিন উৎসব লুক', 'ফ্যাশন', 'bottom', 'circles', 'berry', 'উৎসব রঙিন পোশাক festival'],

    // স্কিনকেয়ার ও বিউটি (5)
    ['গ্লো স্কিন রুটিন', 'স্কিনকেয়ার ও বিউটি', 'arch', 'circles', 'rose', 'স্কিনকেয়ার সিরাম skincare serum glow'],
    ['প্রাকৃতিক যত্ন', 'স্কিনকেয়ার ও বিউটি', 'side', 'waves', 'mint', 'অর্গানিক তেল যত্ন natural care'],
    ['ল্যাভেন্ডার কাম', 'স্কিনকেয়ার ও বিউটি', 'minimal', 'dots', 'lavender', 'ক্রিম লোশন cream lotion'],
    ['চুলের যত্ন প্রো', 'স্কিনকেয়ার ও বিউটি', 'bottom', 'waves', 'plum', 'চুল তেল শ্যাম্পু hair oil'],
    ['মেকআপ ম্যাজিক', 'স্কিনকেয়ার ও বিউটি', 'split', 'dots', 'berry', 'মেকআপ লিপস্টিক makeup lipstick'],

    // ট্রাভেল (4)
    ['সমুদ্র সৈকত প্যাকেজ', 'ট্রাভেল', 'bottom', 'waves', 'ocean', 'কক্সবাজার সমুদ্র ট্যুর cox travel beach'],
    ['পাহাড়ি মেঘের দেশ', 'ট্রাভেল', 'arch', 'circles', 'sky', 'সাজেক বান্দরবান পাহাড় hill tour'],
    ['উমরাহ যাত্রা প্যাকেজ', 'ট্রাভেল', 'minimal', 'dots', 'teal', 'উমরাহ হজ umrah hajj'],
    ['শহর ছেড়ে একদিন', 'ট্রাভেল', 'side', 'rays', 'sand', 'ডে ট্যুর রিসোর্ট day tour resort'],

    // জুয়েলারি (3)
    ['সোনার ঝলক', 'জুয়েলারি', 'arch', 'dots', 'charcoal', 'সোনা গহনা gold jewellery'],
    ['রুপার কারুকাজ', 'জুয়েলারি', 'minimal', 'none', 'ivory', 'রুপা গহনা silver jewellery'],
    ['বিয়ের সাজ স্পেশাল', 'জুয়েলারি', 'bottom', 'circles', 'maroon', 'বিয়ে গহনা wedding jewellery'],

    // সার্ভিস (2)
    ['পেশাদার সার্ভিস কার্ড', 'সার্ভিস', 'side', 'grid', 'midnight', 'সার্ভিস মেরামত service repair'],
    ['কোর্স ভর্তি চলছে', 'সার্ভিস', 'bottom', 'rays', 'forest', 'কোর্স শিক্ষা ভর্তি course admission']
  ];

  var TEMPLATES = RAW.map(function (r, i) {
    return {
      id: 'tpl-' + (i + 1),
      name: r[0],
      category: r[1],
      layout: r[2],
      pattern: r[3],
      palette: PALETTES[r[4]],
      paletteName: r[4],
      keywords: r[5]
    };
  });

  function byId(id) {
    for (var i = 0; i < TEMPLATES.length; i++) if (TEMPLATES[i].id === id) return TEMPLATES[i];
    return TEMPLATES[0];
  }

  function search(query, category, favIds, favOnly) {
    var q = (query || '').trim().toLowerCase();
    return TEMPLATES.filter(function (t) {
      if (category && category !== 'সব' && t.category !== category) return false;
      if (favOnly && favIds.indexOf(t.id) === -1) return false;
      if (!q) return true;
      var hay = (t.name + ' ' + t.category + ' ' + t.keywords).toLowerCase();
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
    });
  }

  var api = { CATEGORIES: CATEGORIES, PALETTES: PALETTES, TEMPLATES: TEMPLATES, byId: byId, search: search };
  global.DSTemplates = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

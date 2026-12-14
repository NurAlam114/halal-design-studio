/* Halal Design Studio (হালাল ডিজাইন স্টুডিও) — original prompt-style catalogue.
   Each style is a prompt recipe (scene, movement element, props, colour
   mood, composition) in the approved premium-simple direction: huge
   product hero, one dynamic element, bright clean background, lots of
   whitespace, only brand + one headline + one sub-line.
   All names, scenes and copy are original. */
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
    'কম্পারিজন',
    'বই মার্কেটিং',
    'সার্ভিস ও অন্যান্য'
  ];

  /* bright premium palettes: [gradientFrom, gradientTo, ink, accent] */
  var PALETTES = [
    ['#fdf6e9', '#f7e3ba', '#4a2f04', '#d97706'], /* honey cream */
    ['#eef7f0', '#d3ecdc', '#0d3327', '#0e7a5f'], /* fresh mint */
    ['#fdf1ec', '#fbd9c8', '#4a1f12', '#e64c2e'], /* soft coral */
    ['#eaf3fd', '#c9e0f7', '#0d2c4a', '#0b6bcb'], /* airy sky */
    ['#fdf0f3', '#f8d3de', '#4a1226', '#c2185b'], /* rose milk */
    ['#f3effc', '#ded2f8', '#2c1e57', '#6d4fc2'], /* lavender calm */
    ['#fbf7ee', '#eee0c4', '#3a2f16', '#a67c2e'], /* ivory gold */
    ['#e9f6f5', '#c4e8e2', '#07332f', '#0d7a6f'], /* aqua teal */
    ['#f6f1e7', '#e6d7bd', '#33302a', '#8a6d2f'], /* warm sand */
    ['#eef4fb', '#d6e6f5', '#12314f', '#2563eb'], /* clean blue */
    ['#fdf3e3', '#f9dfae', '#5b3410', '#ea8600'], /* marigold */
    ['#f2f7ea', '#dcecc4', '#2c4212', '#5b8c1e'], /* leaf green */
    ['#F7F1E3', '#EFE3CC', '#1E4A38', '#A62B1F']  /* warm ivory / pine / brick (language-book series) */
  ];

  /* [name, scene, movement, props, mood, composition, headline, keywords, palette, priceSuggested?] */
  var RAW = {
    'খাবার ও অর্গানিক': [
      ['সোনালি ফোঁটার সকাল', 'sunlit minimal breakfast table with a soft cream backdrop and gentle window light', 'one slow golden droplet falling above the product with a glossy splash ring beneath it', 'a small honey dipper and a few fresh flower petals, softly blurred', 'warm golden, calm and luxurious', 'right', 'প্রতিটি ফোঁটায় প্রকৃতির খাঁটি স্বাদ!', 'মধু honey ঘি মিষ্টি', 0],
      ['ঘানির তেলের সবুজ ছোঁয়া', 'bright airy studio scene with a pale green gradient and soft daylight', 'fresh green leaves gently swirling in the air around the product', 'scattered whole spices and a small wooden bowl, out of focus', 'fresh, natural and clean', 'right', 'ঘানির খাঁটি তেলে রান্নার আসল স্বাদ!', 'তেল অর্গানিক organic সরিষা', 1],
      ['ধোঁয়া ওঠা ভাতের গন্ধ', 'warm homely kitchen counter, cream tones, morning light through a window', 'a soft curl of steam rising gracefully behind the product', 'a small brass bowl of rice and green chillies, softly blurred', 'homely, warm and nostalgic', 'left', 'ঘরের খাবারের সেই চেনা স্বাদ!', 'চাল ভাত rice খাবার', 8],
      ['মসলার রঙিন ঝড়', 'clean warm backdrop with a soft spotlight on the product', 'a fine swirl of colourful spice powder floating in the air like a gentle wave', 'small piles of whole spices at the base, softly blurred', 'rich, aromatic and vibrant yet minimal', 'right', 'এক চিমটিতেই রান্নায় জাদু!', 'মসলা spice ঝাল রান্না', 10],
      ['চায়ের কাপে বিকেল', 'calm tea-time scene on a light wooden surface with soft golden-hour light', 'delicate steam curling up in an elegant S-shape', 'a glass cup of tea and a few tea leaves beside the product', 'calm, cosy and premium', 'left', 'বিকেলের আড্ডা জমুক এক কাপ চায়ে!', 'চা tea কফি coffee', 6],
      ['ফলের বাগানের সতেজতা', 'bright orchard-inspired backdrop, pale green and cream, soft bokeh', 'fine water droplets sparkling in the air around the product', 'fresh fruit slices and green leaves at the base', 'fresh, juicy and bright', 'right', 'বাগান থেকে সরাসরি আপনার টেবিলে!', 'ফল আম লিচু fruit juice জুস', 11],
      ['খেজুর গুড়ের মিষ্টি', 'warm rustic surface with a soft amber gradient backdrop', 'a glossy ribbon of liquid sweetness pouring in a thin stream', 'a few dates and a clay pot, softly blurred', 'warm, traditional and rich', 'center', 'শীতের সকালের খাঁটি মিষ্টি!', 'গুড় খেজুর gur date মিষ্টি', 0],
      ['বাদামের প্রিমিয়াম বাটি', 'minimal beige studio scene with a soft shadow and lots of empty space', 'a few nuts frozen mid-air falling gently around the product', 'a small ceramic bowl and scattered nuts at the base', 'premium, healthy and minimal', 'right', 'প্রতিদিনের শক্তি, প্রাকৃতিক উপায়ে!', 'বাদাম nuts কাজু পেস্তা dry fruits', 8],
      ['দুধের সাদা ঢেউ', 'pure white and cream studio scene, very bright and clean', 'a silky white milk splash arcing gracefully behind the product', 'a small glass of milk and soft white flowers', 'pure, soft and trustworthy', 'left', 'খাঁটি দুধের পুষ্টি প্রতিদিন!', 'দুধ milk ঘি দই', 6]
    ],
    'গ্যাজেট': [
      ['নীল আলোর প্রিমিয়াম', 'clean light-grey studio backdrop with a soft blue glow from one side', 'fine glowing light particles drifting upward around the product', 'nothing but soft reflections on a glossy surface', 'futuristic yet calm and premium', 'right', 'স্মার্ট লাইফের নতুন অভিজ্ঞতা!', 'গ্যাজেট gadget ফোন phone', 9],
      ['সাউন্ডের ঢেউ', 'airy pale-blue studio scene with soft circular bokeh', 'elegant translucent sound waves rippling outward from the product', 'a few floating music-note-shaped light reflections, very subtle', 'energetic, clean and modern', 'center', 'শব্দে ডুবে যান, মন ভরে যান!', 'ইয়ারবাড earbuds হেডফোন speaker স্পিকার', 3],
      ['চার্জের বিদ্যুৎ ছোঁয়া', 'bright minimal backdrop with a warm yellow accent glow', 'a thin arc of golden energy light curving around the product', 'soft reflection on a glossy white surface', 'powerful, fast and minimal', 'right', 'চার্জ শেষের টেনশন এবার শেষ!', 'চার্জার charger পাওয়ারব্যাংক powerbank', 10],
      ['ঘড়ির কাঁটায় স্টাইল', 'soft cream studio scene with gentle morning light and long soft shadows', 'a slow sweep of light moving across the product like sunrise', 'a blurred minimalist desk edge far behind', 'elegant, smart and calm', 'left', 'সময় এখন আপনার স্টাইলে!', 'স্মার্টওয়াচ smartwatch ঘড়ি watch', 6],
      ['ক্যামেরার ফোকাস', 'clean white studio backdrop with a soft circular spotlight', 'fine dust-like light particles floating in the spotlight beam', 'soft blurred city lights far in the background', 'sharp, professional and minimal', 'right', 'প্রতিটি মুহূর্ত হোক ক্রিস্টাল ক্লিয়ার!', 'ক্যামেরা camera লেন্স lens', 9],
      ['গেমিং নিয়ন হালকা', 'bright lavender-grey studio scene, not dark, with soft neon reflections', 'soft neon light trails swirling gently around the product', 'glossy surface reflection only', 'playful, modern and clean', 'center', 'গেম জমুক প্রো লেভেলে!', 'গেমিং gaming হেডসেট headset কিবোর্ড', 5],
      ['হাওয়ার মতো হালকা', 'very airy white and sky-blue gradient backdrop', 'soft white feathers and light air currents floating around the product', 'nothing else, maximum empty space', 'light, free and premium', 'right', 'হালকা এতটাই, মনেই হবে না!', 'ল্যাপটপ laptop ট্যাবলেট tablet হালকা', 3],
      ['পানির ফোঁটায় টেক', 'fresh aqua studio scene with bright clean light', 'crystal water droplets splashing and sparkling around the product', 'wet glossy surface with soft reflections', 'fresh, bold and trustworthy', 'left', 'পানিতেও নিশ্চিন্ত, সবসময়!', 'ওয়াটারপ্রুফ waterproof স্পিকার গ্যাজেট', 7],
      ['ডেস্কের মিনিমাল সাজ', 'calm minimal desk scene, warm beige tones, soft window light', 'gentle light rays and tiny dust particles in the air', 'a blurred notebook and plant far behind', 'calm, productive and premium', 'right', 'আপনার ডেস্ক, আপনার স্টাইল!', 'ডেস্ক desk মাউস mouse কিবোর্ড keyboard', 8]
    ],
    'কিচেন ও হোম': [
      ['ভোরের রান্নাঘর', 'bright airy kitchen backdrop, cream and light aqua, morning window light', 'one elegant swirl of steam rising and a graceful arc of water droplets beside the product', 'a few fresh mint leaves and soft bokeh only', 'calm, fresh and luxurious', 'right', 'মাত্র কয়েক মিনিটেই টগবগে গরম পানি!', 'কেটলি kettle রান্নাঘর kitchen', 7],
      ['ব্লেন্ডারের ঘূর্ণি', 'clean light kitchen counter with a soft green backdrop', 'a swirl of fresh fruit pieces and green leaves circling the product', 'sliced fruit at the base, softly blurred', 'fresh, healthy and energetic', 'right', 'সেকেন্ডেই ফ্রেশ জুস রেডি!', 'ব্লেন্ডার blender জুসার juicer', 1],
      ['উষ্ণ আলোর ঘর', 'soft warm living-room backdrop, cream tones, evening glow', 'gentle floating light orbs and a warm halo around the product', 'a blurred sofa edge and plant far behind', 'warm, cosy and premium', 'center', 'ঘর ভরুক উষ্ণ আলোয়!', 'লাইট light ল্যাম্প lamp বাতি', 0],
      ['পরিষ্কার ঝকঝকে ঘর', 'pure white and sky-blue clean studio scene', 'fine sparkling bubbles floating upward around the product', 'soft white towels folded at the base', 'clean, fresh and trustworthy', 'left', 'ঝকঝকে ঘর, মনও ফ্রেশ!', 'ক্লিনার cleaner পরিষ্কার vacuum', 3],
      ['রান্নার সহজ সঙ্গী', 'warm minimal kitchen backdrop with soft golden light', 'a gentle swirl of aromatic steam with tiny herb leaves in the air', 'fresh vegetables softly blurred at the base', 'homely, tasty and premium', 'right', 'রান্না এখন আরও সহজ, আরও মজার!', 'কুকার cooker রাইসকুকার kitchen', 10],
      ['ঠান্ডা হাওয়ার আরাম', 'airy pale-blue scene with soft white curtains of light', 'flowing ribbons of cool air and tiny ice crystals drifting past', 'nothing else, lots of empty space', 'cool, calm and refreshing', 'center', 'গরমে ঠান্ডা হাওয়ার আরাম!', 'ফ্যান fan এসি ac ঠান্ডা', 3],
      ['সুগন্ধি ঘরের ছোঁয়া', 'soft lavender-cream bedroom backdrop, dreamy soft light', 'delicate wisps of fragrant mist curling around the product', 'small white flowers at the base', 'calm, dreamy and premium', 'left', 'ঘর জুড়ে মন ভালো করা সুবাস!', 'ডিফিউজার diffuser সুগন্ধি হিউমিডিফায়ার', 5],
      ['টেবিল সাজের এলিগ্যান্স', 'minimal dining scene, ivory and gold tones, soft spotlight', 'soft light sparkles drifting down like gentle glitter', 'blurred table setting far behind', 'elegant, festive and minimal', 'right', 'টেবিল সাজুক রাজকীয় ছোঁয়ায়!', 'ডিনার dinner প্লেট plate টেবিল', 6],
      ['স্মার্ট ঘরের ভবিষ্যৎ', 'clean light-grey smart-home backdrop with soft teal glow', 'thin glowing connection lines and dots orbiting the product', 'glossy surface reflection only', 'smart, calm and modern', 'center', 'ঘর এখন আপনার কথায় চলবে!', 'স্মার্ট smart হোম home প্লাগ plug', 7]
    ],
    'ফ্যাশন': [
      ['ঈদের রাজকীয় সকাল', 'soft ivory and gold festive backdrop with gentle arch shapes of light', 'fine golden sparkles drifting down around the product', 'a few white flowers at the base', 'festive, royal and minimal', 'center', 'ঈদের সাজে রাজকীয় ছোঁয়া!', 'ঈদ eid পাঞ্জাবি শাড়ি পোশাক', 6, 'price'],
      ['গ্রীষ্মের হালকা হাওয়া', 'bright sky-blue and white airy backdrop', 'soft fabric-like ribbons of light flowing in the breeze', 'green leaves softly blurred at the edge', 'light, fresh and free', 'right', 'গরমেও থাকুন হালকা আর সতেজ!', 'টি-শার্ট tshirt গ্রীষ্ম summer পোশাক', 3],
      ['বুটিকের নরম আলো', 'elegant cream boutique backdrop with soft window light', 'delicate petals falling slowly around the product', 'a blurred clothing rail far behind', 'elegant, soft and premium', 'left', 'আপনার স্টাইল, আপনার পরিচয়!', 'বুটিক boutique শাড়ি থ্রিপিস dress', 4],
      ['স্নিকারের গতি', 'clean light-grey studio scene with a soft speed-light streak', 'dynamic light trails sweeping past the product', 'glossy floor reflection only', 'bold, fast and minimal', 'right', 'প্রতিটি পদক্ষেপে স্টাইল!', 'জুতা shoes স্নিকার sneaker', 9, 'price'],
      ['রঙের উৎসব', 'bright cream backdrop with soft splashes of festive colour at the edges', 'colourful powder-like particles floating gently in the air', 'marigold flowers at the base', 'joyful, festive and clean', 'center', 'রঙে রঙে ভরুক উৎসব!', 'উৎসব festival রঙিন পোশাক', 10],
      ['শীতের উষ্ণ জড়ানো', 'soft warm beige backdrop with cosy evening light', 'tiny soft snow-like sparkles drifting down', 'a folded knit texture softly blurred at the base', 'warm, cosy and premium', 'left', 'শীতে উষ্ণতা, স্টাইলে আপস নয়!', 'শীত winter জ্যাকেট jacket সোয়েটার', 8],
      ['ব্যাগের প্রিমিয়াম লুক', 'minimal ivory studio scene with a soft spotlight and long shadow', 'a slow sweep of golden light across the product', 'nothing else, maximum whitespace', 'luxurious, minimal and confident', 'right', 'একটা ব্যাগেই পুরো লুক!', 'ব্যাগ bag হ্যান্ডব্যাগ handbag', 6],
      ['ঘড়ি ও সানগ্লাসের জুটি', 'bright sandy backdrop with soft summer sunlight', 'sparkling light reflections dancing around the product', 'soft palm-leaf shadows at the edge', 'cool, sunny and premium', 'center', 'রোদে ঝলমলে আপনার লুক!', 'সানগ্লাস sunglass ঘড়ি watch', 0],
      ['বাচ্চাদের রঙিন দুনিয়া', 'soft pastel backdrop with gentle rainbow light arcs', 'colourful bubbles floating around the product', 'soft plush shapes blurred at the base', 'playful, soft and joyful', 'right', 'ছোট্টদের জন্য রঙিন আনন্দ!', 'বাচ্চা kids শিশু পোশাক', 4]
    ],
    'স্কিনকেয়ার ও বিউটি': [
      ['গোলাপের পাপড়ির যত্ন', 'soft rose-pink studio backdrop, dreamy diffused light', 'rose petals falling slowly around the product', 'fresh roses and water droplets at the base', 'soft, romantic and premium', 'right', 'ত্বকে গোলাপের নরম ছোঁয়া!', 'সাবান soap গোলাপ rose স্কিনকেয়ার', 4],
      ['দুধের সিল্কি ঢেউ', 'pure pink-white gradient backdrop, very bright and clean', 'a silky milk splash arcing gracefully behind the product', 'soft pink petals on a glossy wet surface', 'pure, silky and luxurious', 'center', 'প্রতিদিনের গোসলে দুধের যত্ন!', 'মিল্ক milk সাবান soap লোশন', 4],
      ['সিরামের সোনালি ফোঁটা', 'minimal cream backdrop with a soft golden spotlight', 'one glowing golden droplet falling with tiny sparkles around it', 'nothing else, lots of empty space', 'luxurious, scientific and minimal', 'right', 'এক ফোঁটাতেই ত্বকের গ্লো!', 'সিরাম serum গ্লো glow স্কিন', 0],
      ['অ্যালোভেরার সতেজতা', 'fresh pale-green studio scene with morning light', 'fine mist spray and water droplets sparkling in the air', 'aloe leaves at the base, softly blurred', 'fresh, natural and calming', 'left', 'প্রকৃতির যত্নে ত্বক হোক সতেজ!', 'অ্যালোভেরা aloe জেল gel', 1],
      ['চুলের ঝলমলে ঢেউ', 'warm amber-cream backdrop with soft golden light', 'silky flowing light ribbons swirling around the product', 'a few argan nuts and leaves at the base', 'rich, silky and premium', 'right', 'চুলে ফিরুক প্রাণের ঝলক!', 'চুল hair তেল oil শ্যাম্পু shampoo', 10],
      ['ল্যাভেন্ডারের শান্তি', 'soft lavender backdrop, dreamy evening light', 'delicate lavender petals drifting in slow motion', 'small lavender sprigs at the base', 'calm, dreamy and premium', 'center', 'দিন শেষে শান্তির ছোঁয়া!', 'ল্যাভেন্ডার lavender ক্রিম cream', 5],
      ['লিপস্টিকের আত্মবিশ্বাস', 'clean ivory backdrop with a soft pink accent glow', 'fine pink powder particles floating like a soft cloud', 'a single rose softly blurred at the edge', 'bold, elegant and minimal', 'right', 'আপনার হাসিতেই আত্মবিশ্বাস!', 'লিপস্টিক lipstick মেকআপ makeup', 4],
      ['সানস্ক্রিনের রোদ-ঢাল', 'bright sunny sky-blue and cream backdrop', 'soft sun rays and tiny sparkling droplets around the product', 'sandy surface with soft shadows', 'bright, protective and fresh', 'left', 'রোদে বের হোন নিশ্চিন্তে!', 'সানস্ক্রিন sunscreen রোদ sun', 3],
      ['পারফিউমের রহস্য', 'elegant ivory-gold backdrop with a soft spotlight', 'delicate wisps of fragrant mist curling upward', 'white flowers softly blurred at the base', 'mysterious, luxurious and minimal', 'center', 'আপনার উপস্থিতিই হোক সুবাসিত!', 'পারফিউম perfume সুগন্ধি attar আতর', 6]
    ],
    'ট্রাভেল': [
      ['সমুদ্রের নীল ডাক', 'bright beach-inspired backdrop, turquoise sea softly blurred behind', 'a graceful ocean wave splash arcing beside the product', 'soft sand and a few shells at the base', 'free, bright and refreshing', 'right', 'সমুদ্র ডাকছে, আপনি তৈরি তো?', 'কক্সবাজার cox সমুদ্র beach ট্যুর tour', 3, 'price'],
      ['মেঘের দেশে সকাল', 'soft sky backdrop with layers of misty green hills far behind', 'clouds drifting slowly past the product', 'morning light rays through the mist', 'calm, dreamy and premium', 'center', 'মেঘ ছুঁয়ে আসুন এক সকালে!', 'সাজেক sajek পাহাড় hill বান্দরবান', 1, 'price'],
      ['উমরাহর পবিত্র যাত্রা', 'serene ivory and soft teal backdrop with gentle arch light shapes', 'soft golden light particles rising like dawn', 'white flowers at the base, very subtle', 'peaceful, respectful and premium', 'center', 'পবিত্র যাত্রা হোক সহজ ও নিশ্চিন্ত!', 'উমরাহ umrah হজ hajj', 7, 'price'],
      ['নদীর বুকে নৌকা', 'calm river backdrop at golden hour, soft reflections on water', 'gentle water ripples spreading around the product', 'blurred boat silhouette far behind', 'calm, nostalgic and beautiful', 'left', 'নদীর হাওয়ায় মন জুড়িয়ে যাক!', 'নৌকা boat নদী river হাওর haor', 0, 'price'],
      ['রিসোর্টের ছুটির দিন', 'bright resort-pool backdrop, turquoise and cream, sunny', 'sparkling pool-water droplets splashing gently', 'palm-leaf shadows at the edge', 'relaxing, sunny and premium', 'right', 'একদিনের ছুটিতেই পুরো রিচার্জ!', 'রিসোর্ট resort ছুটি holiday', 7, 'price'],
      ['চা বাগানের সবুজ', 'lush green tea-garden backdrop softly blurred, morning mist', 'mist drifting between rows of green', 'fresh tea leaves at the base', 'fresh, calm and scenic', 'center', 'সবুজের মাঝে হারিয়ে যান!', 'শ্রীমঙ্গল sreemangal চা বাগান tea garden', 11, 'price'],
      ['শহরের আলোর রাত', 'soft evening city backdrop, warm bokeh lights, still bright and clean', 'floating light orbs drifting upward', 'glossy reflection on a clean surface', 'exciting, modern and premium', 'right', 'শহর ঘুরুন নতুন চোখে!', 'শহর city ট্যুর tour হোটেল hotel', 9, 'price'],
      ['দ্বীপের নির্জন সকাল', 'minimal island backdrop, pale sand and calm sea, lots of sky', 'gentle waves washing in with white foam', 'a single palm shadow at the edge', 'peaceful, minimal and luxurious', 'center', 'নির্জন দ্বীপে নিজের মতো সময়!', 'দ্বীপ island সেন্টমার্টিন saint martin', 3, 'price'],
      ['বিমানের জানালায় মেঘ', 'bright sky backdrop above soft white clouds', 'clouds flowing slowly beneath the product', 'sunlight sparkles on the cloud tops', 'free, uplifting and premium', 'right', 'আকাশ ছোঁয়ার স্বপ্ন এবার সত্যি!', 'বিমান flight টিকিট ticket আকাশ', 3, 'price']
    ],
    'জুয়েলারি': [
      ['সোনার নরম ঝলক', 'elegant ivory backdrop with a soft golden spotlight', 'fine golden sparkles drifting down around the product', 'soft silk fabric folds at the base', 'royal, minimal and luxurious', 'center', 'সোনার ঝলকে আপনার সৌন্দর্য!', 'সোনা gold গহনা jewellery', 6],
      ['রুপার চাঁদের আলো', 'clean pale-grey backdrop with cool moonlight tones', 'tiny silver sparkles floating like stars', 'soft white flowers at the base', 'calm, elegant and minimal', 'right', 'চাঁদের আলোর মতোই স্নিগ্ধ!', 'রুপা silver গহনা jewellery', 9],
      ['বিয়ের সাজের মুহূর্ত', 'warm cream and maroon-accent festive backdrop, soft light', 'rose petals falling slowly around the product', 'marigold and white flowers at the base', 'festive, emotional and premium', 'center', 'বিশেষ দিনে বিশেষ সাজ!', 'বিয়ে wedding গহনা bridal', 4],
      ['মুক্তার সাদা আভা', 'pure white-cream backdrop, very bright and clean', 'soft water droplets and light reflections around the product', 'a few loose pearls scattered at the base', 'pure, classic and luxurious', 'left', 'মুক্তার আভায় মুগ্ধ সবাই!', 'মুক্তা pearl গহনা jewellery', 6],
      ['হীরার তারা ঝলক', 'clean light backdrop with a single dramatic spotlight beam', 'star-like sparkles bursting gently from the product', 'dark glossy reflection beneath, minimal', 'dazzling, premium and minimal', 'center', 'এক ঝলকেই সবার নজর!', 'হীরা diamond গহনা jewellery', 9],
      ['ঐতিহ্যের কারুকাজ', 'warm sand backdrop with soft traditional pattern shadows', 'golden dust particles floating in warm light', 'blurred brass elements far behind', 'traditional, rich and premium', 'right', 'ঐতিহ্যের ছোঁয়া প্রতিটি নকশায়!', 'ঐতিহ্য traditional গহনা নকশা', 8],
      ['প্রতিদিনের এলিগ্যান্স', 'minimal beige studio scene, soft morning light', 'a slow sweep of sunlight across the product', 'nothing else, maximum whitespace', 'simple, confident and premium', 'left', 'প্রতিদিনই হোক একটু বিশেষ!', 'গহনা jewellery প্রতিদিন daily', 8],
      ['রঙিন পাথরের খেলা', 'bright cream backdrop with soft rainbow light refractions', 'colourful light sparkles dancing around the product', 'small coloured stones at the base', 'joyful, vibrant and premium', 'right', 'রঙের খেলায় আপনার স্টাইল!', 'পাথর stone রঙিন গহনা', 5],
      ['উপহারের সোনালি মুহূর্ত', 'soft cream backdrop with warm gift-day lighting', 'golden ribbon-like light swirling around the product', 'soft blurred gift box far behind', 'warm, emotional and premium', 'center', 'প্রিয়জনের জন্য সেরা উপহার!', 'উপহার gift গহনা jewellery', 0]
    ],
    'সার্ভিস ও অন্যান্য': [
      ['কোর্সের নতুন শুরু', 'bright clean backdrop with soft blue accent light', 'glowing light particles rising like ideas', 'blurred books far behind', 'hopeful, smart and minimal', 'right', 'নতুন স্কিল, নতুন ভবিষ্যৎ!', 'কোর্স course শিক্ষা education ভর্তি', 9, 'price'],
      ['ডেলিভারির গতি', 'airy sky-blue backdrop with soft speed lines of light', 'dynamic light trails sweeping past the product', 'clean road-like reflection beneath', 'fast, reliable and minimal', 'right', 'আপনার পণ্য, সময়মতো পৌঁছে যাবে!', 'ডেলিভারি delivery কুরিয়ার courier', 3],
      ['মেরামতের বিশ্বাস', 'clean light-grey workshop-inspired backdrop, soft light', 'tiny sparkles of light around the product like a fresh repair', 'blurred tools far behind, very subtle', 'trustworthy, skilled and minimal', 'left', 'নষ্ট জিনিস আবার নতুনের মতো!', 'মেরামত repair সার্ভিস service', 9],
      ['সেলুনের প্রিমিয়াম যত্ন', 'soft cream and rose backdrop, spa-like calm light', 'delicate petals and mist drifting around the product', 'white towels softly blurred at the base', 'calm, pampering and premium', 'center', 'নিজেকে দিন প্রিমিয়াম যত্ন!', 'সেলুন salon পার্লার parlour spa', 4, 'price'],
      ['রেস্টুরেন্টের ধোঁয়া ওঠা স্বাদ', 'warm restaurant backdrop, cream and amber, soft bokeh', 'aromatic steam curling up in elegant swirls', 'fresh herbs at the base', 'tasty, warm and premium', 'right', 'এক কামড়েই মন ভরে যাবে!', 'রেস্টুরেন্ট restaurant খাবার food', 10],
      ['ফিটনেসের শক্তি', 'bright energetic backdrop, pale green and white', 'dynamic light streaks and tiny energy particles', 'soft gym shapes blurred far behind', 'strong, healthy and minimal', 'center', 'শরীর গড়ুন নিজের নিয়মে!', 'জিম gym ফিটনেস fitness', 11, 'price'],
      ['বাড়ি ভাড়ার নতুন ঠিকানা', 'bright minimal interior backdrop, cream tones, window light', 'sunlight rays and dust particles in the air', 'blurred plant and sofa far behind', 'calm, homely and premium', 'left', 'নতুন বাসা, নতুন শুরু!', 'বাসা flat ভাড়া rent বাড়ি', 8, 'price'],
      ['ফটোগ্রাফির মুহূর্ত', 'clean studio backdrop with a soft circular spotlight', 'fine light particles floating in the beam', 'blurred camera shapes far behind', 'creative, professional and minimal', 'right', 'মুহূর্তগুলো থাকুক চিরদিন!', 'ফটোগ্রাফি photography ছবি photo', 9],
      ['ইভেন্টের ঝলমলে আয়োজন', 'festive cream and gold backdrop with soft bokeh', 'golden confetti-like sparkles falling gently', 'white flowers at the base', 'celebratory, elegant and minimal', 'center', 'আপনার অনুষ্ঠান হোক স্মরণীয়!', 'ইভেন্ট event বিয়ে wedding আয়োজন', 0, 'price']
    ]
  };

  /* 51 additional product-specific styles (72 -> 123), appended
     to each category so existing archetype assignment is unchanged. */
  var EXTRA_RAW = {
    "খাবার ও অর্গানিক": [
      ["ঘিয়ের সোনালি সুগন্ধ", "warm cream kitchen backdrop with soft golden morning light", "a glossy golden ribbon of melted ghee swirling gently above the jar", "a small brass spoon and soft steam, blurred", "rich, warm and traditional", "right", "খাঁটি ঘিয়ের মনমাতানো সুগন্ধ!", "ঘি ghee ghi গাওয়া ঘি", 0],
      ["খেজুরের পুষ্টির ভান্ডার", "elegant ivory and deep-green backdrop with soft arch light", "a few dates frozen mid-air falling gently with golden sparkles", "a brass bowl of dates and palm leaves, blurred", "premium, wholesome and serene", "right", "নরম, মিষ্টি, পুষ্টিতে ভরপুর!", "খেজুর dates khejur রোজা ইফতার", 6],
      ["আমের রাজকীয় মিষ্টি", "bright sunny orchard-inspired backdrop, cream and leaf green", "fine juice droplets and mango slices swirling in the air", "fresh mango leaves and sliced mango at the base", "juicy, sunny and joyful", "right", "আমের মৌসুম, মিষ্টির উৎসব!", "আম mango aam ফল", 10],
      ["ইলিশের রুপালি ঝলক", "clean pale-blue market-fresh backdrop with soft daylight", "crystal water droplets splashing and sparkling around the fish", "crushed ice and green chillies, softly blurred", "fresh, proud and appetising", "right", "নদীর ইলিশ, আসল স্বাদ!", "ইলিশ hilsa ilish মাছ fish", 3],
      ["আইসক্রিমের ঠান্ডা মজা", "soft pastel pink and cream backdrop, bright and playful", "tiny ice crystals and a melting swirl curling above the scoop", "wafer cone pieces and berries at the base", "cool, creamy and joyful", "right", "এক স্কুপেই ঠান্ডা মজা!", "আইসক্রিম icecream ice cream", 4],
      ["কফির সকালের এনার্জি", "warm beige cafe backdrop with soft window light", "steam curling up and coffee beans floating gently", "a ceramic cup and scattered beans, blurred", "energising, warm and premium", "right", "এক কাপেই ঘুম উধাও!", "কফি coffee kofi বিন beans", 8],
      ["কেকের মিষ্টি উদযাপন", "soft cream celebration backdrop with gentle golden bokeh", "fine golden sparkles and petals drifting down", "berries and a cake stand, softly blurred", "festive, sweet and elegant", "right", "মিষ্টি মুহূর্তের সেরা সঙ্গী!", "কেক cake kek জন্মদিন birthday", 4],
    ],
    "গ্যাজেট": [
      ["ট্রিমারের নিখুঁত কাট", "clean light-grey studio backdrop with soft blue accent light", "fine light particles drifting upward around the trimmer", "glossy surface reflection only", "sharp, confident and minimal", "right", "নিখুঁত লুক, মিনিটেই রেডি!", "ট্রিমার trimmer শেভার shaver", 9],
      ["নেকব্যান্ডের বেস ঝড়", "airy pale-blue studio scene with soft circular bokeh", "translucent sound waves rippling outward", "floating light reflections, very subtle", "energetic, clean and modern", "right", "বেসের ঝাঁকুনি, গানের মজা!", "নেকব্যান্ড neckband ইয়ারফোন earphone", 3],
      ["ড্রোনের আকাশ ছোঁয়া", "bright sky backdrop above soft white clouds", "clouds flowing slowly beneath the drone", "sunlight sparkles on cloud tops", "free, adventurous and premium", "right", "আকাশ থেকে দেখুন নতুন চোখে!", "ড্রোন drone ক্যামেরা aerial", 3],
      ["সিসিটিভির সার্বক্ষণিক পাহারা", "clean light-grey home backdrop with soft teal glow", "thin glowing signal rings expanding gently from the lens", "blurred home interior far behind", "safe, smart and trustworthy", "right", "আপনার নিরাপত্তা, সবসময় নজরে!", "সিসিটিভি cctv সিকিউরিটি security ক্যামেরা", 7],
      ["রাউটারের বিদ্যুৎ গতি", "minimal white desk backdrop with soft blue glow", "glowing wifi signal arcs radiating upward", "glossy surface reflection only", "fast, smart and minimal", "right", "ইন্টারনেট চলুক বিদ্যুৎ গতিতে!", "রাউটার router ওয়াইফাই wifi internet", 9],
      ["প্রজেক্টরের বড় পর্দা", "soft evening living-room backdrop, warm bokeh, still bright", "a soft beam of light with dust particles toward the screen", "blurred sofa edge far behind", "cinematic, cosy and premium", "right", "ঘরেই সিনেমা হলের মজা!", "প্রজেক্টর projector সিনেমা cinema", 5],
      ["ম্যাসাজারের আরামের ছোঁয়া", "calm cream spa-like backdrop with soft light", "gentle ripple rings of relaxation around the device", "white towel and small plant, blurred", "calm, relieving and premium", "right", "ক্লান্ত শরীরে আরামের ছোঁয়া!", "ম্যাসাজার massager ম্যাসাজ massage", 1],
    ],
    "কিচেন ও হোম": [
      ["এয়ার ফ্রায়ারের স্বাস্থ্যকর ভাজা", "bright modern kitchen backdrop, cream and warm light", "gentle steam and golden crumbs floating in the air", "crispy fries in a small bowl, blurred", "healthy, tasty and modern", "right", "তেল ছাড়াই মুচমুচে ভাজা!", "এয়ার ফ্রায়ার air fryer airfryer", 10],
      ["প্রেসার কুকারের ঝটপট রান্না", "warm minimal kitchen backdrop with soft golden light", "a strong elegant jet of steam curling upward", "fresh vegetables softly blurred at the base", "powerful, homely and premium", "right", "ঝটপট রান্না, সময় বাঁচান!", "প্রেসার কুকার pressure cooker kukar", 8],
      ["ওভেনের বেকিং জাদু", "warm bakery-style kitchen backdrop, amber tones", "warm light glow and gentle steam from fresh pastry", "golden croissants on a tray, blurred", "warm, delicious and premium", "right", "বেকিং এখন ঘরেই সহজ!", "ওভেন oven বেকিং baking মাইক্রোওয়েভ", 10],
      ["বিশুদ্ধ পানির নিশ্চয়তা", "pure white and aqua clean studio scene", "crystal water droplets and a clear stream splashing", "a glass of clear water and mint leaves", "pure, safe and refreshing", "right", "প্রতিটি গ্লাসে বিশুদ্ধ পানি!", "পিউরিফায়ার purifier ফিল্টার filter পানি water", 7],
      ["ফ্রিজের ঠান্ডা সতেজতা", "bright clean kitchen backdrop, white and pale blue", "cool mist and tiny ice crystals drifting out", "fresh vegetables softly blurred at the base", "fresh, spacious and trustworthy", "right", "খাবার থাকুক ফ্রেশ অনেকদিন!", "ফ্রিজ fridge friz রেফ্রিজারেটর", 3],
      ["ওয়াশিং মেশিনের সহজ ধোয়া", "pure white and sky-blue laundry backdrop", "fine soap bubbles floating upward around the machine", "folded white towels at the base", "clean, fresh and modern", "right", "কাপড় ধোয়া এখন ঝামেলাহীন!", "ওয়াশিং মেশিন washing machine washer", 3],
      ["গিজারের গরম পানির আরাম", "soft warm bathroom backdrop, cream and aqua tones", "gentle steam swirling around warm water droplets", "white towel softly blurred at the base", "warm, safe and comforting", "right", "শীতেও গরম পানির আরাম!", "গিজার geyser গরম পানি heater", 7],
    ],
    "ফ্যাশন": [
      ["হিজাবের মার্জিত সৌন্দর্য", "elegant cream boutique backdrop with soft window light", "delicate petals falling slowly around the fabric", "white flowers at the base, blurred", "graceful, soft and premium", "right", "মার্জিত সাজে আত্মবিশ্বাস!", "হিজাব hijab বোরকা burqa", 4],
      ["কুর্তির আধুনিক ছোঁয়া", "bright cream boutique backdrop with soft daylight", "soft fabric ribbons of light flowing in the breeze", "blurred clothing rail far behind", "fresh, elegant and everyday-premium", "right", "প্রতিদিনের সাজে নতুন ছোঁয়া!", "কুর্তি kurti কামিজ dress", 2],
      ["জিন্সের ক্যাজুয়াল স্টাইল", "clean light-grey studio scene with soft daylight", "a slow sweep of light across the denim texture", "glossy floor reflection only", "casual, confident and minimal", "right", "ক্যাজুয়াল লুকে পারফেক্ট ফিট!", "জিন্স jeans denim প্যান্ট pant", 9],
      ["হুডির শীতের আরাম", "soft warm beige backdrop with cosy evening light", "tiny soft sparkles drifting down like first snow", "folded knit texture blurred at the base", "warm, cosy and youthful", "right", "শীতে আরাম, স্টাইলে ভরপুর!", "হুডি hoodie শীত winter", 8],
      ["ওয়ালেটের প্রিমিয়াম চামড়া", "minimal ivory studio scene with soft spotlight", "a slow sweep of golden light across the leather", "nothing else, maximum whitespace", "luxurious, minimal and confident", "right", "ছোট্ট ওয়ালেট, প্রিমিয়াম লুক!", "ওয়ালেট wallet মানিব্যাগ চামড়া leather", 6],
      ["ক্যাপের রোদ-স্টাইল", "bright sandy backdrop with soft summer sunlight", "sparkling light reflections dancing around the cap", "soft palm-leaf shadows at the edge", "cool, sunny and youthful", "right", "রোদেও স্টাইল থাকুক অটুট!", "ক্যাপ cap টুপি hat", 0],
    ],
    "স্কিনকেয়ার ও বিউটি": [
      ["ফেস ওয়াশের সতেজ সকাল", "fresh pale-green studio scene with morning light", "fine mist and tiny foam bubbles floating in the air", "aloe leaves and water droplets at the base", "fresh, clean and energising", "right", "সকালে ত্বক হোক সতেজ!", "ফেস ওয়াশ face wash facewash ক্লিনজার", 1],
      ["মেহেদির রঙিন উৎসব", "warm cream festive backdrop with soft golden light", "henna leaves and fine golden sparkles drifting", "marigold flowers at the base, blurred", "festive, traditional and joyful", "right", "হাতে ফুটুক উৎসবের রঙ!", "মেহেদি mehndi henna মেহেন্দি", 10],
      ["বডি স্প্রের সারাদিন সুবাস", "bright aqua-cream backdrop with soft spotlight", "a fine fragrant mist cloud sparkling in the light", "white flowers softly blurred at the base", "fresh, confident and premium", "right", "সারাদিন সুবাসে ভরপুর!", "বডি স্প্রে body spray deodorant", 7],
      ["টোনারের ত্বক-প্রস্তুতি", "minimal cream backdrop with soft diffused light", "delicate water droplets floating around the bottle", "cotton pads and cucumber slices, blurred", "clean, scientific and minimal", "right", "ত্বকের যত্ন শুরু হোক টোনারে!", "টোনার toner স্কিনকেয়ার skincare", 1],
      ["হেয়ার সিরামের সিল্কি ঝলক", "warm amber-cream backdrop with soft golden light", "silky light ribbons swirling around the bottle", "argan nuts and leaves at the base", "rich, silky and premium", "right", "চুলে সিল্কি ঝলক এক ফোঁটায়!", "হেয়ার সিরাম hair serum চুল hair", 0],
      ["বেবি লোশনের কোমল যত্ন", "soft pastel cream backdrop, dreamy diffused light", "tiny soft bubbles and petals drifting slowly", "folded baby towel and plush shapes, blurred", "gentle, safe and loving", "right", "শিশুর ত্বকে কোমল যত্ন!", "বেবি লোশন baby lotion শিশু baby", 4],
    ],
    "ট্রাভেল": [
      ["হোটেলের আরামদায়ক রাত", "bright elegant hotel interior backdrop, cream and gold", "sunlight rays and dust particles through curtains", "blurred plant and lamp far behind", "restful, luxurious and calm", "right", "এক রাতেই পুরো রিচার্জ!", "হোটেল hotel রুম room থাকা", 6, "price"],
      ["ক্যাম্পিংয়ের তারাভরা রাত", "soft dusk mountain backdrop, teal and warm amber", "tiny fire sparks rising into the evening sky", "pine silhouettes far behind, blurred", "adventurous, peaceful and magical", "right", "তারার নিচে এক রাত!", "ক্যাম্পিং camping তাঁবু tent", 7, "price"],
      ["হানিমুনের রোমান্টিক সফর", "soft sunset beach backdrop, rose and gold tones", "rose petals drifting in the sea breeze", "candles and white flowers, blurred", "romantic, elegant and dreamy", "right", "দুজনের জন্য বিশেষ সফর!", "হানিমুন honeymoon কাপল couple", 4, "price"],
      ["ট্রেনের জানালায় বাংলাদেশ", "bright green countryside backdrop, morning light", "soft motion blur of fields rushing past", "rice fields and palm trees, blurred", "nostalgic, scenic and calm", "right", "জানালার পাশে বসে দেশ দেখুন!", "ট্রেন train রেল যাত্রা", 11, "price"],
      ["ভিসার সহজ প্রসেসিং", "clean bright office backdrop, sky-blue accents", "soft light particles rising like paper planes", "blurred world map far behind", "trustworthy, hopeful and professional", "right", "ভিসা প্রসেসিং এখন ঝামেলাহীন!", "ভিসা visa পাসপোর্ট passport", 3, "price"],
      ["পরিবার নিয়ে ছুটির আনন্দ", "bright green park backdrop with soft sunlight", "colourful bubbles and leaves floating in the breeze", "picnic blanket and basket, blurred", "joyful, warm and relaxed", "right", "পরিবার নিয়ে নিশ্চিন্ত ছুটি!", "ফ্যামিলি family পরিবার ট্যুর tour", 11, "price"],
    ],
    "জুয়েলারি": [
      ["চুড়ির রিনঝিন শব্দ", "elegant ivory backdrop with soft golden spotlight", "fine golden sparkles drifting around the bangles", "silk fabric folds at the base", "festive, royal and feminine", "right", "হাতে বাজুক সোনার রিনঝিন!", "চুড়ি bangle সোনা gold", 6],
      ["নাকফুলের ছোট্ট ঝলক", "clean light backdrop with a single soft spotlight", "star-like sparkles bursting gently from the stone", "soft white flowers at the base", "delicate, dazzling and minimal", "right", "ছোট্ট ঝলকেই বড় সৌন্দর্য!", "নাকফুল nose pin নথ", 9],
      ["সোনার চেইনের আভিজাত্য", "minimal beige studio scene, soft morning light", "a slow sweep of sunlight across the links", "nothing else, maximum whitespace", "classic, confident and premium", "right", "গলায় ফুটুক আভিজাত্য!", "চেইন chain সোনা gold হার", 8],
      ["নূপুরের মিষ্টি ছন্দ", "warm sand backdrop with soft traditional shadows", "tiny silver bells sparkling in warm light", "marigold petals at the base, blurred", "traditional, graceful and joyful", "right", "পায়ে বাজুক মিষ্টি ছন্দ!", "নূপুর anklet পায়েল রুপা silver", 8],
      ["ব্রেসলেটের আধুনিক স্টাইল", "clean pale-grey backdrop with cool soft light", "tiny sparkles floating like stars around it", "soft silk ribbon at the base", "modern, elegant and minimal", "right", "হাতে আধুনিক স্টাইলের ছোঁয়া!", "ব্রেসলেট bracelet হাতের গহনা", 9],
      ["কনের সম্পূর্ণ সাজ", "warm cream and maroon festive backdrop, soft light", "rose petals falling slowly around the set", "marigold and white flowers at the base", "royal, emotional and festive", "right", "কনের সাজ হোক সম্পূর্ণ!", "কনে bridal বিয়ে wedding সেট set", 4],
    ],
    "সার্ভিস ও অন্যান্য": [
      ["ড্রাইভিং শেখার আত্মবিশ্বাস", "bright clean road backdrop, sky-blue tones", "soft speed lines of light sweeping past", "blurred road markings beneath", "confident, safe and encouraging", "right", "নিজে চালান, আত্মবিশ্বাসে!", "ড্রাইভিং driving গাড়ি শেখা", 3, "price"],
      ["ক্যাটারিংয়ের রাজকীয় আয়োজন", "warm festive backdrop, cream and amber bokeh", "aromatic steam curling up from serving dishes", "fresh herbs and flowers at the base", "festive, tasty and premium", "right", "অনুষ্ঠানের খাবার হোক রাজকীয়!", "ক্যাটারিং catering খাবার অনুষ্ঠান", 10, "price"],
      ["ক্লিনিংয়ের ঝকঝকে ঘর", "pure white and sky-blue clean interior backdrop", "fine sparkling bubbles floating upward", "folded towels and plant, blurred", "clean, fresh and trustworthy", "right", "ঘর পরিষ্কার, মনও ফ্রেশ!", "ক্লিনিং cleaning পরিষ্কার সার্ভিস", 3, "price"],
      ["বেকারির তাজা সুগন্ধ", "warm bakery backdrop, cream and amber light", "gentle steam rising from warm bread", "wheat stalks at the base, blurred", "warm, fresh and homely", "right", "সকালে তাজা বেকারির সুগন্ধ!", "বেকারি bakery রুটি bread পেস্ট্রি", 0],
      ["টেইলারিংয়ের নিখুঁত ফিটিং", "soft cream workshop backdrop with window light", "colourful thread ribbons swirling gently", "measuring tape and fabric rolls, blurred", "skilled, personal and premium", "right", "নিখুঁত ফিটিং, আপনার মাপে!", "টেইলারিং tailoring সেলাই দর্জি", 5, "price"],
      ["প্রিন্টিংয়ের ঝকঝকে রঙ", "bright clean studio backdrop with colour accents", "colourful paper sheets floating gently in the air", "printed posters blurred far behind", "creative, vibrant and professional", "right", "আপনার ডিজাইন, ঝকঝকে ছাপায়!", "প্রিন্টিং printing ছাপা ব্যানার banner", 2, "price"],
    ],
  };
  Object.keys(EXTRA_RAW).forEach(function (cat) {
    RAW[cat] = RAW[cat].concat(EXTRA_RAW[cat]);
  });

  var HEADLINE_CHIPS = {
    'খাবার ও অর্গানিক': ['প্রকৃতির খাঁটি স্বাদ প্রতিদিন!', 'ঘরের খাবারের সেই চেনা স্বাদ!', 'ভেজালমুক্ত, নিশ্চিন্তে খান!', 'প্রতিটি ফোঁটায় যত্নের ছোঁয়া!'],
    'গ্যাজেট': ['স্মার্ট লাইফের নতুন অভিজ্ঞতা!', 'প্রযুক্তি এখন আপনার হাতের মুঠোয়!', 'একবার ব্যবহারেই বুঝবেন পার্থক্য!', 'স্টাইল আর শক্তি একসাথে!'],
    'কিচেন ও হোম': ['ঘরের কাজ এখন আরও সহজ!', 'প্রতিদিনের আরাম, প্রতিদিনের যত্ন!', 'ছোট্ট বদলেই বড় সুবিধা!', 'আপনার ঘর, আপনার শান্তি!'],
    'ফ্যাশন': ['আপনার স্টাইল, আপনার পরিচয়!', 'Black Is The Statement', 'Redefine Your Elegance', 'Made to Be Noticed', 'নতুন কালেকশন এসে গেছে!'],
    'স্কিনকেয়ার ও বিউটি': ['ত্বকে ফিরুক প্রাকৃতিক গ্লো!', 'প্রতিদিনের যত্নে সুন্দর ত্বক!', 'নিজেকে ভালোবাসুন প্রতিদিন!', 'নরম ছোঁয়ায় সতেজ অনুভূতি!'],
    'ট্রাভেল': ['ছুটি মানেই নতুন গল্প!', 'ঘুরে আসুন মন ভালো করা জায়গায়!', 'আপনার পরের ভ্রমণ এখান থেকেই!', 'পরিবার নিয়ে নিশ্চিন্ত ভ্রমণ!'],
    'জুয়েলারি': ['আপনার সৌন্দর্যে সোনার ছোঁয়া!', 'বিশেষ দিনে বিশেষ সাজ!', 'এক ঝলকেই সবার নজর!', 'প্রিয়জনের জন্য সেরা উপহার!'],
    'সার্ভিস ও অন্যান্য': ['বিশ্বাসের সেবা, যত্নের ছোঁয়া!', 'আপনার কাজ, আমাদের দায়িত্ব!', 'সহজ সমাধান, নিশ্চিন্ত মন!', 'আজই শুরু করুন নতুন করে!'],
    'কম্পারিজন': ['পার্থক্যটা নিজেই দেখুন!', 'কোনটা আপনার পছন্দ?', 'একবার দেখলেই বুঝবেন পার্থক্য!', 'আসল চিনুন, নিশ্চিন্তে কিনুন!'],
    'বই মার্কেটিং': ['নতুন বই এসে গেছে!', 'একবার পড়লেই মন ভরে যাবে!', 'পাঠকদের ভালোবাসায় সেরা!', 'আজই অর্ডার করুন আপনার কপি!']
  };


  /* Explicit per-style sample assignment: every card shows a finished
     poster whose subject matches the style name and headline
     (মধুর ছবি → মধুর স্টাইল, তেলের ছবি → তেলের স্টাইল). No rotation. */
  var SAMPLE_MAP = {
    'সোনালি ফোঁটার সকাল': 'food-1',
    'ঘানির তেলের সবুজ ছোঁয়া': 'food-3',
    'ধোঁয়া ওঠা ভাতের গন্ধ': 'food-rice',
    'মসলার রঙিন ঝড়': 'food-spice',
    'চায়ের কাপে বিকেল': 'food-tea',
    'ফলের বাগানের সতেজতা': 'food-fruit',
    'খেজুর গুড়ের মিষ্টি': 'food-gur',
    'বাদামের প্রিমিয়াম বাটি': 'food-nuts',
    'দুধের সাদা ঢেউ': 'food-milk',
    'নীল আলোর প্রিমিয়াম': 'gadget-phone',
    'সাউন্ডের ঢেউ': 'gadget-1',
    'চার্জের বিদ্যুৎ ছোঁয়া': 'gadget-charger',
    'ঘড়ির কাঁটায় স্টাইল': 'gadget-2',
    'ক্যামেরার ফোকাস': 'gadget-camera',
    'গেমিং নিয়ন হালকা': 'gadget-gaming',
    'হাওয়ার মতো হালকা': 'gadget-laptop',
    'পানির ফোঁটায় টেক': 'gadget-3',
    'ডেস্কের মিনিমাল সাজ': 'gadget-desk',
    'ভোরের রান্নাঘর': 'kitchen-kettle',
    'ব্লেন্ডারের ঘূর্ণি': 'kitchen-1',
    'উষ্ণ আলোর ঘর': 'kitchen-2',
    'পরিষ্কার ঝকঝকে ঘর': 'kitchen-cleaner',
    'রান্নার সহজ সঙ্গী': 'kitchen-3',
    'ঠান্ডা হাওয়ার আরাম': 'kitchen-fan',
    'সুগন্ধি ঘরের ছোঁয়া': 'kitchen-diffuser',
    'টেবিল সাজের এলিগ্যান্স': 'kitchen-dinner',
    'স্মার্ট ঘরের ভবিষ্যৎ': 'kitchen-smart',
    'ঈদের রাজকীয় সকাল': 'fashion-3',
    'গ্রীষ্মের হালকা হাওয়া': 'fashion-tshirt',
    'বুটিকের নরম আলো': 'fashion-boutique',
    'স্নিকারের গতি': 'fashion-2',
    'রঙের উৎসব': 'fashion-festive',
    'শীতের উষ্ণ জড়ানো': 'fashion-winter',
    'ব্যাগের প্রিমিয়াম লুক': 'fashion-1',
    'ঘড়ি ও সানগ্লাসের জুটি': 'fashion-sunglass',
    'বাচ্চাদের রঙিন দুনিয়া': 'fashion-kids',
    'গোলাপের পাপড়ির যত্ন': 'skincare-rose',
    'দুধের সিল্কি ঢেউ': 'skincare-2',
    'সিরামের সোনালি ফোঁটা': 'skincare-1',
    'অ্যালোভেরার সতেজতা': 'skincare-aloe',
    'চুলের ঝলমলে ঢেউ': 'skincare-hair',
    'ল্যাভেন্ডারের শান্তি': 'skincare-lavender',
    'লিপস্টিকের আত্মবিশ্বাস': 'skincare-lipstick',
    'সানস্ক্রিনের রোদ-ঢাল': 'skincare-sunscreen',
    'পারফিউমের রহস্য': 'skincare-3',
    'সমুদ্রের নীল ডাক': 'travel-1',
    'মেঘের দেশে সকাল': 'travel-2',
    'উমরাহর পবিত্র যাত্রা': 'travel-3',
    'নদীর বুকে নৌকা': 'travel-boat',
    'রিসোর্টের ছুটির দিন': 'travel-resort',
    'চা বাগানের সবুজ': 'travel-teagarden',
    'শহরের আলোর রাত': 'travel-city',
    'দ্বীপের নির্জন সকাল': 'travel-island',
    'বিমানের জানালায় মেঘ': 'travel-flight',
    'সোনার নরম ঝলক': 'jewellery-1',
    'রুপার চাঁদের আলো': 'jewellery-silver',
    'বিয়ের সাজের মুহূর্ত': 'jewellery-3',
    'মুক্তার সাদা আভা': 'jewellery-pearl',
    'হীরার তারা ঝলক': 'jewellery-2',
    'ঐতিহ্যের কারুকাজ': 'jewellery-traditional',
    'প্রতিদিনের এলিগ্যান্স': 'jewellery-daily',
    'রঙিন পাথরের খেলা': 'jewellery-stone',
    'উপহারের সোনালি মুহূর্ত': 'jewellery-gift',
    'কোর্সের নতুন শুরু': 'service-3',
    'ডেলিভারির গতি': 'service-delivery',
    'মেরামতের বিশ্বাস': 'service-repair',
    'সেলুনের প্রিমিয়াম যত্ন': 'service-2',
    'রেস্টুরেন্টের ধোঁয়া ওঠা স্বাদ': 'service-1',
    'ফিটনেসের শক্তি': 'service-gym',
    'বাড়ি ভাড়ার নতুন ঠিকানা': 'service-flat',
    'ফটোগ্রাফির মুহূর্ত': 'service-photo',
    'ইভেন্টের ঝলমলে আয়োজন': 'service-event'
  };

  /* What each sample poster actually shows (audit trail). */
  var SAMPLE_SUBJECTS = {
    'food-1': 'মধুর জার', 'food-3': 'সরিষার তেলের বোতল',
    'food-rice': 'চাল ও ধোঁয়া ওঠা ভাত', 'food-spice': 'মসলার জার ও বাটি',
    'food-tea': 'চায়ের প্যাকেট ও কাপ', 'food-fruit': 'আম ও ফলের জুস',
    'food-gur': 'খেজুরের গুড় (শক্ত গুড় ও মাটির হাঁড়ি)',
    'food-nuts': 'বাদামের জার', 'food-milk': 'দুধের বোতল',
    'gadget-phone': 'স্মার্টফোন', 'gadget-1': 'ইয়ারবাড',
    'gadget-charger': 'পাওয়ারব্যাংক', 'gadget-2': 'স্মার্টওয়াচ',
    'gadget-camera': 'ক্যামেরা', 'gadget-gaming': 'গেমিং হেডসেট',
    'gadget-laptop': 'পাতলা ল্যাপটপ', 'gadget-3': 'ওয়াটারপ্রুফ স্পিকার',
    'gadget-desk': 'মাউস ও কিবোর্ড',
    'kitchen-kettle': 'গ্লাস ইলেকট্রিক কেটলি', 'kitchen-1': 'ব্লেন্ডার',
    'kitchen-2': 'টেবিল ল্যাম্প', 'kitchen-cleaner': 'ভ্যাকুয়াম ক্লিনার',
    'kitchen-3': 'রাইস কুকার', 'kitchen-fan': 'টেবিল ফ্যান',
    'kitchen-diffuser': 'অ্যারোমা ডিফিউজার', 'kitchen-dinner': 'ডিনার সেট',
    'kitchen-smart': 'স্মার্ট হোম ডিভাইস',
    'fashion-3': 'ঈদের পাঞ্জাবি-শাড়ি', 'fashion-tshirt': 'টি-শার্ট',
    'fashion-boutique': 'শাড়ি/থ্রি-পিস', 'fashion-2': 'স্নিকার',
    'fashion-festive': 'রঙিন পাঞ্জাবি', 'fashion-winter': 'শীতের জ্যাকেট-সোয়েটার',
    'fashion-1': 'হ্যান্ডব্যাগ', 'fashion-sunglass': 'সানগ্লাস ও ঘড়ি',
    'fashion-kids': 'বাচ্চাদের পোশাক',
    'skincare-rose': 'গোলাপ সাবান', 'skincare-2': 'মিল্ক সাবান',
    'skincare-1': 'সিরাম বোতল', 'skincare-aloe': 'অ্যালোভেরা জেল',
    'skincare-hair': 'চুলের তেল', 'skincare-lavender': 'ল্যাভেন্ডার ক্রিম',
    'skincare-lipstick': 'লিপস্টিক', 'skincare-sunscreen': 'সানস্ক্রিন',
    'skincare-3': 'পারফিউম',
    'travel-1': 'কক্সবাজার সমুদ্র ও স্যুটকেস', 'travel-2': 'সাজেক মেঘের পাহাড়',
    'travel-3': 'উমরাহ যাত্রার ব্যাগ', 'travel-boat': 'নদীতে নৌকা',
    'travel-resort': 'রিসোর্ট পুল', 'travel-teagarden': 'চা বাগান',
    'travel-city': 'শহরের স্কাইলাইন', 'travel-island': 'নির্জন দ্বীপ',
    'travel-flight': 'মেঘের উপর বিমানের ডানা',
    'jewellery-1': 'সোনার নেকলেস', 'jewellery-silver': 'রুপার গহনা',
    'jewellery-3': 'সোনার ঝুমকা কানের দুল', 'jewellery-pearl': 'মুক্তার নেকলেস',
    'jewellery-2': 'হীরার আংটি', 'jewellery-traditional': 'ঐতিহ্যবাহী সোনার সেট',
    'jewellery-daily': 'প্রতিদিনের সোনার কানের দুল',
    'jewellery-stone': 'রঙিন পাথরের আংটি', 'jewellery-gift': 'উপহার বাক্সে নেকলেস',
    'service-3': 'অনলাইন কোর্স ল্যাপটপ', 'service-delivery': 'ডেলিভারি পার্সেল',
    'service-repair': 'ফোন মেরামত', 'service-2': 'স্পা/সেলুন যত্ন',
    'service-1': 'বিরিয়ানি', 'service-gym': 'ডাম্বেল ও কেটলবেল',
    'service-flat': 'ফ্ল্যাটের ইন্টেরিয়র', 'service-photo': 'ট্রাইপডে ক্যামেরা',
    'service-event': 'ইভেন্ট সাজসজ্জা'
  };


  /* Sample assignment for the 51 additional styles. */
  SAMPLE_MAP["ঘিয়ের সোনালি সুগন্ধ"] = "food-ghee";
  SAMPLE_SUBJECTS["food-ghee"] = "খাঁটি গাওয়া ঘিয়ের জার";
  SAMPLE_MAP["খেজুরের পুষ্টির ভান্ডার"] = "food-dates";
  SAMPLE_SUBJECTS["food-dates"] = "প্রিমিয়াম খেজুরের বাটি ও বাক্স";
  SAMPLE_MAP["আমের রাজকীয় মিষ্টি"] = "food-mango";
  SAMPLE_SUBJECTS["food-mango"] = "পাকা আম ও আমের জুসের গ্লাস";
  SAMPLE_MAP["ইলিশের রুপালি ঝলক"] = "food-hilsa";
  SAMPLE_SUBJECTS["food-hilsa"] = "তাজা ইলিশ মাছ বরফের উপর";
  SAMPLE_MAP["আইসক্রিমের ঠান্ডা মজা"] = "food-icecream";
  SAMPLE_SUBJECTS["food-icecream"] = "আইসক্রিমের টাব ও স্কুপ";
  SAMPLE_MAP["কফির সকালের এনার্জি"] = "food-coffee";
  SAMPLE_SUBJECTS["food-coffee"] = "কফি বিনের প্যাক ও কাপ";
  SAMPLE_MAP["কেকের মিষ্টি উদযাপন"] = "food-cake";
  SAMPLE_SUBJECTS["food-cake"] = "সাজানো ক্রিম কেক";
  SAMPLE_MAP["ট্রিমারের নিখুঁত কাট"] = "gadget-trimmer";
  SAMPLE_SUBJECTS["gadget-trimmer"] = "ইলেকট্রিক ট্রিমার";
  SAMPLE_MAP["নেকব্যান্ডের বেস ঝড়"] = "gadget-neckband";
  SAMPLE_SUBJECTS["gadget-neckband"] = "ওয়্যারলেস নেকব্যান্ড ইয়ারফোন";
  SAMPLE_MAP["ড্রোনের আকাশ ছোঁয়া"] = "gadget-drone";
  SAMPLE_SUBJECTS["gadget-drone"] = "ক্যামেরা ড্রোন আকাশে";
  SAMPLE_MAP["সিসিটিভির সার্বক্ষণিক পাহারা"] = "gadget-cctv";
  SAMPLE_SUBJECTS["gadget-cctv"] = "সিসিটিভি সিকিউরিটি ক্যামেরা";
  SAMPLE_MAP["রাউটারের বিদ্যুৎ গতি"] = "gadget-router";
  SAMPLE_SUBJECTS["gadget-router"] = "ওয়াইফাই রাউটার";
  SAMPLE_MAP["প্রজেক্টরের বড় পর্দা"] = "gadget-projector";
  SAMPLE_SUBJECTS["gadget-projector"] = "মিনি প্রজেক্টর ও বড় পর্দার ছবি";
  SAMPLE_MAP["ম্যাসাজারের আরামের ছোঁয়া"] = "gadget-massager";
  SAMPLE_SUBJECTS["gadget-massager"] = "ইলেকট্রিক ম্যাসাজার";
  SAMPLE_MAP["এয়ার ফ্রায়ারের স্বাস্থ্যকর ভাজা"] = "kitchen-airfryer";
  SAMPLE_SUBJECTS["kitchen-airfryer"] = "এয়ার ফ্রায়ার ও ফ্রেঞ্চ ফ্রাই";
  SAMPLE_MAP["প্রেসার কুকারের ঝটপট রান্না"] = "kitchen-pressurecooker";
  SAMPLE_SUBJECTS["kitchen-pressurecooker"] = "স্টেইনলেস প্রেসার কুকার";
  SAMPLE_MAP["ওভেনের বেকিং জাদু"] = "kitchen-oven";
  SAMPLE_SUBJECTS["kitchen-oven"] = "ইলেকট্রিক ওভেন ও বেক করা পেস্ট্রি";
  SAMPLE_MAP["বিশুদ্ধ পানির নিশ্চয়তা"] = "kitchen-purifier";
  SAMPLE_SUBJECTS["kitchen-purifier"] = "ওয়াটার পিউরিফায়ার ও গ্লাসে পানি";
  SAMPLE_MAP["ফ্রিজের ঠান্ডা সতেজতা"] = "kitchen-fridge";
  SAMPLE_SUBJECTS["kitchen-fridge"] = "আধুনিক রেফ্রিজারেটর তাজা সবজিসহ";
  SAMPLE_MAP["ওয়াশিং মেশিনের সহজ ধোয়া"] = "kitchen-washer";
  SAMPLE_SUBJECTS["kitchen-washer"] = "ফ্রন্ট-লোড ওয়াশিং মেশিন";
  SAMPLE_MAP["গিজারের গরম পানির আরাম"] = "kitchen-geyser";
  SAMPLE_SUBJECTS["kitchen-geyser"] = "ইলেকট্রিক গিজার ও গরম পানির ধারা";
  SAMPLE_MAP["হিজাবের মার্জিত সৌন্দর্য"] = "fashion-hijab";
  SAMPLE_SUBJECTS["fashion-hijab"] = "নরম শিফন হিজাব ভাঁজ করে সাজানো";
  SAMPLE_MAP["কুর্তির আধুনিক ছোঁয়া"] = "fashion-kurti";
  SAMPLE_SUBJECTS["fashion-kurti"] = "রঙিন কুর্তি হ্যাঙ্গারে";
  SAMPLE_MAP["জিন্সের ক্যাজুয়াল স্টাইল"] = "fashion-jeans";
  SAMPLE_SUBJECTS["fashion-jeans"] = "ভাঁজ করা নীল ডেনিম জিন্স";
  SAMPLE_MAP["হুডির শীতের আরাম"] = "fashion-hoodie";
  SAMPLE_SUBJECTS["fashion-hoodie"] = "নরম হুডি ভাঁজ করে রাখা";
  SAMPLE_MAP["ওয়ালেটের প্রিমিয়াম চামড়া"] = "fashion-wallet";
  SAMPLE_SUBJECTS["fashion-wallet"] = "চামড়ার ওয়ালেট";
  SAMPLE_MAP["ক্যাপের রোদ-স্টাইল"] = "fashion-cap";
  SAMPLE_SUBJECTS["fashion-cap"] = "স্টাইলিশ বেসবল ক্যাপ";
  SAMPLE_MAP["ফেস ওয়াশের সতেজ সকাল"] = "skincare-facewash";
  SAMPLE_SUBJECTS["skincare-facewash"] = "ফেস ওয়াশের টিউব ও ফেনা";
  SAMPLE_MAP["মেহেদির রঙিন উৎসব"] = "skincare-mehndi";
  SAMPLE_SUBJECTS["skincare-mehndi"] = "মেহেদির কোণ ও মেহেদি পাতা";
  SAMPLE_MAP["বডি স্প্রের সারাদিন সুবাস"] = "skincare-bodyspray";
  SAMPLE_SUBJECTS["skincare-bodyspray"] = "বডি স্প্রের বোতল";
  SAMPLE_MAP["টোনারের ত্বক-প্রস্তুতি"] = "skincare-toner";
  SAMPLE_SUBJECTS["skincare-toner"] = "টোনারের বোতল ও কটন প্যাড";
  SAMPLE_MAP["হেয়ার সিরামের সিল্কি ঝলক"] = "skincare-hairserum";
  SAMPLE_SUBJECTS["skincare-hairserum"] = "হেয়ার সিরামের বোতল";
  SAMPLE_MAP["বেবি লোশনের কোমল যত্ন"] = "skincare-babylotion";
  SAMPLE_SUBJECTS["skincare-babylotion"] = "বেবি লোশনের বোতল ও নরম তোয়ালে";
  SAMPLE_MAP["হোটেলের আরামদায়ক রাত"] = "travel-hotel";
  SAMPLE_SUBJECTS["travel-hotel"] = "বিলাসবহুল হোটেল রুমের বিছানা";
  SAMPLE_MAP["ক্যাম্পিংয়ের তারাভরা রাত"] = "travel-camping";
  SAMPLE_SUBJECTS["travel-camping"] = "তাঁবু ও ক্যাম্পফায়ার পাহাড়ের কোলে";
  SAMPLE_MAP["হানিমুনের রোমান্টিক সফর"] = "travel-honeymoon";
  SAMPLE_SUBJECTS["travel-honeymoon"] = "সমুদ্রপাড়ে সাজানো ডিনার টেবিল ও ফুল";
  SAMPLE_MAP["ট্রেনের জানালায় বাংলাদেশ"] = "travel-train";
  SAMPLE_SUBJECTS["travel-train"] = "সবুজ মাঠের মাঝে চলন্ত ট্রেন";
  SAMPLE_MAP["ভিসার সহজ প্রসেসিং"] = "travel-visa";
  SAMPLE_SUBJECTS["travel-visa"] = "পাসপোর্ট ও বিমানের টিকিট টেবিলে";
  SAMPLE_MAP["পরিবার নিয়ে ছুটির আনন্দ"] = "travel-family";
  SAMPLE_SUBJECTS["travel-family"] = "পিকনিক বাস্কেট ও স্যুটকেস সবুজ পার্কে";
  SAMPLE_MAP["চুড়ির রিনঝিন শব্দ"] = "jewellery-bangle";
  SAMPLE_SUBJECTS["jewellery-bangle"] = "সোনার চুড়ির সেট";
  SAMPLE_MAP["নাকফুলের ছোট্ট ঝলক"] = "jewellery-nosepin";
  SAMPLE_SUBJECTS["jewellery-nosepin"] = "হীরার নাকফুল";
  SAMPLE_MAP["সোনার চেইনের আভিজাত্য"] = "jewellery-chain";
  SAMPLE_SUBJECTS["jewellery-chain"] = "সোনার চেইন গলার হার";
  SAMPLE_MAP["নূপুরের মিষ্টি ছন্দ"] = "jewellery-anklet";
  SAMPLE_SUBJECTS["jewellery-anklet"] = "রুপার নূপুর জোড়া";
  SAMPLE_MAP["ব্রেসলেটের আধুনিক স্টাইল"] = "jewellery-bracelet";
  SAMPLE_SUBJECTS["jewellery-bracelet"] = "আধুনিক সোনার ব্রেসলেট";
  SAMPLE_MAP["কনের সম্পূর্ণ সাজ"] = "jewellery-bridal";
  SAMPLE_SUBJECTS["jewellery-bridal"] = "কনের সোনার গহনার সম্পূর্ণ সেট";
  SAMPLE_MAP["ড্রাইভিং শেখার আত্মবিশ্বাস"] = "service-driving";
  SAMPLE_SUBJECTS["service-driving"] = "প্রশিক্ষণ গাড়ি ও স্টিয়ারিং";
  SAMPLE_MAP["ক্যাটারিংয়ের রাজকীয় আয়োজন"] = "service-catering";
  SAMPLE_SUBJECTS["service-catering"] = "সাজানো বুফে খাবারের টেবিল";
  SAMPLE_MAP["ক্লিনিংয়ের ঝকঝকে ঘর"] = "service-cleaning";
  SAMPLE_SUBJECTS["service-cleaning"] = "পরিষ্কার ঝকঝকে বসার ঘর ও ক্লিনিং সরঞ্জাম";
  SAMPLE_MAP["বেকারির তাজা সুগন্ধ"] = "service-bakery";
  SAMPLE_SUBJECTS["service-bakery"] = "তাজা রুটি ও পেস্ট্রির ঝুড়ি";
  SAMPLE_MAP["টেইলারিংয়ের নিখুঁত ফিটিং"] = "service-tailoring";
  SAMPLE_SUBJECTS["service-tailoring"] = "সেলাই মেশিন ও রঙিন কাপড়";
  SAMPLE_MAP["প্রিন্টিংয়ের ঝকঝকে রঙ"] = "service-printing";
  SAMPLE_SUBJECTS["service-printing"] = "রঙিন ছাপানো পোস্টার ও প্রিন্টার";

  /* 9 layout archetypes — assigned rotating per category (offset by
     category) so adjacent cards never share a layout, in the default
     view or within any category. Each style's sample poster and its
     customer command both follow its archetype. */
  var ARCHETYPES = {
    A: { name: 'headline-left', layout: 'headline on the left, huge product hero on the right half, bright light background, glossy surface with soft reflection', text: 'left side, left-aligned, dark ink colour, lots of whitespace around it' },
    B: { name: 'center-hero', layout: 'product huge and centred in the lower two-thirds, symmetrical studio composition, soft spotlight from above', text: 'top centre, centre-aligned, dark ink colour, clear space above the product' },
    C: { name: 'product-left', layout: 'huge product hero on the left half, bright light background, glossy surface with soft reflection', text: 'right side, left-aligned, dark ink colour, lots of whitespace around it' },
    D: { name: 'dark-premium', layout: 'dark premium background (deep ink-teal, charcoal or deep maroon), product centre-right under a dramatic soft spotlight, cinematic shadows', text: 'left side, elegant cream and gold typography glowing softly against the dark background' },
    E: { name: 'bold-colour', layout: 'bold solid colour background (deep green, maroon, navy or mustard, chosen to suit the product), product large across the bottom half on a matching colour surface', text: 'top, centre-aligned, bold cream or white typography with strong contrast' },
    F: { name: 'flat-lay', layout: 'top-down flat-lay photographed directly from above, product arranged diagonally on a styled surface with props around it', text: 'top corner in the empty surface space, dark ink colour, compact and elegant' },
    G: { name: 'close-up', layout: 'extreme close-up crop: the product fills one half of the frame edge-to-edge, shallow depth of field, fine detail and texture visible', text: 'in the clean whitespace of the other half, dark ink colour, vertically centred' },
    H: { name: 'minimal-whitespace', layout: 'ultra-minimal composition with vast empty whitespace, product small and refined in the bottom-right corner, one soft shadow', text: 'top-left, very large headline, dark ink colour, generous empty space below it' },
    I: { name: 'diagonal-dynamic', layout: 'dynamic diagonal composition: product tilted along a diagonal axis, splash/steam/light element sweeping across the frame corner to corner, energetic movement', text: 'bottom, left-aligned, dark ink colour on the clean lower area' }
  };
  var ARCHETYPE_KEYS = ['A','B','C','D','E','F','G','H','I'];

  var PAGE_SIZE = 9;
  /* Pure pagination helper (unit-testable): first PAGE_SIZE, then +9. */
  function paginate(list, shown) {
    var n = Math.max(PAGE_SIZE, shown || PAGE_SIZE);
    var visible = list.slice(0, n);
    return {
      visible: visible,
      shownCount: visible.length,
      total: list.length,
      hasMore: visible.length < list.length,
      nextShown: n + PAGE_SIZE
    };
  }

  /* Fashion editorial style (inside ফ্যাশন; user's RICCA-type
     references, original poster): elegant serif brand label top
     corner, Shop Now pill, English serif headline, maroon bottom
     strip with spaced website. NO person at all (user decision
     2026-12-11: only the watch editorial style is kept; the other
     8 editorial styles with a model/person were removed).
     English headline is the default; headlineBn is the Bangla
     alternative. */
  var EDITORIAL_RAW = [
    /* [name, scene, movement, props, mood, headlineEn, headlineBn, keywords, palette, sample] */
    ['ঘড়ির এডিটোরিয়াল ক্লোজ-আপ', 'dark maroon-cream editorial backdrop with city-light bokeh', 'soft light sweeping slowly across the watch face', 'velvet cushion and gold reflections', 'precise, rich and confident', 'Time, Styled By You', 'সময় এখন আপনার স্টাইলে!', 'ঘড়ি watch wristwatch editorial এডিটোরিয়াল editorial', 0, 'custom-watch']
  ];
  EDITORIAL_RAW.forEach(function (r) {
    SAMPLE_MAP[r[0]] = r[9];
  });
  SAMPLE_SUBJECTS['custom-watch'] = 'হাতঘড়ি ক্লোজ-আপ, মানুষ নেই';

  var STYLES = [];
  Object.keys(RAW).forEach(function (cat, catIndex) {
    RAW[cat].forEach(function (r, i) {
      var archetype = ARCHETYPE_KEYS[(i + catIndex) % ARCHETYPE_KEYS.length];
      STYLES.push({
        id: 'style-' + (STYLES.length + 1),
        name: r[0],
        category: cat,
        scene: r[1],
        movement: r[2],
        props: r[3],
        mood: r[4],
        composition: archetype,
        archetype: archetype,
        layout: ARCHETYPES[archetype].layout,
        headline: r[6],
        keywords: r[7],
        palette: PALETTES[r[8]],
        priceSuggested: r[9] === 'price',
        sample: SAMPLE_MAP[r[0]] || '',
        fields: ['ব্র্যান্ড', 'প্রোডাক্টের নাম', 'হেডলাইন', 'সাব-লাইন']
      });
    });
  });

  /* Append the fashion-editorial style last so existing style ids/archetypes
     stay unchanged. Archetypes rotate starting after the previous
     style's, so adjacent cards never share a layout. */
  EDITORIAL_RAW.forEach(function (r, i) {
    var archetype = ARCHETYPE_KEYS[(i + 4) % ARCHETYPE_KEYS.length];
    STYLES.push({
      id: 'style-' + (STYLES.length + 1),
      name: r[0],
      category: 'ফ্যাশন',
      editorial: true,
      scene: r[1],
      movement: r[2],
      props: r[3],
      mood: r[4],
      composition: archetype,
      archetype: archetype,
      layout: 'premium fashion-editorial layout: elegant serif brand label in the top corner, small Shop Now pill, big English serif headline, dark maroon bottom strip with spaced website text, thin floral line art in the corners',
      headline: r[5],
      headlineBn: r[6],
      keywords: r[7],
      palette: PALETTES[r[8]],
      priceSuggested: false,
      sample: r[9],
      fields: ['ব্র্যান্ড', 'প্রোডাক্টের নাম', 'হেডলাইন', 'সাব-লাইন']
    });
  });


  /* Comparison photo-card styles (user request 2026-12-14): two
     products / two sides in one premium card — glass vs steel,
     ours vs ordinary, before-after, combo etc. Honest comparison
     only: the other side is never faked dirty/rusty/damaged.
     [name, scene, movement, props, mood, headline, keywords, palette,
      sample, compareLayout, leftLabel, rightLabel, pointsPerSide] */
  var COMPARISON_RAW = [
    ['গ্লাস বনাম স্টিল', 'bright cream studio backdrop with soft golden window light, clean split scene', 'gentle steam curling up on the glass side, soft light sparkles on the steel side', 'a few mint leaves and water droplets, softly blurred', 'clean, honest and premium', 'গ্লাস বনাম স্টিল — কোনটা ভালো?', 'কম্পারিজন comparison vs গ্লাস glass স্টিল steel কেটলি kettle', 7, 'compare-glass-steel', 'vs-split', 'গ্লাস', 'স্টিল', 0],
    ['সাধারণটা বনাম আমাদেরটা', 'warm cream backdrop, our side brighter with golden light, other side calm and muted', 'soft golden sparkles drifting over our product side only', 'minimal props, lots of whitespace', 'confident, honest and premium', 'একবার দেখলেই বুঝবেন পার্থক্য!', 'কম্পারিজন comparison আমাদেরটা সাধারণটা পার্থক্য', 0, 'compare-ours', 'muted-split', 'সাধারণটা', 'আমাদেরটা', 3],
    ['আগে বনাম পরে', 'soft cream backdrop with a before/after slider feel, gentle morning light', 'delicate petals and light sparkles on the after side', 'minimal props, clean surface', 'hopeful, clean and premium', 'যত্নে বদলে যাক প্রতিদিন!', 'কম্পারিজন comparison আগে পরে before after', 4, 'compare-before-after', 'before-after', 'আগে', 'পরে', 0],
    ['প্রিমিয়াম বনাম সস্তা', 'elegant ivory backdrop, premium side under a soft spotlight', 'a slow sweep of golden light across the premium product', 'nothing else, maximum whitespace', 'luxurious, honest and minimal', 'দাম নয়, মানটাই আসল!', 'কম্পারিজন comparison প্রিমিয়াম premium সস্তা মান', 6, 'compare-premium', 'top-bottom', 'সস্তা', 'প্রিমিয়াম', 3],
    ['ভেতর-বাইরে তুলনা', 'bright clean backdrop, two calm horizontal rows with rounded corners', 'soft light reflections and tiny sparkles', 'minimal props, lots of breathing space', 'clean, trustworthy and premium', 'ভেতরেও যত্ন, বাইরেও সৌন্দর্য!', 'কম্পারিজন comparison ভেতর বাইরে inside outside', 3, 'compare-inside-outside', 'rows', 'ভেতরে', 'বাইরে', 0],
    ['দুই প্রোডাক্ট VS', 'airy pale-blue studio backdrop with soft circular bokeh, split scene', 'translucent sound-wave rings and light particles around both products', 'glossy surface reflection only', 'energetic, clean and modern', 'কোনটা আপনার পছন্দ?', 'কম্পারিজন comparison vs দুই প্রোডাক্ট পছন্দ', 3, 'compare-vs', 'vs-split', 'ইয়ারবাড', 'নেকব্যান্ড', 0],
    ['ছোট বনাম বড়', 'minimal cream backdrop, same product shown small on one side and huge on the other', 'soft spotlight sweep across the big product', 'nothing else, gallery-like whitespace', 'minimal, confident and premium', 'সাইজ যেটাই হোক, কাজে সেরা!', 'কম্পারিজন comparison ছোট বড় সাইজ size', 6, 'compare-small-big', 'small-big', 'ছোট', 'বড়', 0],
    ['হালকা বনাম ভারী', 'bright sandy backdrop with soft summer sunlight, clean split scene', 'sparkling light reflections dancing around the light product', 'soft palm-leaf shadows at the edge', 'fresh, honest and premium', 'হালকা মানেই আরাম বেশি!', 'কম্পারিজন comparison হালকা ভারী ওজন light heavy', 0, 'compare-light-heavy', 'split', 'হালকা', 'ভারী', 0],
    ['নতুন বনাম পুরোনো', 'elegant cream backdrop, new side brighter with a soft teal glow', 'fine light particles rising over the new product', 'minimal props, clean surface', 'modern, honest and premium', 'নতুন যুগের নতুন স্টাইল!', 'কম্পারিজন comparison নতুন পুরোনো new old আপগ্রেড', 7, 'compare-new-old', 'vs-split', 'পুরোনো', 'নতুন', 0],
    ['আসল বনাম নকল সতর্কতা', 'clean ivory backdrop, real side under a golden spotlight, other side calm and muted', 'fine golden sparkles over the real product only', 'soft silk folds at the base, minimal', 'trustworthy, honest and premium', 'আসল চিনুন, নিশ্চিন্তে কিনুন!', 'কম্পারিজন comparison আসল নকল সতর্কতা original fake', 6, 'compare-real-fake', 'muted-split', 'নকল', 'আসল', 3],
    ['একটা বনাম কম্বো', 'warm cream backdrop, single product on the left, combo pack stacked on the right', 'gentle steam and golden sparkles over the combo side', 'minimal props, clean surface', 'warm, generous and premium', 'কম্বোতে সাশ্রয় আরও বেশি!', 'কম্পারিজন comparison কম্বো combo প্যাক সাশ্রয়', 0, 'compare-combo', 'combo', 'একটা', 'কম্বো প্যাক', 0],
    ['ডায়াগোনাল কম্পারিজন', 'bright clean kitchen backdrop split along a bold diagonal line', 'steam and light sparkles sweeping along the diagonal', 'fresh herbs and droplets, softly blurred', 'dynamic, clean and premium', 'রান্নাঘরে কোনটা আগে চাই?', 'কম্পারিজন comparison ডায়াগোনাল diagonal vs', 1, 'compare-diagonal', 'diagonal', 'ব্লেন্ডার', 'এয়ার ফ্রায়ার', 0]
  ];
  COMPARISON_RAW.forEach(function (r) { SAMPLE_MAP[r[0]] = r[8]; });
  SAMPLE_SUBJECTS['compare-glass-steel'] = 'গ্লাস কেটলি বনাম স্টিলের পাত্র, VS ব্যাজ';
  SAMPLE_SUBJECTS['compare-ours'] = 'সাধারণ গুড় বনাম আমাদের মধুর জার';
  SAMPLE_SUBJECTS['compare-before-after'] = 'আগে গোলাপ সাবান, পরে সিরাম — স্লাইডার হাতল';
  SAMPLE_SUBJECTS['compare-premium'] = 'উপরে ওয়ালেট, নিচে প্রিমিয়াম হ্যান্ডব্যাগ';
  SAMPLE_SUBJECTS['compare-inside-outside'] = 'ভেতরে ফ্রিজের সবজি, বাইরে ওয়াশিং মেশিন';
  SAMPLE_SUBJECTS['compare-vs'] = 'ইয়ারবাড বনাম নেকব্যান্ড, VS ব্যাজ';
  SAMPLE_SUBJECTS['compare-small-big'] = 'একই ঘড়ি ছোট ও বড় আকারে';
  SAMPLE_SUBJECTS['compare-light-heavy'] = 'হালকা ক্যাপ বনাম ভারী স্নিকার';
  SAMPLE_SUBJECTS['compare-new-old'] = 'পুরোনো হাতঘড়ি বনাম নতুন স্মার্টওয়াচ';
  SAMPLE_SUBJECTS['compare-real-fake'] = 'নকল রুপার হার বনাম আসল সোনার সেট';
  SAMPLE_SUBJECTS['compare-combo'] = 'এক কাপ চা বনাম কফি ও খেজুরের কম্বো';
  SAMPLE_SUBJECTS['compare-diagonal'] = 'ডায়াগোনাল ভাগে ব্লেন্ডার বনাম এয়ার ফ্রায়ার';


  /* Append comparison styles last so existing style ids/archetypes
     stay unchanged. */
  COMPARISON_RAW.forEach(function (r, i) {
    var archetype = ARCHETYPE_KEYS[(i + 5) % ARCHETYPE_KEYS.length];
    STYLES.push({
      id: 'style-' + (STYLES.length + 1),
      name: r[0],
      category: 'কম্পারিজন',
      comparison: true,
      compareLayout: r[9],
      leftLabel: r[10],
      rightLabel: r[11],
      pointsPerSide: r[12] || 0,
      scene: r[1],
      movement: r[2],
      props: r[3],
      mood: r[4],
      composition: archetype,
      archetype: archetype,
      layout: 'premium comparison photo-card layout (' + r[9] + '): two clearly labelled sides, headline on top, tasteful VS element, clean split, no clutter',
      headline: r[5],
      keywords: r[6],
      palette: PALETTES[r[7]],
      priceSuggested: false,
      sample: r[8],
      fields: ['ব্র্যান্ড', 'প্রোডাক্টের নাম', 'দ্বিতীয় প্রোডাক্ট', 'বাম লেবেল', 'ডান লেবেল', 'হেডলাইন', 'সাব-লাইন']
    });
  });

  /* Book marketing photo-card styles (user request 2026-12-14):
     নতুন বই, কভার হিরো, উক্তি, লেখক, প্রি-অর্ডার, বান্ডল, পড়ার আবহ,
     ইসলামিক, উপন্যাস, শিশুতোষ, গাইড, বেস্টসেলার. The customer's
     book cover must stay EXACTLY as provided; author shown by name
     typography only (no face/photo — halal).
     [name, scene, movement, props, mood, headline, keywords, palette,
      sample, bookLayout] */
  var BOOK_RAW = [
    ['নতুন বই প্রকাশ', 'bright cream studio backdrop with soft golden window light, celebratory launch mood', 'soft golden petals and fine sparkles drifting down around the book', 'a few white flowers and a ribbon, softly blurred', 'joyful, premium and literary', 'নতুন বই এসে গেছে!', 'বই book নতুন প্রকাশ launch boi', 6, 'book-new-release', 'new-release'],
    ['বইয়ের কভার হিরো', 'elegant cream backdrop, the book as a realistic 3D mockup under a soft spotlight', 'a slow sweep of golden light across the cover', 'glossy surface reflection only, maximum whitespace', 'bold, premium and minimal', 'এক মলাটেই মুগ্ধতা!', 'বই book কভার cover মলাট mockup', 7, 'book-cover-hero', 'cover-hero'],
    ['উক্তি কার্ড', 'calm warm reading-table scene, soft window light, open book with blank pages', 'delicate light particles floating in the sunbeam', 'a cup of tea and reading glasses beside the book', 'thoughtful, calm and literary', 'এক লাইনেই মন ছুঁয়ে যাক!', 'বই book উক্তি quote কবিতা লাইন', 8, 'book-quote', 'quote'],
    ['লেখক পরিচিতি', 'elegant library backdrop softly blurred, warm golden light, stack of hardcover books', 'fine golden dust particles in the light', 'a fountain pen and blank brass nameplate in front', 'respectful, premium and literary', 'লেখকের কলমে নতুন গল্প!', 'বই book লেখক author পরিচিতি', 6, 'book-author', 'author'],
    ['প্রি-অর্ডার', 'soft cream backdrop, book presented gift-style with ribbon and bookmark', 'gentle golden sparkles rising around the book', 'a blurred blank calendar page behind, white flowers', 'eager, premium and clean', 'প্রি-অর্ডার চলছে এখনই!', 'বই book প্রি-অর্ডার preorder অর্ডার', 1, 'book-preorder', 'preorder'],
    ['বইয়ের সেট/বান্ডল', 'warm cream backdrop, a fanned set of hardcover books stacked artfully', 'soft golden light sweeping across the spines', 'a ribbon tying the set, minimal props', 'generous, premium and literary', 'পুরো সেট একসাথে!', 'বই book সেট set বান্ডল bundle সিরিজ', 0, 'book-bundle', 'bundle'],
    ['পড়ার আবহ', 'top-down flat-lay on a cosy surface, open book, tea cup, knitted blanket corner', 'soft autumn leaves drifting at the edge', 'reading glasses and a small plant, softly blurred', 'cosy, calm and nostalgic', 'বই আর চায়ে বিকেলটা জমুক!', 'বই book পড়া reading চা আবহ flat-lay', 8, 'book-reading-mood', 'flat-lay'],
    ['ইসলামিক বই', 'serene cream backdrop with soft arch-shaped window light', 'soft golden light particles rising like dawn', 'prayer beads resting beside the book, white flowers', 'peaceful, respectful and premium', 'ঈমানি জ্ঞানের আলো!', 'বই book ইসলামিক islamic দ্বীনি সিরাত', 1, 'book-islamic', 'islamic'],
    ['উপন্যাস', 'moody literary scene by a rain-streaked window with soft bokeh lights', 'fine rain droplets sparkling on the glass', 'a single red rose beside the book', 'emotional, cinematic and premium', 'গল্পে ডুবে যান আজই!', 'বই book উপন্যাস novel গল্প', 2, 'book-novel', 'novel'],
    ['শিশুতোষ বই', 'bright cream backdrop, cheerful colourful book with rainbow and stars', 'colourful paper stars floating gently', 'colour pencils scattered at the base', 'joyful, bright and playful', 'ছোট্টদের রঙিন গল্পের জগৎ!', 'বই book শিশু kids ছোট্ট গল্পের বই', 3, 'book-kids', 'kids'],
    ['পাঠ্যবই/গাইড', 'clean bright study-desk backdrop, morning light, neat stack of textbooks', 'soft light rays and tiny dust particles in the air', 'open blank notebook, pencils and desk lamp', 'focused, trustworthy and clean', 'পরীক্ষায় সেরা প্রস্তুতি!', 'বই book পাঠ্যবই গাইড guide পরীক্ষা', 9, 'book-guide', 'guide'],
    ['বেস্টসেলার ব্যাজ স্টাইল', 'dark teal-cream gradient backdrop, book on a small pedestal under golden spotlight', 'fine golden sparkles drifting down', 'laurel wreath decoration beside the pedestal', 'proud, luxurious and premium', 'পাঠকদের ভালোবাসায় বেস্টসেলার!', 'বই book বেস্টসেলার bestseller জনপ্রিয়', 7, 'book-bestseller', 'bestseller'],
    /* Book-SELLING cards (warm ivory/pine/brick grading inspired by
       Mozhu page analysis; original designs). Lesson/word cards
       removed 2026-12-14 at user request — selling cards only.
       11th element 'warm' flags the premium grading palette. */
    ['দুই বইয়ের বান্ডল অফার', 'split panel — deep pine-green panel on one side with the two books tilted and overlapping, warm cream panel on the other side', 'soft warm spotlight glow behind the tilted covers', 'small taupe benefit chips and one circular price badge', 'generous, warm and premium', 'দুই বই একসাথে, সাশ্রয় বেশি!', 'বই book বান্ডল bundle অফার offer দুই সেট', 12, 'book-bundle-offer', 'bundle-offer', 'warm'],
    ['দাম অফার কার্ড', 'warm ivory-cream studio backdrop, the book huge as a realistic 3D mockup, one large elegant circular price badge beside it', 'soft warm spotlight glow behind the book and badge', 'muted gold hairline frame, small taupe benefit chip', 'exciting, warm and premium', 'বিশেষ দামে আজই সংগ্রহ করুন!', 'বই book দাম price অফার offer ছাড় discount', 12, 'book-price-offer', 'price-offer', 'warm'],
    ['ক্যাশ অন ডেলিভারি কার্ড', 'warm cream backdrop, the book standing proud beside a neat parcel box with a bookmark', 'soft golden light sweep across the cover', 'taupe trust chips and a small brick-red cash-on-delivery pill', 'trustworthy, warm and premium', 'আগে বই হাতে পান, পরে টাকা দিন!', 'বই book ক্যাশ অন ডেলিভারি cod cash delivery অর্ডার', 12, 'book-cod', 'cod', 'warm'],
    ['সারা দেশে ডেলিভারি', 'warm ivory backdrop, the book beside a softly blurred Bangladesh map silhouette in sage tones', 'gentle golden route line arcing across the scene', 'small location pins and a delivery parcel, minimal', 'reassuring, warm and premium', 'সারা দেশে ডেলিভারি পৌঁছে যাবে!', 'বই book ডেলিভারি delivery সারা দেশ parcel', 12, 'book-delivery', 'delivery', 'warm'],
    ['ভেতরের পৃষ্ঠা প্রিভিউ', 'warm cream reading-table scene, the book open showing clean readable inner pages beside the cover', 'soft window light falling across the open pages', 'reading glasses and a bookmark resting nearby', 'inviting, warm and premium', 'ভেতরের পৃষ্ঠা দেখে নিন!', 'বই book ভেতর পৃষ্ঠা preview পেজ inside pages', 12, 'book-inside-pages', 'inside-pages', 'warm'],
    ['সূচিপত্র/কী কী আছে', 'warm ivory backdrop, the book on one side and a clean contents list card on the other side', 'soft warm light across the list card', 'muted gold hairlines between contents rows, sage row tints', 'clear, organised and premium', 'বইটিতে কী কী আছে দেখুন!', 'বই book সূচিপত্র contents অধ্যায় chapter কী আছে', 12, 'book-contents', 'contents', 'warm'],
    ['পাঠকের রিভিউ কার্ড', 'warm cream backdrop, the book on a small pedestal with a white reader-review quote card beside it', 'fine golden sparkles drifting gently', 'five gold stars and a large elegant quote mark', 'loved, warm and premium', 'পাঠকরা যা বলছেন!', 'বই book রিভিউ review পাঠক মতামত stars', 12, 'book-review', 'review', 'warm'],
    ['কেন এই বই', 'split composition — the book hero on one side, three short benefit points with gold ticks on warm cream on the other side', 'soft warm spotlight behind the book', 'taupe benefit chips, muted gold hairlines', 'convincing, warm and premium', 'কেন এই বইটি পড়বেন?', 'বই book কেন why উপকার benefit সুবিধা', 12, 'book-why', 'why-book', 'warm'],
    ['স্টক সীমিত/অর্ডার করুন', 'warm ivory backdrop, the book huge with a brick-red limited-stock pill and one bold order call-to-action pill', 'urgent but soft golden glow behind the book', 'small stack of remaining copies beside the hero book', 'urgent, warm and premium', 'স্টক সীমিত, এখনই অর্ডার করুন!', 'বই book স্টক সীমিত limited অর্ডার order hurry', 12, 'book-limited', 'limited-stock', 'warm'],
    ['উপহার হিসেবে বই', 'warm cream backdrop, the book gift-wrapped with an elegant ribbon and a blank gift tag', 'soft golden sparkles and petals drifting', 'white flowers and a greeting card beside the book', 'heartfelt, warm and premium', 'প্রিয়জনকে বই উপহার দিন!', 'বই book উপহার gift প্রিয়জন gift wrap', 12, 'book-gift', 'gift', 'warm'],
    ['স্বাক্ষরসহ বিশেষ সংস্করণ', 'warm ivory backdrop, the book open to a title page with an elegant author signature, fountain pen resting beside it', 'soft warm light across the signed page', 'muted gold seal and ribbon bookmark', 'exclusive, warm and premium', 'লেখকের স্বাক্ষরসহ বিশেষ সংস্করণ!', 'বই book স্বাক্ষর signed বিশেষ সংস্করণ edition লেখক', 12, 'book-signed', 'signed-edition', 'warm'],
    ['ছাত্রদের জন্য অফার', 'bright warm study-desk backdrop, the book with notebook and pencils, one student-offer badge', 'morning golden light across the desk', 'taupe chips and a small brick-red offer pill', 'encouraging, warm and premium', 'ছাত্রদের জন্য বিশেষ ছাড়!', 'বই book ছাত্র student অফার ছাড় পড়াশোনা', 12, 'book-student-offer', 'student-offer', 'warm'],
    ['একসাথে কিনলে ছাড়', 'warm cream backdrop, two or three books fanned together as a combo with a combo-discount badge', 'soft warm spotlight glow behind the fanned covers', 'small taupe chips showing single vs combo saving', 'generous, warm and premium', 'একসাথে কিনলেই বাড়তি ছাড়!', 'বই book কম্বো combo একসাথে ছাড় discount সেট', 12, 'book-combo-discount', 'combo-discount', 'warm'],
    ['ভাষা শেখার প্রিমিয়াম কভার হিরো', 'warm ivory-cream studio backdrop, the book huge as a realistic 3D mockup, deep pine-green and brick-red accents rationed to small details', 'slow sweep of warm golden light across the cover', 'glossy surface reflection, soft shadow, maximum whitespace', 'bold, warm and premium', 'নতুন ভাষা, নতুন দরজা!', 'বই book ভাষা language কভার cover হিরো শেখা', 12, 'book-language-hero', 'language-hero', 'warm']
  ];
  BOOK_RAW.forEach(function (r) { SAMPLE_MAP[r[0]] = r[8]; });
  SAMPLE_SUBJECTS['book-new-release'] = 'নতুন বই, সোনালি পাপড়ি ঝরছে';
  SAMPLE_SUBJECTS['book-cover-hero'] = '3D বইয়ের মকআপ, ডিপ-টিল কভার';
  SAMPLE_SUBJECTS['book-quote'] = 'খোলা বই, চা ও চশমা';
  SAMPLE_SUBJECTS['book-author'] = 'বইয়ের স্তূপ, কলম ও নেমপ্লেট (মানুষ নেই)';
  SAMPLE_SUBJECTS['book-preorder'] = 'রিবন বাঁধা বই, প্রি-অর্ডার';
  SAMPLE_SUBJECTS['book-bundle'] = 'চারটা বইয়ের সেট ফ্যান করে সাজানো';
  SAMPLE_SUBJECTS['book-reading-mood'] = 'ফ্ল্যাট-লেই খোলা বই ও চা';
  SAMPLE_SUBJECTS['book-islamic'] = 'সবুজ-সোনালি জ্যামিতিক কভারের বই, তসবিহ';
  SAMPLE_SUBJECTS['book-novel'] = 'বৃষ্টির জানালার পাশে উপন্যাস ও গোলাপ';
  SAMPLE_SUBJECTS['book-kids'] = 'রংধনু-তারা আঁকা শিশুতোষ বই';
  SAMPLE_SUBJECTS['book-guide'] = 'পাঠ্যবইয়ের স্তূপ, নোটবুক ও ল্যাম্প';
  SAMPLE_SUBJECTS['book-bestseller'] = 'পেডেস্টালে বই, সোনালি স্পটলাইট';
  SAMPLE_SUBJECTS['book-bundle-offer'] = 'স্প্লিট প্যানেলে হেলানো দুই বই, প্রাইস ব্যাজ';
  SAMPLE_SUBJECTS['book-price-offer'] = 'বইয়ের পাশে বড় দামের ব্যাজ, পুরনো দাম কাটা';
  SAMPLE_SUBJECTS['book-cod'] = 'বই ও পার্সেল, ক্যাশ অন ডেলিভারি চিপ';
  SAMPLE_SUBJECTS['book-delivery'] = 'বই ও ডেলিভারি পিন, সারা দেশে পৌঁছানো';
  SAMPLE_SUBJECTS['book-inside-pages'] = 'খোলা বইয়ের ভেতরের পৃষ্ঠা';
  SAMPLE_SUBJECTS['book-contents'] = 'বইয়ের পাশে সূচিপত্রের তালিকা';
  SAMPLE_SUBJECTS['book-review'] = 'পাঁচ তারা ও পাঠকের উক্তির কার্ড';
  SAMPLE_SUBJECTS['book-why'] = 'তিনটি উপকারের পয়েন্টসহ বই';
  SAMPLE_SUBJECTS['book-limited'] = 'স্টক সীমিত পিল ও অর্ডার বাটন';
  SAMPLE_SUBJECTS['book-gift'] = 'রিবন বাঁধা উপহারের বই';
  SAMPLE_SUBJECTS['book-signed'] = 'স্বাক্ষরসহ খোলা বই ও কলম';
  SAMPLE_SUBJECTS['book-student-offer'] = 'পড়ার টেবিলে বই, ছাত্র অফার ব্যাজ';
  SAMPLE_SUBJECTS['book-combo-discount'] = 'কম্বো বইয়ের সেট, ছাড়ের ব্যাজ';
  SAMPLE_SUBJECTS['book-language-hero'] = 'ওয়ার্ম ক্রিমে ভাষা বইয়ের 3D কভার হিরো';

  /* Append book styles last so existing style ids/archetypes stay
     unchanged. */
  BOOK_RAW.forEach(function (r, i) {
    var archetype = ARCHETYPE_KEYS[(i + 2) % ARCHETYPE_KEYS.length];
    STYLES.push({
      id: 'style-' + (STYLES.length + 1),
      name: r[0],
      category: 'বই মার্কেটিং',
      book: true,
      bookLayout: r[9],
      warmGrade: r[10] === 'warm',
      scene: r[1],
      movement: r[2],
      props: r[3],
      mood: r[4],
      composition: archetype,
      archetype: archetype,
      layout: 'premium book-marketing photo-card layout (' + r[9] + '): the book cover is the hero exactly as provided, realistic 3D mockup/lighting, headline on top, no clutter',
      headline: r[5],
      keywords: r[6],
      palette: PALETTES[r[7]],
      priceSuggested: false,
      sample: r[8],
      fields: ['ব্র্যান্ড', 'বইয়ের নাম', 'লেখকের নাম', 'হেডলাইন', 'সাব-লাইন']
    });
  });

  function byId(id) {
    for (var i = 0; i < STYLES.length; i++) if (STYLES[i].id === id) return STYLES[i];
    return STYLES[0];
  }

  function search(query, category, favIds, favOnly) {
    var q = (query || '').trim().toLowerCase();
    return STYLES.filter(function (s) {
      if (category && category !== 'সব' && s.category !== category) return false;
      if (favOnly && favIds.indexOf(s.id) === -1) return false;
      if (!q) return true;
      var hay = (s.name + ' ' + s.category + ' ' + s.keywords + ' ' + s.headline + ' ' + (s.headlineBn || '')).toLowerCase();
      return q.split(/\s+/).every(function (w) { return hay.indexOf(w) !== -1; });
    });
  }

  function countByCategory() {
    var out = {};
    STYLES.forEach(function (s) { out[s.category] = (out[s.category] || 0) + 1; });
    return out;
  }

  var api = {
    CATEGORIES: CATEGORIES, PALETTES: PALETTES, STYLES: STYLES,
    HEADLINE_CHIPS: HEADLINE_CHIPS, SAMPLE_MAP: SAMPLE_MAP,
    ARCHETYPES: ARCHETYPES, ARCHETYPE_KEYS: ARCHETYPE_KEYS,
    SAMPLE_SUBJECTS: SAMPLE_SUBJECTS, PAGE_SIZE: PAGE_SIZE, paginate: paginate,
    byId: byId, search: search,
    countByCategory: countByCategory
  };
  global.DSPromptStyles = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

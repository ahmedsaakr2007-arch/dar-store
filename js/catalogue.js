"use strict";
const DAR_ADDITIONS = [
  {
    "id": "square-spray",
    "name": "بخاخ عطر بغطاء نحاسي",
    "cat": "perfumes",
    "price": 690,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": true,
    "desc": "زجاجة عطر شفافة مستطيلة بغطاء نحاسي وبطاقة فارغة.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "قطعة",
        "delta": 0
      }
    ],
    "img": "assets/dar-square-spray.webp",
    "alt": "زجاجة عطر شفافة مستطيلة بغطاء نحاسي وبطاقة فارغة",
    "source": "https://www.pexels.com/photo/a-perfume-bottle-with-an-empty-label-15574229/"
  },
  {
    "id": "sand-spray",
    "name": "بخاخ عطر مربع",
    "cat": "perfumes",
    "price": 795,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "زجاجة عطر مربعة شفافة بغطاء معدني وبطاقة بيضاء على الرمل.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "قطعة",
        "delta": 0
      }
    ],
    "img": "assets/dar-sand-spray.webp",
    "alt": "زجاجة عطر مربعة شفافة بغطاء معدني وبطاقة بيضاء على الرمل",
    "source": "https://www.pexels.com/photo/close-up-shot-of-a-perfume-bottle-on-the-sand-8361545/"
  },
  {
    "id": "round-spray",
    "name": "زجاجة عطر بقطّارة",
    "cat": "perfumes",
    "price": 750,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "زجاجة عطر بلون كهرماني مع قطّارة وبطاقة دائرية بيضاء.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "قطعة",
        "delta": 0
      }
    ],
    "img": "assets/dar-round-spray.webp",
    "alt": "زجاجة عطر بلون كهرماني وبطاقة دائرية بيضاء على غلاف",
    "source": "https://www.pexels.com/photo/perfume-bottle-on-top-of-a-folder-7670691/"
  },
  {
    "id": "roll-set",
    "name": "طقم عبوات عطر رول",
    "cat": "perfumes",
    "price": 195,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "طقم عبوات رول زجاجية كهرمانية. العبوات فارغة، للملء بالعطر المفضل.",
    "ingredients": "ما يشمله المنتج موضح أعلاه.",
    "variants": [
      {
        "label": "طقم",
        "delta": 0
      }
    ],
    "img": "assets/dar-roll-set.webp",
    "alt": "طقم عبوات رول زجاجية كهرمانية",
    "source": "https://www.pexels.com/photo/brown-roller-bottles-in-close-up-photography-6693891/"
  },
  {
    "id": "amber-reeds",
    "name": "فواحة زجاجية كهرمانية",
    "cat": "gifts",
    "price": 490,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "أعواد طويلة في زجاجة مربعة تحمل سائلاً ذهبياً.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "قطعة",
        "delta": 0
      }
    ],
    "img": "assets/dar-amber-reeds.webp",
    "alt": "أعواد طويلة في زجاجة مربعة تحمل سائلاً ذهبياً",
    "source": "https://www.pexels.com/photo/sticks-in-jar-with-liquid-18987029/"
  },
  {
    "id": "clear-reeds",
    "name": "فواحة زجاجية شفافة",
    "cat": "gifts",
    "price": 450,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "أعواد عطر في فواحة زجاجية شفافة قصيرة.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "قطعة",
        "delta": 0
      }
    ],
    "img": "assets/dar-clear-reeds.webp",
    "alt": "أعواد عطر في فواحة زجاجية شفافة قصيرة",
    "source": "https://www.pexels.com/photo/sticks-in-glass-jar-8534248/"
  },
  {
    "id": "candle-trio",
    "name": "ثلاث شموع في زجاج داكن",
    "cat": "gifts",
    "price": 740,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": true,
    "desc": "ثلاث شموع بلون فاتح في أكواب زجاجية داكنة.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "طقم",
        "delta": 0
      }
    ],
    "img": "assets/dar-candle-trio.webp",
    "alt": "ثلاث شموع بلون فاتح في أكواب زجاجية داكنة",
    "source": "https://www.pexels.com/photo/candles-in-glass-containers-7004676/"
  },
  {
    "id": "glass-candle",
    "name": "شمعة في كوب كهرماني",
    "cat": "gifts",
    "price": 290,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "شمعة داخل كوب زجاجي كهرماني.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "قطعة",
        "delta": 0
      }
    ],
    "img": "assets/dar-glass-candle.webp",
    "alt": "شمعة داخل كوب زجاجي كهرماني",
    "source": "https://www.pexels.com/photo/candle-in-a-glass-container-7796988/"
  },
  {
    "id": "serum-duo",
    "name": "ثنائي السيروم بقطّارة",
    "cat": "skincare",
    "price": 495,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": true,
    "desc": "زجاجتا سيروم بقطّارة بملصقين أبيضين بلا اسم.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "طقم",
        "delta": 0
      }
    ],
    "img": "assets/dar-serum-duo.webp",
    "alt": "زجاجتا سيروم بقطّارة بملصقين أبيضين بلا اسم",
    "source": "https://www.pexels.com/photo/white-and-black-unlabeled-serum-bottles-8102135/"
  },
  {
    "id": "care-trio",
    "name": "طقم عبوات العناية",
    "cat": "gifts",
    "price": 640,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "زجاجتا عناية بلون بني وبرطمان بغطاء خشبي، مثل المجموعة الظاهرة في الصورة.",
    "ingredients": "ما يشمله المنتج موضح أعلاه.",
    "variants": [
      {
        "label": "طقم",
        "delta": 0
      }
    ],
    "img": "assets/dar-care-trio.webp",
    "alt": "زجاجتا عناية بلون بني وبرطمان بغطاء خشبي، مثل المجموعة الظاهرة في الصورة",
    "source": "https://www.pexels.com/photo/close-up-photo-of-bottles-and-a-jar-8101533/"
  },
  {
    "id": "amber-dropper",
    "name": "عبوة قطّارة زجاجية",
    "cat": "skincare",
    "price": 160,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "عبوة زجاجية كهرمانية بقطّارة فاتحة اللون. العبوة فارغة.",
    "ingredients": "ما يشمله المنتج موضح أعلاه.",
    "variants": [
      {
        "label": "قطعة",
        "delta": 0
      }
    ],
    "img": "assets/dar-amber-dropper.webp",
    "alt": "عبوة زجاجية كهرمانية بقطّارة فاتحة اللون",
    "source": "https://www.pexels.com/photo/close-up-of-amber-glass-dropper-bottles-35909808/"
  },
  {
    "id": "pink-roller",
    "name": "رولر وجه وحجر غوا شا وردي",
    "cat": "skincare",
    "price": 350,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "رولر وردي للوجه مع حجر غوا شا مطابق بجانب منشفة.",
    "ingredients": "ما يشمله المنتج موضح أعلاه.",
    "variants": [
      {
        "label": "طقم",
        "delta": 0
      }
    ],
    "img": "assets/dar-pink-roller.webp",
    "alt": "رولر وردي للوجه مع حجر غوا شا مطابق بجانب منشفة",
    "source": "https://www.pexels.com/photo/a-pink-facial-roller-and-gua-sha-6663677/"
  },
  {
    "id": "silicone-pad",
    "name": "وسادة تنظيف سيليكون",
    "cat": "skincare",
    "price": 125,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "وسادة تنظيف زرقاء صغيرة للوجه. الغسول الظاهر غير مرفق.",
    "ingredients": "ما يشمله المنتج موضح أعلاه.",
    "variants": [
      {
        "label": "قطعة",
        "delta": 0
      }
    ],
    "img": "assets/dar-silicone-pad.webp",
    "alt": "وسادة تنظيف زرقاء صغيرة للوجه",
    "source": "https://www.pexels.com/photo/facial-wash-on-silicone-cleansing-pad-9775328/"
  },
  {
    "id": "bar-set",
    "name": "تشكيلة صابون قالب",
    "cat": "skincare",
    "price": 270,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "تشكيلة من قوالب الصابون بألوان متعددة. الفرشاة وصحن العرض غير مرفقين.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "طقم",
        "delta": 0
      }
    ],
    "img": "assets/dar-bar-set.webp",
    "alt": "تشكيلة من قوالب الصابون بألوان متعددة",
    "source": "https://www.pexels.com/photo/a-stack-of-bar-soaps-on-ceramic-plate-7615805/"
  },
  {
    "id": "handmade-bars",
    "name": "ثنائي صابون يدوي",
    "cat": "skincare",
    "price": 220,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "قالبان من الصابون اليدوي، أحدهما فاتح والآخر داكن. أدوات التصوير غير مرفقة.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "طقم",
        "delta": 0
      }
    ],
    "img": "assets/dar-handmade-bars.webp",
    "alt": "قالبان من الصابون اليدوي، أحدهما فاتح والآخر داكن",
    "source": "https://www.pexels.com/photo/handmade-soap-prepared-on-wooden-board-near-organic-scrub-6621282/"
  },
  {
    "id": "bath-bombs",
    "name": "كرات فوّارة للاستحمام",
    "cat": "skincare",
    "price": 290,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "كرات استحمام بيضاء فوّارة. قطع الصابون وأدوات التصوير غير مرفقة.",
    "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
    "variants": [
      {
        "label": "طقم",
        "delta": 0
      }
    ],
    "img": "assets/dar-bath-bombs.webp",
    "alt": "كرات استحمام بيضاء فوّارة",
    "source": "https://www.pexels.com/photo/relaxation-luxury-gift-relax-6690195/"
  },
  {
    "id": "body-brush-duo",
    "name": "طقم أدوات الاستحمام",
    "cat": "skincare",
    "price": 330,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "فرشاتان للجسم مع قفاز تقشير وحجر خفاف، مثل الأدوات الأربع الظاهرة في الصورة.",
    "ingredients": "ما يشمله المنتج موضح أعلاه.",
    "variants": [
      {
        "label": "طقم",
        "delta": 0
      }
    ],
    "img": "assets/dar-body-brush-duo.webp",
    "alt": "فرشاتان للجسم مع قفاز تقشير وحجر خفاف، مثل الأدوات الأربع الظاهرة في الصورة",
    "source": "https://www.pexels.com/photo/body-brush-scrubbing-glove-and-beauty-products-10574792/"
  },
  {
    "id": "pumice-duo",
    "name": "إسفنجة استحمام مسامية",
    "cat": "skincare",
    "price": 210,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "إسفنجة استحمام بنية مسامية، الظاهرة على يمين الصورة. العبوات والمنشفة غير مرفقة.",
    "ingredients": "ما يشمله المنتج موضح أعلاه.",
    "variants": [
      {
        "label": "قطعة",
        "delta": 0
      }
    ],
    "img": "assets/dar-pumice-duo.webp",
    "alt": "إسفنجة استحمام بنية مسامية، الظاهرة على يمين الصورة",
    "source": "https://www.pexels.com/photo/still-life-with-a-pumice-and-a-sponge-8015835/"
  },
  {
    "id": "bath-sponge",
    "name": "إسفنجة استحمام أسطوانية",
    "cat": "skincare",
    "price": 145,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "إسفنجة أسطوانية بملمس ليفي للاستخدام أثناء الاستحمام.",
    "ingredients": "ما يشمله المنتج موضح أعلاه.",
    "variants": [
      {
        "label": "قطعة",
        "delta": 0
      }
    ],
    "img": "assets/dar-bath-sponge.webp",
    "alt": "إسفنجة أسطوانية بملمس ليفي للاستخدام أثناء الاستحمام",
    "source": "https://www.pexels.com/photo/close-up-shot-of-bathing-sponge-7814800/"
  },
  {
    "id": "green-gua-sha",
    "name": "رولر وجه وحجر غوا شا أخضر",
    "cat": "skincare",
    "price": 340,
    "old": 0,
    "stock": 20,
    "badge": "جديد",
    "featured": false,
    "desc": "رولر أخضر وحجر غوا شا مطابق. بقية أدوات التصوير غير مرفقة.",
    "ingredients": "ما يشمله المنتج موضح أعلاه.",
    "variants": [
      {
        "label": "طقم",
        "delta": 0
      }
    ],
    "img": "assets/dar-green-gua-sha.webp",
    "alt": "رولر أخضر وحجر غوا شا مطابق",
    "source": "https://www.pexels.com/photo/facial-roller-and-gua-sha-on-pink-surface-6187606/"
  }
];

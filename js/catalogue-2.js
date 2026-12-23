/* دار — 22 pieces added on top of the first catalogue. */
"use strict";
const DAR_ADDITIONS_2 = [
{
  "id": "wood-musk",
  "name": "عود ومسك",
  "cat": "perfumes",
  "price": 1240,
  "old": 0,
  "stock": 16,
  "badge": "جديد",
  "featured": false,
  "desc": "عطر خشبي دافئ للشتا، يفتح على الحمضيات ويستقر على المسك.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "50 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-noir-wood.webp",
  "alt": "زجاجة عطر داكنة على قطعة خشب بجانب برتقال مجفف",
  "source": "https://www.pexels.com/photo/15096784/"
},
{
  "id": "rose-crystal",
  "name": "زجاج وردي",
  "cat": "perfumes",
  "price": 890,
  "old": 0,
  "stock": 22,
  "badge": "",
  "featured": false,
  "desc": "قطعتان صغيرتان للحقيبة، واحدة وردية وواحدة كهرمانية بغطاء معدني.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "30 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-rose-crystal.webp",
  "alt": "زجاجتا عطر شفافتان بغطاء أحمر على رخام أبيض",
  "source": "https://www.pexels.com/photo/4735908/"
},
{
  "id": "blush-musk",
  "name": "مسك وردي",
  "cat": "perfumes",
  "price": 980,
  "old": 1120,
  "stock": 12,
  "badge": "",
  "featured": false,
  "desc": "مسك وردي هادي للنهار، خفيف على الجلد ومش تقيل.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "50 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-blush-veil.webp",
  "alt": "زجاجة عطر بسائل وردي على خلفية بيج فاتحة",
  "source": "https://www.pexels.com/photo/32645088/"
},
{
  "id": "stone-anemone",
  "name": "حجر وبنفسج",
  "cat": "perfumes",
  "price": 1150,
  "old": 0,
  "stock": 9,
  "badge": "جديد",
  "featured": false,
  "desc": "زهرة بنفسج على قاعدة حجر، عطر واحد بحضور واضح.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "50 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-stone-anemone.webp",
  "alt": "زجاجة عطر على حجر رمادي بجانب زهرة بنفسجية",
  "source": "https://www.pexels.com/photo/7814961/"
},
{
  "id": "warm-amber",
  "name": "عنبر دافئ",
  "cat": "perfumes",
  "price": 1320,
  "old": 0,
  "stock": 11,
  "badge": "",
  "featured": false,
  "desc": "عنبر ثقيل للّيل، الزجاجة بملمس محبب وغطاء دائري.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "100 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-amber-glass.webp",
  "alt": "زجاجة عطر زجاجية بملمس محبب تحت ضوء دافئ",
  "source": "https://www.pexels.com/photo/11216317/"
},
{
  "id": "twin-shadow",
  "name": "ثنائي الظل",
  "cat": "perfumes",
  "price": 1480,
  "old": 1690,
  "stock": 7,
  "badge": "",
  "featured": false,
  "desc": "قطعتان مع بعض: عطر للصباح وعطر للمسا، أرخص من شرائهم منفصلين.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "2 × 30 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-twin-shadow.webp",
  "alt": "زجاجتا عطر صغيرتان بظلال قوية على سطح فاتح",
  "source": "https://www.pexels.com/photo/12503618/"
},
{
  "id": "silk-amber",
  "name": "حرير كهرماني",
  "cat": "perfumes",
  "price": 1260,
  "old": 0,
  "stock": 14,
  "badge": "",
  "featured": false,
  "desc": "عطر وردي خفيف، مناسب للنهار والمسا على الجلد مباشرة.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "50 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-silk-amber.webp",
  "alt": "زجاجة عطر وردية صغيرة على خلفية بيضاء بجانب صدفة",
  "source": "https://www.pexels.com/photo/16266295/"
},
{
  "id": "incense-marble",
  "name": "بخور ومرمر",
  "cat": "perfumes",
  "price": 1390,
  "old": 0,
  "stock": 8,
  "badge": "جديد",
  "featured": false,
  "desc": "عطر مع بخور في نفس العلبة، للمزاج الهادي في البيت.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "50 مل + بخور",
      "delta": 0
    }
  ],
  "img": "assets/dar-incense-stone.webp",
  "alt": "زجاجة عطر وبخور على رخام داكن",
  "source": "https://www.pexels.com/photo/7814956/"
},
{
  "id": "care-trio-white",
  "name": "طقم ثلاث قطع",
  "cat": "skincare",
  "price": 1050,
  "old": 0,
  "stock": 18,
  "badge": "",
  "featured": false,
  "desc": "غسول ومرطب وسيروم في طقم واحد بلون واحد.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "3 قطع",
      "delta": 0
    }
  ],
  "img": "assets/dar-trio-gray.webp",
  "alt": "ثلاث عبوات عناية بيضاء على خلفية رمادية",
  "source": "https://www.pexels.com/photo/7670680/"
},
{
  "id": "mist-bottle",
  "name": "بخاخ مرطب",
  "cat": "skincare",
  "price": 620,
  "old": 0,
  "stock": 26,
  "badge": "",
  "featured": false,
  "desc": "بخاخ خفيف للترطيب على مدار اليوم.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "150 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-mist-bottle.webp",
  "alt": "بخاخ عناية على قاعدة خشبية بظلال قوية",
  "source": "https://www.pexels.com/photo/8101534/"
},
{
  "id": "amber-serum",
  "name": "سيروم كهرماني",
  "cat": "skincare",
  "price": 740,
  "old": 0,
  "stock": 20,
  "badge": "جديد",
  "featured": false,
  "desc": "سيروم بقطّارة، والزجاجة الكهرمانية بتحمي المحتوى من الضوء.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "30 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-amber-yellow-drops.webp",
  "alt": "قطرات سيروم في زجاجة كهرمانية وأخرى صفراء على قماش",
  "source": "https://www.pexels.com/photo/12146904/"
},
{
  "id": "marble-wash",
  "name": "غسول المرمر",
  "cat": "skincare",
  "price": 480,
  "old": 0,
  "stock": 30,
  "badge": "",
  "featured": false,
  "desc": "غسول يومي لطيف، مناسب للبشرة الحساسة.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "250 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-marble-pump.webp",
  "alt": "مضخة غسول بيضاء على رخام داكن بجانب حجر",
  "source": "https://www.pexels.com/photo/7814941/"
},
{
  "id": "linen-dropper",
  "name": "قطّارة كتان",
  "cat": "skincare",
  "price": 690,
  "old": 0,
  "stock": 15,
  "badge": "",
  "featured": false,
  "desc": "زيت للوجه بقطّارة، للبشرة الجافة في الشتا.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "30 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-dropper-linen.webp",
  "alt": "زجاجة قطّارة على قماش كتان بجانب أغطية خشبية",
  "source": "https://www.pexels.com/photo/8100775/"
},
{
  "id": "palm-serum",
  "name": "سيروم النخيل",
  "cat": "skincare",
  "price": 560,
  "old": 0,
  "stock": 24,
  "badge": "",
  "featured": false,
  "desc": "سيروم مركّز بقطّارة، قطرة واحدة تكفي للوجه.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "30 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-palm-shadow.webp",
  "alt": "زجاجة سيروم صغيرة بظل سعف النخيل",
  "source": "https://www.pexels.com/photo/6767763/"
},
{
  "id": "beige-lotion",
  "name": "لوشن بيج",
  "cat": "skincare",
  "price": 520,
  "old": 0,
  "stock": 21,
  "badge": "",
  "featured": false,
  "desc": "لوشن للجسم بريحة خفيفة، يمتص بسرعة ومش لزج.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "200 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-beige-pump.webp",
  "alt": "مضخة لوشن بيج على خلفية دافئة بظل طويل",
  "source": "https://www.pexels.com/photo/7814991/"
},
{
  "id": "morning-cream",
  "name": "كريم الصباح",
  "cat": "skincare",
  "price": 810,
  "old": 0,
  "stock": 13,
  "badge": "",
  "featured": false,
  "desc": "كريم صباحي بغطاء مضخة، تحت المكياج أو لوحده.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "50 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-gold-tray.webp",
  "alt": "عبوة كريم زجاجية على صينية ذهبية",
  "source": "https://www.pexels.com/photo/6800943/"
},
{
  "id": "reed-burlap",
  "name": "معطر أعواد",
  "cat": "gifts",
  "price": 720,
  "old": 0,
  "stock": 17,
  "badge": "",
  "featured": false,
  "desc": "أعواد معطر تدوم أسابيع، من غير شمع أو كهربا.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "100 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-reed-burlap.webp",
  "alt": "معطر أعواد في زجاجة داكنة على خيش مع زهور مجففة",
  "source": "https://www.pexels.com/photo/7795656/"
},
{
  "id": "reed-white",
  "name": "أعواد أبيض",
  "cat": "gifts",
  "price": 640,
  "old": 0,
  "stock": 19,
  "badge": "",
  "featured": false,
  "desc": "شكل هادي على أي رف، وريحة ثابتة من غير ما تزعج.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "100 مل",
      "delta": 0
    }
  ],
  "img": "assets/dar-reed-white.webp",
  "alt": "زجاجة معطر أعواد بنية على خلفية بيضاء",
  "source": "https://www.pexels.com/photo/8313229/"
},
{
  "id": "wood-candle",
  "name": "شمعة الخشب",
  "cat": "gifts",
  "price": 580,
  "old": 0,
  "stock": 23,
  "badge": "",
  "featured": false,
  "desc": "شمعة صويا في كوب زجاجي بغطاء معدني، تقعد ساعات.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "180 جم",
      "delta": 0
    }
  ],
  "img": "assets/dar-candle-wood.webp",
  "alt": "شمعة في كوب زجاجي بغطاء معدني على قرص خشب",
  "source": "https://www.pexels.com/photo/7005935/"
},
{
  "id": "oil-box",
  "name": "صندوق زيوت",
  "cat": "gifts",
  "price": 1650,
  "old": 0,
  "stock": 6,
  "badge": "جديد",
  "featured": false,
  "desc": "صندوق هدايا: زيوت عطرية وشمعة، جاهز للإهداء.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "4 قطع",
      "delta": 0
    }
  ],
  "img": "assets/dar-gift-oils.webp",
  "alt": "صندوق هدايا فيه زجاجات زيوت عطرية وشمعة",
  "source": "https://www.pexels.com/photo/34144841/"
},
{
  "id": "incense-book",
  "name": "بخور وكتاب",
  "cat": "gifts",
  "price": 430,
  "old": 0,
  "stock": 28,
  "badge": "",
  "featured": false,
  "desc": "بخور في برطمان كهرماني مع حامل نحاسي.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "برطمان",
      "delta": 0
    }
  ],
  "img": "assets/dar-incense-book.webp",
  "alt": "برطمان كهرماني وبخور على كتاب مفتوح ومرآة",
  "source": "https://www.pexels.com/photo/8484052/"
},
{
  "id": "bath-salts",
  "name": "أملاح الحمام",
  "cat": "gifts",
  "price": 390,
  "old": 0,
  "stock": 32,
  "badge": "",
  "featured": false,
  "desc": "أربع برطمانات أملاح للحمام، كل واحد بريحة.",
  "ingredients": "هذا المنتج جزء من كتالوج العرض. لا تتوافر مواصفات تركيب مؤكدة.",
  "variants": [
    {
      "label": "4 × 120 جم",
      "delta": 0
    }
  ],
  "img": "assets/dar-bath-jars.webp",
  "alt": "برطمانات زجاجية فيها أملاح حمام على قماش أبيض",
  "source": "https://www.pexels.com/photo/11635434/"
}
];

"use strict";

var CATS = { perfumes:"العطور", skincare:"العناية بالبشرة", gifts:"الهدايا والباقات" };
var PRODUCTS = [
 {
  "id": "oud",
  "name": "عود الدار",
  "cat": "perfumes",
  "price": 1450,
  "old": 1750,
  "stock": 14,
  "badge": "",
  "featured": true,
  "desc": "عود دافئ مع عنبر وخشب صندل، ثبات طويل وحضور هادئ يناسب السهرات.",
  "benefits": [
   "ثبات يدوم ساعات طويلة على الجلد والملابس",
   "تركيز أو دو برفان",
   "مناسب للمساء والمناسبات"
  ],
  "ingredients": "المقدمة: زعفران وهيل. القلب: عود وورد. القاعدة: عنبر وخشب صندل ومسك.",
  "variants": [
   {
    "label": "50 مل",
    "delta": 0
   },
   {
    "label": "100 مل",
    "delta": 550
   }
  ],
  "img": "assets/product-oud.webp",
  "alt": "زجاجة عطر كهرمانية زجاجية مائلة على سطح أخضر فاتح"
 },
 {
  "id": "amber",
  "name": "عنبر ليلي",
  "cat": "perfumes",
  "price": 1250,
  "old": 0,
  "stock": 9,
  "badge": "جديد",
  "featured": true,
  "desc": "عنبر وفانيليا داكنة بلمسة قهوة، عطر مسائي دافئ من غير ما يكون ثقيل.",
  "benefits": [
   "دافئ وحلو بتوازن",
   "مناسب للشتاء والسهرات",
   "زجاجة قابلة لإعادة التعبئة في المتجر"
  ],
  "ingredients": "المقدمة: قهوة وبرغموت. القلب: عنبر وفانيليا. القاعدة: تونكا وباتشولي.",
  "variants": [
   {
    "label": "50 مل",
    "delta": 0
   },
   {
    "label": "100 مل",
    "delta": 480
   }
  ],
  "img": "assets/product-amber.webp",
  "alt": "زجاجة عطر داكنة على سطح عاكس مع دخان خفيف في الخلفية"
 },
 {
  "id": "jasmine",
  "name": "ياسمين الصباح",
  "cat": "perfumes",
  "price": 980,
  "old": 1150,
  "stock": 18,
  "badge": "",
  "featured": false,
  "desc": "ياسمين وزهر برتقال على قاعدة مسك نظيفة، خفيف ومناسب كل يوم.",
  "benefits": [
   "خفيف ومنعش للنهار",
   "لا يزعج في الأماكن المغلقة",
   "مناسب للعمل والجامعة"
  ],
  "ingredients": "المقدمة: برغموت وليمون. القلب: ياسمين وزهر برتقال. القاعدة: مسك أبيض.",
  "variants": [
   {
    "label": "50 مل",
    "delta": 0
   },
   {
    "label": "100 مل",
    "delta": 380
   }
  ],
  "img": "assets/product-jasmine.webp",
  "alt": "زجاجة عطر شفافة بجانب بلورات بيضاء وزهرة على قماش"
 },
 {
  "id": "musk",
  "name": "مسك أبيض",
  "cat": "perfumes",
  "price": 860,
  "old": 0,
  "stock": 22,
  "badge": "",
  "featured": false,
  "desc": "مسك نظيف بنعومة قطنية، عطر القرب والهدوء بعد الشاور.",
  "benefits": [
   "رائحة نظافة هادئة",
   "يناسب كل الفصول",
   "طبقة أساسية تحت أي عطر آخر"
  ],
  "ingredients": "المقدمة: ألدهيدات خفيفة. القلب: زنبق الوادي. القاعدة: مسك أبيض وعنبر رمادي.",
  "variants": [
   {
    "label": "50 مل",
    "delta": 0
   },
   {
    "label": "100 مل",
    "delta": 330
   }
  ],
  "img": "assets/product-musk.webp",
  "alt": "زجاجة عطر بيضاء بسيطة على خلفية رمادية بظل ناعم"
 },
 {
  "id": "bergamot",
  "name": "برغموت البحر",
  "cat": "perfumes",
  "price": 1100,
  "old": 0,
  "stock": 0,
  "badge": "",
  "featured": false,
  "desc": "برغموت وملح بحر ونعناع، انتعاش صيفي صريح. نفدت الدفعة الحالية.",
  "benefits": [
   "منعش جداً للصيف",
   "حمضي بحري واضح",
   "مناسب للنهار والرياضة الخفيفة"
  ],
  "ingredients": "المقدمة: برغموت ونعناع. القلب: ملح بحر ومريمية. القاعدة: خشب أرز.",
  "variants": [
   {
    "label": "50 مل",
    "delta": 0
   },
   {
    "label": "100 مل",
    "delta": 420
   }
  ],
  "img": "assets/product-bergamot.webp",
  "alt": "زجاجة عطر ذهبية على خلفية صفراء دافئة"
 },
 {
  "id": "vitc",
  "name": "سيروم فيتامين C",
  "cat": "skincare",
  "price": 640,
  "old": 760,
  "stock": 16,
  "badge": "",
  "featured": true,
  "desc": "فيتامين C مستقر مع حمض الهيالورونيك لإشراقة وتوحيد لون تدريجي.",
  "benefits": [
   "يُستخدم صباحاً قبل واقي الشمس",
   "قوام خفيف لا يترك لزوجة",
   "مناسب لمعظم أنواع البشرة"
  ],
  "ingredients": "فيتامين C بنسبة 12%، حمض هيالورونيك، بانثينول. من غير عطور مضافة.",
  "variants": [
   {
    "label": "30 مل",
    "delta": 0
   },
   {
    "label": "50 مل",
    "delta": 260
   }
  ],
  "img": "assets/product-vitc.webp",
  "alt": "زجاجة سيروم بقطارة بجانب شرائح برتقال على سطح عاكس"
 },
 {
  "id": "aloe",
  "name": "كريم الترطيب بالصبار",
  "cat": "skincare",
  "price": 420,
  "old": 0,
  "stock": 25,
  "badge": "جديد",
  "featured": true,
  "desc": "مرطب يومي بالصبار والسيراميد، يهدئ البشرة بعد الشمس أو الحلاقة.",
  "benefits": [
   "ترطيب من غير دهنية",
   "يهدئ الاحمرار الخفيف",
   "مناسب للوجه والجسم"
  ],
  "ingredients": "جل صبار، سيراميد NP، جلسرين، فيتامين E. من غير كحول.",
  "variants": [
   {
    "label": "100 مل",
    "delta": 0
   },
   {
    "label": "200 مل",
    "delta": 210
   }
  ],
  "img": "assets/product-aloe.webp",
  "alt": "برطمان كريم أبيض بجانب علبته على سطح أبيض"
 },
 {
  "id": "argan",
  "name": "زيت الأرغان النقي",
  "cat": "skincare",
  "price": 380,
  "old": 0,
  "stock": 12,
  "badge": "",
  "featured": false,
  "desc": "زيت أرغان معصور على البارد للشعر والأطراف والبشرة الجافة.",
  "benefits": [
   "نقطتان تكفيان للأطراف",
   "لا يثقل الشعر",
   "زجاجة زجاج داكنة لحماية الزيت"
  ],
  "ingredients": "زيت أرغان 100%، مكوّن واحد فقط من غير إضافات.",
  "variants": [
   {
    "label": "50 مل",
    "delta": 0
   },
   {
    "label": "100 مل",
    "delta": 240
   }
  ],
  "img": "assets/product-argan.webp",
  "alt": "زجاجة زيت داكنة بقطارة على رخام بجانب أغصان زيتون"
 },
 {
  "id": "cleanser",
  "name": "غسول لطيف للوجه",
  "cat": "skincare",
  "price": 310,
  "old": 0,
  "stock": 30,
  "badge": "",
  "featured": false,
  "desc": "غسول جل بلا صابون ينظف من غير ما يشدّ البشرة أو يجففها.",
  "benefits": [
   "مناسب للبشرة الحساسة",
   "pH متوازن قريب من الجلد",
   "يُستخدم صباحاً ومساءً"
  ],
  "ingredients": "بانثينول، ألانتوين، مستخلص خيار. من غير عطور ولا صابون.",
  "variants": [
   {
    "label": "150 مل",
    "delta": 0
   },
   {
    "label": "250 مل",
    "delta": 140
   }
  ],
  "img": "assets/product-cleanser.webp",
  "alt": "زجاجة غسول بمضخة على سطح فاتح بجانب زجاجة صغيرة"
 },
 {
  "id": "clay",
  "name": "قناع الطين المغربي",
  "cat": "skincare",
  "price": 290,
  "old": 350,
  "stock": 8,
  "badge": "",
  "featured": false,
  "desc": "طين مغربي لتنظيف المسام وامتصاص الدهون الزائدة مرة أسبوعياً.",
  "benefits": [
   "يناسب البشرة الدهنية والمختلطة",
   "يُخلط بالماء أو ماء الورد",
   "عبوة تكفي أسابيع"
  ],
  "ingredients": "طين غاسول مغربي مطحون، من غير ملونات.",
  "variants": [
   {
    "label": "100 جم",
    "delta": 0
   },
   {
    "label": "200 جم",
    "delta": 160
   }
  ],
  "img": "assets/product-clay.webp",
  "alt": "برطمان طين مفتوح على صينية خشبية"
 },
 {
  "id": "giftbox",
  "name": "صندوق هدية الدار",
  "cat": "gifts",
  "price": 1890,
  "old": 2250,
  "stock": 6,
  "badge": "",
  "featured": false,
  "desc": "عطر عود الدار 50 مل وكريم الصبار وشمعة معطرة في صندوق جاهز للإهداء مع بطاقة.",
  "benefits": [
   "تغليف هدية جاهز وبطاقة إهداء",
   "توفير واضح عن شراء كل منتج وحده",
   "مناسب للمناسبات والزيارات"
  ],
  "ingredients": "المحتويات: عود الدار 50 مل، كريم الترطيب بالصبار 100 مل، شمعة عنبر.",
  "variants": [
   {
    "label": "الصندوق الأساسي",
    "delta": 0
   },
   {
    "label": "مع عطر 100 مل",
    "delta": 550
   }
  ],
  "img": "assets/product-giftbox.webp",
  "alt": "علبة هدية مخملية بداخلها زجاجة عطر وشريط أبيض"
 },
 {
  "id": "ritual",
  "name": "مجموعة العناية الكاملة",
  "cat": "gifts",
  "price": 1290,
  "old": 1480,
  "stock": 10,
  "badge": "جديد",
  "featured": false,
  "desc": "غسول لطيف وسيروم فيتامين C وكريم صبار: روتين صباحي ومسائي كامل في باقة واحدة.",
  "benefits": [
   "روتين كامل من 3 خطوات",
   "أرخص من شرائها منفردة",
   "بطاقة شرح ترتيب الاستخدام"
  ],
  "ingredients": "المحتويات: غسول لطيف 150 مل، سيروم فيتامين C ‏30 مل، كريم صبار 100 مل.",
  "variants": [
   {
    "label": "المجموعة الأساسية",
    "delta": 0
   },
   {
    "label": "مع زيت أرغان",
    "delta": 300
   }
  ],
  "img": "assets/product-ritual.webp",
  "alt": "مجموعة منتجات عناية موزعة على سطح أبيض"
 }
];
PRODUCTS.forEach(function(p){ p.featured = false; });
PRODUCTS = PRODUCTS.concat(DAR_ADDITIONS);
PRODUCTS = PRODUCTS.concat(DAR_ADDITIONS_2);
["oud","amber","aloe"].forEach(function(id){ var p = byId(id); if(p) p.featured = true; });
var COUPONS = {
  DAR10:{type:"percent",value:10,label:"خصم 10%"},
  WELCOME50:{type:"fixed",value:50,min:500,label:"خصم 50 ج.م"},
  FREESHIP:{type:"freeship",value:0,label:"شحن مجاني"}
};
var FREE_SHIP_THRESHOLD = 1500;
var SHIP_COST = {standard:60, express:110};


function load(key, fallback){
  try{ var v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; }
  catch(e){ return fallback; }
}
function save(key, value){
  try{ localStorage.setItem(key, JSON.stringify(value)); }catch(e){}
}
var cart = load("dar_cart_v1", []);
var couponCode = load("dar_coupon_v1", null);
var wishlist = load("dar_wishlist_v1", []);
var orders = load("dar_orders_v1", []);
var notifyList = load("dar_notify_v1", []);

function byId(id){ for(var i=0;i<PRODUCTS.length;i++) if(PRODUCTS[i].id===id) return PRODUCTS[i]; return null; }
function money(n){ return n.toLocaleString("ar-EG-u-nu-latn") + " ج.م"; }
function esc(s){ return String(s==null?"":s).replace(/[&<>"']/g,function(c){
  return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); }
function $(sel){ return document.querySelector(sel); }
function $all(sel){ return Array.prototype.slice.call(document.querySelectorAll(sel)); }

var toastTimer = null;
function toast(text){
  var t = $("#toast"); t.textContent = text; t.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(function(){ t.classList.remove("show"); }, 3200);
}


function productArt(p){
  return '<img src="'+p.img+'" alt="'+esc(p.alt)+'" width="900" height="900">';
}

function discountPct(p){ return p.old > p.price ? Math.round((1 - p.price/p.old) * 100) : 0; }
function cardHTML(p){
  var wished = wishlist.indexOf(p.id) > -1;
  var badge = "";
  if(p.stock === 0) badge = '<span class="badge out">نفد حالياً</span>';
  else if(discountPct(p)) badge = '<span class="badge">خصم ' + discountPct(p) + '%</span>';
  else if(p.badge) badge = '<span class="badge new">' + esc(p.badge) + '</span>';
  var action = p.stock === 0
    ? '<button class="btn ghost add" data-notify="'+p.id+'">أعلمني عند التوفر</button>'
    : '<button class="btn add" data-add="'+p.id+'">أضف للسلة</button>';
  return '<article class="card">'
    + '<div class="art"><button class="art" data-open="'+p.id+'" aria-label="عرض '+esc(p.name)+'">'
    + productArt(p) + '</button>' + badge
    + '<button class="wish" data-wish="'+p.id+'" aria-pressed="'+wished+'" aria-label="أضف '+esc(p.name)+' للمفضلة">'
    + (wished ? "♥" : "♡") + '</button></div>'
    + '<div class="card-body"><span class="cat">'+CATS[p.cat]+'</span>'
    + '<h3><button class="name-btn" data-open="'+p.id+'">'+esc(p.name)+'</button></h3>'
    + (p.stock>0 && p.stock<=8 ? '<span class="stock-note">المتبقي '+p.stock+' فقط من الدفعة الحالية</span>' : '')
    + '<div class="price-row"><span class="price">'+money(p.price)+'</span>'
    + (p.old ? '<span class="old-price">'+money(p.old)+'</span>' : '')
    + '<span class="muted small">'+esc(p.variants[0].label)+'</span></div></div>'
    + action + '</article>';
}
function renderFeatured(){
  $("#featuredGrid").innerHTML = ["oud","stone-anemone","care-trio-white","wood-candle"].map(byId).map(cardHTML).join("");
}


var filters = {cat:"all", q:"", maxPrice:0, inStock:false, sort:"featured"};
function visibleProducts(){
  var list = PRODUCTS.filter(function(p){
    if(filters.cat !== "all" && p.cat !== filters.cat) return false;
    if(filters.maxPrice && p.price > filters.maxPrice) return false;
    if(filters.inStock && p.stock === 0) return false;
    if(filters.q){
      var hay = (p.name + " " + p.desc + " " + CATS[p.cat] + " " + p.ingredients).toLowerCase();
      if(hay.indexOf(filters.q.toLowerCase()) === -1) return false;
    }
    return true;
  });
  if(filters.sort==="featured"){
    var selected=["square-spray","serum-duo","sand-spray","candle-trio"];
    function rank(p){var i=selected.indexOf(p.id); return i>=0?i:(p.source?4:5);}
    list.sort(function(a,b){return rank(a)-rank(b);});
  }
  if(filters.sort==="price-asc") list.sort(function(a,b){return a.price-b.price;});
  if(filters.sort==="price-desc") list.sort(function(a,b){return b.price-a.price;});
  if(filters.sort==="name") list.sort(function(a,b){return a.name.localeCompare(b.name,"ar");});
  return list;
}
function updateNav(name){
  $all("nav.main [data-nav], .bottom-nav [data-nav]").forEach(function(b){
    var active=b.dataset.nav===name;
    if(active && name==="shop" && b.closest("nav.main")) active=(b.dataset.catLink||"all")===filters.cat;
    b.classList.toggle("active",active);
    if(active) b.setAttribute("aria-current","page"); else b.removeAttribute("aria-current");
  });
}
function renderShop(){
  var list = visibleProducts();
  $("#shopGrid").innerHTML = list.map(cardHTML).join("");
  $("#shopEmpty").hidden = list.length > 0;
  $("#shopGrid").hidden = list.length === 0;
  $("#resultCount").textContent = list.length + " منتج";
  $("#shopTitle").textContent = filters.q ? "نتائج البحث" : filters.cat==="all" ? "كل المنتجات" : CATS[filters.cat];
  $("#shopSub").textContent = filters.q ? "نتائج عن «" + filters.q + "»" : ({all:"عطور وعناية وهدايا من دار.",perfumes:"عطور وزجاجات بخاخ وأدوات لتجربة عطرك.",skincare:"منتجات وأدوات لروتين عناية يومي.",gifts:"باقات عناية وعطور للبيت وأفكار للهدايا."})[filters.cat];
  $all("#catChips .chip").forEach(function(ch){
    ch.setAttribute("aria-pressed", ch.getAttribute("data-cat")===filters.cat ? "true" : "false");
  });
}
function setCategory(cat){
  filters.cat = cat; filters.q = ""; $("#searchInput").value = ""; $("#suggestBox").hidden = true; renderShop();
  if($("#view-shop").classList.contains("active")){ updateNav("shop"); writeHash("#/shop" + (cat === "all" ? "" : "/" + cat)); }
}


"use strict";

var currentProduct = null, currentVariant = 0, currentQty = 1;
function openProduct(id){
  var p = byId(id); if(!p) return;
  currentProduct = p; currentVariant = 0; currentQty = 1;
  renderProduct();
  var related = PRODUCTS.filter(function(x){ return x.id!==p.id && x.cat===p.cat; }).slice(0,4);
  if(related.length < 4) related = related.concat(PRODUCTS.filter(function(x){
    return x.id!==p.id && x.cat!==p.cat; })).slice(0,4);
  $("#relatedGrid").innerHTML = related.slice(0,4).map(cardHTML).join("");
  showView("product");
}
function variantPrice(p, vi){ return p.price + p.variants[vi].delta; }
function renderProduct(){
  var p = currentProduct;
  var price = variantPrice(p, currentVariant);
  var oldPrice = p.old ? p.old + p.variants[currentVariant].delta : 0;
  var variants = p.variants.map(function(v,i){
    return '<button class="chip" data-variant="'+i+'" aria-pressed="'+(i===currentVariant)+'">'
      + esc(v.label) + ' · ' + money(p.price+v.delta) + '</button>';
  }).join("");
  var stockLine = p.stock===0
    ? '<p class="stock-note">نفدت الدفعة الحالية — اضغط «أعلمني عند التوفر» وسنحتفظ بطلبك على هذا الجهاز.</p>'
    : '<p class="muted">متوفر الآن' + (p.stock<=8 ? ' — المتبقي '+p.stock+' فقط من الدفعة الحالية' : '') + '</p>';
  var buyRow = p.stock===0
    ? '<div class="buy-row"><button class="btn block" data-notify="'+p.id+'">أعلمني عند التوفر</button></div>'
    : '<div class="buy-row"><button class="btn" id="pdAdd">أضف للسلة</button>'
      + '<button class="btn teal" id="pdBuyNow">اشترِ الآن</button></div>';
  $("#productDetail").innerHTML =
    '<div class="product-layout">'
    + '<div class="product-art">' + productArt(p) + '</div>'
    + '<div class="product-info">'
    + '<span class="cat muted">' + CATS[p.cat] + '</span>'
    + '<h1>' + esc(p.name) + '</h1>'
    + '<p class="muted m0">' + esc(p.desc) + '</p>'
    + '<div class="price-row mt12"><span class="price fs-15">' + money(price) + '</span>'
    + (oldPrice ? '<span class="old-price">' + money(oldPrice) + '</span><span class="badge pos-static">خصم '+discountPct(p)+'%</span>' : '')
    + '</div>'
    + stockLine
    + '<span class="field-label">الحجم</span><div class="variant-row">' + variants + '</div>'
    + (p.stock>0 ? '<span class="field-label">الكمية</span><div class="qty-row">'
        + '<span class="qty-ctrl"><button id="qtyMinus" aria-label="قلل الكمية">−</button>'
        + '<output id="qtyOut" aria-live="polite">' + currentQty + '</output>'
        + '<button id="qtyPlus" aria-label="زود الكمية">+</button></span>'
        + '<span class="muted small">الحد الأقصى '+p.stock+' من الدفعة الحالية</span></div>' : '')
    + buyRow
    + '<p class="trust-line">الشحن 60 ج.م (2–4 أيام عمل) ومجاني فوق 1,500 ج.م · الدفع عند الاستلام متاح · استرجاع غير المفتوح خلال 14 يوماً. لا توجد تقييمات منشورة لهذا المنتج بعد، ولن نعرض أرقاماً غير موثقة.</p>'
    + '<ul class="benefits">' + p.benefits.map(function(b){return "<li>"+esc(b)+"</li>";}).join("") + '</ul>'
    + '<details class="acc"><summary>المكونات والمحتويات</summary><p>'+esc(p.ingredients)+'</p></details>'
    + '<details class="acc"><summary>الشحن والاسترجاع</summary><p>يُشحن الطلب خلال يوم عمل، والتوصيل العادي 2–4 أيام عمل بسعر 60 ج.م، والسريع يوم–يومين بسعر 110 ج.م. الاسترجاع للمنتج غير المفتوح خلال 14 يوماً من الاستلام.</p></details>'
    + '</div></div>';
  $all("[data-variant]").forEach(function(btn){
    btn.addEventListener("click", function(){
      currentVariant = Number(btn.getAttribute("data-variant")); renderProduct();
    });
  });
  var minus = $("#qtyMinus"), plus = $("#qtyPlus");
  if(minus) minus.addEventListener("click", function(){
    currentQty = Math.max(1, currentQty-1); $("#qtyOut").textContent = currentQty; });
  if(plus) plus.addEventListener("click", function(){
    currentQty = Math.min(p.stock, currentQty+1); $("#qtyOut").textContent = currentQty; });
  var add = $("#pdAdd"), buy = $("#pdBuyNow");
  if(add) add.addEventListener("click", function(){
    addToCart(p.id, currentVariant, currentQty); openCart(); });
  if(buy) buy.addEventListener("click", function(){
    addToCart(p.id, currentVariant, currentQty); goCheckout(); });
}


function cartCountTotal(){ return cart.reduce(function(s,i){return s+i.qty;},0); }
function addToCart(id, variant, qty){
  var p = byId(id); if(!p || p.stock===0) return;
  var found = null;
  cart.forEach(function(i){ if(i.id===id && i.variant===variant) found = i; });
  var inCart = found ? found.qty : 0;
  var allowed = Math.min(qty, p.stock - inCart);
  if(allowed <= 0){ toast("وصلت للحد الأقصى المتوفر من «"+p.name+"» في سلتك."); return; }
  if(found) found.qty += allowed; else cart.push({id:id, variant:variant, qty:allowed});
  save("dar_cart_v1", cart);
  renderCart(); updateCartBadges();
  toast("أُضيف «"+p.name+"» إلى السلة. سلتك محفوظة على جهازك.");
}
function setQty(index, qty){
  var item = cart[index]; if(!item) return;
  var p = byId(item.id);
  if(qty <= 0){ cart.splice(index,1); }
  else { item.qty = Math.min(qty, p ? p.stock : qty); }
  save("dar_cart_v1", cart);
  renderCart(); updateCartBadges();
  if($("#view-checkout").classList.contains("active")) renderCheckoutSummary();
}
function updateCartBadges(){
  var n = cartCountTotal();
  ["#cartCount","#cartCountMobile"].forEach(function(sel){
    var el = $(sel); el.textContent = n; el.hidden = n===0;
  });
  $("#drawerCount").textContent = n ? "("+n+" قطعة)" : "";
}
function couponCheck(code, subtotal){
  var c = COUPONS[code];
  if(!c) return {ok:false, msg:"هذا الكود غير صالح. جرّب DAR10 أو WELCOME50 أو FREESHIP."};
  if(c.min && subtotal < c.min)
    return {ok:false, msg:"كوبون "+code+" يعمل على الطلبات من "+money(c.min)+"، وقيمة منتجاتك الآن "+money(subtotal)+"."};
  return {ok:true, msg:"تم تطبيق كوبون "+code+" — "+c.label+"."};
}
function calcTotals(shipMethod){
  var subtotal = 0;
  cart.forEach(function(i){
    var p = byId(i.id); if(p) subtotal += variantPrice(p, i.variant) * i.qty;
  });
  var discount = 0, freeShip = false;
  if(couponCode && COUPONS[couponCode]){
    var c = COUPONS[couponCode];
    if(c.type==="percent") discount = Math.round(subtotal * c.value / 100);
    else if(c.type==="fixed" && subtotal >= (c.min||0)) discount = Math.min(c.value, subtotal);
    else if(c.type==="freeship") freeShip = true;
  }
  if(subtotal - discount >= FREE_SHIP_THRESHOLD) freeShip = true;
  var shipping = cart.length===0 ? 0 : (freeShip ? 0 : SHIP_COST[shipMethod||"standard"]);
  return {subtotal:subtotal, discount:discount, shipping:shipping,
          total:Math.max(0, subtotal - discount + shipping), freeShip:freeShip};
}
function totalsHTML(t, shipLabel){
  var h = '<div><span>قيمة المنتجات</span><span>'+money(t.subtotal)+'</span></div>';
  if(t.discount) h += '<div class="disc"><span>خصم الكوبون ('+esc(couponCode)+')</span><span>−'+money(t.discount)+'</span></div>';
  h += '<div><span>الشحن'+(shipLabel?' ('+shipLabel+')':'')+'</span><span>'
     + (t.shipping===0 ? "مجاني" : money(t.shipping)) + '</span></div>';
  h += '<div class="grand"><span>الإجمالي</span><span>'+money(t.total)+'</span></div>';
  return h;
}
function renderCart(){
  var body = $("#cartBody"), foot = $("#cartFoot");
  updateCartBadges();
  if(cart.length===0){
    body.innerHTML = '<div class="empty"><div class="big" aria-hidden="true"><svg class="ic-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 8h11l-1 12h-9l-1-12Z"/><path d="M9.5 8V6.2a2.5 2.5 0 0 1 5 0V8"/></svg></div>'
      + '<h3>سلتك فارغة</h3><p class="muted">لسه ما أضفتش حاجة. ابدأ من مختارات الدار.</p>'
      + '<button class="btn" id="emptyShopBtn">تصفح المتجر</button></div>';
    foot.innerHTML = '<p class="small muted m0 center">سلة عرض تجريبي: محفوظة على جهازك فقط، ولا تصل إلى متجر حقيقي.</p>';
    var b = $("#emptyShopBtn");
    if(b) b.addEventListener("click", function(){ closeCart(); showView("shop"); });
    return;
  }
  var t = calcTotals("standard");
  var remaining = FREE_SHIP_THRESHOLD - (t.subtotal - t.discount);
  var pct = Math.min(100, Math.round((t.subtotal - t.discount) / FREE_SHIP_THRESHOLD * 100));
  var progress = t.freeShip
    ? '<div class="ship-progress">شحنك مجاني في هذا الطلب.<progress max="100" value="100" aria-label="التقدم نحو الشحن المجاني"></progress></div>'
    : '<div class="ship-progress">أضف منتجات بقيمة <b>'+money(remaining)+'</b> ليصبح الشحن مجانياً.'
      + '<progress max="100" value="'+pct+'" aria-label="التقدم نحو الشحن المجاني"></progress></div>';
  var items = cart.map(function(i, idx){
    var p = byId(i.id); if(!p) return "";
    return '<div class="cart-item"><div class="thumb">'+productArt(p)+'</div>'
      + '<div><h3>'+esc(p.name)+'</h3><div class="meta">'+esc(p.variants[i.variant].label)
      + ' · '+money(variantPrice(p,i.variant))+'</div>'
      + '<span class="qty-ctrl small"><button data-dec="'+idx+'" aria-label="قلل الكمية">−</button>'
      + '<output>'+i.qty+'</output><button data-inc="'+idx+'" aria-label="زود الكمية">+</button></span> '
      + '<button class="remove-btn" data-remove="'+idx+'">حذف</button></div>'
      + '<b>'+money(variantPrice(p,i.variant)*i.qty)+'</b></div>';
  }).join("");
  body.innerHTML = progress + items + '<div class="coupon-block">'
    + '<div class="coupon-row"><input id="couponInput" placeholder="كود الخصم" aria-label="كود الخصم" value="'+esc(couponCode||"")+'" />'
    + '<button class="btn ghost" id="applyCouponBtn">تطبيق</button></div>'
    + '<p class="msg" id="couponMsg" aria-live="polite"></p>'
    + '<div class="totals">'+totalsHTML(t,"عادي")+'</div></div>';
  foot.innerHTML =
    '<button class="btn block" id="goCheckoutBtn">إتمام الطلب كضيف</button>'
    + '<p class="small muted mt10 center">سلة عرض تجريبي: محفوظة على جهازك فقط، ولا تصل إلى متجر حقيقي.</p>';
  $all("[data-inc]").forEach(function(b){ b.addEventListener("click", function(){
    var i = Number(b.getAttribute("data-inc")); setQty(i, cart[i].qty+1); }); });
  $all("[data-dec]").forEach(function(b){ b.addEventListener("click", function(){
    var i = Number(b.getAttribute("data-dec")); setQty(i, cart[i].qty-1); }); });
  $all("[data-remove]").forEach(function(b){ b.addEventListener("click", function(){
    setQty(Number(b.getAttribute("data-remove")), 0); toast("حُذف المنتج من السلة."); }); });
  $("#applyCouponBtn").addEventListener("click", applyCoupon);
  $("#couponInput").addEventListener("keydown", function(e){ if(e.key==="Enter"){ e.preventDefault(); applyCoupon(); } });
  $("#goCheckoutBtn").addEventListener("click", function(){ closeCart(); goCheckout(); });
}
function applyCoupon(){
  var code = $("#couponInput").value.trim().toUpperCase();
  var msg = $("#couponMsg");
  if(!code){ couponCode = null; save("dar_coupon_v1", null); renderCart(); return; }
  var check = couponCheck(code, calcTotals("standard").subtotal);
  if(check.ok){
    couponCode = code; save("dar_coupon_v1", code); renderCart();
    var m = $("#couponMsg"); m.textContent = check.msg; m.className = "msg ok";
  } else {
    msg.textContent = check.msg; msg.className = "msg err";
  }
}
var modalReturn = null;
function showModal(box,close){
  modalReturn = document.activeElement;
  box.inert = false; box.setAttribute("aria-hidden","false");
  if(close) close.focus({preventScroll:true});
}
function hideModal(box){
  box.inert = true; box.setAttribute("aria-hidden","true");
  if(modalReturn && modalReturn.isConnected) modalReturn.focus({preventScroll:true});
  modalReturn = null;
}
function openCart(){
  renderCart();
  $("#cartDrawer").classList.add("open");
  showModal($("#cartDrawer"), $("#closeCartBtn"));
  $("#overlay").classList.add("show");
}
function closeCart(){
  if(!$("#cartDrawer").classList.contains("open")) return;
  $("#cartDrawer").classList.remove("open");
  hideModal($("#cartDrawer"));
  $("#overlay").classList.remove("show");
}


"use strict";

function shipMethod(){ var r = document.querySelector('input[name="shipMethod"]:checked'); return r ? r.value : "standard"; }
function payMethod(){ var r = document.querySelector('input[name="payMethod"]:checked'); return r ? r.value : "cod"; }
function goCheckout(){
  if(cart.length===0){ toast("سلتك فارغة، أضف منتجاً أولاً."); showView("shop"); return; }
  $("#checkoutError").hidden = true;
  renderCheckoutSummary();
  showView("checkout");
}
function renderCheckoutSummary(){
  $("#checkoutItems").innerHTML = cart.map(function(i){
    var p = byId(i.id); if(!p) return "";
    return '<div class="co-item"><div class="thumb">'+productArt(p)+'</div>'
      + '<div class="co-item-txt"><b>'+esc(p.name)+'</b>'
      + '<span class="muted small">'+esc(p.variants[i.variant].label)+' × '+i.qty+'</span></div>'
      + '<span class="co-item-price">'+money(variantPrice(p,i.variant)*i.qty)+'</span></div>';
  }).join("");
  var countEl = $("#checkoutCount");
  if(countEl){
    var n = cart.reduce(function(a,i){ return a + i.qty; }, 0);
    countEl.textContent = "(" + n + (n === 1 ? " قطعة" : " قطع") + ")";
  }
  var t = calcTotals(shipMethod());
  $("#checkoutTotals").innerHTML = totalsHTML(t, shipMethod()==="express" ? "سريع" : "عادي");
  $("#checkoutPeek").textContent = money(t.total);
  $("#placeOrderBtn").textContent = payMethod()==="cod"
    ? "تأكيد الطلب — الدفع عند الاستلام " + money(t.total)
    : "تأكيد الطلب والدفع التجريبي " + money(t.total);
}
function setFieldError(name, bad){
  var f = document.querySelector('[data-field="'+name+'"]');
  if(f) f.classList.toggle("invalid", bad);
  return !bad;
}
var placingOrder = false;
function placeOrder(e){
  e.preventDefault();
  if(placingOrder) return;
  if(cart.length===0){ toast("سلتك فارغة."); showView("shop"); return; }
  var name = $("#fName").value.trim();
  var phone = $("#fPhone").value.replace(/[\s-]/g,"");
  var gov = $("#fGov").value;
  var city = $("#fCity").value.trim();
  var address = $("#fAddress").value.trim();
  var notes = $("#fNotes").value.trim();
  var ok = true;
  ok = setFieldError("name", name.length < 2) && ok;
  ok = setFieldError("phone", !/^01[0125][0-9]{8}$/.test(phone)) && ok;
  ok = setFieldError("gov", !gov) && ok;
  ok = setFieldError("city", city.length < 2) && ok;
  ok = setFieldError("address", address.length < 8) && ok;
  var errBox = $("#checkoutError");
  if(!ok){
    errBox.textContent = "راجع الحقول المعلّمة بالأحمر، فيه بيانات ناقصة أو غير صحيحة.";
    errBox.hidden = false;
    errBox.scrollIntoView({behavior:"smooth", block:"center"});
    return;
  }
  errBox.hidden = true;
  placingOrder = true;
  var btn = $("#placeOrderBtn");
  btn.disabled = true; btn.textContent = "جارٍ تأكيد الطلب…";
  setTimeout(function(){
    placingOrder = false; btn.disabled = false;
    if(payMethod()==="test"){
      var res = document.querySelector('input[name="testResult"]:checked');
      if(res && res.value==="fail"){
        errBox.textContent = "فشل الدفع التجريبي ولم يُخصم أي مبلغ. سلتك محفوظة كما هي — جرّب مرة أخرى أو اختر الدفع عند الاستلام.";
        errBox.hidden = false;
        renderCheckoutSummary();
        errBox.scrollIntoView({behavior:"smooth", block:"center"});
        return;
      }
    }
    var t = calcTotals(shipMethod());
    var order = {
      num: "DAR-" + Math.floor(100000 + Math.random()*900000),
      date: new Date().toISOString(),
      items: cart.map(function(i){
        var p = byId(i.id);
        return {name:p.name, variant:p.variants[i.variant].label, qty:i.qty, price:variantPrice(p,i.variant)};
      }),
      subtotal:t.subtotal, discount:t.discount, shipping:t.shipping, total:t.total,
      coupon:couponCode, ship:shipMethod(), payment:payMethod(),
      customer:{name:name, phone:phone, gov:gov, city:city, address:address, notes:notes},
      status:"تم استلام الطلب"
    };
    orders.unshift(order);
    save("dar_orders_v1", orders);
    cart = []; couponCode = null;
    save("dar_cart_v1", cart); save("dar_coupon_v1", null);
    renderCart(); updateCartBadges();
    showConfirmation(order);
  }, 700);
}
function orderItemsHTML(order){
  return order.items.map(function(i){
    return '<div class="summary-item"><span>'+esc(i.name)+' <span class="muted small">('+esc(i.variant)+' × '+i.qty+')</span></span>'
      + '<b>'+money(i.price*i.qty)+'</b></div>';
  }).join("");
}
function orderTotalsHTML(order){
  var h = '<div><span>قيمة المنتجات</span><span>'+money(order.subtotal)+'</span></div>';
  if(order.discount) h += '<div class="disc"><span>خصم الكوبون ('+esc(order.coupon||"")+')</span><span>−'+money(order.discount)+'</span></div>';
  h += '<div><span>الشحن ('+(order.ship==="express"?"سريع":"عادي")+')</span><span>'
     + (order.shipping===0 ? "مجاني" : money(order.shipping)) + '</span></div>';
  h += '<div class="grand"><span>الإجمالي</span><span>'+money(order.total)+'</span></div>';
  return h;
}
function showConfirmation(order){
  $("#confirmNum").textContent = order.num;
  $("#confirmMeta").textContent = "شكراً يا " + order.customer.name + ". "
    + (order.payment==="cod"
        ? "الدفع عند الاستلام: جهّز " + money(order.total) + " عند وصول المندوب."
        : "تم الدفع التجريبي بنجاح، ولم تُستخدم أي بيانات بطاقة.")
    + " التوصيل إلى " + order.customer.city + "، " + order.customer.gov
    + (order.ship==="express" ? " خلال يوم إلى يومين عمل." : " خلال 2–4 أيام عمل.");
  $("#confirmItems").innerHTML = orderItemsHTML(order);
  $("#confirmTotals").innerHTML = orderTotalsHTML(order);
  showView("confirm");
}


function orderCardHTML(order, detailed){
  var d = new Date(order.date);
  var dateText = d.toLocaleDateString("ar-EG-u-nu-latn", {day:"numeric",month:"long",year:"numeric"});
  var steps = ["تم استلام الطلب","جارٍ تجهيز الطلب","في الطريق إليك","تم التوصيل"];
  var timeline = detailed
    ? '<ul class="timeline">' + steps.map(function(s,i){
        return '<li class="'+(i===0?"done":"")+'">'+s+(i===0?' — '+dateText:'')+'</li>'; }).join("") + '</ul>'
    : "";
  return '<div class="order-card">'
    + '<div class="flex-between">'
    + '<b dir="ltr">'+esc(order.num)+'</b><span class="muted small">'+dateText+'</span></div>'
    + '<p class="my6"><span class="badge new pos-static">'+esc(order.status)+'</span> '
    + '<span class="muted small">'+(order.payment==="cod"?"الدفع عند الاستلام":"دفع إلكتروني تجريبي")
    + ' · الشحن '+(order.ship==="express"?"السريع":"العادي")
    + ' · '+esc(order.customer.city)+'، '+esc(order.customer.gov)+'</span></p>'
    + timeline + orderItemsHTML(order)
    + '<div class="totals">'+orderTotalsHTML(order)+'</div></div>';
}
function renderMyOrders(){
  var box = $("#myOrders");
  if(orders.length===0){
    box.innerHTML = '<div class="empty"><div class="big" aria-hidden="true"><svg class="ic-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3.5h12V20l-3-1.8-3 1.8-3-1.8L6 20V3.5Z"/><path d="M9 8.5h6M9 12h6"/></svg></div>'
      + '<h3>لا توجد طلبات على هذا الجهاز بعد</h3>'
      + '<p class="muted">عندما تطلب من هذا المتصفح ستظهر طلباتك هنا لتتبعها.</p>'
      + '<button class="btn" data-nav="shop">ابدأ التسوق</button></div>';
    return;
  }
  box.innerHTML = orders.map(function(o){ return orderCardHTML(o,false); }).join("");
}
function trackOrder(e){
  e.preventDefault();
  var num = $("#trackNum").value.trim().toUpperCase();
  var phone = $("#trackPhone").value.replace(/[\s-]/g,"");
  var msg = $("#trackMsg"), result = $("#trackResult");
  var found = null;
  orders.forEach(function(o){ if(o.num===num && o.customer.phone===phone) found = o; });
  if(found){
    msg.hidden = true;
    result.innerHTML = orderCardHTML(found, true);
  } else {
    result.innerHTML = "";
    msg.textContent = "لم نجد طلباً بهذا الرقم ورقم الموبايل على هذا الجهاز. تأكد من الرقمين، وتذكّر أن التتبع في هذه النسخة يعمل على نفس الجهاز والمتصفح الذي طلبت منه.";
    msg.hidden = false;
  }
}


var INFO = {
  shipping:{title:"الشحن والتوصيل", body:
    "<h3>الأسعار والمواعيد</h3><p>الشحن العادي 60 ج.م ويصل خلال 2–4 أيام عمل، والشحن السريع 110 ج.م ويصل خلال يوم إلى يومين عمل. الشحن مجاني للطلبات التي تصل قيمة منتجاتها بعد الخصم إلى 1,500 ج.م أو أكثر، أو باستخدام كوبون FREESHIP.</p>"
    + "<h3>متى يظهر سعر الشحن؟</h3><p>يظهر في السلة قبل إتمام الطلب، ويُحسب نهائياً في ملخص الطلب. لا توجد رسوم مفاجئة عند الاستلام غير قيمة الطلب نفسها عند اختيار الدفع عند الاستلام.</p>"
    + "<h3>تتبع الطلب</h3><p>برقم الطلب ورقم الموبايل من صفحة «تتبع طلبك». في نسخة العرض العامة تُحفظ الطلبات على جهازك فقط، فالتتبع يعمل على نفس الجهاز والمتصفح.</p>"},
  returns:{title:"الاسترجاع والاستبدال", body:
    "<h3>الاسترجاع</h3><p>يمكنك استرجاع أي منتج غير مفتوح وبغلافه الأصلي خلال 14 يوماً من الاستلام، ويُردّ ثمن المنتج بنفس طريقة الدفع أو نقداً عند الاستلام.</p>"
    + "<h3>منتج وصل تالفاً أو مختلفاً</h3><p>صوّر المنتج والغلاف عند الاستلام واحتفظ برقم الطلب، وسيُستبدل المنتج أو يُردّ ثمنه من غير تكلفة شحن عليك.</p>"
    + "<h3>ما لا يُسترجع</h3><p>المنتجات المفتوحة من العناية بالبشرة والعطور المستخدمة، لأسباب صحية، إلا إذا كان بها عيب تصنيع.</p>"},
  faq:{title:"الأسئلة الشائعة", body:
    "<h3>هل أحتاج حساباً للشراء؟</h3><p>لا. الشراء كضيف هو الأساس في دار، وتحتاج فقط اسمك ورقم موبايلك وعنوان التوصيل.</p>"
    + "<h3>كيف أدفع؟</h3><p>الدفع عند الاستلام نقداً أو بالبطاقة للمندوب. الدفع الإلكتروني في نسخة العرض العامة تجريبي فقط ولا يطلب بيانات بطاقة أبداً؛ عند ربط بوابة دفع حقيقية سيتم الدفع على صفحة البوابة نفسها.</p>"
    + "<h3>هل الأسعار شاملة الضريبة؟</h3><p>نعم، كل الأسعار بالجنيه المصري شاملة الضريبة، والشحن يُضاف بوضوح في الملخص قبل التأكيد.</p>"
    + "<h3>أين تُحفظ سلتي وطلباتي؟</h3><p>في هذه النسخة العامة تُحفظ على جهازك ومتصفحك فقط، ولا تصل إلى خادم. مسح بيانات المتصفح يمسحها.</p>"
    + "<h3>كيف أستخدم كوبوناً؟</h3><p>اكتب الكود في خانة الكوبون داخل السلة واضغط تطبيق، وسيظهر الخصم فوراً في الملخص أو رسالة توضح سبب عدم قبوله.</p>"},
  privacy:{title:"الخصوصية", body:
    "<h3>ما الذي نجمعه في هذه النسخة؟</h3><p>لا شيء يغادر جهازك. السلة والمفضلة والطلبات تُحفظ في متصفحك أنت فقط لغرض إتمام تجربة الشراء وتتبع طلبك على نفس الجهاز.</p>"
    + "<h3>بيانات الدفع</h3><p>لا نطلب ولا نخزّن بيانات بطاقات دفع في أي وقت. الدفع الإلكتروني هنا محاكاة تجريبية، والدفع الحقيقي عند تفعيله سيكون عبر بوابة دفع معروفة على صفحتها.</p>"
    + "<h3>حذف بياناتك</h3><p>امسح بيانات هذا الموقع من إعدادات متصفحك وستختفي السلة والطلبات المحفوظة محلياً فوراً.</p>"},
  about:{title:"عن دار", body:
    "<p>دار متجر صغير للعطور والعناية بالبشرة، فكرته بسيطة: تشكيلة قصيرة مختارة بعناية بدل كتالوج ضخم، مكونات مكتوبة بوضوح على كل منتج، وأسعار بالجنيه المصري من غير مفاجآت عند الدفع.</p>"
    + "<p>لا نعرض تقييمات أو أرقام مبيعات حتى تكون حقيقية وموثقة، ولا نستخدم عدّادات وهمية أو ندرة مصطنعة؛ كمية «المتبقي» التي تراها هي مخزون الدفعة الحالية فعلاً.</p>"
    + "<p>هذه نسخة عرض عامة قابلة للنشر بلينك: الشراء كضيف، والدفع عند الاستلام أو دفع إلكتروني تجريبي، والحفظ على جهاز كل زائر فقط.</p>"}
};
function openInfo(key){
  var info = INFO[key]; if(!info) return;
  $("#infoTitle").textContent = info.title;
  $("#infoBody").innerHTML = info.body;
  showView("info");
}


function showView(name){
  $all(".view").forEach(function(v){ v.classList.toggle("active", v.id==="view-"+name); });
  updateNav(name);
  if(name==="track") renderMyOrders();
  window.scrollTo({top:0, behavior:"instant"});
}


document.addEventListener("click", function(e){
  var nav = e.target.closest("[data-nav]");
  if(nav){
    e.preventDefault();
    var cat = nav.getAttribute("data-cat-link");
    if(cat) setCategory(cat);
    else if(nav.getAttribute("data-nav")==="shop") setCategory("all");
    showView(nav.getAttribute("data-nav"));
    return;
  }
  var info = e.target.closest("[data-info]");
  if(info){ openInfo(info.getAttribute("data-info")); return; }
  var open = e.target.closest("[data-open]");
  if(open){ openProduct(open.getAttribute("data-open")); return; }
  var add = e.target.closest("[data-add]");
  if(add){ addToCart(add.getAttribute("data-add"), 0, 1); openCart(); return; }
  var wish = e.target.closest("[data-wish]");
  if(wish){
    var id = wish.getAttribute("data-wish");
    var i = wishlist.indexOf(id);
    if(i>-1){ wishlist.splice(i,1); toast("أُزيل من المفضلة."); }
    else { wishlist.push(id); toast("أُضيف إلى المفضلة على جهازك."); }
    save("dar_wishlist_v1", wishlist);
    renderFeatured(); renderShop();
    return;
  }
  var notify = e.target.closest("[data-notify]");
  if(notify){
    var nid = notify.getAttribute("data-notify");
    if(notifyList.indexOf(nid)===-1) notifyList.push(nid);
    save("dar_notify_v1", notifyList);
    toast("تمام، سنعلّم طلبك على هذا الجهاز وسنخبرك عند عودة «"+byId(nid).name+"» في النسخة الكاملة.");
    return;
  }
  var copy = e.target.closest("[data-copy]");
  if(copy){
    var code = copy.getAttribute("data-copy");
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(code).then(function(){ toast("نُسخ الكود "+code+" — الصقه في السلة."); },
        function(){ toast("الكود هو "+code); });
    } else toast("الكود هو "+code);
  }
});
$("#headerCartBtn").addEventListener("click", openCart);
$("#bottomCartBtn").addEventListener("click", openCart);
$("#closeCartBtn").addEventListener("click", closeCart);
$("#overlay").addEventListener("click", closeCart);
document.addEventListener("keydown", function(e){
  var panel = $("#qvSheet.open") || $("#cartDrawer.open");
  if(!panel) return;
  if(e.key === "Escape"){ e.preventDefault(); if(panel.id === "qvSheet") closeQuickView(); else closeCart(); return; }
  if(e.key !== "Tab") return;
  var focusable = [].filter.call(panel.querySelectorAll("button:not([disabled]), input:not([disabled]), a[href]"), function(el){ return el.getClientRects().length > 0; });
  var first=focusable[0], last=focusable[focusable.length-1];
  if(!first)return;
  if(e.shiftKey && (document.activeElement === first || !panel.contains(document.activeElement))){e.preventDefault();last.focus();}
  else if(!e.shiftKey && (document.activeElement === last || !panel.contains(document.activeElement))){e.preventDefault();first.focus();}
});
$("#headerSearchBtn").addEventListener("click", function(){
  showView("shop");
  setTimeout(function(){ $("#searchInput").focus(); }, 350);
});
$("#checkoutBackBtn").addEventListener("click", function(){ showView("shop"); openCart(); });


$all("#catChips .chip").forEach(function(ch){
  ch.addEventListener("click", function(){ setCategory(ch.getAttribute("data-cat")); });
});
$("#priceFilter").addEventListener("change", function(){ filters.maxPrice = Number(this.value); renderShop(); });
$("#sortSelect").addEventListener("change", function(){ filters.sort = this.value; renderShop(); });
$("#inStockOnly").addEventListener("change", function(){ filters.inStock = this.checked; renderShop(); });
$("#clearFiltersBtn").addEventListener("click", function(){
  filters = {cat:"all", q:"", maxPrice:0, inStock:false, sort:"featured"};
  $("#searchInput").value = ""; $("#priceFilter").value = "0";
  $("#sortSelect").value = "featured"; $("#inStockOnly").checked = false;
  renderShop();
});
var searchInput = $("#searchInput"), suggestBox = $("#suggestBox");
searchInput.addEventListener("input", function(){
  filters.q = this.value.trim();
  renderShop();
  if(filters.q.length < 1){ suggestBox.hidden = true; return; }
  var matches = PRODUCTS.filter(function(p){
    return (p.name+" "+CATS[p.cat]).toLowerCase().indexOf(filters.q.toLowerCase()) > -1;
  }).slice(0,5);
  if(matches.length===0){ suggestBox.hidden = true; return; }
  suggestBox.innerHTML = matches.map(function(p){
    return '<button type="button" data-suggest="'+p.id+'"><span>'+esc(p.name)+'</span>'
      + '<span class="muted small">'+CATS[p.cat]+' · '+money(p.price)+'</span></button>';
  }).join("");
  suggestBox.hidden = false;
  $all("[data-suggest]").forEach(function(b){
    b.addEventListener("click", function(){
      suggestBox.hidden = true; openProduct(b.getAttribute("data-suggest"));
    });
  });
});
searchInput.addEventListener("blur", function(){
  setTimeout(function(){ suggestBox.hidden = true; }, 200);
});


$all('input[name="shipMethod"], input[name="payMethod"]').forEach(function(r){
  r.addEventListener("change", function(){
    $("#testPayOptions").hidden = payMethod() !== "test";
    renderCheckoutSummary();
  });
});
$("#checkoutForm").addEventListener("submit", placeOrder);
$("#fillExample").addEventListener("click",function(){
  var sample={fName:"زائر دار",fPhone:"01000000000",fGov:"القاهرة",fCity:"حي افتراضي",fAddress:"عنوان للعرض فقط"};
  Object.keys(sample).forEach(function(id){ var f=document.getElementById(id); if(!f.value){f.value=sample[id]; f.dispatchEvent(new Event("input",{bubbles:true}));} });
  $("#fName").focus();
});
$("#trackForm").addEventListener("submit", trackOrder);


renderFeatured();
renderShop();
renderCart();
updateCartBadges();


(function(){
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduce) return;
  document.documentElement.classList.add('js-motion');

  var hero = document.querySelector('.hero');
  var heroImg = hero ? hero.querySelector('img') : null;
  function parallax(){
    if (!hero || !heroImg) return;
    var h = hero.offsetHeight || 1;
    var offset = (window.scrollY - hero.offsetTop) * 0.08;
    var limit = h * 0.08;
    if (offset > limit) offset = limit;
    if (offset < -limit) offset = -limit;
    heroImg.style.transform = 'translateY(' + offset.toFixed(1) + 'px)';
  }
  var ticking = false;
  window.addEventListener('scroll', function(){
    if (ticking) return;
    ticking = true;
    window.requestAnimationFrame(function(){ parallax(); ticking = false; });
  }, {passive:true});
  parallax();

  if (!('IntersectionObserver' in window)) return;

  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(e){
      if (!e.isIntersecting) return;
      e.target.classList.add('in');
      io.unobserve(e.target);
    });
  }, {rootMargin:'0px 0px -6% 0px', threshold:0.08});

  function mark(el, i){
    if (el.classList.contains('mask')) { io.observe(el); return; }
    el.classList.add('reveal');
    if (el.offsetParent === null) { el.classList.add('in'); return; }
    if (!el.style.getPropertyValue('--d')) el.style.setProperty('--d', String(i % 4));
    io.observe(el);
  }

  function scan(){
    var list = [].slice.call(document.querySelectorAll('[data-reveal]'));
    [].slice.call(document.querySelectorAll('.grid')).forEach(function(g){
      [].slice.call(g.children).forEach(function(card, i){
        if (!card.hasAttribute('data-reveal')) {
          card.setAttribute('data-reveal', '');
          card.style.setProperty('--d', String(i % 4));
        }
        list.push(card);
      });
    });
    list.forEach(function(el, i){ if (!el.classList.contains('in')) mark(el, i); });
  }
  scan();

  var mo = new MutationObserver(function(){ scan(); });
  [].slice.call(document.querySelectorAll('.grid')).forEach(function(g){
    mo.observe(g, {childList:true});
  });

  setTimeout(function(){
    [].slice.call(document.querySelectorAll('[data-reveal]')).forEach(function(el){
      if (!el.classList.contains('in') && el.getBoundingClientRect().top < window.innerHeight) {
        el.classList.add('in');
      }
    });
  }, 2000);
})();


var FAM = null;
function famTable(){ if(!FAM){ FAM = {
  oud:{label:"خشبي عنبري",c:"#8a5a2b"}, amber:{label:"عنبري دافئ",c:"#a8621f"},
  jasmine:{label:"زهري أبيض",c:"#8f7f4a"}, musk:{label:"مسكي ناعم",c:"#8d8d84"},
  bergamot:{label:"حمضي منعش",c:"#9a8c2f"}, vitc:{label:"سيروم فيتامين C",c:"#b06a1a"},
  aloe:{label:"ترطيب لطيف",c:"#4f7a4a"}, argan:{label:"زيت مغذي",c:"#7a5a2a"},
  cleanser:{label:"تنظيف يومي",c:"#4a6f74"}, clay:{label:"قناع طين",c:"#8a5a44"},
  giftbox:{label:"صندوق هدايا",c:"#7b4a5a"}, ritual:{label:"مجموعة عناية",c:"#4a6f74"}
  }; } return FAM; }
function famOf(p){ var t = famTable(); return t[p.id] || {label:CATS[p.cat],c:"#b9ac96"}; }
function mlOf(label){ var n = parseInt(String(label).replace(/[^\d]/g,""),10); return /مل/.test(label) ? n||0 : 0; }
function perMl(p, i){ var ml = mlOf(p.variants[i].label); if(!ml) return ""; return money(Math.round((p.price+p.variants[i].delta)/ml)) + " / مل"; }

function galleryOf(p){ return [p.img, p.img]; }
function notesOf(p){
  var s = p.ingredients || "";
  function take(marker, next){
    var i = s.indexOf(marker); if(i<0) return "";
    var from = i + marker.length;
    var to = next ? s.indexOf(next, from) : s.length;
    if(to < 0) to = s.length;
    return s.slice(from, to).replace(/^[\s:]+|[\s.]+$/g,"").trim();
  }
  return { top: take("المقدمة", "القلب"), heart: take("القلب", "القاعدة"), base: take("القاعدة", null) };
}


function cardHTML(p){
  var wished = wishlist.indexOf(p.id) > -1;
  var badge = "";
  if(p.stock === 0) badge = '<span class="badge out">نفد حالياً</span>';
  else if(discountPct(p)) badge = '<span class="badge">خصم ' + discountPct(p) + '%</span>';
  else if(p.badge) badge = '<span class="badge new">' + esc(p.badge) + '</span>';
  var fam = famOf(p);
  var action = p.stock === 0
    ? '<button class="btn ghost add" data-notify="'+p.id+'">أعلمني عند التوفر</button>'
    : '<button class="btn add" data-add="'+p.id+'">أضف للسلة</button>';
  return '<article class="card" data-card="'+p.id+'">'
    + '<div class="art"><button class="art" data-open="'+p.id+'" aria-label="عرض '+esc(p.name)+'">'
    + '<img src="'+p.img+'" alt="'+esc(p.alt)+'" width="900" height="1125" loading="lazy">'
   
    + '</button>' + badge
    + '<button class="wish" data-wish="'+p.id+'" aria-pressed="'+wished+'" aria-label="أضف '+esc(p.name)+' للمفضلة">'
    + (wished ? "♥" : "♡") + '</button>'
    + '<button class="qv" data-qv="'+p.id+'">نظرة سريعة</button></div>'
    + '<div class="card-body"><span class="fam"><i data-fam="'+p.id+'"></i>'+esc(fam.label)+'</span>'
    + '<h3><button class="name-btn" data-open="'+p.id+'">'+esc(p.name)+'</button></h3>'
    + '<div class="price-row"><span class="price">'+money(p.price)+'</span>'
    + (p.old ? '<span class="old-price">'+money(p.old)+'</span>' : '')
    + '<span class="muted small">'+esc(p.variants[0].label)+'</span></div></div>'
    + action + '</article>';
}


function renderProduct(){
  var p = currentProduct; if(!p) return;
  var price = variantPrice(p, currentVariant);
  var oldPrice = p.old ? p.old + p.variants[currentVariant].delta : 0;
  var fam = famOf(p);
  var n = notesOf(p);
  var gal = galleryOf(p);
  var sizes = p.variants.map(function(v,i){
    var out = p.stock === 0;
    return '<button class="size" data-variant="'+i+'" aria-pressed="'+(i===currentVariant)+'"'+(out?" disabled":"")+'>'
      + '<span>'+esc(v.label)+'</span><small>'+money(p.price+v.delta)+(out?" · نفد":(perMl(p,i)?" · "+perMl(p,i):""))+'</small></button>';
  }).join("");
  var thumbs = gal.map(function(src,i){
    return '<button data-gal="'+i+'" aria-current="'+(i===0)+'" aria-label="'+(i===0?"الصورة الكاملة":"تفاصيل الصورة")+'"><img src="'+src+'" alt=""></button>';
  }).join("");
  var stockLine = p.stock===0
    ? '<p class="stock-line">نفدت الدفعة الحالية</p>'
    : '<p class="stock-line'+(p.stock<=8?" low":"")+'">متوفر الآن'+(p.stock<=8?" — المتبقي "+p.stock+" فقط من الدفعة الحالية":"")+'</p>';
  var buyRow = p.stock===0
    ? '<div class="buy-row"><button class="btn block" data-notify="'+p.id+'">أعلمني عند التوفر</button></div>'
    : '<div class="buy-row"><span class="qty"><button id="qtyMinus" aria-label="قلل الكمية">−</button>'
      + '<input id="qtyOut" value="'+currentQty+'" aria-label="الكمية" inputmode="numeric" readonly>'
      + '<button id="qtyPlus" aria-label="زود الكمية">+</button></span>'
      + '<button class="btn" id="pdAdd">أضف للسلة — '+money(price*currentQty)+'</button></div>';
  var pyramid = (n.top||n.heart||n.base)
    ? '<div class="notes"><p class="eyebrow">هرم النوتات</p><div class="pyramid">'
      + (n.top?'<div class="pyr"><b>المقدمة</b><span>'+esc(n.top)+'</span></div>':'')
      + (n.heart?'<div class="pyr"><b>القلب</b><span>'+esc(n.heart)+'</span></div>':'')
      + (n.base?'<div class="pyr"><b>القاعدة</b><span>'+esc(n.base)+'</span></div>':'')
      + '</div></div>' : '';
  $("#productDetail").innerHTML =
    '<div class="pdp">'
    + '<div class="gal"><div class="gal-main"><img id="galMain" src="'+gal[0]+'" alt="'+esc(p.alt)+'" width="900" height="900"></div>'
    + '<div class="gal-thumbs">'+thumbs+'</div></div>'
    + '<div class="pdp-info">'
    + '<span class="fam"><i data-fam="'+p.id+'"></i>'+esc(fam.label)+(fam.label===CATS[p.cat]?'':' · '+CATS[p.cat])+'</span>'
    + '<h1>'+esc(p.name)+'</h1>'
    + '<p class="pdp-sub">'+esc(p.desc)+'</p>'
    + '<div class="pdp-price"><span class="now">'+money(price)+'</span>'
    + (oldPrice?'<span class="was">'+money(oldPrice)+'</span>':'')
    + '<span class="per">'+perMl(p,currentVariant)+'</span></div>'
    + stockLine
    + (p.variants.length>1?'<p class="eyebrow mt18">الحجم</p><div class="size-row">'+sizes+'</div>':'')
    + buyRow
    + '<p class="trust-line">الشحن 60 ج.م (2–4 أيام عمل) ومجاني فوق 1,500 ج.م · الدفع عند الاستلام متاح · استرجاع غير المفتوح خلال 14 يوماً. لا توجد تقييمات منشورة لهذا المنتج بعد، ولن نعرض أرقاماً غير موثقة.</p>'
    + pyramid
    + '<div class="acc">'
    + '<details><summary>المكونات والمحتويات</summary><div class="acc-body">'+esc(p.ingredients)+'</div></details>'
    + '<details><summary>الشحن والاسترجاع</summary><div class="acc-body">يُشحن الطلب خلال يوم عمل، والتوصيل العادي 2–4 أيام عمل بسعر 60 ج.م، والسريع يوم–يومين بسعر 110 ج.م. الاسترجاع للمنتج غير المفتوح خلال 14 يوماً من الاستلام.</div></details>'
    + (p.source?'<a class="photo-source" href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">مصدر صورة المنتج ↖</a>':'')
    + '<details><summary>عن دار</summary><div class="acc-body">دار متجر عرض: التشكيلة والأسعار مكتوبة داخل الصفحة نفسها، والطلب يبقى على جهازك.</div></details>'
    + '</div></div></div>';

  $all("[data-fam]").forEach(function(el){ var f = famOf(byId(el.getAttribute("data-fam"))); el.style.background = f.c; });
  $all("[data-variant]").forEach(function(btn){
    btn.addEventListener("click", function(){
      currentVariant = Number(btn.getAttribute("data-variant")); renderProduct(); syncSticky();
    });
  });
  $all("[data-gal]").forEach(function(btn){
    btn.addEventListener("click", function(){
      var i = Number(btn.getAttribute("data-gal"));
      $("#galMain").classList.toggle("detail-zoom", i===1);
      $all("[data-gal]").forEach(function(b){ b.setAttribute("aria-current", String(b===btn)); });
    });
  });
  var minus = $("#qtyMinus"), plus = $("#qtyPlus");
  if(minus) minus.addEventListener("click", function(){
    currentQty = Math.max(1, currentQty-1); renderProduct(); syncSticky(); });
  if(plus) plus.addEventListener("click", function(){
    currentQty = Math.min(currentProduct.stock, currentQty+1); renderProduct(); syncSticky(); });
  var add = $("#pdAdd");
  if(add) add.addEventListener("click", function(){ addToCart(p.id, currentVariant, currentQty); openCart(); });
  buildSticky();
}


function buildSticky(){
  var bar = $("#stickyBuy"); if(!bar) return;
  var p = currentProduct;
  if(!p || p.stock===0){ bar.className = "sticky-buy"; bar.innerHTML = ""; return; }
  var price = variantPrice(p, currentVariant);
  bar.innerHTML = '<div><div class="sb-name">'+esc(p.name)+'</div><div class="sb-price">'+money(price)+' · '+esc(p.variants[currentVariant].label)+'</div></div>'
    + '<button class="btn" id="stickyAdd">أضف للسلة</button>';
  bar.className = "sticky-buy";
  var b = $("#stickyAdd");
  if(b) b.addEventListener("click", function(){ addToCart(p.id, currentVariant, currentQty); openCart(); });
}
function syncSticky(){
  var bar = $("#stickyBuy"); if(!bar || !bar.classList.contains("on")) return;
  var p = currentProduct; if(!p) return;
  var name = bar.querySelector(".sb-name"), pr = bar.querySelector(".sb-price");
  if(name) name.textContent = p.name;
  if(pr) pr.textContent = money(variantPrice(p, currentVariant)) + " · " + p.variants[currentVariant].label;
}
function watchSticky(){
  if(typeof stickyCheck === "function") stickyCheck();
}

function openQuickView(id){
  var p = byId(id); if(!p) return;
  var sheet = $("#qvSheet");
  var fam = famOf(p), n = notesOf(p);
  var sizes = p.variants.map(function(v,i){
    return '<button class="size" data-qv-variant="'+i+'" aria-pressed="'+(i===0)+'"><span>'+esc(v.label)+'</span><small>'+money(p.price+v.delta)+'</small></button>';
  }).join("");
  sheet.innerHTML = '<div class="qv-panel">'
    + '<button class="qv-close" id="qvClose" aria-label="أغلق">✕</button>'
    + '<div class="qv-media"><img src="'+p.img+'" alt="'+esc(p.alt)+'"></div>'
    + '<div class="qv-info"><span class="fam"><i data-fam="'+p.id+'"></i>'+esc(fam.label)+'</span>'
    + '<h3>'+esc(p.name)+'</h3><p class="muted m0">'+esc(p.desc)+'</p>'
    + '<div class="pdp-price mt12"><span class="now" id="qvPrice">'+money(p.price)+'</span></div>'
    + '<div class="size-row">'+sizes+'</div>'
    + '<div class="buy-row"><button class="btn block" id="qvAdd">أضف للسلة</button></div>'
    + (n.top?'<p class="small muted mt12">'+esc(n.top)+' · '+esc(n.heart)+' · '+esc(n.base)+'</p>':'')
    + '<button class="link-btn mt12" id="qvFull">كل التفاصيل ←</button>'
    + '</div></div>';
  sheet.classList.add("open"); showModal(sheet, $("#qvClose"));
  var idx = 0;
  sheet.querySelectorAll("[data-fam]").forEach(function(el){ el.style.background = fam.c; });
  sheet.querySelectorAll("[data-qv-variant]").forEach(function(b){
    b.addEventListener("click", function(){
      idx = Number(b.getAttribute("data-qv-variant"));
      sheet.querySelectorAll("[data-qv-variant]").forEach(function(x){ x.setAttribute("aria-pressed", String(x===b)); });
      $("#qvPrice").textContent = money(p.price + p.variants[idx].delta);
    });
  });
  $("#qvClose").addEventListener("click", closeQuickView);
  $("#qvAdd").addEventListener("click", function(){ addToCart(p.id, idx, 1); closeQuickView(); openCart(); });
  $("#qvFull").addEventListener("click", function(){ closeQuickView(); openProduct(p.id); });
  sheet.onclick = function(e){ if(e.target === sheet) closeQuickView(); };
}
function closeQuickView(){
  var sheet = $("#qvSheet"); if(!sheet) return;
  sheet.classList.remove("open"); hideModal(sheet); sheet.innerHTML = "";
}


var _renderCart = renderCart;
renderCart = function(){
  _renderCart();
  var body = $("#cartBody"); if(!body) return;
  var inCart = cart.map(function(i){ return i.id; });
  var picks = PRODUCTS.filter(function(p){ return p.stock>0 && inCart.indexOf(p.id)<0 && p.cat!=="gifts"; }).slice(0,2);
  if(!picks.length || cart.length===0) return;
  var rows = picks.map(function(p){
    return '<div class="xrow"><img src="'+p.img+'" alt="" width="56" height="56">'
      + '<span class="xname">'+esc(p.name)+'<br><span class="muted small">'+money(p.price)+'</span></span>'
      + '<button class="xadd" data-add="'+p.id+'">أضف</button></div>';
  }).join("");
  var box = document.createElement("div");
  box.className = "xsell";
  box.innerHTML = '<h3>يكمّل طلبك</h3>' + rows;
  var anchor = body.querySelector(".coupon-block");
  if(anchor) body.insertBefore(box, anchor);
  else body.appendChild(box);
};


function checkoutStep(){
  var form = $("#checkoutForm"); if(!form) return 1;
  var ok1 = true;
  ["fName","fPhone","fGov","fCity","fAddress"].forEach(function(id){
    var el = document.getElementById(id);
    if(!el || !String(el.value||"").trim()) ok1 = false;
  });
  var pay = form.querySelector('input[name="payMethod"]:checked');
  if(!ok1) return 1;
  return (pay && pay.value === "test") ? 3 : 2;
}
function paintSteps(){
  var n = checkoutStep();
  var box = $("#checkoutSteps"); if(!box) return;
  box.querySelectorAll(".step").forEach(function(s){
    var i = Number(s.getAttribute("data-step"));
    s.classList.toggle("done", i < n);
    s.classList.toggle("on", i === n);
  });
}
var _renderCheckoutSummary = renderCheckoutSummary;
renderCheckoutSummary = function(){ _renderCheckoutSummary(); paintSteps(); };
document.addEventListener("input", function(e){
  if(e.target && e.target.closest && e.target.closest("#checkoutForm")) paintSteps();
});
document.addEventListener("change", function(e){
  if(e.target && e.target.closest && e.target.closest("#checkoutForm")) paintSteps();
});


var suppressHash = false;
function writeHash(h){
  if(suppressHash) return;
  suppressHash = true;
  try { history.replaceState(null, "", h); } catch(err) {}
  setTimeout(function(){ suppressHash = false; }, 0);
}
var _showView = showView;
showView = function(name){
  _showView(name);
  if(name === "shop") writeHash("#/shop" + (filters.cat && filters.cat !== "all" ? "/" + filters.cat : ""));
  else if(name === "product" && currentProduct) writeHash("#/product/" + currentProduct.id);
  else writeHash("#/" + name);
  if(name === "product") watchSticky();
  else { var bar = $("#stickyBuy"); if(bar){ bar.classList.remove("on"); } }
};
var _openProduct = openProduct;
openProduct = function(id){
  _openProduct(id);
  writeHash("#/product/" + id);
  watchSticky();
};
function applyHash(){
  var h = (location.hash || "").replace(/^#\/?/, "");
  var parts = h.split("/").filter(Boolean);
  if(!parts.length){ showView("home"); return; }
  var head = parts[0];
  if(head === "product" && parts[1] && byId(parts[1])){ openProduct(parts[1]); return; }
  if(head === "shop"){
    var cat = parts[1] && CATS[parts[1]] ? parts[1] : "all";
    setCategory(cat); showView("shop"); return;
  }
  if(head === "checkout"){ if(!cart.length){showView("shop");openCart();return;} showView(head); renderCheckoutSummary(); return; }
  if(head === "track" || head === "confirm" || head === "info"){ showView(head); return; }
  showView("home");
}
window.addEventListener("hashchange", function(){ if(!suppressHash) applyHash(); });
document.addEventListener("click", function(e){
  var qv = e.target.closest && e.target.closest("[data-qv]");
  if(qv){ e.preventDefault(); openQuickView(qv.getAttribute("data-qv")); }
});


(function(){
  $all("[data-fam]").forEach(function(el){ var p = byId(el.getAttribute("data-fam")); if(p) el.style.background = famOf(p).c; });
  renderFeatured(); renderShop(); renderCart();
  if(location.hash) applyHash();
})();


var TL_STEPS = [
  {key:"placed",   label:"تم استلام الطلب",  note:"وصلنا طلبك وسُجّل على هذا الجهاز.",  hours:0},
  {key:"confirmed",label:"تم التأكيد",        note:"راجعنا الطلب وبيانات التوصيل.",       hours:2},
  {key:"packed",   label:"قيد التغليف",       note:"المنتجات تُجهّز وتُغلّف في الدار.",     hours:24},
  {key:"shipped",  label:"خرج للتوصيل",       note:"الطلب مع مندوب الشحن إلى عنوانك.",     hours:48},
  {key:"delivered",label:"تم التوصيل",        note:"وصل الطلب.",                           hours:72}
];
function orderStage(order){
  var hours = (Date.now() - new Date(order.date).getTime()) / 36e5;
  var stage = 0;
  for(var i=0;i<TL_STEPS.length;i++) if(hours >= TL_STEPS[i].hours) stage = i;
  return stage;
}
function timelineHTML(order){
  var stage = orderStage(order);
  var base = new Date(order.date).getTime();
  var rows = TL_STEPS.map(function(s,i){
    var when = new Date(base + s.hours*36e5);
    var txt = when.toLocaleDateString("ar-EG-u-nu-latn",{day:"numeric",month:"short"}) + " · "
            + when.toLocaleTimeString("ar-EG-u-nu-latn",{hour:"2-digit",minute:"2-digit"});
    var cls = i < stage ? "tl done" : (i === stage ? "tl now" : "tl");
    var mark = i < stage ? "✓" : (i === stage ? "•" : "");
    return '<div class="'+cls+'"><i>'+mark+'</i><div><b>'+s.label+'</b><span>'+s.note
      + (i <= stage ? ' — '+txt : ' — المتوقع '+txt) + '</span></div></div>';
  }).join("");
  return '<div class="timeline">'+rows+'</div>';
}
var _trackOrder = trackOrder;
trackOrder = function(e){
  _trackOrder(e);
  var result = $("#trackResult");
  if(!result) return;
  var card = result.querySelector(".order-card");
  if(!card) return;
  var old = card.querySelector(".timeline");
  var order = null;
  orders.forEach(function(o){
    if(card.textContent.indexOf(o.num) > -1) order = o;
  });
  if(!order) return;
  var holder = document.createElement("div");
  holder.innerHTML = timelineHTML(order);
  if(old) card.replaceChild(holder.firstChild, old);
  else card.appendChild(holder.firstChild);
};


function sampleOrder(){
  var d = new Date(Date.now() - 30*36e5);
  return {
    num:"DAR-900001", date:d.toISOString(),
    items:[{name:"عود الدار", variant:"50 مل", qty:1, price:1450},
           {name:"كريم الترطيب بالصبار", variant:"100 مل", qty:1, price:420}],
    subtotal:1870, discount:187, shipping:0, total:1683,
    coupon:"DAR10", ship:"standard", payment:"cod",
    customer:{name:"طلب تجريبي", phone:"01000000000", gov:"القاهرة", city:"مدينة نصر", address:"عنوان تجريبي للعرض", notes:""},
    status:"قيد التغليف"
  };
}
function showSampleOrder(){
  var o = sampleOrder();
  var result = $("#trackResult");
  result.innerHTML = orderCardHTML(o, true)
    + '<p class="tl-note">هذا طلب تجريبي لعرض شكل التتبع فقط. ليس طلباً حقيقياً، ولا يُضاف إلى «طلباتي»، والشحن لا يحدث.</p>';
  var old = result.querySelector(".timeline");
  var holder = document.createElement("div");
  holder.innerHTML = timelineHTML(o);
  if(old) result.querySelector(".order-card").replaceChild(holder.firstChild, old);
  var msg = $("#trackMsg"); if(msg) msg.hidden = true;
  result.scrollIntoView({behavior:"smooth", block:"start"});
}


var COUPON_CODES = ["DAR10","WELCOME50","FREESHIP"];
var _renderCart3 = renderCart;
renderCart = function(){
  _renderCart3();
  if(document.querySelector(".coupon-chips")) return;
  var row = document.querySelector("#cartBody .coupon-row") || document.querySelector("#cartFoot .coupon-row");
  if(!row) return;
  var box = document.createElement("div");
  box.className = "coupon-chips";
  box.innerHTML = COUPON_CODES.map(function(c){ return '<button data-coupon="'+c+'">'+c+'</button>'; }).join("");
  row.parentNode.insertBefore(box, row.nextSibling);
  box.querySelectorAll("[data-coupon]").forEach(function(b){
    b.addEventListener("click", function(){
      var input = $("#couponInput");
      if(input){ input.value = b.getAttribute("data-coupon"); }
      var apply = $("#applyCouponBtn");
      if(apply) apply.click();
    });
  });
};


function stickyCheck(){
  var bar = $("#stickyBuy"); if(!bar) return;
  var view = document.getElementById("view-product");
  if(!view || !view.classList.contains("active")){ bar.classList.remove("on"); return; }
  var h1 = view.querySelector(".pdp-info h1");
  var add = document.getElementById("pdAdd");
  if(!h1 || !add){ bar.classList.remove("on"); return; }
  var pastTitle = h1.getBoundingClientRect().bottom < 0;
  var r = add.getBoundingClientRect();
  var addOut = r.bottom < 0 || r.top > window.innerHeight;
  bar.classList.toggle("on", pastTitle && addOut);
}
window.addEventListener("scroll", function(){
  if(window.__rafSticky) return;
  window.__rafSticky = requestAnimationFrame(function(){ window.__rafSticky = 0; stickyCheck(); });
}, {passive:true});
var _renderProduct3 = renderProduct;
renderProduct = function(){ _renderProduct3(); stickyCheck(); };


(function(){
  var form = document.getElementById("trackForm");
  if(!form) return;
  var btn = document.createElement("button");
  btn.type = "button";
  btn.className = "sample-btn mt12";
  btn.textContent = "اعرض طلباً تجريبياً";
  btn.addEventListener("click", showSampleOrder);
  var submit = form.querySelector('button[type="submit"]');
  if(submit && submit.parentNode) submit.parentNode.insertBefore(btn, submit.nextSibling);
})();

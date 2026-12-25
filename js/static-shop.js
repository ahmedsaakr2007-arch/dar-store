/* Real pages for the Dar storefront: cart badge, add-to-cart, and the cart page.
   Shares the same storage key as the app, so the cart carries between pages. */
(function () {
  "use strict";
  var KEY = "dar_cart_v1";
  function read() {
    try { var v = localStorage.getItem(KEY); return v ? JSON.parse(v) : []; } catch (e) { return []; }
  }
  function write(list) {
    try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) {}
  }
  function money(n) { return Number(n).toLocaleString("ar-EG-u-nu-latn") + " ج.م"; }
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function count() { return read().reduce(function (n, i) { return n + (i.qty || 0); }, 0); }
  function badge() {
    var n = count();
    var els = document.querySelectorAll("[data-cart-count]");
    for (var i = 0; i < els.length; i++) {
      els[i].textContent = n;
      if (n > 0) { els[i].removeAttribute("hidden"); } else { els[i].setAttribute("hidden", ""); }
    }
  }
  function add(id, variant) {
    var list = read(), found = null;
    for (var i = 0; i < list.length; i++) { if (list[i].id === id && list[i].variant === variant) found = list[i]; }
    if (found) { found.qty = Math.min(99, (found.qty || 0) + 1); }
    else { list.push({ id: id, variant: variant || "قطعة", qty: 1 }); }
    write(list); badge();
    var btn = document.querySelector('[data-add="' + id + '"]');
    if (btn) {
      var old = btn.textContent;
      btn.textContent = "اتضاف للسلة ✓";
      setTimeout(function () { btn.textContent = old; }, 1600);
    }
  }
  function cartPage() {
    var root = document.querySelector("[data-cart-root]");
    if (!root) return;
    fetch("/js/products.json").then(function (r) { return r.json(); }).then(function (items) {
      var byId = {};
      items.forEach(function (p) { byId[p.id] = p; });
      var list = read();
      if (!list.length) {
        root.innerHTML = '<p>السلة فاضية. <a href="/shop">اتفرج على المنتجات</a>.</p>';
        return;
      }
      var total = 0, rows = "";
      list.forEach(function (line, idx) {
        var p = byId[line.id];
        if (!p) return;
        var sum = p.price * (line.qty || 0);
        total += sum;
        rows += '<tr><td><a href="/product/' + esc(p.id) + '">' + esc(p.name) + '</a><br><span class="small">' + esc(line.variant || "") + '</span></td>'
          + '<td><button class="qty" data-dec="' + idx + '" type="button" aria-label="أنقص">−</button> <span>' + (line.qty || 0) + '</span> <button class="qty" data-inc="' + idx + '" type="button" aria-label="زود">+</button></td>'
          + '<td>' + money(sum) + '</td>'
          + '<td><button class="link" data-del="' + idx + '" type="button">احذف</button></td></tr>';
      });
      root.innerHTML = '<table class="cart-table"><thead><tr><th>المنتج</th><th>الكمية</th><th>الإجمالي</th><th></th></tr></thead><tbody>'
        + rows + '</tbody></table>'
        + '<p><b>الإجمالي: ' + money(total) + '</b></p>'
        + '<p class="small">الشحن العادي ٦٠ ج.م، ومجاني فوق ١,٥٠٠ ج.م. الأسعار نهائية عند إتمام الطلب.</p>'
        + '<p><a class="btn" href="/#/checkout">كمّل الطلب</a></p>';
    }).catch(function () {
      root.innerHTML = '<p>مش قادرين نحمّل السلة دلوقتي. <a href="/shop">ارجع للمتجر</a>.</p>';
    });
  }
  document.addEventListener("click", function (ev) {
    var t = ev.target.closest ? ev.target.closest("[data-add],[data-inc],[data-dec],[data-del]") : null;
    if (!t) return;
    if (t.hasAttribute("data-add")) {
      ev.preventDefault();
      add(t.getAttribute("data-add"), t.getAttribute("data-variant"));
      return;
    }
    var list = read(), i = null;
    if (t.hasAttribute("data-inc")) { i = +t.getAttribute("data-inc"); if (list[i]) list[i].qty = Math.min(99, (list[i].qty || 0) + 1); }
    if (t.hasAttribute("data-dec")) { i = +t.getAttribute("data-dec"); if (list[i]) { list[i].qty = (list[i].qty || 0) - 1; if (list[i].qty <= 0) list.splice(i, 1); } }
    if (t.hasAttribute("data-del")) { i = +t.getAttribute("data-del"); list.splice(i, 1); }
    write(list); badge(); cartPage();
  });
  badge(); cartPage();
})();

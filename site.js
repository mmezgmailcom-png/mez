/* MEZ — تشغيل الموقع. مش محتاج تعدّل هنا؛ عدّل في content.js */
(function () {
  "use strict";

  var $  = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };

  /* ---------- رقم الواتساب ---------- */
  function prettyPhone(n) {
    var m = String(n).match(/^(\d{2})(\d{3})(\d{3})(\d{4})$/);
    return m ? "+" + m[1] + " " + m[2] + " " + m[3] + " " + m[4] : "+" + n;
  }
  function wa(text) {
    return "https://wa.me/" + WHATSAPP + "?text=" + encodeURIComponent(text);
  }
  var GENERIC_TEXT = "أهلاً MEZ، عايز أطلب من المجموعة الأولى. ممكن تفاصيل المقاسات والشحن؟";

  $$("[data-wa-generic]").forEach(function (a) { a.href = wa(GENERIC_TEXT); a.target = "_blank"; a.rel = "noopener"; });
  $$("[data-wa-number]").forEach(function (a) { a.href = wa(GENERIC_TEXT); a.target = "_blank"; a.rel = "noopener"; a.textContent = prettyPhone(WHATSAPP); });

  var ig = $("[data-instagram]");
  if (ig && SHOP.instagram) {
    ig.href = "https://instagram.com/" + SHOP.instagram;
    ig.target = "_blank"; ig.rel = "noopener";
    ig.textContent = "@" + SHOP.instagram;
  }
  var yr = $("[data-year]"); if (yr) yr.textContent = SHOP.year || new Date().getFullYear();

  /* ---------- الكروت ---------- */
  function money(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ","); }

  function cardHTML(p, i) {
    var sizes = p.sizes.map(function (s, k) {
      return '<button type="button" class="size" aria-pressed="' + (k === 0 ? "true" : "false") + '">' + s + "</button>";
    }).join("");

    var media = p.photo
      ? '<img class="plate__photo" src="' + p.photo + '" alt="' + p.name + '">'
      : "";

    return '' +
      '<article class="card" data-reveal data-name="' + p.name + '" data-price="' + p.price + '">' +
        '<div class="plate" style="background:' + p.plate + ";color:" + p.ink + '">' +
          '<span class="plate__num" aria-hidden="true">' + ("0" + (i + 1)).slice(-2) + "</span>" +
          '<span class="plate__vert mono" aria-hidden="true">' + p.en + "</span>" +
          '<span class="plate__spec mono">' + p.spec + "</span>" +
          media +
        "</div>" +
        '<div class="card__body">' +
          "<h3>" + p.name + '<span class="en mono">' + p.en + "</span></h3>" +
          '<p class="card__desc">' + p.desc + "</p>" +
          '<div class="sizes" role="group" aria-label="المقاس">' + sizes + "</div>" +
          '<div class="card__foot">' +
            '<span class="price"><span dir="ltr">' + money(p.price) + "</span> <small>ج.م</small></span>" +
            '<a class="btn" data-order href="' + wa(orderText(p, p.sizes[0])) + '" target="_blank" rel="noopener">اطلب على واتساب</a>' +
          "</div>" +
        "</div>" +
      "</article>";
  }

  function orderText(p, size) {
    return "أهلاً MEZ، عايز أطلب:\n" +
           "• " + p.name + " (" + p.en + ")\n" +
           "• المقاس: " + size + "\n" +
           "• السعر: " + money(p.price) + " ج.م\n\n" +
           "الطلب من موقع MEZ";
  }

  var grid = $("#product-grid");
  if (grid) {
    grid.innerHTML = PRODUCTS.map(cardHTML).join("");

    grid.addEventListener("click", function (e) {
      var sizeBtn = e.target.closest(".size");
      if (sizeBtn) {
        $$(".size", sizeBtn.parentElement).forEach(function (b) { b.setAttribute("aria-pressed", "false"); });
        sizeBtn.setAttribute("aria-pressed", "true");
        var card = sizeBtn.closest(".card");
        var link = $("[data-order]", card);
        var p = { name: card.dataset.name, en: ($(".en", card) || {}).textContent || "", price: Number(card.dataset.price) };
        if (link) link.href = wa(orderText(p, sizeBtn.textContent));
      }
    });
  }

  /* ---------- ظهور ناعم عند النزول ---------- */
  var items = $$("[data-reveal]");
  if ("IntersectionObserver" in window && items.length) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add("is-in"); io.unobserve(en.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add("is-in"); });
  }

  /* ---------- سهم الهيرو ---------- */
  $$('a[href^="#"]').forEach(function (a) {
    a.addEventListener("click", function (ev) {
      var id = a.getAttribute("href");
      if (id.length > 1 && $(id)) {
        ev.preventDefault();
        $(id).scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
})();

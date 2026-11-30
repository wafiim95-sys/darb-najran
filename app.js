/* Darb Najran - customer page. Plain ES5. */
(function () {
  var $ = DARB.$, esc = DARB.esc;
  var NAJRAN = { minLat: 17.3, maxLat: 17.85, minLng: 43.95, maxLng: 44.65 };
  var CAT = { restaurant: "من أي مطعم؟", grocery: "من أي مقاضي أو بقالة؟", pharmacy: "من أي صيدلية؟", other: "من أي محل أو مكان استلام؟" };
  var S = { cat: "restaurant", pick: null, drop: null, target: "drop", quote: null, tip: 0, pay: "transfer", settings: null, merchantPhone: "" };
  var map = null, markers = {}, routeLayer = null;
  window.__darbStarted = true; try { var bt = document.getElementById("boot"); if (bt) bt.style.display = "none"; } catch (e0) {}

  function inN(p) { return p && isFinite(p.lat) && isFinite(p.lng) && p.lat >= NAJRAN.minLat && p.lat <= NAJRAN.maxLat && p.lng >= NAJRAN.minLng && p.lng <= NAJRAN.maxLng; }
  function show(id, on) { var e = $(id); if (e) e.className = e.className.replace(/\s*hidden/g, "") + (on ? "" : " hidden"); }
  function err(id, msg) { var e = $(id); if (!msg) { show(id, false); return; } e.textContent = msg; show(id, true); }

  /* ---------- views ---------- */
  function route() {
    var h = (location.hash || "#order").replace("#", "");
    var o = h === "orders";
    show("view-order", !o); show("view-orders", o);
    $("nav-order").className = o ? "" : "on"; $("nav-orders").className = o ? "on" : "";
    if (o) loadOrders(); else setTimeout(function () { if (map) map.invalidateSize(); }, 100);
  }
  window.addEventListener("hashchange", route);

  /* ---------- settings ---------- */
  function loadSettings() {
    DARB.get("").then(function (d) {
      S.settings = d.settings || {};
      show("avail", S.settings.available === false);
      if (S.settings.payments && S.settings.payments.electronic) {
        var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.setAttribute("data-p", "electronic"); b.textContent = "دفع إلكتروني";
        $("pays").appendChild(b);
      }
    }).catch(function () {});
  }

  /* ---------- categories & merchants ---------- */
  var AR = { "Kudu": "كودو", "Herfy": "هرفي", "Brost chicken": "برست دجاج", "Alshwaia house restaurant": "بيت الشواية", "Algrmoshi restaurant": "القرموشي", "Alremal restaurant": "الرمال", "Shalimar restaurant": "شاليمار", "Yemeni Restaurant": "مطعم يمني", "Donut Land": "دونات لاند" };
  var ICONS = [["دونت", "🍩"], ["donut", "🍩"], ["ماكدونالدز", "🍔"], ["كودو", "🥪"], ["kudu", "🥪"], ["herfy", "🍔"], ["برست", "🍗"], ["brost", "🍗"], ["فروج", "🍗"], ["عصائر", "🥤"], ["كافه", "☕"], ["كباب", "🍢"], ["مشوي", "🍖"], ["شواية", "🍖"], ["alshwaia", "🍖"], ["شعبي", "🍲"], ["يمني", "🍲"], ["yemeni", "🍲"], ["الباخرة", "🐟"], ["طازج", "🥗"]];
  var COLORS = ["#225d4c", "#b5651d", "#7a3b69", "#1f5f8b", "#9c2f2f", "#5b6b1f", "#3d4a8c", "#8a5a00"];
  function logo(n) {
    var low = n.toLowerCase(), ic = "🍽️", s = 0, i;
    for (i = 0; i < ICONS.length; i++) { if (low.indexOf(ICONS[i][0]) > -1) { ic = ICONS[i][1]; break; } }
    for (i = 0; i < n.length; i++) s = (s + n.charCodeAt(i) * (i + 1)) % 997;
    return '<span class="lg" style="background:' + COLORS[s % COLORS.length] + '">' + ic + "</span>";
  }
  function renderRests() {
    var box = $("rest-list"), q = $("merchant").value.trim().toLowerCase();
    if (S.cat !== "restaurant") { show("rest-list", false); show("rest-note", false); return; }
    var items = (window.DARB_RESTAURANTS || []).filter(function (r) { return !q || r.n.toLowerCase().indexOf(q) > -1; });
    var h = "";
    for (var i = 0; i < items.length; i++) {
      var r = items[i];
      h += '<button type="button" data-i="' + (window.DARB_RESTAURANTS.indexOf(r)) + '">' + logo(r.n) + '<span class="nm">' + esc(AR[r.n] || r.n) + "</span></button>";
    }
    box.innerHTML = h || '<div style="padding:10px;color:#6b7873">ما لقينا مطعم بهذا الاسم. اكتب اسمه كامل وحدد موقعه على الخريطة.</div>';
    show("rest-list", true); show("rest-note", true);
  }
  $("rest-list").addEventListener("click", function (e) {
    var t = e.target; while (t && t !== this && !t.getAttribute("data-i")) t = t.parentNode;
    if (!t || t === this) return;
    var r = window.DARB_RESTAURANTS[+t.getAttribute("data-i")];
    $("merchant").value = r.n; S.merchantPhone = r.p || "";
    setPoint("pick", { lat: r.lat, lng: r.lng, label: r.n, fromList: true });
    S.target = "drop"; updateTargets();
    show("rest-list", false);
    if (map) map.setView([r.lat, r.lng], 14);
  });
  $("merchant").addEventListener("input", function () {
    S.merchantPhone = ""; show("rest-list", true); renderRests(); resetQuote();
    if (S.pick && S.pick.fromList) { S.pick = null; updatePts(); }
  });
  $("cats").addEventListener("click", function (e) {
    var c = e.target.getAttribute("data-c"); if (!c) return;
    S.cat = c;
    var ch = $("cats").getElementsByTagName("button");
    for (var i = 0; i < ch.length; i++) ch[i].className = "chip" + (ch[i] === e.target ? " on" : "");
    $("lbl-merchant").textContent = CAT[c];
    if (S.pick && S.pick.fromList) { S.pick = null; $("merchant").value = ""; updatePts(); }
    renderRests(); resetQuote();
  });

  /* ---------- points & map ---------- */
  function setPoint(which, p) {
    p.lat = +p.lat; p.lng = +p.lng;
    if (!inN(p)) { err("err-form", "هذا الموقع خارج نجران. اختر موقعًا داخل المدينة."); return; }
    err("err-form", "");
    if (which === "pick") { p.fromList = !!p.fromList; S.pick = p; }
    else S.drop = p;
    updatePts(); resetQuote();
  }
  function updatePts() {
    $("pick-label").textContent = S.pick ? S.pick.label : "لم يحدد";
    $("drop-label").textContent = S.drop ? S.drop.label : "لم يحدد";
    $("pt-pick").className = "pt" + (S.pick ? "" : " empty"); $("pt-drop").className = "pt" + (S.drop ? "" : " empty");
    if (map && window.L) {
      ["pick", "drop"].forEach(function (k) {
        if (markers[k]) { map.removeLayer(markers[k]); markers[k] = null; }
        var p = S[k]; if (!p) return;
        markers[k] = L.circleMarker([p.lat, p.lng], { radius: 9, color: "#fff", weight: 3, fillColor: k === "pick" ? "#c9a24a" : "#225d4c", fillOpacity: 1 }).addTo(map);
      });
    }
  }
  function updateTargets() {
    $("t-pick").className = "chip" + (S.target === "pick" ? " on" : ""); $("t-drop").className = "chip" + (S.target === "drop" ? " on" : "");
    $("target-hint").textContent = S.target === "pick" ? "اضغط على الخريطة لتحديد موقع الاستلام (المحل)." : "اضغط على الخريطة لتحديد موقع التسليم، أو استخدم موقعي الحالي أو ابحث عن مكان.";
  }
  $("t-pick").onclick = function () { S.target = "pick"; updateTargets(); };
  $("t-drop").onclick = function () { S.target = "drop"; updateTargets(); };

  function initMap() {
    var box = $("map");
    if (!window.L) { box.innerHTML = '<div style="padding:16px;color:#6b7873">تعذر تحميل الخريطة. استخدم زر موقعي الحالي أو البحث.</div>'; return; }
    try {
      map = L.map("map", { zoomControl: true }).setView([17.5565, 44.2289], 12);
      L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", { maxZoom: 19, attribution: "&copy; OpenStreetMap" }).addTo(map);
      map.on("click", function (e) {
        var lbl = S.target === "pick" ? ($("merchant").value.trim() || "موقع الاستلام على الخريطة") : "موقع تسليم محدد على الخريطة";
        setPoint(S.target, { lat: e.latlng.lat, lng: e.latlng.lng, label: lbl });
        if (S.target === "pick" && !S.drop) { S.target = "drop"; updateTargets(); }
      });
      updatePts();
    } catch (e) { box.innerHTML = '<div style="padding:16px;color:#6b7873">تعذر تحميل الخريطة.</div>'; map = null; }
  }

  $("btn-gps").onclick = function () {
    if (!navigator.geolocation) { err("err-form", "المتصفح ما يدعم تحديد الموقع. حدد على الخريطة."); return; }
    var b = this; b.disabled = true;
    navigator.geolocation.getCurrentPosition(function (pos) {
      b.disabled = false;
      var p = { lat: pos.coords.latitude, lng: pos.coords.longitude, label: "موقعي الحالي" };
      if (!inN(p)) { err("err-form", "موقعك الحالي خارج نجران. حدده على الخريطة."); return; }
      setPoint(S.target, p); if (map) map.setView([p.lat, p.lng], 15);
    }, function () { b.disabled = false; err("err-form", "تعذر تحديد موقعك. اسمح للمتصفح بالموقع أو حدده على الخريطة."); }, { enableHighAccuracy: true, timeout: 12000 });
  };

  var searchTimer = null;
  $("search").addEventListener("input", function () {
    clearTimeout(searchTimer); var q = this.value.trim();
    if (q.length < 3) { show("search-list", false); return; }
    searchTimer = setTimeout(function () {
      DARB.post({ action: "search", query: q }).then(function (res) {
        var h = "";
        for (var i = 0; i < res.length && i < 6; i++) h += '<button type="button" data-i="' + i + '">' + esc((res[i].display_name || res[i].name || "").split(",").slice(0, 3).join("،")) + "</button>";
        $("search-list").innerHTML = h || '<div style="padding:10px;color:#6b7873">ما لقينا نتائج.</div>';
        $("search-list")._res = res; show("search-list", true);
      }).catch(function () {});
    }, 500);
  });
  $("search-list").addEventListener("click", function (e) {
    var t = e.target; while (t && t !== this && !t.getAttribute("data-i")) t = t.parentNode;
    if (!t || t === this) return;
    var r = this._res[+t.getAttribute("data-i")];
    var nm = (r.display_name || r.name || "مكان").split(",")[0];
    setPoint(S.target, { lat: r.lat, lng: r.lon, label: nm });
    if (map) map.setView([+r.lat, +r.lon], 15);
    show("search-list", false); $("search").value = "";
  });

  $("sched").onchange = function () { show("when", this.checked); resetQuote(); };
  $("return").onchange = resetQuote;
  $("details").addEventListener("input", resetQuote);

  /* ---------- quote ---------- */
  function resetQuote() { if (S.quote) { S.quote = null; show("sec-quote", false); show("sec-form", true); } }
  function draft() {
    var d = $("details").value.trim(), m = $("merchant").value.trim();
    var pick = { lat: S.pick.lat, lng: S.pick.lng, label: S.pick.label || m, kind: "pickup" };
    var drop = { lat: S.drop.lat, lng: S.drop.lng, label: S.drop.label, kind: "drop" };
    return { category: S.cat, merchant: m, details: d, points: [pick, drop], returnTrip: $("return").checked, purchase: false, urgent: false,
      timing: $("sched").checked ? "scheduled" : "now", scheduled: $("sched").checked ? $("when").value : "" };
  }
  $("btn-quote").onclick = function () {
    err("err-form", "");
    if (!$("merchant").value.trim()) { err("err-form", "اكتب اسم المحل أو المطعم."); return; }
    if (!$("details").value.trim()) { err("err-form", "اكتب وش تبغى بالضبط."); return; }
    if (!S.pick) { err("err-form", "حدد موقع الاستلام (المحل): اختر المطعم من القائمة أو اضغط حدد ثم الخريطة."); return; }
    if (!S.drop) { err("err-form", "حدد موقع التسليم على الخريطة أو بزر موقعي الحالي."); return; }
    if ($("sched").checked && !$("when").value) { err("err-form", "اختر وقت الطلب المجدول."); return; }
    var b = this; b.disabled = true; b.textContent = "جاري حساب الأجرة...";
    DARB.post({ action: "quote", draft: draft() }).then(function (q) {
      b.disabled = false; b.textContent = "احسب الأجرة";
      S.quote = q; renderQuote(); show("sec-form", false); show("sec-quote", true);
      window.scrollTo(0, 0);
    }).catch(function (e) { b.disabled = false; b.textContent = "احسب الأجرة"; err("err-form", e.message); });
  };
  function renderQuote() {
    var q = S.quote, f = q.fare, h = "";
    h += '<div class="row"><span>من</span><span>' + esc(q.draft.merchant) + "</span></div>";
    h += '<div class="row"><span>إلى</span><span>' + esc(q.draft.points[1].label) + "</span></div>";
    h += '<div class="row"><span>المسافة</span><span>' + DARB.money(f.km) + " كم، حوالي " + q.minutes + " دقيقة</span></div>";
    h += '<div class="row"><span>رسوم أساسية</span><span>' + DARB.money(f.baseFee) + " ر.س</span></div>";
    h += '<div class="row"><span>المسافة</span><span>' + DARB.money(f.distanceFee) + " ر.س</span></div>";
    if (f.stopFee) h += '<div class="row"><span>محطات إضافية</span><span>' + DARB.money(f.stopFee) + " ر.س</span></div>";
    h += '<div class="row total"><span>أجرة التوصيل</span><span id="q-total">' + DARB.money(f.total) + " ر.س</span></div>";
    $("quote-rows").innerHTML = h;
  }
  $("tips").addEventListener("click", function (e) {
    var t = e.target.getAttribute("data-t"); if (t === null) return;
    S.tip = +t; var ch = $("tips").getElementsByTagName("button");
    for (var i = 0; i < ch.length; i++) ch[i].className = "chip" + (ch[i] === e.target ? " on" : "");
    var tot = S.quote.fare.total + S.tip; $("q-total").textContent = DARB.money(tot) + " ر.س" + (S.tip ? " (مع البقشيش)" : "");
  });
  $("pays").addEventListener("click", function (e) {
    var p = e.target.getAttribute("data-p"); if (!p) return; S.pay = p;
    var ch = $("pays").getElementsByTagName("button");
    for (var i = 0; i < ch.length; i++) ch[i].className = "chip" + (ch[i] === e.target ? " on" : "");
  });
  $("btn-back").onclick = function () { S.quote = null; show("sec-quote", false); show("sec-form", true); };

  /* ---------- confirm ---------- */
  $("btn-confirm").onclick = function () {
    err("err-quote", "");
    var ph = $("phone").value.trim();
    if (!ph) { err("err-quote", "اكتب رقم جوالك."); return; }
    var b = this; b.disabled = true; b.textContent = "جاري التأكيد...";
    DARB.post({ action: "create", quoteId: S.quote.id, phone: ph, payment: S.pay, tip: S.tip }).then(function (o) {
      var list = DARB.jget("darb-orders", []); list.unshift({ t: o.trackToken, c: o.code }); DARB.jset("darb-orders", list.slice(0, 20));
      DARB.jset("darb-last", { category: S.cat, merchant: o.quote.draft.merchant, details: o.quote.draft.details, pick: S.pick, drop: S.drop });
      DARB.store.setItem("darb-phone", ph);
      b.disabled = false; b.textContent = "تأكيد الطلب";
      if (S.pay === "electronic") {
        DARB.post({ action: "createPayment", id: o.id }).then(function (r) { if (r && r.url) { location.href = r.url; } else done(o); }).catch(function () { done(o); });
      } else done(o);
    }).catch(function (e) { b.disabled = false; b.textContent = "تأكيد الطلب"; err("err-quote", e.message); });
  };
  function waLink(o, phone) {
    var d = o.quote.draft, a = d.points[0], z = d.points[1];
    var ml = function (p) { return "https://maps.google.com/?q=" + p.lat + "," + p.lng; };
    var t = ["طلب جديد " + o.code + " (درب نجران)", "من: " + d.merchant, "الطلب: " + d.details,
      "الاستلام: " + a.label + " " + ml(a), "التسليم: " + z.label + " " + ml(z), "جوال الزبون: " + o.phone,
      "الأجرة: " + o.quote.fare.total + " ر.س" + (o.tip ? " + بقشيش " + o.tip + " ر.س" : ""),
      d.timing === "scheduled" && d.scheduled ? "موعد الطلب: " + d.scheduled.replace("T", " ") : "",
      "متابعة الطلب: " + location.origin + "/track.html?t=" + o.trackToken].filter(Boolean).join("\n");
    var n = String(phone || "").replace(/\D/g, "").replace(/^0/, "966");
    return "https://wa.me/" + n + "?text=" + encodeURIComponent(t);
  }
  function done(o) {
    show("sec-quote", false); show("sec-form", false); show("sec-done", true);
    $("d-code").textContent = o.code;
    var h = '<div class="row"><span>الأجرة</span><span>' + DARB.money(o.quote.fare.total) + " ر.س</span></div>";
    if (o.tip) h += '<div class="row"><span>بقشيش</span><span>' + o.tip + " ر.س</span></div>";
    h += '<div class="row"><span>الحالة</span><span>' + DARB.STATUS[o.status] + "</span></div>";
    if (o.quote.draft.timing === "scheduled" && o.quote.draft.scheduled) h += '<div class="row"><span>الموعد</span><span>' + esc(o.quote.draft.scheduled.replace("T", " ")) + "</span></div>";
    $("d-rows").innerHTML = h;
    $("d-track").href = "/track.html?t=" + o.trackToken;
    var wa = S.settings && S.settings.driverPhone;
    if (wa) { $("d-wa").href = waLink(o, wa); show("d-wa", true); } else show("d-wa", false);
    window.scrollTo(0, 0);
  }
  $("btn-new").onclick = function () {
    S.quote = null; S.pick = null; S.drop = null; S.tip = 0; $("details").value = ""; $("merchant").value = "";
    show("sec-done", false); show("sec-form", true); updatePts(); renderRests(); repeatBtn(); window.scrollTo(0, 0);
  };

  /* ---------- repeat last ---------- */
  function repeatBtn() {
    var l = DARB.jget("darb-last", null), b = $("btn-repeat");
    if (!l || !l.merchant) { show("btn-repeat", false); return; }
    b.textContent = "إعادة آخر طلب: " + l.merchant; show("btn-repeat", true);
    b.onclick = function () {
      S.cat = l.category || "restaurant"; $("merchant").value = l.merchant; $("details").value = l.details || "";
      var ch = $("cats").getElementsByTagName("button");
      for (var i = 0; i < ch.length; i++) ch[i].className = "chip" + (ch[i].getAttribute("data-c") === S.cat ? " on" : "");
      $("lbl-merchant").textContent = CAT[S.cat];
      if (l.pick) { l.pick.fromList = false; S.pick = l.pick; } if (l.drop) S.drop = l.drop;
      if (S.drop) { /* keep */ }
      updatePts(); renderRests(); show("rest-list", false); resetQuote();
      var p = S.drop || S.pick; if (map && p) map.setView([p.lat, p.lng], 13);
    };
  }

  /* ---------- my orders ---------- */
  var ORDER_STEPS = ["new", "accepted", "picked", "delivered"];
  function loadOrders() {
    var list = DARB.jget("darb-orders", []), box = $("orders-box");
    if (!list.length) { box.innerHTML = '<div class="card">ما عندك طلبات بعد.</div>'; return; }
    box.innerHTML = '<div class="card">جاري التحميل...</div>';
    var out = [], n = 0;
    list.forEach(function (it, idx) {
      DARB.get("?track=" + encodeURIComponent(it.t)).then(function (d) { out[idx] = { it: it, d: d }; }).catch(function () { out[idx] = { it: it, d: null }; }).then(function () {
        n++; if (n === list.length) renderOrders(out);
      });
    });
  }
  function renderOrders(out) {
    var h = "";
    out.forEach(function (x) {
      if (!x || !x.d) { h += '<div class="card"><span class="code">' + esc(x.it.c) + "</span><p class=hint>تعذر تحميل هذا الطلب.</p></div>"; return; }
      var d = x.d;
      h += '<div class="card"><div class="row"><span class="code">' + esc(d.code) + '</span><span class="badge ' + esc(d.status) + '">' + esc(DARB.STATUS[d.status] || d.status) + "</span></div>";
      h += '<div class="row"><span>من</span><span>' + esc(d.merchant) + '</span></div><div class="row"><span>إلى</span><span>' + esc(d.drop) + "</span></div>";
      h += '<div class="row"><span>الأجرة</span><span>' + DARB.money(d.total) + " ر.س" + (d.tip ? " + بقشيش " + d.tip : "") + "</span></div>";
      h += '<a class="btn alt small" target="_blank" rel="noopener" href="/track.html?t=' + encodeURIComponent(x.it.t) + '">متابعة</a>';
      if (d.status === "new") h += '<button type="button" class="btn alt small" data-cancel="' + esc(x.it.t) + '">إلغاء الطلب</button>';
      h += "</div>";
    });
    $("orders-box").innerHTML = h;
  }
  $("orders-box").addEventListener("click", function (e) {
    var t = e.target.getAttribute("data-cancel"); if (!t) return;
    if (!window.confirm("تأكيد إلغاء الطلب؟")) return;
    DARB.post({ action: "cancel", token: t }).then(loadOrders).catch(function (er) { alert(er.message); });
  });

  /* ---------- init ---------- */
  try { $("phone").value = DARB.store.getItem("darb-phone") || ""; } catch (e) {}
  renderRests(); updateTargets(); repeatBtn(); loadSettings();
  function ready() { initMap(); route(); }
  if (window.L) ready();
  else { var tries = 0, iv = setInterval(function () { if (window.L || ++tries > 40) { clearInterval(iv); ready(); } }, 150); }
  route();
})();

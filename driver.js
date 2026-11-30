/* Darb Najran - driver dashboard. Plain ES5. */
(function () {
  var $ = DARB.$, esc = DARB.esc, PIN = DARB.session.getItem("darb-pin") || "", timer = null, last = null;
  function show(id, on) { var e = $(id); e.className = e.className.replace(/\s*hidden/g, "") + (on ? "" : " hidden"); }
  function msg(id, t) { var e = $(id); if (!t) { show(id, false); return; } e.textContent = t; show(id, true); }

  function load() {
    DARB.get("", PIN).then(function (d) {
      if (!d.driver) { logout(); return; }
      last = d; show("login", false); show("panel", true);
      $("avail").checked = d.settings.available !== false;
      $("loc-state").textContent = d.settings.simulation ? "الموقع الحالي تجريبي. اضغط تحديث موقعي الحالي ليحسب الأجرة من مكانك." : "موقعك محدد: " + (d.settings.driver.label || "");
      if (document.activeElement !== $("wa")) $("wa").value = d.settings.driverPhone || "";
      render(d.orders || []);
      if (!timer) timer = setInterval(load, 15000);
    }).catch(function (e) {
      if (e.status === 401 || e.status === 429) { logout(); msg("err-login", e.message); } else msg("err-set", e.message);
    });
  }
  function logout() { PIN = ""; DARB.session.removeItem("darb-pin"); clearInterval(timer); timer = null; show("panel", false); show("login", true); }
  $("btn-login").onclick = function () { msg("err-login", ""); PIN = $("pin").value.trim(); if (!PIN) return; DARB.session.setItem("darb-pin", PIN); load(); };
  $("pin").onkeydown = function (e) { if (e.keyCode === 13) $("btn-login").onclick(); };
  $("btn-logout").onclick = function () { logout(); $("pin").value = ""; };
  $("btn-refresh").onclick = load;

  function save(patch, okText) {
    msg("ok-set", ""); msg("err-set", "");
    var body = { action: "settings" }; for (var k in patch) body[k] = patch[k];
    DARB.post(body, PIN).then(function () { msg("ok-set", okText); load(); }).catch(function (e) { msg("err-set", e.message); });
  }
  $("avail").onchange = function () { save({ available: this.checked }, "تم الحفظ"); };
  $("btn-wa").onclick = function () { save({ driverPhone: $("wa").value.trim() }, "تم حفظ الرقم"); };
  $("btn-loc").onclick = function () {
    if (!navigator.geolocation) { msg("err-set", "المتصفح ما يدعم تحديد الموقع."); return; }
    navigator.geolocation.getCurrentPosition(function (p) {
      save({ driver: { lat: p.coords.latitude, lng: p.coords.longitude, label: "موقع السواق الحالي" }, simulation: false }, "تم تحديث موقعك");
    }, function () { msg("err-set", "تعذر تحديد الموقع. اسمح للمتصفح بالموقع."); }, { enableHighAccuracy: true, timeout: 12000 });
  };

  function ml(p) { return "https://maps.google.com/?q=" + p.lat + "," + p.lng; }
  function render(orders) {
    var act = [], old = [];
    orders.forEach(function (o) { (o.status === "delivered" || o.status === "cancelled" ? old : act).push(o); });
    var h = "";
    function card(o) {
      var d = o.quote.draft, a = d.points[0], z = d.points[d.points.length - 1], c = "";
      c += '<div class="card" style="box-shadow:none;border:1px solid #e6e2d8"><div class="row"><span class="code">' + esc(o.code) + '</span><span class="badge ' + esc(o.status) + '">' + esc(DARB.STATUS[o.status]) + "</span></div>";
      c += "<p><b>" + esc(d.merchant) + "</b><br>" + esc(d.details) + "</p>";
      c += '<div class="row"><span>الاستلام</span><span>' + esc(a.label) + "</span></div>";
      c += '<a class="btn alt small" target="_blank" rel="noopener" href="' + ml(a) + '">خريطة الاستلام</a><button type="button" class="btn alt small" data-copy="' + a.lat + "," + a.lng + '">نسخ الإحداثيات</button>';
      c += '<div class="row"><span>التسليم</span><span>' + esc(z.label) + "</span></div>";
      c += '<a class="btn alt small" target="_blank" rel="noopener" href="' + ml(z) + '">خريطة التسليم</a><button type="button" class="btn alt small" data-copy="' + z.lat + "," + z.lng + '">نسخ الإحداثيات</button>';
      c += '<div class="row"><span>الأجرة</span><span>' + DARB.money(o.quote.fare.total) + " ر.س" + (o.tip ? " + بقشيش " + o.tip : "") + " (" + DARB.money(o.quote.fare.km) + " كم)</span></div>";
      if (d.timing === "scheduled" && d.scheduled) c += '<div class="row"><span>الموعد</span><span>' + esc(d.scheduled.replace("T", " ")) + "</span></div>";
      c += '<div class="row"><span>الزبون</span><a dir="ltr" href="tel:' + esc(o.phone) + '">' + esc(o.phone) + "</a></div>";
      c += '<div class="row"><span>الدفع</span><span>' + (o.paid ? "مدفوع" : "غير مدفوع") + '</span></div>';
      if (o.status === "new") c += '<button type="button" class="btn small" data-st="accepted" data-id="' + esc(o.id) + '">قبول</button>';
      if (o.status === "accepted") c += '<button type="button" class="btn small" data-st="picked" data-id="' + esc(o.id) + '">استلمت الطلب</button>';
      if (o.status === "picked") c += '<button type="button" class="btn small" data-st="delivered" data-id="' + esc(o.id) + '">تم التوصيل</button>';
      if (o.status !== "delivered" && o.status !== "cancelled") c += '<button type="button" class="btn alt small" data-st="cancelled" data-id="' + esc(o.id) + '">إلغاء</button>';
      c += '<button type="button" class="btn alt small" data-paid="' + (o.paid ? "0" : "1") + '" data-id="' + esc(o.id) + '">' + (o.paid ? "إلغاء علامة الدفع" : "تم الدفع") + "</button></div>";
      return c;
    }
    h += act.length ? act.map(card).join("") : '<p class="hint">ما في طلبات حالية.</p>';
    if (old.length) h += "<h2 style='margin-top:18px'>السابقة</h2>" + old.slice(0, 15).map(card).join("");
    $("orders").innerHTML = h;
  }
  $("orders").addEventListener("click", function (e) {
    var t = e.target, c = t.getAttribute("data-copy");
    if (c) {
      if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(c).then(function () { t.textContent = "تم النسخ"; });
      else { var ta = document.createElement("textarea"); ta.value = c; document.body.appendChild(ta); ta.select(); try { document.execCommand("copy"); t.textContent = "تم النسخ"; } catch (er) {} document.body.removeChild(ta); }
      return;
    }
    var id = t.getAttribute("data-id"); if (!id) return;
    var st = t.getAttribute("data-st"), pd = t.getAttribute("data-paid");
    var body = { action: "update", id: id };
    if (st) body.status = st; else if (pd !== null) body.paid = pd === "1"; else return;
    if (st === "cancelled" && !window.confirm("تأكيد إلغاء الطلب؟")) return;
    t.disabled = true;
    DARB.post(body, PIN).then(load).catch(function (er) { t.disabled = false; msg("err-set", er.message); });
  });
  if (PIN) load();
})();

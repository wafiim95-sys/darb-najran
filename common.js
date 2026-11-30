/* Darb Najran - shared helpers. Plain ES5, no frameworks. */
var DARB = (function () {
  var store;
  try { localStorage.setItem("_t", "1"); localStorage.removeItem("_t"); store = localStorage; }
  catch (e) {
    var mem = {};
    store = {
      getItem: function (k) { return mem.hasOwnProperty(k) ? mem[k] : null; },
      setItem: function (k, v) { mem[k] = String(v); },
      removeItem: function (k) { delete mem[k]; }
    };
  }
  var session;
  try { sessionStorage.setItem("_t", "1"); sessionStorage.removeItem("_t"); session = sessionStorage; }
  catch (e2) { var m2 = {}; session = { getItem: function (k) { return m2.hasOwnProperty(k) ? m2[k] : null; }, setItem: function (k, v) { m2[k] = String(v); }, removeItem: function (k) { delete m2[k]; } }; }

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function jget(key, def) { try { var v = store.getItem(key); return v ? JSON.parse(v) : def; } catch (e) { return def; } }
  function jset(key, val) { try { store.setItem(key, JSON.stringify(val)); } catch (e) {} }
  function money(n) { return (Math.round(n * 100) / 100).toFixed(2).replace(/\.00$/, ""); }

  function request(method, url, body, pin) {
    return new Promise(function (resolve, reject) {
      var x = new XMLHttpRequest();
      x.open(method, url, true);
      x.setRequestHeader("Content-Type", "application/json");
      if (pin) x.setRequestHeader("x-darb-pin", pin);
      x.timeout = 25000;
      x.onload = function () {
        var d = null;
        try { d = JSON.parse(x.responseText); } catch (e) {}
        if (x.status >= 200 && x.status < 300 && d) resolve(d);
        else { var err = new Error((d && d.error) || "تعذر الاتصال، حاول مرة ثانية"); err.status = x.status; reject(err); }
      };
      x.onerror = x.ontimeout = function () { reject(new Error("تعذر الاتصال بالإنترنت، حاول مرة ثانية")); };
      x.send(body ? JSON.stringify(body) : null);
    });
  }
  function post(body, pin) { return request("POST", "/api/service", body, pin); }
  function get(query, pin) { return request("GET", "/api/service" + (query || ""), null, pin); }

  var STATUS = { "new": "بانتظار قبول السواق", accepted: "السواق قبل الطلب", picked: "السواق استلم الطلب", delivered: "تم التوصيل", cancelled: "ملغي" };

  return { store: store, session: session, $: $, esc: esc, jget: jget, jset: jset, money: money, post: post, get: get, STATUS: STATUS };
})();

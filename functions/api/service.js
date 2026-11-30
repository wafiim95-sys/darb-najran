// Darb Najran - /api/service (Cloudflare Pages Function)
// Actions: quote | create | update | search | settings  (POST),  state (GET)
// Storage: KV binding DARB_KV. Secrets: env.DARB_PIN (driver dashboard), env.MOYASAR_SECRET (later).

const NAJRAN = { minLat: 17.3, maxLat: 17.85, minLng: 43.95, maxLng: 44.65 };
const DEFAULT_SETTINGS = {
  driver: { lat: 17.5653, lng: 44.2286, label: "موقع المندوب التجريبي" },
  simulation: true,
  available: true,
  driverPhone: "",
  updatedAt: 0,
};
const STATUSES = ["new", "accepted", "picked", "delivered", "cancelled"];

const json = (obj, status = 200, extra = {}) =>
  new Response(JSON.stringify(obj), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", ...extra },
  });

function inNajran(p) {
  return (
    p &&
    Number.isFinite(p.lat) &&
    Number.isFinite(p.lng) &&
    p.lat >= NAJRAN.minLat &&
    p.lat <= NAJRAN.maxLat &&
    p.lng >= NAJRAN.minLng &&
    p.lng <= NAJRAN.maxLng
  );
}

function normalizePhone(raw) {
  let t = String(raw || "")
    .replace(/[٠-٩]/g, (c) => String("٠١٢٣٤٥٦٧٨٩".indexOf(c)))
    .replace(/[\s()-]/g, "");
  if (/^05\d{8}$/.test(t)) return t;
  if (/^\+?9665\d{8}$/.test(t)) return "0" + t.replace(/^\+?966/, "");
  throw new Error("أدخل رقم جوال سعودي صحيحًا، مثل 05xxxxxxxx");
}

const round2 = (n) => Math.round(n * 100) / 100;

async function getSettings(env) {
  const s = await env.DARB_KV.get("settings", "json");
  return s && typeof s === "object" ? { ...DEFAULT_SETTINGS, ...s } : { ...DEFAULT_SETTINGS };
}

async function getOrders(env) {
  return (await env.DARB_KV.get("orders", "json")) || [];
}

async function saveOrders(env, orders) {
  // keep the newest 500 orders
  await env.DARB_KV.put("orders", JSON.stringify(orders.slice(0, 500)));
}

async function pinBlocked(request, env) {
  const ip = request.headers.get("cf-connecting-ip") || "x";
  const key = "pinfail:" + ip;
  const n = parseInt((await env.DARB_KV.get(key)) || "0", 10);
  return { key, n, blocked: n >= 8 };
}
async function pinFailed(env, st) {
  await env.DARB_KV.put(st.key, String(st.n + 1), { expirationTtl: 900 });
}

function checkPin(request, env) {
  const pin = request.headers.get("x-darb-pin") || "";
  return !!env.DARB_PIN && pin === env.DARB_PIN;
}

// --- routing via public OSRM ---------------------------------------------
async function routeLegs(waypoints) {
  // waypoints: [{lat,lng}, ...] in travel order
  const coords = waypoints.map((p) => `${p.lng},${p.lat}`).join(";");
  const url =
    `https://router.project-osrm.org/route/v1/driving/${coords}` +
    `?geometries=geojson&overview=full&steps=false`;
  const res = await fetch(url, { headers: { "User-Agent": "darb-najran/1.0" } });
  if (!res.ok) throw new Error("تعذر حساب المسار حاليًا، جرّب بعد قليل.");
  const data = await res.json();
  if (data.code !== "Ok" || !data.routes || !data.routes[0])
    throw new Error("تعذر حساب المسار بين هذه النقاط.");
  return data.routes[0];
}

async function handleQuote(env, draft) {
  if (!draft || !Array.isArray(draft.points) || draft.points.length < 2)
    throw new Error("حدد موقع الاستلام والتسليم أولًا.");
  if (draft.points.some((p) => !inNajran(p) || !String(p.label || "").trim()))
    throw new Error("حدد كل مواقع الاستلام والتسليم على الخريطة.");

  const settings = await getSettings(env);
  if (!settings.available) throw new Error("المندوب غير متاح حاليًا، جرّب لاحقًا.");

  // travel order: driver -> pickup(s) -> drop(s) -> back to first point if returnTrip
  const waypoints = [settings.driver, ...draft.points];
  if (draft.returnTrip) waypoints.push(draft.points[0]);

  const route = await routeLegs(waypoints);
  const legs = (route.legs || []).map((l) => ({
    km: round2((l.distance || 0) / 1000),
    minutes: Math.max(1, Math.round((l.duration || 0) / 60)),
  }));
  const km = round2(legs.reduce((a, l) => a + l.km, 0));
  const minutes = legs.reduce((a, l) => a + l.minutes, 0);
  const stopFee = Math.max(0, draft.points.length - 2) * 1;
  const fare = {
    km,
    distanceFee: km,
    baseFee: 2,
    stopFee,
    total: round2(km + 2 + stopFee),
  };

  const quote = {
    id: crypto.randomUUID(),
    draft,
    driver: settings.driver,
    simulation: !!settings.simulation,
    fare,
    minutes,
    geometry: route.geometry,
    routeSource: "osrm-public",
    legs,
    expiresAt: Date.now() + 600_000,
  };
  await env.DARB_KV.put(`quote:${quote.id}`, JSON.stringify(quote), { expirationTtl: 660 });
  return quote;
}

async function handleCreate(env, body) {
  const { quoteId, payment } = body || {};
  const phone = normalizePhone(body && body.phone);
  if (!quoteId) throw new Error("أعد حساب الأجرة قبل تأكيد الطلب.");
  const quote = await env.DARB_KV.get(`quote:${quoteId}`, "json");
  if (!quote || quote.expiresAt < Date.now())
    throw new Error("انتهت صلاحية الأجرة. احسب المسار من جديد.");
  if (!["transfer", "cash", "electronic"].includes(payment))
    throw new Error("اختر طريقة الدفع.");

  const order = {
    id: crypto.randomUUID(),
    code: "DN-" + String(Math.floor(100000 + Math.random() * 900000)),
    quoteId,
    phone,
    payment,
    quote,
    tip: [0, 2, 5, 10].includes(Number(body.tip)) ? Number(body.tip) : 0,
    trackToken: crypto.randomUUID().replace(/-/g, ""),
    status: "new",
    paid: false,
    waitingAt: null,
    waitedMinutes: 0,
    createdAt: Date.now(),
  };
  const orders = await getOrders(env);
  orders.unshift(order);
  await saveOrders(env, orders);
  await env.DARB_KV.delete(`quote:${quoteId}`);
  return order;
}

async function handleUpdate(env, body, isDriver) {
  const { id } = body || {};
  const orders = await getOrders(env);
  const order = orders.find((o) => o.id === id);
  if (!order) throw new Error("الطلب غير موجود.");

  // a customer may only cancel their own NEW order (matched by phone)
  if (body.status === "cancelled" && !isDriver) {
    const phone = normalizePhone(body.phone || "");
    if (order.phone !== phone || order.status !== "new")
      throw new Error("لا يمكن إلغاء هذا الطلب.");
    order.status = "cancelled";
    await saveOrders(env, orders);
    return order;
  }
  if (!isDriver) throw new Error("غير مصرح.");

  if (body.status) {
    if (!STATUSES.includes(body.status)) throw new Error("حالة غير معروفة.");
    order.status = body.status;
  }
  if (body.toggleWait) {
    if (order.waitingAt) {
      order.waitedMinutes = (order.waitedMinutes || 0) + (Date.now() - order.waitingAt) / 60000;
      order.waitingAt = null;
    } else {
      order.waitingAt = Date.now();
    }
  }
  if (typeof body.paid === "boolean") order.paid = body.paid;
  await saveOrders(env, orders);
  return order;
}

async function handleCancel(env, body) {
  const token = String((body && body.token) || "");
  const orders = await getOrders(env);
  const order = token && orders.find((o) => o.trackToken === token);
  if (!order || order.status !== "new") throw new Error("لا يمكن إلغاء هذا الطلب.");
  order.status = "cancelled";
  await saveOrders(env, orders);
  return { code: order.code, status: order.status };
}

async function handleSearch(body) {
  const q = String((body && body.query) || "").trim();
  if (q.length < 3) return [];
  const url =
    "https://nominatim.openstreetmap.org/search?format=jsonv2&countrycodes=sa" +
    `&viewbox=${NAJRAN.minLng},${NAJRAN.maxLat},${NAJRAN.maxLng},${NAJRAN.minLat}&bounded=1` +
    `&limit=6&accept-language=ar&q=${encodeURIComponent(q)}`;
  const res = await fetch(url, { headers: { "User-Agent": "darb-najran/1.0 (najran delivery)" } });
  if (!res.ok) return [];
  return await res.json();
}

// --- Moyasar hosted invoice payment ---------------------------------------
async function moyasarFetch(env, path, options = {}) {
  if (!env.MOYASAR_SECRET) throw new Error("الدفع الإلكتروني غير مفعّل بعد.");
  const auth = btoa(env.MOYASAR_SECRET + ":");
  const res = await fetch("https://api.moyasar.com/v1" + path, {
    ...options,
    headers: {
      Authorization: "Basic " + auth,
      "Content-Type": "application/json",
      ...(options.headers || {}),
    },
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) throw new Error(data.message || "تعذر إتمام الدفع الإلكتروني.");
  return data;
}

async function handleCreatePayment(env, body, origin) {
  const orders = await getOrders(env);
  const order = orders.find((o) => o.id === (body && body.id));
  if (!order) throw new Error("الطلب غير موجود.");
  if (order.paid) return { paid: true, code: order.code };
  const amount = Math.max(100, Math.round((order.quote.fare.total + (order.tip || 0)) * 100));
  const invoice = await moyasarFetch(env, "/invoices", {
    method: "POST",
    body: JSON.stringify({
      amount,
      currency: "SAR",
      description: `طلب درب نجران ${order.code}`,
      callback_url: `${origin}/?moyasar=1`,
      metadata: { order_id: order.id, code: order.code },
    }),
  });
  if (!invoice.url) throw new Error("تعذر إنشاء صفحة الدفع.");
  return { url: invoice.url, invoice: invoice.id };
}

async function handleMarkPaid(env, body) {
  const id = String((body && body.invoice) || "").trim();
  if (!id) throw new Error("مرجع الدفع مفقود.");
  const invoice = await moyasarFetch(env, "/invoices/" + encodeURIComponent(id));
  if (invoice.status !== "paid") return { paid: false };
  const orderId = invoice.metadata && invoice.metadata.order_id;
  const orders = await getOrders(env);
  const order = orders.find((o) => o.id === orderId);
  if (order && !order.paid) {
    order.paid = true;
    await saveOrders(env, orders);
  }
  return { paid: true, code: order ? order.code : undefined };
}

export async function onRequestGet(context) {
  const { request, env } = context;
  const url = new URL(request.url);
  const settings = await getSettings(env);
  settings.payments = { electronic: !!env.MOYASAR_SECRET };
  if (request.headers.get("x-darb-pin")) {
    const st0 = await pinBlocked(request, env);
    if (st0.blocked) return json({ error: "محاولات كثيرة. انتظر 15 دقيقة." }, 429);
  }
  const isDriver = checkPin(request, env);
  if (request.headers.get("x-darb-pin") && !isDriver) {
    const st = await pinBlocked(request, env);
    if (st.blocked) return json({ error: "محاولات كثيرة. انتظر 15 دقيقة." }, 429);
    await pinFailed(env, st);
    return json({ error: "رمز الدخول غير صحيح" }, 401);
  }
  const trackParam = url.searchParams.get("track");
  if (trackParam) {
    const o = (await getOrders(env)).find((x) => x.trackToken && x.trackToken === trackParam);
    if (!o) return json({ error: "رابط المتابعة غير صحيح" }, 404);
    const d = o.quote.draft;
    return json({
      code: o.code,
      status: o.status,
      merchant: d.merchant,
      drop: d.points[d.points.length - 1].label,
      total: o.quote.fare.total,
      tip: o.tip || 0,
      minutes: o.quote.minutes,
      scheduled: d.timing === "scheduled" ? d.scheduled : "",
      paid: !!o.paid,
      createdAt: o.createdAt,
      driverPhone: settings.driverPhone || "",
    });
  }
  let orders = [];
  if (isDriver) {
    orders = await getOrders(env);
  }
  return json({ settings, orders, driver: isDriver });
}

export async function onRequestPost(context) {
  const { request, env } = context;
  let body;
  try {
    body = await request.json();
  } catch {
    return json({ error: "طلب غير صالح" }, 400);
  }
  if (request.headers.get("x-darb-pin")) {
    const st0 = await pinBlocked(request, env);
    if (st0.blocked) return json({ error: "محاولات كثيرة. انتظر 15 دقيقة." }, 429);
  }
  const isDriver = checkPin(request, env);
  if (request.headers.get("x-darb-pin") && !isDriver) {
    const st = await pinBlocked(request, env);
    if (st.blocked) return json({ error: "محاولات كثيرة. انتظر 15 دقيقة." }, 429);
    await pinFailed(env, st);
    return json({ error: "رمز الدخول غير صحيح" }, 401);
  }
  const origin = new URL(request.url).origin;
  try {
    switch (body.action) {
      case "quote":
        return json(await handleQuote(env, body.draft));
      case "create":
        return json(await handleCreate(env, body));
      case "update":
        return json(await handleUpdate(env, body, isDriver));
      case "cancel":
        return json(await handleCancel(env, body));
      case "search":
        return json(await handleSearch(body));
      case "settings": {
        if (!isDriver) return json({ error: "غير مصرح" }, 403);
        const current = await getSettings(env);
        const next = {
          ...current,
          ...(body.driver ? { driver: body.driver } : {}),
          ...(typeof body.simulation === "boolean" ? { simulation: body.simulation } : {}),
          ...(typeof body.available === "boolean" ? { available: body.available } : {}),
          ...(typeof body.driverPhone === "string"
            ? { driverPhone: body.driverPhone.trim() === "" ? "" : normalizePhone(body.driverPhone) }
            : {}),
          updatedAt: Date.now(),
        };
        await env.DARB_KV.put("settings", JSON.stringify(next));
        return json(next);
      }
      case "createPayment":
        return json(await handleCreatePayment(env, body, origin));
      case "markPaid":
        return json(await handleMarkPaid(env, body));
      default:
        return json({ error: "إجراء غير معروف" }, 400);
    }
  } catch (e) {
    return json({ error: e.message || "تعذر إتمام العملية" }, 400);
  }
}

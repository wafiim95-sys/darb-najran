import { r as e } from "./rolldown-runtime-C60lm6uB.js";
import { i as t, r as n } from "./framework-D_rUT4EX.js";
var r = (...e) =>
    e
      .filter((e, t, n) => !!e && e.trim() !== `` && n.indexOf(e) === t)
      .join(` `)
      .trim(),
  i = (e) => e.replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase(),
  a = (e) =>
    e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) =>
      n ? n.toUpperCase() : t.toLowerCase(),
    ),
  o = (e) => {
    let t = a(e);
    return t.charAt(0).toUpperCase() + t.slice(1);
  },
  s = {
    xmlns: `http://www.w3.org/2000/svg`,
    width: 24,
    height: 24,
    viewBox: `0 0 24 24`,
    fill: `none`,
    stroke: `currentColor`,
    strokeWidth: 2,
    strokeLinecap: `round`,
    strokeLinejoin: `round`,
  },
  c = (e) => {
    for (let t in e)
      if (t.startsWith(`aria-`) || t === `role` || t === `title`) return !0;
    return !1;
  },
  l = e(t(), 1),
  u = (0, l.createContext)({}),
  d = () => (0, l.useContext)(u),
  f = (0, l.forwardRef)(
    (
      {
        color: e,
        size: t,
        strokeWidth: n,
        absoluteStrokeWidth: i,
        className: a = ``,
        children: o,
        iconNode: u,
        ...f
      },
      p,
    ) => {
      let {
          size: m = 24,
          strokeWidth: h = 2,
          absoluteStrokeWidth: ee = !1,
          color: te = `currentColor`,
          className: g = ``,
        } = d() ?? {},
        _ = (i ?? ee) ? (Number(n ?? h) * 24) / Number(t ?? m) : (n ?? h);
      return (0, l.createElement)(
        `svg`,
        {
          ref: p,
          ...s,
          width: t ?? m ?? s.width,
          height: t ?? m ?? s.height,
          stroke: e ?? te,
          strokeWidth: _,
          className: r(`lucide`, g, a),
          ...(!o && !c(f) && { "aria-hidden": `true` }),
          ...f,
        },
        [
          ...u.map(([e, t]) => (0, l.createElement)(e, t)),
          ...(Array.isArray(o) ? o : [o]),
        ],
      );
    },
  ),
  p = (e, t) => {
    let n = (0, l.forwardRef)(({ className: n, ...a }, s) =>
      (0, l.createElement)(f, {
        ref: s,
        iconNode: t,
        className: r(`lucide-${i(o(e))}`, `lucide-${e}`, n),
        ...a,
      }),
    );
    return ((n.displayName = o(e)), n);
  },
  m = p(`arrow-left`, [
    [`path`, { d: `m12 19-7-7 7-7`, key: `1l729n` }],
    [`path`, { d: `M19 12H5`, key: `x3x0zl` }],
  ]),
  h = p(`arrow-right`, [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `m12 5 7 7-7 7`, key: `xquz4c` }],
  ]),
  ee = p(`arrow-up-right`, [
    [`path`, { d: `M7 7h10v10`, key: `1tivn9` }],
    [`path`, { d: `M7 17 17 7`, key: `1vkiza` }],
  ]),
  te = p(`bookmark`, [
    [
      `path`,
      {
        d: `M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z`,
        key: `oz39mx`,
      },
    ],
  ]),
  g = p(`check`, [[`path`, { d: `M20 6 9 17l-5-5`, key: `1gmf2c` }]]),
  _ = p(`chevron-down`, [[`path`, { d: `m6 9 6 6 6-6`, key: `qrunsl` }]]),
  ne = p(`chevron-up`, [[`path`, { d: `m18 15-6-6-6 6`, key: `153udz` }]]),
  v = p(`circle-check`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
  ]),
  y = p(`clock`, [
    [`circle`, { cx: `12`, cy: `12`, r: `10`, key: `1mglay` }],
    [`path`, { d: `M12 6v6l4 2`, key: `mmk7yg` }],
  ]),
  re = p(`download`, [
    [`path`, { d: `M12 15V3`, key: `m9g1x1` }],
    [`path`, { d: `M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4`, key: `ih7n3h` }],
    [`path`, { d: `m7 10 5 5 5-5`, key: `brsn70` }],
  ]),
  ie = p(`external-link`, [
    [`path`, { d: `M15 3h6v6`, key: `1q9fwt` }],
    [`path`, { d: `M10 14 21 3`, key: `gplh6r` }],
    [
      `path`,
      {
        d: `M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6`,
        key: `a6xqqp`,
      },
    ],
  ]),
  b = p(`loader-circle`, [
    [`path`, { d: `M21 12a9 9 0 1 1-6.219-8.56`, key: `13zald` }],
  ]),
  ae = p(`locate-fixed`, [
    [`line`, { x1: `2`, x2: `5`, y1: `12`, y2: `12`, key: `bvdh0s` }],
    [`line`, { x1: `19`, x2: `22`, y1: `12`, y2: `12`, key: `1tbv5k` }],
    [`line`, { x1: `12`, x2: `12`, y1: `2`, y2: `5`, key: `11lu5j` }],
    [`line`, { x1: `12`, x2: `12`, y1: `19`, y2: `22`, key: `x3vr5v` }],
    [`circle`, { cx: `12`, cy: `12`, r: `7`, key: `fim9np` }],
    [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
  ]),
  x = p(`map-pin`, [
    [
      `path`,
      {
        d: `M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,
        key: `1r0f0z`,
      },
    ],
    [`circle`, { cx: `12`, cy: `10`, r: `3`, key: `ilqhr7` }],
  ]),
  S = p(`package`, [
    [
      `path`,
      {
        d: `M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z`,
        key: `1a0edw`,
      },
    ],
    [`path`, { d: `M12 22V12`, key: `d0xqtd` }],
    [`polyline`, { points: `3.29 7 12 12 20.71 7`, key: `ousv84` }],
    [`path`, { d: `m7.5 4.27 9 5.15`, key: `1c824w` }],
  ]),
  oe = p(`phone`, [
    [
      `path`,
      {
        d: `M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384`,
        key: `9njp5v`,
      },
    ],
  ]),
  C = p(`pill`, [
    [
      `path`,
      {
        d: `m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z`,
        key: `wa1lgi`,
      },
    ],
    [`path`, { d: `m8.5 8.5 7 7`, key: `rvfmvr` }],
  ]),
  se = p(`plus`, [
    [`path`, { d: `M5 12h14`, key: `1ays0h` }],
    [`path`, { d: `M12 5v14`, key: `s699le` }],
  ]),
  ce = p(`refresh-cw`, [
    [
      `path`,
      {
        d: `M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8`,
        key: `v9h5vc`,
      },
    ],
    [`path`, { d: `M21 3v5h-5`, key: `1q7to0` }],
    [
      `path`,
      {
        d: `M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16`,
        key: `3uifl3`,
      },
    ],
    [`path`, { d: `M8 16H3v5`, key: `1cv678` }],
  ]),
  le = p(`rotate-ccw`, [
    [
      `path`,
      { d: `M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8`, key: `1357e3` },
    ],
    [`path`, { d: `M3 3v5h5`, key: `1xhq8a` }],
  ]),
  ue = p(`route`, [
    [`circle`, { cx: `6`, cy: `19`, r: `3`, key: `1kj8tv` }],
    [
      `path`,
      {
        d: `M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15`,
        key: `1d8sl`,
      },
    ],
    [`circle`, { cx: `18`, cy: `5`, r: `3`, key: `gq8acd` }],
  ]),
  de = p(`search`, [
    [`path`, { d: `m21 21-4.34-4.34`, key: `14j7rj` }],
    [`circle`, { cx: `11`, cy: `11`, r: `8`, key: `4ej97u` }],
  ]),
  fe = p(`settings`, [
    [
      `path`,
      {
        d: `M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915`,
        key: `1i5ecw`,
      },
    ],
    [`circle`, { cx: `12`, cy: `12`, r: `3`, key: `1v7zrd` }],
  ]),
  pe = p(`shield-check`, [
    [
      `path`,
      {
        d: `M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z`,
        key: `oel41y`,
      },
    ],
    [`path`, { d: `m9 12 2 2 4-4`, key: `dzmm74` }],
  ]),
  me = p(`shopping-basket`, [
    [`path`, { d: `m15 11-1 9`, key: `5wnq3a` }],
    [`path`, { d: `m19 11-4-7`, key: `cnml18` }],
    [`path`, { d: `M2 11h20`, key: `3eubbj` }],
    [
      `path`,
      {
        d: `m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4`,
        key: `yiazzp`,
      },
    ],
    [`path`, { d: `M4.5 15.5h15`, key: `13mye1` }],
    [`path`, { d: `m5 11 4-7`, key: `116ra9` }],
    [`path`, { d: `m9 11 1 9`, key: `1ojof7` }],
  ]),
  he = p(`smartphone`, [
    [
      `rect`,
      {
        width: `14`,
        height: `20`,
        x: `5`,
        y: `2`,
        rx: `2`,
        ry: `2`,
        key: `1yt0o3`,
      },
    ],
    [`path`, { d: `M12 18h.01`, key: `mhygvu` }],
  ]),
  ge = p(`trash-2`, [
    [`path`, { d: `M10 11v6`, key: `nco0om` }],
    [`path`, { d: `M14 11v6`, key: `outv1u` }],
    [`path`, { d: `M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6`, key: `miytrc` }],
    [`path`, { d: `M3 6h18`, key: `d0wm0j` }],
    [`path`, { d: `M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2`, key: `e791ji` }],
  ]),
  w = p(`truck`, [
    [
      `path`,
      {
        d: `M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2`,
        key: `wrbu53`,
      },
    ],
    [`path`, { d: `M15 18H9`, key: `1lyqi6` }],
    [
      `path`,
      {
        d: `M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14`,
        key: `lysw3i`,
      },
    ],
    [`circle`, { cx: `17`, cy: `18`, r: `2`, key: `332jqn` }],
    [`circle`, { cx: `7`, cy: `18`, r: `2`, key: `19iecd` }],
  ]),
  T = p(`utensils`, [
    [`path`, { d: `M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2`, key: `cjf0a3` }],
    [`path`, { d: `M7 2v20`, key: `1473qp` }],
    [
      `path`,
      { d: `M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7`, key: `j28e5` },
    ],
  ]),
  _e = p(`wallet`, [
    [
      `path`,
      {
        d: `M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1`,
        key: `18etb6`,
      },
    ],
    [`path`, { d: `M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4`, key: `xoc0q4` }],
  ]),
  E = p(`x`, [
    [`path`, { d: `M18 6 6 18`, key: `1bl5f8` }],
    [`path`, { d: `m6 6 12 12`, key: `d8bk6v` }],
  ]),
  D = n(),
  O;
function ve() {
  return window.L
    ? Promise.resolve()
    : ((O ||= new Promise((e, t) => {
        let n = document.createElement(`link`);
        ((n.rel = `stylesheet`),
          (n.href = `/vendor/leaflet.css`),
          document.head.appendChild(n));
        let r = document.createElement(`script`);
        ((r.src = `/vendor/leaflet.js`),
          (r.onload = () => e()),
          (r.onerror = () => t()),
          document.head.appendChild(r));
      })),
      O);
}
function ye({ driver: e, points: t, geometry: n, picking: r, onPick: i }) {
  let a = (0, l.useRef)(null),
    o = (0, l.useRef)(null),
    s = (0, l.useRef)(null),
    c = (0, l.useRef)(r),
    u = (0, l.useRef)(i),
    [d, f] = (0, l.useState)(!1),
    [p, m] = (0, l.useState)(!1);
  return (
    (c.current = r),
    (u.current = i),
    (0, l.useEffect)(() => {
      let e = !0;
      return (
        ve()
          .then(() => {
            if (!e || !a.current) return;
            let t = window.L;
            ((o.current = t
              .map(a.current, { zoomControl: !1, scrollWheelZoom: !1 })
              .setView([17.55, 44.225], 13)),
              t
                .tileLayer(`https://tile.openstreetmap.org/{z}/{x}/{y}.png`, {
                  maxZoom: 19,
                  attribution: `© <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener noreferrer">OpenStreetMap</a>`,
                })
                .addTo(o.current),
              t.control.zoom({ position: `bottomleft` }).addTo(o.current),
              (s.current = t.layerGroup().addTo(o.current)),
              o.current.on(`click`, (e) => {
                c.current &&
                  u.current({
                    lat: e.latlng.lat,
                    lng: e.latlng.lng,
                    label: ``,
                  });
              }),
              f(!0),
              new ResizeObserver(() => o.current?.invalidateSize()).observe(
                a.current,
              ));
          })
          .catch(() => m(!0)),
        () => {
          ((e = !1), o.current?.remove(), (o.current = null));
        }
      );
    }, []),
    (0, l.useEffect)(() => {
      if (!d || !s.current) return;
      let r = window.L;
      s.current.clearLayers();
      let i = [
        e,
        ...t.filter((e) => Number.isFinite(e.lat) && Number.isFinite(e.lng)),
      ];
      (i.forEach((e, t) => {
        let n = r.divIcon({
            className: `custom-marker`,
            html: `<span class="map-pin ${t === 0 ? `driver-pin` : ``}"><b>${t === 0 ? `د` : t}</b></span>`,
            iconSize: [34, 34],
            iconAnchor: [17, 34],
          }),
          i = r.marker([e.lat, e.lng], { icon: n }).addTo(s.current),
          a = document.createElement(`span`);
        ((a.textContent = e.label || `موقع المحطة`), i.bindTooltip(a));
      }),
        n &&
          r
            .geoJSON(n, {
              style: { color: `#226450`, weight: 5, opacity: 0.9 },
            })
            .addTo(s.current),
        i.length > 1 &&
          o.current.fitBounds(r.latLngBounds(i.map((e) => [e.lat, e.lng])), {
            padding: [48, 65],
            maxZoom: 15,
          }));
    }, [d, e, t, n]),
    (0, l.useEffect)(() => {
      o.current && a.current && (a.current.style.cursor = r ? `crosshair` : ``);
    }, [r]),
    (0, D.jsx)(`div`, {
      className: `map-canvas ` + (r ? `picking` : ``),
      ref: a,
      "aria-label": `خريطة نجران التفاعلية`,
      children:
        !d &&
        (0, D.jsx)(`div`, {
          className: `map-loading`,
          children: p
            ? `تعذر تحميل الخريطة. أعد تحميل الصفحة.`
            : `جارٍ تحميل خريطة نجران…`,
        }),
    })
  );
}
function be() {
  let [e, t] = (0, l.useState)(null),
    [n, r] = (0, l.useState)(!1),
    [i, a] = (0, l.useState)(!1),
    o = (0, l.useRef)(null);
  (0, l.useEffect)(() => {
    let e = window.matchMedia(`(display-mode: standalone)`),
      n = () => r(e.matches || !!navigator.standalone);
    (n(),
      a(
        /iPad|iPhone|iPod/.test(navigator.userAgent) ||
          (navigator.platform === `MacIntel` && navigator.maxTouchPoints > 1),
      ));
    let i = (e) => {
        (e.preventDefault(), t(e));
      },
      o = () => {
        (t(null), r(!0));
      };
    return (
      e.addEventListener?.(`change`, n),
      window.addEventListener(`beforeinstallprompt`, i),
      window.addEventListener(`appinstalled`, o),
      `serviceWorker` in navigator &&
        navigator.serviceWorker.register(`/sw.js`).catch(() => {}),
      () => {
        (e.removeEventListener?.(`change`, n),
          window.removeEventListener(`beforeinstallprompt`, i),
          window.removeEventListener(`appinstalled`, o));
      }
    );
  }, []);
  async function s() {
    if (!e) {
      o.current?.showModal();
      return;
    }
    try {
      (await e.prompt(), await e.userChoice, t(null));
    } catch {
      (t(null), o.current?.showModal());
    }
  }
  return n
    ? null
    : (0, D.jsxs)(D.Fragment, {
        children: [
          (0, D.jsxs)(`div`, {
            className: `install-card`,
            children: [
              (0, D.jsx)(`span`, {
                className: `install-icon`,
                children: (0, D.jsx)(he, { size: 20 }),
              }),
              (0, D.jsxs)(`div`, {
                children: [
                  (0, D.jsx)(`strong`, { children: `خلّ درب نجران أقرب لك` }),
                  (0, D.jsx)(`p`, {
                    children: `أضفه إلى الشاشة الرئيسية وافتحه بسهولة.`,
                  }),
                ],
              }),
              (0, D.jsxs)(`button`, {
                onClick: s,
                children: [(0, D.jsx)(re, { size: 17 }), `تثبيت التطبيق`],
              }),
            ],
          }),
          (0, D.jsxs)(`dialog`, {
            ref: o,
            className: `install-dialog`,
            "aria-labelledby": `install-title`,
            children: [
              (0, D.jsxs)(`div`, {
                className: `install-dialog-heading`,
                children: [
                  (0, D.jsx)(`h3`, {
                    id: `install-title`,
                    children: `أضف درب نجران إلى جوالك`,
                  }),
                  (0, D.jsx)(`button`, {
                    "aria-label": `إغلاق`,
                    onClick: () => o.current?.close(),
                    children: (0, D.jsx)(E, { size: 19 }),
                  }),
                ],
              }),
              i
                ? (0, D.jsxs)(`ol`, {
                    children: [
                      (0, D.jsx)(`li`, { children: `افتح الموقع في Safari.` }),
                      (0, D.jsx)(`li`, { children: `اضغط زر المشاركة.` }),
                      (0, D.jsx)(`li`, {
                        children: `اختر «إضافة إلى الشاشة الرئيسية» ثم «إضافة».`,
                      }),
                    ],
                  })
                : (0, D.jsxs)(`ol`, {
                    children: [
                      (0, D.jsx)(`li`, {
                        children: `افتح الموقع في Chrome أو المتصفح المناسب على جوالك.`,
                      }),
                      (0, D.jsx)(`li`, { children: `افتح قائمة المتصفح ⋮.` }),
                      (0, D.jsx)(`li`, {
                        children: `اختر «تثبيت التطبيق» أو «الإضافة إلى الشاشة الرئيسية».`,
                      }),
                    ],
                  }),
              (0, D.jsx)(`button`, {
                className: `primary`,
                onClick: () => o.current?.close(),
                children: `تمام`,
              }),
            ],
          }),
        ],
      });
}
var xe = [
    { id: `restaurant`, label: `مطاعم`, icon: `utensils` },
    { id: `grocery`, label: `مقاضي`, icon: `basket` },
    { id: `pharmacy`, label: `صيدلية`, icon: `pill` },
    { id: `parcel`, label: `أغراض`, icon: `package` },
  ],
  Se = { lat: 17.5653, lng: 44.2286, label: `موقع المندوب التجريبي` },
  Ce = { driver: Se, simulation: !0, available: !0, updatedAt: 0 };
function we(e) {
  let t = String(e)
    .replace(/[٠-٩]/g, (e) => String(`٠١٢٣٤٥٦٧٨٩`.indexOf(e)))
    .replace(/[\s()-]/g, ``);
  if (/^05\d{8}$/.test(t)) return t;
  if (/^\+?9665\d{8}$/.test(t)) return `0` + t.replace(/^\+?966/, ``);
  throw Error(`أدخل رقم جوال سعودي صحيحًا، مثل 05xxxxxxxx`);
}
function k(e) {
  return (
    e &&
    Number.isFinite(e.lat) &&
    Number.isFinite(e.lng) &&
    e.lat >= 17.3 &&
    e.lat <= 17.85 &&
    e.lng >= 43.95 &&
    e.lng <= 44.65
  );
}
function Te(e, t) {
  let n = Math.PI / 180,
    r =
      Math.sin(((t.lat - e.lat) * n) / 2) ** 2 +
      Math.cos(e.lat * n) *
        Math.cos(t.lat * n) *
        Math.sin(((t.lng - e.lng) * n) / 2) ** 2;
  return 6371 * 2 * Math.atan2(Math.sqrt(r), Math.sqrt(1 - r));
}
var A = {
    new: `بانتظار القبول`,
    accepted: `المندوب في الطريق`,
    picked: `تم الاستلام`,
    delivered: `تم التوصيل`,
    cancelled: `ملغي`,
  },
  j = { utensils: T, basket: me, pill: C, package: S },
  M = (e) => ({ lat: NaN, lng: NaN, label: ``, kind: e }),
  N = () => ({
    category: `restaurant`,
    merchant: ``,
    details: ``,
    points: [M(`pickup`), M(`drop`)],
    returnTrip: !1,
    purchase: !1,
    timing: `now`,
    scheduled: ``,
    urgent: !1,
  }),
  P = (e) =>
    new Intl.NumberFormat(`ar-SA`, {
      maximumFractionDigits: 2,
      minimumFractionDigits: 2,
    }).format(e);
async function F(e, t = {}) {
  let _p = sessionStorage.getItem(`darb-pin`),
    _h = { "Content-Type": `application/json` };
  if (_p) _h["x-darb-pin"] = _p;
  let n = await fetch(`/api/service`, {
      method: `POST`,
      headers: _h,
      body: JSON.stringify({ action: e, ...t }),
    }),
    r = await n.json();
  if (!n.ok) {
    if (n.status === 401) sessionStorage.removeItem(`darb-pin`);
    throw Error(r.error || `تعذر إتمام العملية`);
  }
  return r;
}
function Ee({ name: e, size: t = 21 }) {
  return (0, D.jsx)(j[e] || S, { size: t });
}
const DARB_RESTAURANTS = [{"name": "Alshwaia house restaurant", "phone": "", "lat": 17.5436, "lng": 44.2235}, {"name": "Brost chicken", "phone": "", "lat": 17.5429, "lng": 44.2229}, {"name": "Algrmoshi restaurant", "phone": "", "lat": 17.5429, "lng": 44.2226}, {"name": "Alremal restaurant", "phone": "", "lat": 17.5412, "lng": 44.2208}, {"name": "الكربوش", "phone": "", "lat": 17.5344, "lng": 44.2131}, {"name": "الشباب", "phone": "+966175225838", "lat": 17.5303, "lng": 44.2093}, {"name": "Shalimar restaurant", "phone": "", "lat": 17.5273, "lng": 44.2073}, {"name": "Kudu", "phone": "", "lat": 17.5505, "lng": 44.2574}, {"name": "مطاعم مارنيز", "phone": "0175222121", "lat": 17.5467, "lng": 44.2166}, {"name": "مطعم البيت الشعبي", "phone": "", "lat": 17.5673, "lng": 44.3236}, {"name": "دانكن دونتس", "phone": "", "lat": 17.5349, "lng": 44.2139}, {"name": "سوسايتي", "phone": "", "lat": 17.5328, "lng": 44.2022}, {"name": "كودو", "phone": "", "lat": 17.5285, "lng": 44.2011}, {"name": "عمو عدنان", "phone": "", "lat": 17.5285, "lng": 44.2016}, {"name": "ليالينا كافه", "phone": "", "lat": 17.5278, "lng": 44.2078}, {"name": "الطازج", "phone": "", "lat": 17.5353, "lng": 44.2139}, {"name": "عصائر حكاية", "phone": "+966509559898", "lat": 17.5284, "lng": 44.2016}, {"name": "مكان", "phone": "", "lat": 17.5309, "lng": 44.2012}, {"name": "كباب حمزة", "phone": "+966175230505", "lat": 17.5301, "lng": 44.2007}, {"name": "مطاعم الباخرة", "phone": "+966507595888", "lat": 17.5249, "lng": 44.201}, {"name": "فروج البيت", "phone": "+966175225090", "lat": 17.5204, "lng": 44.1938}, {"name": "ماكدونالدز", "phone": "", "lat": 17.5067, "lng": 44.1879}, {"name": "مشوي بلدي", "phone": "0509398350", "lat": 17.5553, "lng": 44.2382}, {"name": "Yemeni Restaurant", "phone": "", "lat": 17.4772, "lng": 44.1562}, {"name": "مطعم المنتزه", "phone": "", "lat": 17.5953, "lng": 44.3768}, {"name": "Herfy", "phone": "", "lat": 17.5494, "lng": 44.2568}, {"name": "Donut Land", "phone": "+966553304963", "lat": 17.5337, "lng": 44.2133}];
function darbWa(V, phone) {
  const d = V.quote.draft, pts = d.points, drop = pts[pts.length - 1], pick = pts[0];
  const ml = (p) => `https://maps.google.com/?q=${p.lat},${p.lng}`;
  const t = [
    `طلب جديد ${V.code} (درب نجران)`,
    `من: ${d.merchant}`,
    `الطلب: ${d.details}`,
    `الاستلام: ${pick.label} ${ml(pick)}`,
    `التسليم: ${drop.label} ${ml(drop)}`,
    `جوال الزبون: ${V.phone}`,
    `الأجرة: ${V.quote.fare.total} ر.س` + (V.tip ? ` + بقشيش ${V.tip} ر.س` : ``),
    d.timing === `scheduled` && d.scheduled ? `موعد الطلب: ${d.scheduled}` : ``,
    `متابعة الطلب: ${location.origin}/track.html?t=${V.trackToken}`,
  ].filter(Boolean).join(`\n`);
  const n = String(phone || ``).replace(/\D/g, ``).replace(/^0/, `966`);
  return `https://wa.me/${n}?text=${encodeURIComponent(t)}`;
}
function De() {
  return (0, D.jsxs)(`div`, {
    className: `brand`,
    children: [
      (0, D.jsx)(`span`, {
        className: `brand-symbol`,
        children: (0, D.jsx)(ue, { size: 25 }),
      }),
      (0, D.jsxs)(`div`, {
        children: [
          (0, D.jsxs)(`strong`, {
            children: [
              `درب نجران`,
              (0, D.jsx)(`span`, { className: `brand-dot`, children: `.` }),
            ],
          }),
          (0, D.jsx)(`small`, { children: `مشوارك على دربنا` }),
        ],
      }),
    ],
  });
}
function Oe() {
  let [e, t] = (0, l.useState)(`order`),
    [n, r] = (0, l.useState)(0),
    [i, a] = (0, l.useState)(N),
    [o, s] = (0, l.useState)(Ce),
    [c, u] = (0, l.useState)([]),
    [d, f] = (0, l.useState)(null),
    [p, re] = (0, l.useState)(``),
    [C, he] = (0, l.useState)(`transfer`),
    [T, O] = (0, l.useState)(!1),
    [ve, j] = (0, l.useState)(``),
    [Oe, I] = (0, l.useState)(``),
    [L, R] = (0, l.useState)(null),
    [Ae, z] = (0, l.useState)(null),
    [je, Me] = (0, l.useState)([]),
    [B, Ne] = (0, l.useState)(``),
    [V, H] = (0, l.useState)(null),
    [Pe, Fe] = (0, l.useState)(!0),
    [U, Ie] = (0, l.useState)(Date.now()),
    [Le, Re] = (0, l.useState)(!1),
    [ze, W] = (0, l.useState)(!1),
    [G, K] = (0, l.useState)(!1),
    [q, Be] = (0, l.useState)(`active`),
    [tipV, setTipV] = (0, l.useState)(0),
    [lastO, setLastO] = (0, l.useState)(null),
    _effLast = (0, l.useEffect)(() => {
      try {
        let _x = localStorage.getItem(`darb-last`);
        if (_x) setLastO(JSON.parse(_x));
      } catch {}
    }, []),
    J = (e) => {
      (I(e), setTimeout(() => I(``), 3500));
    };
  async function Y() {
    try {
      let _p = sessionStorage.getItem(`darb-pin`),
        _h = localStorage.getItem(`darb-phone`),
        e = await fetch(
          `/api/service` +
            (_p ? `` : _h ? `?phone=` + encodeURIComponent(_h) : ``),
          { cache: `no-store`, headers: _p ? { "x-darb-pin": _p } : {} },
        ),
        t = await e.json();
      if (!e.ok) {
        if (e.status === 401) sessionStorage.removeItem(`darb-pin`);
        throw Error(t.error);
      }
      (s(t.settings), u(t.orders), j(``));
    } catch (e) {
      j(e.message);
    } finally {
      Fe(!1);
    }
  }
  ((0, l.useEffect)(() => {
    let _q = new URLSearchParams(location.search);
    if (_q.get(`moyasar`) === `1` && _q.get(`id`)) {
      (F(`markPaid`, { invoice: _q.get(`id`) })
        .then((_r) => {
          J(
            _r && _r.paid
              ? `تم استلام الدفع الإلكتروني لطلبك بنجاح`
              : `لم يكتمل الدفع الإلكتروني`,
          );
        })
        .catch(() => {}),
        history.replaceState(null, ``, location.pathname));
    }
    (Y(), W(!!localStorage.getItem(`darb-draft-v1`)));
    let e = setInterval(() => Ie(Date.now()), 15e3);
    return () => clearInterval(e);
  }, []),
    (0, l.useEffect)(() => {
      if (e === `orders` || e === `driver`) {
        let e = setInterval(Y, 3e4);
        return () => clearInterval(e);
      }
    }, [e]),
    (0, l.useEffect)(() => {
      d &&
        d.expiresAt < U &&
        j(`انتهت صلاحية الأجرة. ارجع للمواقع واحسب المسار من جديد.`);
    }, [U, d]));
  let X = (e) => {
      (a((t) => ({ ...t, ...e })), f(null), j(``));
    },
    Z = (e, t) => {
      let n = [...i.points];
      ((n[e] = {
        ...n[e],
        ...t,
        label:
          t.label ||
          n[e].label ||
          `موقع ${n[e].kind === `drop` ? `تسليم` : `استلام`} محدد على الخريطة`,
      }),
        X({ points: n }));
    },
    Ve = (e) => {
      X({
        merchant: e,
        points: [
          { ...i.points[0], label: e, lat: NaN, lng: NaN },
          ...i.points.slice(1),
        ],
      });
    };
  function He() {
    if ((j(``), n === 0)) {
      if (!i.merchant.trim() || !i.details.trim()) {
        j(`اكتب اسم المحل وتفاصيل طلبك أولًا.`);
        return;
      }
      if (!i.points[0].label) {
        let e = [...i.points];
        ((e[0] = { ...e[0], label: i.merchant }), a({ ...i, points: e }));
      }
      r(1);
    }
    document
      .getElementById(`booking`)
      ?.scrollIntoView({ behavior: `smooth`, block: `start` });
  }
  async function Ue() {
    if ((j(``), i.points.some((e) => !k(e) || !e.label.trim()))) {
      j(`حدد كل مواقع الاستلام والتسليم على الخريطة.`);
      return;
    }
    O(!0);
    try {
      (f(await F(`quote`, { draft: i })),
        r(2),
        R(null),
        document
          .getElementById(`booking`)
          ?.scrollIntoView({ behavior: `smooth`, block: `start` }));
    } catch (e) {
      j(e.message);
    } finally {
      O(!1);
    }
  }
  async function We() {
    j(``);
    try {
      we(p);
    } catch (e) {
      j(e.message);
      return;
    }
    if (!d || d.expiresAt < Date.now()) {
      j(`أعد حساب الأجرة قبل تأكيد الطلب.`);
      return;
    }
    O(!0);
    try {
      let _o = await F(`create`, { quoteId: d.id, phone: p, payment: C, tip: tipV, merchantPhone: i.merchantPhone || `` });
      try { localStorage.setItem(`darb-last`, JSON.stringify({ ...d.draft, timing: `now`, scheduled: `` })); setLastO({ ...d.draft, timing: `now`, scheduled: `` }); } catch {}
      setTipV(0);
      localStorage.setItem(`darb-phone`, p);
      H(_o);
      if (C === `electronic`) {
        let _r = await F(`createPayment`, { id: _o.id });
        if (_r && _r.url) {
          location.href = _r.url;
          return;
        }
      }
      (await Y(), localStorage.removeItem(`darb-draft-v1`), W(!1));
    } catch (e) {
      j(e.message);
    } finally {
      O(!1);
    }
  }
  function Ge(e) {
    (R(e),
      K(!1),
      J(`اضغط على الخريطة لتحديد الموقع`),
      setTimeout(
        () =>
          document
            .getElementById(`route-map`)
            ?.scrollIntoView({ behavior: `smooth`, block: `center` }),
        80,
      ));
  }
  async function Ke(e) {
    (O(!0),
      j(``),
      navigator.geolocation?.getCurrentPosition(
        async (t) => {
          let n = {
            lat: t.coords.latitude,
            lng: t.coords.longitude,
            label: e === `driver` ? `موقع المندوب الحالي` : `موقعي الحالي`,
          };
          if (!k(n)) {
            (j(`موقعك الحالي خارج نطاق نجران. اختر الموقع من الخريطة.`), O(!1));
            return;
          }
          try {
            e === `driver`
              ? (s(await F(`settings`, { ...o, driver: n, simulation: !1 })),
                J(`تم تحديث موقع المندوب`))
              : Z(e, n);
          } catch (e) {
            j(e.message);
          } finally {
            O(!1);
          }
        },
        () => {
          (O(!1),
            j(`تعذر تحديد الموقع. اسمح للمتصفح بالموقع أو اختره من الخريطة.`));
        },
        { enableHighAccuracy: !0, timeout: 12e3 },
      ),
      navigator.geolocation ||
        (O(!1), j(`تحديد الموقع غير متاح في هذا المتصفح`)));
  }
  function qe() {
    if (i.points.length >= 8) return;
    let e = [...i.points];
    (e.splice(e.length - 1, 0, M(`pickup`)), X({ points: e }));
  }
  function Je(e, t) {
    let n = e + t;
    if (n < 1 || n >= i.points.length - 1) return;
    let r = [...i.points];
    (([r[e], r[n]] = [r[n], r[e]]), X({ points: r }));
  }
  function Ye() {
    (a({
      ...N(),
      merchant: `متجر تجريبي`,
      details: `طلب تجريبي لمراجعة تجربة التوصيل`,
      points: [
        {
          lat: 17.553,
          lng: 44.22,
          label: `نقطة استلام تجريبية`,
          kind: `pickup`,
        },
        { lat: 17.543, lng: 44.239, label: `نقطة تسليم تجريبية`, kind: `drop` },
      ],
    }),
      f(null),
      r(1),
      j(``),
      H(null),
      J(`تم تجهيز مواقع تجريبية — يمكنك تعديلها`));
  }
  function Xe() {
    (localStorage.setItem(`darb-draft-v1`, JSON.stringify(i)),
      W(!0),
      J(`حفظنا تفاصيل المشوار على هذا الجهاز`));
  }
  function Ze() {
    (localStorage.removeItem(`darb-draft-v1`),
      W(!1),
      J(`حُذف المشوار المحفوظ من هذا الجهاز`));
  }
  function Qe() {
    try {
      let e = JSON.parse(localStorage.getItem(`darb-draft-v1`) || `null`);
      if (!e) throw Error();
      ((e.points = e.points.map((e) => ({
        ...e,
        lat: e.lat ?? NaN,
        lng: e.lng ?? NaN,
      }))),
        a(e),
        f(null),
        r(0),
        H(null),
        J(`تمت استعادة المشوار`));
    } catch {
      J(`لا يوجد مشوار محفوظ`);
    }
  }
  async function Q(e, t) {
    (O(!0), j(``));
    try {
      let n = await F(`update`, { id: e, ...t });
      (u((t) => t.map((t) => (t.id === e ? n : t))),
        V?.id === e && H(n),
        J(`تم تحديث الطلب`));
    } catch (e) {
      j(e.message);
    } finally {
      O(!1);
    }
  }
  async function $e() {
    if (!(B.trim().length < 3)) {
      (O(!0), j(``));
      try {
        Me(await F(`search`, { query: B }));
      } catch (e) {
        j(e.message);
      } finally {
        O(!1);
      }
    }
  }
  async function et(e) {
    O(!0);
    try {
      (s(await F(`settings`, { ...o, ...e })),
        f(null),
        J(`تم حفظ إعدادات المندوب`));
    } catch (e) {
      j(e.message);
    } finally {
      O(!1);
    }
  }
  L !== null && i.points[L];
  let $ = c.filter(
      (e) => ![`delivered`, `cancelled`].includes(e.status),
    ).length,
    tt =
      !o.simulation &&
      i.points.at(-1) &&
      k(i.points.at(-1)) &&
      Te(o.driver, i.points.at(-1)) <= 5,
    nt = () => {
      (a(N()), r(0), f(null), H(null), j(``), t(`order`));
    },
    rt = (e) => {
      (a(e.quote.draft), f(e.quote), H(e), t(`order`), r(2));
    };
  return (0, D.jsxs)(D.Fragment, {
    children: [
      (0, D.jsx)(`header`, {
        className: `site-header`,
        children: (0, D.jsxs)(`div`, {
          className: `header-inner`,
          children: [
            (0, D.jsx)(`button`, {
              className: `logo-btn`,
              onClick: () => t(`order`),
              "aria-label": `درب نجران الرئيسية`,
              children: (0, D.jsx)(De, {}),
            }),
            (0, D.jsxs)(`nav`, {
              "aria-label": `القائمة الرئيسية`,
              children: [
                (0, D.jsx)(`button`, {
                  className: e === `order` ? `nav-active` : ``,
                  onClick: () => t(`order`),
                  children: `اطلب توصيل`,
                }),
                (0, D.jsxs)(`button`, {
                  className: e === `orders` ? `nav-active` : ``,
                  onClick: () => {
                    (t(`orders`), Y());
                  },
                  children: [
                    `طلباتي`,
                    $ > 0 &&
                      (0, D.jsx)(`span`, { className: `count`, children: $ }),
                  ],
                }),
              ],
            }),
            null,
          ],
        }),
      }),
      (0, D.jsxs)(`main`, {
        children: [
          (0, D.jsxs)(`section`, {
            className: `hero`,
            children: [
              (0, D.jsxs)(`div`, {
                className: `hero-copy`,
                children: [
                  (0, D.jsxs)(`div`, {
                    className: `eyebrow`,
                    children: [
                      (0, D.jsx)(`span`, {}),
                      `من أهل نجران، لأهل نجران`,
                    ],
                  }),
                  (0, D.jsxs)(`h1`, {
                    children: [
                      `كل مشاويرك،`,
                      (0, D.jsx)(`br`, {}),
                      (0, D.jsx)(`span`, { children: `على درب واحد.` }),
                    ],
                  }),
                  (0, D.jsxs)(`p`, {
                    children: [
                      `من مطعمك المفضل إلى باب بيتك.`,
                      (0, D.jsx)(`br`, { className: `mobile-only` }),
                      ` حدد طلبك، وخلّ الباقي علينا.`,
                    ],
                  }),
                  (0, D.jsxs)(`div`, {
                    className: `hero-features`,
                    children: [
                      (0, D.jsxs)(`span`, {
                        children: [
                          (0, D.jsx)(x, { size: 16 }),
                          `جميع أحياء نجران`,
                        ],
                      }),
                      (0, D.jsxs)(`span`, {
                        children: [
                          (0, D.jsx)(ue, { size: 16 }),
                          `سعرك على المسافة`,
                        ],
                      }),
                      (0, D.jsxs)(`span`, {
                        children: [(0, D.jsx)(S, { size: 16 }), `أكثر من محطة`],
                      }),
                    ],
                  }),
                ],
              }),
              (0, D.jsxs)(`div`, {
                className: `hero-note`,
                children: [
                  (0, D.jsxs)(`div`, {
                    className: `route-art`,
                    children: [
                      (0, D.jsx)(`span`, {
                        className: `art-node a`,
                        children: (0, D.jsx)(S, { size: 22 }),
                      }),
                      (0, D.jsx)(`svg`, {
                        viewBox: `0 0 230 92`,
                        children: (0, D.jsx)(`path`, {
                          d: `M25 60 C65 60 55 13 109 24 S152 86 204 37`,
                          fill: `none`,
                          stroke: `#c4b499`,
                          strokeWidth: `2`,
                          strokeDasharray: `6 6`,
                        }),
                      }),
                      (0, D.jsx)(`span`, {
                        className: `art-node b`,
                        children: (0, D.jsx)(x, { size: 24 }),
                      }),
                      (0, D.jsx)(`span`, {
                        className: `art-car`,
                        children: (0, D.jsx)(w, { size: 27 }),
                      }),
                    ],
                  }),
                  (0, D.jsxs)(`p`, {
                    children: [
                      `المسافة محسوبة.`,
                      (0, D.jsx)(`br`, {}),
                      (0, D.jsx)(`strong`, { children: `والسعر قدامك.` }),
                    ],
                  }),
                  (0, D.jsx)(`span`, {
                    className: `mini-tag`,
                    children: `١ ر.س / كم + ٢ ر.س للطلب`,
                  }),
                ],
              }),
            ],
          }),
          (0, D.jsx)(be, {}),
          (0, D.jsxs)(`div`, {
            className: `section-bar`,
            children: [
              (0, D.jsxs)(`div`, {
                children: [
                  (0, D.jsx)(`span`, {
                    className: `tiny-cap`,
                    children: `دربك يبدأ هنا`,
                  }),
                  (0, D.jsx)(`h2`, {
                    children:
                      e === `order`
                        ? `وش نوصّل لك اليوم؟`
                        : e === `orders`
                          ? `كل طلباتك في مكان واحد`
                          : `لوحة المندوب`,
                  }),
                ],
              }),
              e === `order`
                ? (0, D.jsxs)(`div`, {
                    className: `bar-actions`,
                    children: [
                      ze &&
                        (0, D.jsxs)(D.Fragment, {
                          children: [
                            (0, D.jsxs)(`button`, {
                              className: `text-btn`,
                              onClick: Qe,
                              children: [
                                (0, D.jsx)(te, { size: 16 }),
                                `مشوار محفوظ`,
                              ],
                            }),
                            (0, D.jsxs)(`button`, {
                              className: `text-btn`,
                              onClick: Ze,
                              children: [
                                (0, D.jsx)(ge, { size: 16 }),
                                `حذف المحفوظ`,
                              ],
                            }),
                          ],
                        }),
                      (0, D.jsxs)(`button`, {
                        className: `text-btn`,
                        onClick: Ye,
                        children: [
                          `جرّب بمواقع جاهزة`,
                          (0, D.jsx)(ee, { size: 16 }),
                        ],
                      }),
                    ],
                  })
                : (0, D.jsxs)(`button`, {
                    className: `text-btn`,
                    onClick: Y,
                    children: [(0, D.jsx)(ce, { size: 16 }), `تحديث`],
                  }),
            ],
          }),
          ve &&
            (0, D.jsxs)(`div`, {
              className: `error`,
              role: `alert`,
              children: [
                ve,
                (0, D.jsx)(`button`, {
                  onClick: () => j(``),
                  "aria-label": `إغلاق التنبيه`,
                  children: (0, D.jsx)(E, { size: 17 }),
                }),
              ],
            }),
          e === `order`
            ? (0, D.jsxs)(`div`, {
                className: `booking-layout`,
                id: `booking`,
                children: [
                  (0, D.jsx)(`section`, {
                    className: `booking-card`,
                    children: V
                      ? (0, D.jsxs)(`div`, {
                          className: `success`,
                          children: [
                            (0, D.jsx)(`div`, {
                              className: `success-mark`,
                              children: (0, D.jsx)(g, { size: 35 }),
                            }),
                            (0, D.jsx)(`span`, {
                              className: `eyebrow`,
                              children: `وصلنا طلبك`,
                            }),
                            (0, D.jsx)(`h2`, {
                              children: `صار مشوارك على دربنا.`,
                            }),
                            (0, D.jsx)(`p`, {
                              children: `تم حفظ الطلب. تابع حالته من «طلباتي».`,
                            }),
                            (0, D.jsxs)(`div`, {
                              className: `success-receipt`,
                              children: [
                                (0, D.jsxs)(`span`, {
                                  children: [
                                    `رقم الطلب`,
                                    (0, D.jsx)(`b`, {
                                      dir: `ltr`,
                                      children: V.code,
                                    }),
                                  ],
                                }),
                                (0, D.jsxs)(`span`, {
                                  children: [
                                    `الحالة`,
                                    (0, D.jsx)(`b`, {
                                      className: `status`,
                                      children:
                                        A[
                                          c.find((e) => e.id === V.id)
                                            ?.status || V.status
                                        ],
                                    }),
                                  ],
                                }),
                                (0, D.jsxs)(`span`, {
                                  children: [
                                    `أجرة التوصيل`,
                                    (0, D.jsxs)(`b`, {
                                      children: [P(V.quote.fare.total), ` ر.س`],
                                    }),
                                  ],
                                }),
                              ],
                            }),
                            (0, D.jsxs)(`p`, {
                              className: `hint`,
                              children: [
                                V.quote.simulation
                                  ? `هذا طلب مراجعة بموقع مندوب تجريبي. `
                                  : ``,
                                `لا يتم تحصيل أي مبلغ آليًا في هذه النسخة.`,
                              ],
                            }),
                            V.tip
                              ? (0, D.jsx)(`p`, { className: `hint`, children: `البقشيش: ` + V.tip + ` ر.س (يضاف على الأجرة)` })
                              : null,
                            V.quote.draft.timing === `scheduled` && V.quote.draft.scheduled
                              ? (0, D.jsx)(`p`, { className: `hint`, children: `طلب مجدول: ` + V.quote.draft.scheduled })
                              : null,
                            (0, D.jsx)(`a`, {
                              className: `primary wide`,
                              href: `/track.html?t=` + V.trackToken,
                              target: `_blank`,
                              rel: `noopener`,
                              children: `رابط متابعة الطلب (شاركه أو احفظه)`,
                            }),
                            o?.driverPhone
                              ? (0, D.jsx)(`a`, {
                                  className: `primary wide`,
                                  href: darbWa(V, o.driverPhone),
                                  target: `_blank`,
                                  rel: `noopener`,
                                  children: `أرسل ملخص الطلب للسواق واتساب`,
                                })
                              : null,
                            (0, D.jsxs)(`button`, {
                              className: `primary wide`,
                              onClick: () => {
                                (t(`orders`), Y());
                              },
                              children: [
                                `متابعة الطلب`,
                                (0, D.jsx)(m, { size: 18 }),
                              ],
                            }),
                            (0, D.jsxs)(`button`, {
                              className: `text-btn centered`,
                              onClick: nt,
                              children: [
                                `طلب جديد`,
                                (0, D.jsx)(se, { size: 16 }),
                              ],
                            }),
                          ],
                        })
                      : (0, D.jsxs)(D.Fragment, {
                          children: [
                            (0, D.jsx)(`div`, {
                              className: `steps`,
                              children: [`طلبك`, `المواقع`, `التأكيد`].map(
                                (e, t) =>
                                  (0, D.jsxs)(
                                    `div`,
                                    {
                                      className:
                                        n === t
                                          ? `current`
                                          : n > t
                                            ? `done`
                                            : ``,
                                      children: [
                                        (0, D.jsx)(`span`, {
                                          children:
                                            n > t
                                              ? (0, D.jsx)(g, { size: 14 })
                                              : t + 1,
                                        }),
                                        (0, D.jsx)(`b`, { children: e }),
                                        t < 2 && (0, D.jsx)(`i`, {}),
                                      ],
                                    },
                                    e,
                                  ),
                              ),
                            }),
                            n === 0 &&
                              (0, D.jsxs)(`div`, {
                                className: `step-content`,
                                children: [
                                  (0, D.jsxs)(`div`, {
                                    className: `step-title`,
                                    children: [
                                      (0, D.jsx)(`span`, { children: `٠١` }),
                                      (0, D.jsx)(`h3`, {
                                        children: `ابدأ باللي تحتاجه`,
                                      }),
                                    ],
                                  }),
                                  lastO &&
                                    (0, D.jsx)(`button`, {
                                      className: `text-btn`,
                                      onClick: () => {
                                        (a({ ...lastO }), f(null), r(1));
                                      },
                                      children: `↻ إعادة آخر طلب: ` + lastO.merchant,
                                    }),
                                  (0, D.jsx)(`div`, {
                                    className: `category-grid`,
                                    children: xe.map((e) =>
                                      (0, D.jsxs)(
                                        `button`,
                                        {
                                          className:
                                            `category ` +
                                            (i.category === e.id
                                              ? `selected`
                                              : ``),
                                          onClick: () =>
                                            X({
                                              category: e.id,
                                              merchant: ``,
                                              points: [
                                                M(`pickup`),
                                                ...i.points.slice(1),
                                              ],
                                            }),
                                          children: [
                                            (0, D.jsx)(Ee, { name: e.icon }),
                                            (0, D.jsx)(`span`, {
                                              children: e.label,
                                            }),
                                            i.category === e.id &&
                                              (0, D.jsx)(v, {
                                                className: `category-check`,
                                                size: 14,
                                              }),
                                          ],
                                        },
                                        e.id,
                                      ),
                                    ),
                                  }),
                                  (0, D.jsxs)(`div`, {
                                    className: `field`,
                                    children: [
                                      (0, D.jsx)(`label`, {
                                        htmlFor: `merchant`,
                                        children:
                                          i.category === `restaurant`
                                            ? `من أي مطعم؟`
                                            : `المحل أو مكان الاستلام`,
                                      }),
                                      (0, D.jsxs)(`div`, {
                                        className: `input-icon`,
                                        children: [
                                          (0, D.jsx)(de, { size: 18 }),
                                          (0, D.jsx)(`input`, {
                                            id: `merchant`,
                                            value: i.merchant,
                                            maxLength: 150,
                                            placeholder:
                                              i.category === `restaurant`
                                                ? `اكتب اسم المطعم أو اختر من الدليل`
                                                : `اكتب اسم المحل أو مكان الاستلام`,
                                            onChange: (e) => Ve(e.target.value),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  i.category === `restaurant` &&
                                    (0, D.jsxs)(D.Fragment, {
                                      children: [
                                        (0, D.jsx)(`div`, {
                                          className: `merchant-grid`,
                                          children: DARB_RESTAURANTS
                                            .filter(
                                              (e) =>
                                                !i.merchant ||
                                                e.name.toLowerCase().includes(i.merchant.trim().toLowerCase()),
                                            )
                                            .map((e, t) =>
                                              (0, D.jsxs)(
                                                `button`,
                                                {
                                                  onClick: () => X({ merchant: e.name, merchantPhone: e.phone || ``, points: [{ ...i.points[0], label: e.name, lat: e.lat, lng: e.lng }, ...i.points.slice(1)] }),
                                                  className:
                                                    `merchant ` +
                                                    (i.merchant === e.name
                                                      ? `selected`
                                                      : ``),
                                                  children: [
                                                    (0, D.jsx)(`span`, {
                                                      className: `merchant-monogram`,
                                                      children: e.name.trim().slice(0, 2),
                                                    }),
                                                    (0, D.jsxs)(`span`, {
                                                      children: [
                                                        (0, D.jsx)(`b`, {
                                                          children: e.name,
                                                        }),
                                                        (0, D.jsx)(`small`, {
                                                          children: e.phone ? `هاتف: ` + e.phone : `الموقع من خرائط OpenStreetMap`,
                                                        }),
                                                      ],
                                                    }),
                                                    i.merchant === e.name &&
                                                      (0, D.jsx)(g, {
                                                        size: 16,
                                                      }),
                                                  ],
                                                },
                                                e.name,
                                              ),
                                            ),
                                        }),
                                        (0, D.jsxs)(`div`, {
                                          className: `official-note`,
                                          children: [
                                            (0, D.jsx)(pe, { size: 14 }),
                                            (0, D.jsx)(`span`, {
                                              children: `القائمة من خرائط OpenStreetMap العامة وقد لا تشمل كل المطاعم. لو مطعمك مو موجود اكتب اسمه وحدد موقعه على الخريطة. أسعار المشتريات تُؤكّد من المحل.`,
                                            }),
                                            (0, D.jsx)(`a`, {
                                              href: `https://www.openstreetmap.org/#map=12/17.5/44.2`,
                                              target: `_blank`,
                                              rel: `noopener noreferrer`,
                                              "aria-label": `مصدر بيانات المطاعم`,
                                              children: (0, D.jsx)(ie, {
                                                size: 14,
                                              }),
                                            }),
                                          ],
                                        }),
                                      ],
                                    }),
                                  (0, D.jsxs)(`div`, {
                                    className: `field`,
                                    children: [
                                      (0, D.jsx)(`label`, {
                                        htmlFor: `details`,
                                        children: `تفاصيل طلبك`,
                                      }),
                                      (0, D.jsx)(`textarea`, {
                                        id: `details`,
                                        rows: 3,
                                        maxLength: 2e3,
                                        value: i.details,
                                        placeholder:
                                          i.category === `restaurant`
                                            ? `مثال: وجبتين دجاج، بدون مشروبات…`
                                            : `وش تحتاج نستلم أو نشتري لك؟`,
                                        onChange: (e) =>
                                          X({ details: e.target.value }),
                                      }),
                                    ],
                                  }),
                                  (0, D.jsxs)(`div`, {
                                    className: `purchase-options`,
                                    children: [
                                      (0, D.jsxs)(`button`, {
                                        className: i.purchase ? `` : `selected`,
                                        onClick: () => X({ purchase: !1 }),
                                        children: [
                                          (0, D.jsx)(v, { size: 16 }),
                                          `الطلب جاهز / مدفوع للمحل`,
                                        ],
                                      }),
                                      (0, D.jsxs)(`button`, {
                                        className: i.purchase ? `selected` : ``,
                                        onClick: () => X({ purchase: !0 }),
                                        children: [
                                          (0, D.jsx)(me, { size: 16 }),
                                          `أحتاج شراء الأغراض`,
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, D.jsxs)(`div`, {
                                    className: `card-footer`,
                                    children: [
                                      (0, D.jsx)(`span`, {
                                        className: `hint`,
                                        children: `طلب بسيط. مشوار أسهل.`,
                                      }),
                                      (0, D.jsxs)(`button`, {
                                        className: `primary`,
                                        onClick: He,
                                        children: [
                                          `التالي: المواقع`,
                                          (0, D.jsx)(m, { size: 18 }),
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            n === 1 &&
                              (0, D.jsxs)(`div`, {
                                className: `step-content`,
                                children: [
                                  (0, D.jsxs)(`div`, {
                                    className: `step-title`,
                                    children: [
                                      (0, D.jsx)(`span`, { children: `٠٢` }),
                                      (0, D.jsx)(`h3`, {
                                        children: `من وين، وإلى وين؟`,
                                      }),
                                    ],
                                  }),
                                  (0, D.jsx)(`div`, {
                                    className: `route-stops`,
                                    children: i.points.map((e, t) =>
                                      (0, D.jsxs)(
                                        `div`,
                                        {
                                          className: `stop-row`,
                                          children: [
                                            (0, D.jsx)(`span`, {
                                              className:
                                                `stop-number ` +
                                                (t === i.points.length - 1
                                                  ? `end`
                                                  : ``),
                                              children: t + 1,
                                            }),
                                            (0, D.jsxs)(`div`, {
                                              className: `stop-fields`,
                                              children: [
                                                (0, D.jsxs)(`div`, {
                                                  className: `stop-heading`,
                                                  children: [
                                                    (0, D.jsx)(`label`, {
                                                      htmlFor: `point-` + t,
                                                      children:
                                                        t === 0
                                                          ? `الاستلام`
                                                          : t ===
                                                              i.points.length -
                                                                1
                                                            ? `التسليم`
                                                            : `محطة إضافية`,
                                                    }),
                                                    t > 0 &&
                                                      t < i.points.length - 1 &&
                                                      (0, D.jsxs)(`div`, {
                                                        className: `stop-tools`,
                                                        children: [
                                                          (0, D.jsxs)(
                                                            `select`,
                                                            {
                                                              "aria-label":
                                                                `نوع المحطة ` +
                                                                (t + 1),
                                                              value:
                                                                e.kind ||
                                                                `pickup`,
                                                              onChange: (n) =>
                                                                Z(t, {
                                                                  ...e,
                                                                  kind: n.target
                                                                    .value,
                                                                }),
                                                              children: [
                                                                (0, D.jsx)(
                                                                  `option`,
                                                                  {
                                                                    value: `pickup`,
                                                                    children: `استلام`,
                                                                  },
                                                                ),
                                                                (0, D.jsx)(
                                                                  `option`,
                                                                  {
                                                                    value: `drop`,
                                                                    children: `تسليم`,
                                                                  },
                                                                ),
                                                              ],
                                                            },
                                                          ),
                                                          (0, D.jsx)(`button`, {
                                                            "aria-label": `تقديم المحطة`,
                                                            disabled: t === 1,
                                                            onClick: () =>
                                                              Je(t, -1),
                                                            children: (0,
                                                            D.jsx)(ne, {
                                                              size: 15,
                                                            }),
                                                          }),
                                                          (0, D.jsx)(`button`, {
                                                            "aria-label": `تأخير المحطة`,
                                                            disabled:
                                                              t ===
                                                              i.points.length -
                                                                2,
                                                            onClick: () =>
                                                              Je(t, 1),
                                                            children: (0,
                                                            D.jsx)(_, {
                                                              size: 15,
                                                            }),
                                                          }),
                                                          (0, D.jsx)(`button`, {
                                                            "aria-label": `حذف المحطة`,
                                                            onClick: () =>
                                                              X({
                                                                points:
                                                                  i.points.filter(
                                                                    (e, n) =>
                                                                      n !== t,
                                                                  ),
                                                              }),
                                                            children: (0,
                                                            D.jsx)(ge, {
                                                              size: 15,
                                                            }),
                                                          }),
                                                        ],
                                                      }),
                                                  ],
                                                }),
                                                (0, D.jsx)(`input`, {
                                                  id: `point-` + t,
                                                  maxLength: 200,
                                                  value: e.label,
                                                  placeholder:
                                                    t === 0
                                                      ? `اسم المحل وعنوانه`
                                                      : `الحي، الشارع، أقرب معلم`,
                                                  onChange: (n) =>
                                                    Z(t, {
                                                      ...e,
                                                      label: n.target.value,
                                                    }),
                                                }),
                                                (0, D.jsxs)(`div`, {
                                                  className: `location-actions`,
                                                  children: [
                                                    (0, D.jsxs)(`button`, {
                                                      className:
                                                        L === t
                                                          ? `picking-btn`
                                                          : ``,
                                                      onClick: () => Ge(t),
                                                      children: [
                                                        (0, D.jsx)(x, {
                                                          size: 14,
                                                        }),
                                                        k(e)
                                                          ? `تعديل الموقع`
                                                          : `حدد على الخريطة`,
                                                      ],
                                                    }),
                                                    (0, D.jsxs)(`button`, {
                                                      onClick: () => {
                                                        (z(t),
                                                          Ne(e.label),
                                                          Me([]));
                                                      },
                                                      children: [
                                                        (0, D.jsx)(de, {
                                                          size: 14,
                                                        }),
                                                        `بحث`,
                                                      ],
                                                    }),
                                                    t === i.points.length - 1 &&
                                                      (0, D.jsxs)(`button`, {
                                                        disabled: T,
                                                        onClick: () => Ke(t),
                                                        children: [
                                                          (0, D.jsx)(ae, {
                                                            size: 14,
                                                          }),
                                                          `موقعي`,
                                                        ],
                                                      }),
                                                    k(e) &&
                                                      (0, D.jsxs)(`span`, {
                                                        className: `location-ok`,
                                                        children: [
                                                          (0, D.jsx)(g, {
                                                            size: 13,
                                                          }),
                                                          `محدد`,
                                                        ],
                                                      }),
                                                  ],
                                                }),
                                              ],
                                            }),
                                          ],
                                        },
                                        t,
                                      ),
                                    ),
                                  }),
                                  (0, D.jsxs)(`button`, {
                                    className: `add-stop`,
                                    onClick: qe,
                                    disabled: i.points.length >= 8,
                                    children: [
                                      (0, D.jsx)(se, { size: 17 }),
                                      `أضف محطة في المشوار`,
                                      (0, D.jsx)(`span`, {
                                        children: `+١ ر.س`,
                                      }),
                                    ],
                                  }),
                                  (0, D.jsxs)(`label`, {
                                    className: `check-row`,
                                    children: [
                                      (0, D.jsx)(`input`, {
                                        type: `checkbox`,
                                        checked: i.returnTrip,
                                        onChange: (e) =>
                                          X({ returnTrip: e.target.checked }),
                                      }),
                                      (0, D.jsxs)(`span`, {
                                        children: [
                                          (0, D.jsx)(`b`, {
                                            children: `رجّعني لنقطة الاستلام`,
                                          }),
                                          (0, D.jsx)(`small`, {
                                            children: `تُضاف مسافة العودة إلى المسار`,
                                          }),
                                        ],
                                      }),
                                      (0, D.jsx)(le, { size: 19 }),
                                    ],
                                  }),
                                  (0, D.jsxs)(`details`, {
                                    className: `optional`,
                                    children: [
                                      (0, D.jsxs)(`summary`, {
                                        children: [
                                          `خيارات إضافية`,
                                          (0, D.jsx)(_, { size: 16 }),
                                        ],
                                      }),
                                      (0, D.jsxs)(`label`, {
                                        className: `check-row`,
                                        children: [
                                          (0, D.jsx)(`input`, {
                                            type: `checkbox`,
                                            checked: i.urgent,
                                            onChange: (e) =>
                                              X({ urgent: e.target.checked }),
                                          }),
                                          (0, D.jsx)(`span`, {
                                            children: `طلب عاجل حسب توفر المندوب — دون زيادة`,
                                          }),
                                        ],
                                      }),
                                      (0, D.jsxs)(`div`, {
                                        className: `field`,
                                        children: [
                                          (0, D.jsx)(`label`, {
                                            htmlFor: `timing`,
                                            children: `موعد التوصيل`,
                                          }),
                                          (0, D.jsxs)(`select`, {
                                            id: `timing`,
                                            value: i.timing,
                                            onChange: (e) =>
                                              X({ timing: e.target.value }),
                                            children: [
                                              (0, D.jsx)(`option`, {
                                                value: `now`,
                                                children: `في أقرب وقت`,
                                              }),
                                              (0, D.jsx)(`option`, {
                                                value: `scheduled`,
                                                children: `حجز مسبق`,
                                              }),
                                            ],
                                          }),
                                        ],
                                      }),
                                      i.timing === `scheduled` &&
                                        (0, D.jsxs)(`div`, {
                                          className: `field`,
                                          children: [
                                            (0, D.jsx)(`label`, {
                                              htmlFor: `scheduled`,
                                              children: `التاريخ والوقت (بتوقيت جهازك)`,
                                            }),
                                            (0, D.jsx)(`input`, {
                                              id: `scheduled`,
                                              type: `datetime-local`,
                                              value: i.scheduled
                                                ? ke(i.scheduled)
                                                : ``,
                                              onChange: (e) =>
                                                X({
                                                  scheduled: e.target.value
                                                    ? new Date(
                                                        e.target.value,
                                                      ).toISOString()
                                                    : ``,
                                                }),
                                            }),
                                          ],
                                        }),
                                    ],
                                  }),
                                  (0, D.jsxs)(`div`, {
                                    className: `card-footer`,
                                    children: [
                                      (0, D.jsxs)(`button`, {
                                        className: `back`,
                                        onClick: () => {
                                          (r(0), R(null));
                                        },
                                        children: [
                                          (0, D.jsx)(h, { size: 17 }),
                                          `رجوع`,
                                        ],
                                      }),
                                      (0, D.jsxs)(`button`, {
                                        className: `primary`,
                                        onClick: Ue,
                                        disabled: T,
                                        children: [
                                          T
                                            ? (0, D.jsx)(b, {
                                                className: `spin`,
                                                size: 18,
                                              })
                                            : (0, D.jsx)(ue, { size: 18 }),
                                          `احسب الأجرة`,
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                            n === 2 &&
                              d &&
                              (0, D.jsxs)(`div`, {
                                className: `step-content`,
                                children: [
                                  (0, D.jsxs)(`div`, {
                                    className: `step-title`,
                                    children: [
                                      (0, D.jsx)(`span`, { children: `٠٣` }),
                                      (0, D.jsx)(`h3`, {
                                        children: `راجع طلبك، وانطلق`,
                                      }),
                                    ],
                                  }),
                                  (0, D.jsxs)(`div`, {
                                    className: `fare-card`,
                                    children: [
                                      (0, D.jsx)(`span`, {
                                        children: `أجرة توصيل مشوارك`,
                                      }),
                                      (0, D.jsxs)(`div`, {
                                        children: [
                                          (0, D.jsx)(`strong`, {
                                            children: P(d.fare.total),
                                          }),
                                          (0, D.jsx)(`b`, { children: `ر.س` }),
                                        ],
                                      }),
                                      (0, D.jsxs)(`p`, {
                                        children: [
                                          d.fare.km,
                                          ` كم`,
                                          (0, D.jsx)(`span`, { children: `•` }),
                                          `قيادة متوقعة `,
                                          d.minutes,
                                          ` دقيقة`,
                                        ],
                                      }),
                                      (0, D.jsxs)(`button`, {
                                        onClick: () => Re(!Le),
                                        children: [
                                          `تفاصيل الأجرة`,
                                          (0, D.jsx)(_, { size: 14 }),
                                        ],
                                      }),
                                      Le &&
                                        (0, D.jsxs)(`div`, {
                                          className: `fare-breakdown`,
                                          children: [
                                            (0, D.jsxs)(`span`, {
                                              children: [
                                                `المسافة من المندوب عبر جميع المحطات`,
                                                (0, D.jsxs)(`b`, {
                                                  children: [
                                                    P(d.fare.distanceFee),
                                                    ` ر.س`,
                                                  ],
                                                }),
                                              ],
                                            }),
                                            (0, D.jsxs)(`span`, {
                                              children: [
                                                `أتعاب الطلب`,
                                                (0, D.jsx)(`b`, {
                                                  children: `٢ ر.س`,
                                                }),
                                              ],
                                            }),
                                            d.fare.stopFee > 0 &&
                                              (0, D.jsxs)(`span`, {
                                                children: [
                                                  `المحطات الإضافية (`,
                                                  i.points.length - 2,
                                                  `)`,
                                                  (0, D.jsxs)(`b`, {
                                                    children: [
                                                      P(d.fare.stopFee),
                                                      ` ر.س`,
                                                    ],
                                                  }),
                                                ],
                                              }),
                                          ],
                                        }),
                                    ],
                                  }),
                                  (0, D.jsxs)(`p`, {
                                    className: `hint fare-note`,
                                    children: [
                                      `الأجرة للتوصيل فقط. قيمة المشتريات مستقلة وتُؤكد من المحل.`,
                                      d.simulation
                                        ? ` موقع المندوب تجريبي لهذه المراجعة.`
                                        : ``,
                                    ],
                                  }),
                                  (0, D.jsxs)(`div`, {
                                    className: `review-route`,
                                    children: [
                                      i.points.map((e, t) =>
                                        (0, D.jsxs)(
                                          `div`,
                                          {
                                            children: [
                                              (0, D.jsx)(`span`, {
                                                children: t + 1,
                                              }),
                                              (0, D.jsx)(`b`, {
                                                children: e.label,
                                              }),
                                              (0, D.jsx)(`small`, {
                                                children:
                                                  e.kind === `drop`
                                                    ? `تسليم`
                                                    : `استلام`,
                                              }),
                                            ],
                                          },
                                          t,
                                        ),
                                      ),
                                      i.returnTrip &&
                                        (0, D.jsxs)(`div`, {
                                          children: [
                                            (0, D.jsx)(le, { size: 16 }),
                                            (0, D.jsxs)(`b`, {
                                              children: [
                                                `عودة إلى `,
                                                i.points[0].label,
                                              ],
                                            }),
                                          ],
                                        }),
                                    ],
                                  }),
                                  (0, D.jsxs)(`div`, {
                                    className: `field`,
                                    children: [
                                      (0, D.jsx)(`label`, {
                                        htmlFor: `phone`,
                                        children: `رقم الجوال`,
                                      }),
                                      (0, D.jsxs)(`div`, {
                                        className: `input-icon`,
                                        children: [
                                          (0, D.jsx)(oe, { size: 17 }),
                                          (0, D.jsx)(`input`, {
                                            id: `phone`,
                                            dir: `ltr`,
                                            inputMode: `tel`,
                                            autoComplete: `tel`,
                                            maxLength: 16,
                                            value: p,
                                            placeholder: `05xxxxxxxx`,
                                            onChange: (e) => re(e.target.value),
                                          }),
                                        ],
                                      }),
                                    ],
                                  }),
                                  (0, D.jsx)(`label`, {
                                    className: `field-label`,
                                    children: `بقشيش للسواق (اختياري)`,
                                  }),
                                  (0, D.jsx)(`div`, {
                                    className: `payment-options`,
                                    children: [0, 2, 5, 10].map((_t) =>
                                      (0, D.jsx)(
                                        `button`,
                                        {
                                          className: tipV === _t ? `selected` : ``,
                                          onClick: () => setTipV(_t),
                                          children: _t ? `${_t} ر.س` : `بدون`,
                                        },
                                        _t,
                                      ),
                                    ),
                                  }),
                                  (0, D.jsx)(`label`, {
                                    className: `field-label`,
                                    children: `طريقة الدفع`,
                                  }),
                                  (0, D.jsxs)(`div`, {
                                    className: `payment-options`,
                                    children: [
                                      (0, D.jsxs)(`button`, {
                                        className:
                                          C === `transfer` ? `selected` : ``,
                                        onClick: () => he(`transfer`),
                                        children: [
                                          (0, D.jsx)(_e, { size: 18 }),
                                          `تحويل مسبق`,
                                          C === `transfer` &&
                                            (0, D.jsx)(v, { size: 16 }),
                                        ],
                                      }),
                                      (0, D.jsxs)(`button`, {
                                        className:
                                          C === `cash` ? `selected` : ``,
                                        onClick: () => he(`cash`),
                                        children: [
                                          (0, D.jsx)(_e, { size: 18 }),
                                          `نقدًا عند الاستلام`,
                                          C === `cash` &&
                                            (0, D.jsx)(v, { size: 16 }),
                                        ],
                                      }),
                                      o?.payments?.electronic &&
                                        (0, D.jsxs)(`button`, {
                                          className:
                                            C === `electronic`
                                              ? `selected`
                                              : ``,
                                          onClick: () => he(`electronic`),
                                          children: [
                                            (0, D.jsx)(_e, { size: 18 }),
                                            `دفع إلكتروني`,
                                            C === `electronic` &&
                                              (0, D.jsx)(v, { size: 16 }),
                                          ],
                                        }),
                                    ],
                                  }),
                                  i.purchase &&
                                    (0, D.jsx)(`p`, {
                                      className: `notice`,
                                      children: `قيمة المشتريات تُدفع مسبقًا للعميل الجديد. الشراء من مال المندوب يتاح بعد ٥ طلبات ناجحة ومدفوعة.`,
                                    }),
                                  (0, D.jsx)(`p`, {
                                    className: `hint`,
                                    children: `السعر ثابت وما يتغير بعد التأكيد، بدون رسوم مفاجئة. لن يُخصم مبلغ عند التأكيد. التحويل والدفع يُنسّقان بعد قبول الطلب.`,
                                  }),
                                  (0, D.jsxs)(`div`, {
                                    className: `card-footer`,
                                    children: [
                                      (0, D.jsxs)(`button`, {
                                        className: `back`,
                                        onClick: () => {
                                          (r(1), f(null));
                                        },
                                        children: [
                                          (0, D.jsx)(h, { size: 17 }),
                                          `تعديل المواقع`,
                                        ],
                                      }),
                                      (0, D.jsxs)(`button`, {
                                        className: `primary`,
                                        onClick: We,
                                        disabled: T || Pe || d.expiresAt < U,
                                        children: [
                                          T
                                            ? (0, D.jsx)(b, {
                                                className: `spin`,
                                                size: 17,
                                              })
                                            : (0, D.jsx)(g, { size: 18 }),
                                          `تأكيد الطلب`,
                                        ],
                                      }),
                                    ],
                                  }),
                                ],
                              }),
                          ],
                        }),
                  }),
                  (0, D.jsxs)(`aside`, {
                    className: `map-sidebar`,
                    children: [
                      (0, D.jsxs)(`div`, {
                        className: `map-card`,
                        id: `route-map`,
                        children: [
                          (0, D.jsxs)(`div`, {
                            className: `map-topline`,
                            children: [
                              (0, D.jsxs)(`span`, {
                                children: [
                                  (0, D.jsx)(`span`, { className: `live-dot` }),
                                  `نجران`,
                                ],
                              }),
                              (0, D.jsx)(`span`, {
                                children: `على الخريطة، كل شيء أوضح`,
                              }),
                            ],
                          }),
                          (0, D.jsx)(ye, {
                            driver: o.driver,
                            points: i.points,
                            geometry: d?.geometry,
                            picking: G ? `driver` : L === null ? null : `point`,
                            onPick: (e) => {
                              if (!k(e)) {
                                J(`اختر نقطة داخل نجران`);
                                return;
                              }
                              G
                                ? (et({
                                    driver: {
                                      ...e,
                                      label: `موقع المندوب المحدد`,
                                    },
                                    simulation: !1,
                                  }),
                                  K(!1))
                                : L !== null &&
                                  (Z(L, e),
                                  R(null),
                                  J(`تم تحديد الموقع`),
                                  window.innerWidth <= 760 &&
                                    document
                                      .getElementById(`booking`)
                                      ?.scrollIntoView({
                                        behavior: `smooth`,
                                        block: `start`,
                                      }));
                            },
                          }),
                          (L !== null || G) &&
                            (0, D.jsxs)(`div`, {
                              className: `map-pick-banner`,
                              children: [
                                (0, D.jsx)(x, { size: 17 }),
                                (0, D.jsxs)(`span`, {
                                  children: [
                                    `اضغط لتحديد `,
                                    G
                                      ? `موقع المندوب`
                                      : L === 0
                                        ? `الاستلام`
                                        : L === i.points.length - 1
                                          ? `التسليم`
                                          : `المحطة الإضافية`,
                                  ],
                                }),
                                (0, D.jsx)(`button`, {
                                  onClick: () => {
                                    (R(null), K(!1));
                                  },
                                  "aria-label": `إلغاء تحديد الموقع`,
                                  children: (0, D.jsx)(E, { size: 17 }),
                                }),
                              ],
                            }),
                          (0, D.jsxs)(`div`, {
                            className: `map-key`,
                            children: [
                              (0, D.jsxs)(`span`, {
                                children: [
                                  (0, D.jsx)(`i`, { className: `key-driver` }),
                                  `المندوب`,
                                  o.simulation ? ` (تجريبي)` : ``,
                                ],
                              }),
                              (0, D.jsxs)(`span`, {
                                children: [(0, D.jsx)(`i`, {}), `محطاتك`],
                              }),
                              d &&
                                (0, D.jsxs)(`span`, {
                                  children: [
                                    (0, D.jsx)(`em`, {}),
                                    `المسار المتوقع`,
                                  ],
                                }),
                            ],
                          }),
                        ],
                      }),
                      (0, D.jsxs)(`div`, {
                        className: `driver-info`,
                        children: [
                          (0, D.jsx)(`span`, {
                            className: `driver-avatar`,
                            children: (0, D.jsx)(w, { size: 23 }),
                          }),
                          (0, D.jsxs)(`div`, {
                            children: [
                              (0, D.jsx)(`b`, {
                                children: tt
                                  ? `مندوب قريب من موقع التسليم`
                                  : o.available
                                    ? `دربك داخل نجران`
                                    : `المندوب غير متاح حاليًا`,
                              }),
                              (0, D.jsx)(`p`, {
                                children: o.simulation
                                  ? `موقع مندوب تجريبي لحساب المشوار`
                                  : tt
                                    ? `على بُعد أقل من ٥ كم من وجهتك`
                                    : `السعر يشمل وصول المندوب إلى الاستلام`,
                              }),
                            ],
                          }),
                          (0, D.jsx)(`span`, {
                            className: `driver-status`,
                            children: o.simulation
                              ? `تجربة`
                              : o.available
                                ? `متاح`
                                : `لاحقًا`,
                          }),
                        ],
                      }),
                      (0, D.jsxs)(`div`, {
                        className: `why-card`,
                        children: [
                          (0, D.jsxs)(`div`, {
                            children: [
                              (0, D.jsx)(pe, { size: 20 }),
                              (0, D.jsx)(`b`, {
                                children: `أجرة واضحة من أول المشوار`,
                              }),
                            ],
                          }),
                          (0, D.jsxs)(`p`, {
                            children: [
                              `ريال لكل كيلومتر، وريالان أتعاب للطلب.`,
                              (0, D.jsx)(`br`, {}),
                              `كل محطة إضافية بريال، دون زيادة وقت الزحمة.`,
                            ],
                          }),
                          (0, D.jsx)(`div`, { className: `divider` }),
                          (0, D.jsxs)(`span`, {
                            children: [
                              (0, D.jsx)(y, { size: 16 }),
                              `وقت القيادة والمسار تقديريان بحسب الطريق.`,
                            ],
                          }),
                        ],
                      }),
                      !V &&
                        (0, D.jsxs)(`button`, {
                          className: `save-draft`,
                          onClick: Xe,
                          children: [
                            (0, D.jsx)(te, { size: 16 }),
                            `احفظ هذا المشوار لوقت لاحق`,
                          ],
                        }),
                    ],
                  }),
                ],
              })
            : e === `orders`
              ? (0, D.jsx)(`section`, {
                  className: `orders-area`,
                  children: Pe
                    ? (0, D.jsxs)(`div`, {
                        className: `empty`,
                        children: [
                          (0, D.jsx)(b, { className: `spin` }),
                          `تحميل الطلبات…`,
                        ],
                      })
                    : c.length
                      ? (0, D.jsxs)(D.Fragment, {
                          children: [
                            (0, D.jsxs)(`div`, {
                              className: `order-filters`,
                              children: [
                                (0, D.jsxs)(`button`, {
                                  className: q === `active` ? `selected` : ``,
                                  onClick: () => Be(`active`),
                                  children: [`الحالية (`, $, `)`],
                                }),
                                (0, D.jsxs)(`button`, {
                                  className: q === `all` ? `selected` : ``,
                                  onClick: () => Be(`all`),
                                  children: [`كل الطلبات (`, c.length, `)`],
                                }),
                              ],
                            }),
                            (0, D.jsx)(`div`, {
                              className: `orders-grid`,
                              children: c
                                .filter(
                                  (e) =>
                                    q === `all` ||
                                    ![`delivered`, `cancelled`].includes(
                                      e.status,
                                    ),
                                )
                                .map((e) =>
                                  (0, D.jsxs)(
                                    `article`,
                                    {
                                      className: `order-card`,
                                      children: [
                                        (0, D.jsxs)(`div`, {
                                          className: `order-top`,
                                          children: [
                                            (0, D.jsx)(`span`, {
                                              className: `status ` + e.status,
                                              children: A[e.status],
                                            }),
                                            (0, D.jsx)(`small`, {
                                              dir: `ltr`,
                                              children: e.code,
                                            }),
                                          ],
                                        }),
                                        (0, D.jsx)(`h3`, {
                                          children: e.quote.draft.merchant,
                                        }),
                                        (0, D.jsx)(`p`, {
                                          children: e.quote.draft.details,
                                        }),
                                        (0, D.jsxs)(`div`, {
                                          className: `order-destination`,
                                          children: [
                                            (0, D.jsx)(x, { size: 16 }),
                                            e.quote.draft.points.at(-1).label,
                                          ],
                                        }),
                                        (0, D.jsxs)(`div`, {
                                          className: `order-bottom`,
                                          children: [
                                            (0, D.jsxs)(`b`, {
                                              children: [
                                                P(e.quote.fare.total),
                                                ` `,
                                                (0, D.jsx)(`small`, {
                                                  children: `ر.س`,
                                                }),
                                              ],
                                            }),
                                            (0, D.jsxs)(`button`, {
                                              className: `text-btn`,
                                              onClick: () => rt(e),
                                              children: [
                                                `عرض الطلب`,
                                                (0, D.jsx)(m, { size: 15 }),
                                              ],
                                            }),
                                          ],
                                        }),
                                        (0, D.jsxs)(`div`, {
                                          className: `order-actions`,
                                          children: [
                                            (0, D.jsxs)(`button`, {
                                              onClick: () => {
                                                (a(e.quote.draft),
                                                  r(1),
                                                  f(null),
                                                  H(null),
                                                  t(`order`),
                                                  j(``));
                                              },
                                              children: [
                                                (0, D.jsx)(le, { size: 14 }),
                                                `كرر المشوار`,
                                              ],
                                            }),
                                            e.status === `new` &&
                                              (0, D.jsx)(`button`, {
                                                onClick: () =>
                                                  Q(e.id, {
                                                    status: `cancelled`,
                                                  }),
                                                disabled: T,
                                                children: `إلغاء الطلب`,
                                              }),
                                          ],
                                        }),
                                      ],
                                    },
                                    e.id,
                                  ),
                                ),
                            }),
                            q === `active` &&
                              !$ &&
                              (0, D.jsxs)(`div`, {
                                className: `empty`,
                                children: [
                                  (0, D.jsx)(v, { size: 40 }),
                                  (0, D.jsx)(`h3`, {
                                    children: `كل مشاويرك مكتملة`,
                                  }),
                                  (0, D.jsx)(`button`, {
                                    className: `text-btn`,
                                    onClick: () => Be(`all`),
                                    children: `عرض الطلبات السابقة`,
                                  }),
                                ],
                              }),
                          ],
                        })
                      : (0, D.jsxs)(`div`, {
                          className: `empty`,
                          children: [
                            (0, D.jsx)(S, { size: 42 }),
                            (0, D.jsx)(`h3`, { children: `أول مشوار ينتظرك` }),
                            (0, D.jsx)(`p`, {
                              children: `طلباتك ومتابعتها بتكون هنا.`,
                            }),
                            (0, D.jsxs)(`button`, {
                              className: `primary`,
                              onClick: nt,
                              children: [
                                `اطلب توصيل`,
                                (0, D.jsx)(m, { size: 17 }),
                              ],
                            }),
                          ],
                        }),
                })
              : (0, D.jsxs)(`section`, {
                  className: `driver-area`,
                  children: [
                    (0, D.jsxs)(`div`, {
                      className: `driver-settings`,
                      children: [
                        (0, D.jsxs)(`h3`, {
                          children: [
                            (0, D.jsx)(fe, { size: 20 }),
                            `جاهزية المندوب`,
                          ],
                        }),
                        (0, D.jsxs)(`div`, {
                          className: `driver-switches`,
                          children: [
                            (0, D.jsxs)(`label`, {
                              children: [
                                (0, D.jsx)(`input`, {
                                  type: `checkbox`,
                                  checked: o.available,
                                  onChange: (e) =>
                                    et({ available: e.target.checked }),
                                }),
                                `متاح لاستقبال الطلبات`,
                              ],
                            }),
                            (0, D.jsx)(`span`, {
                              className: o.simulation
                                ? `status`
                                : `status delivered`,
                              children: o.simulation
                                ? `الموقع التجريبي مفعل`
                                : `موقع محدد فعليًا`,
                            }),
                          ],
                        }),
                        (0, D.jsxs)(`div`, {
                          className: `field`,
                          children: [
                            (0, D.jsx)(`label`, { htmlFor: `drvwa`, children: `رقم واتساب السواق (يظهر زر الإرسال للزبون)` }),
                            (0, D.jsx)(`input`, {
                              id: `drvwa`,
                              dir: `ltr`,
                              inputMode: `tel`,
                              placeholder: `05xxxxxxxx`,
                              defaultValue: o.driverPhone || ``,
                              onBlur: (e) => et({ driverPhone: e.target.value.trim() }),
                            }),
                          ],
                        }),
                        (0, D.jsxs)(`p`, {
                          className: `hint`,
                          children: [
                            `الموقع الحالي: `,
                            o.driver.lat.toFixed(5),
                            `, `,
                            o.driver.lng.toFixed(5),
                            ` • `,
                            o.updatedAt
                              ? `آخر تحديث ` +
                                new Date(o.updatedAt).toLocaleString(`ar-SA`)
                              : `لم يُحدث بعد`,
                          ],
                        }),
                        (0, D.jsxs)(`div`, {
                          className: `driver-buttons`,
                          children: [
                            (0, D.jsxs)(`button`, {
                              className: `secondary`,
                              disabled: T,
                              onClick: () => Ke(`driver`),
                              children: [
                                (0, D.jsx)(ae, { size: 17 }),
                                `استخدم موقعي الآن`,
                              ],
                            }),
                            (0, D.jsxs)(`button`, {
                              className: `secondary`,
                              onClick: () => {
                                (K(!0),
                                  t(`order`),
                                  R(null),
                                  I(`اضغط على الخريطة لتحديث موقع المندوب`));
                              },
                              children: [
                                (0, D.jsx)(x, { size: 17 }),
                                `حدد على الخريطة`,
                              ],
                            }),
                            (0, D.jsx)(`button`, {
                              className: `text-btn`,
                              onClick: () => et({ driver: Se, simulation: !0 }),
                              children: `موقع تجريبي`,
                            }),
                          ],
                        }),
                        (0, D.jsx)(`p`, {
                          className: `notice`,
                          children: `اللوحة متاحة لك داخل النسخة الخاصة. إدارة عملاء حقيقيين تحتاج صلاحيات منفصلة قبل تغيير جمهور الموقع.`,
                        }),
                      ],
                    }),
                    c.length === 0
                      ? (0, D.jsxs)(`div`, {
                          className: `empty`,
                          children: [
                            (0, D.jsx)(w, { size: 40 }),
                            (0, D.jsx)(`h3`, { children: `ما عندك طلبات بعد` }),
                          ],
                        })
                      : (0, D.jsx)(`div`, {
                          className: `driver-order-list`,
                          children: c.map((e) =>
                            (0, D.jsxs)(
                              `div`,
                              {
                                className: `driver-order`,
                                children: [
                                  (0, D.jsxs)(`div`, {
                                    className: `order-top`,
                                    children: [
                                      (0, D.jsx)(`b`, {
                                        children: e.quote.draft.merchant,
                                      }),
                                      (0, D.jsx)(`span`, {
                                        className: `status ` + e.status,
                                        children: A[e.status],
                                      }),
                                    ],
                                  }),
                                  (0, D.jsxs)(`div`, {
                                    className: `driver-order-meta`,
                                    children: [
                                      (0, D.jsx)(`span`, {
                                        dir: `ltr`,
                                        children: e.code,
                                      }),
                                      (0, D.jsx)(`span`, {
                                        dir: `ltr`,
                                        children: e.phone,
                                      }),
                                      (0, D.jsxs)(`span`, {
                                        children: [
                                          P(e.quote.fare.total),
                                          ` ر.س`,
                                        ],
                                      }),
                                      (0, D.jsx)(`span`, {
                                        children:
                                          e.payment === `cash`
                                            ? `نقدي`
                                            : `تحويل مسبق`,
                                      }),
                                      e.tip ? (0, D.jsx)(`span`, { children: `بقشيش ` + e.tip + ` ر.س` }) : null,
                                    ],
                                  }),
                                  (0, D.jsx)(`p`, {
                                    children: e.quote.draft.details,
                                  }),
                                  (0, D.jsx)(`ol`, {
                                    children: e.quote.draft.points.map((e, t) =>
                                      (0, D.jsxs)(
                                        `li`,
                                        {
                                          children: [
                                            e.kind === `drop`
                                              ? `تسليم`
                                              : `استلام`,
                                            `: `,
                                            e.label,
                                            (0, D.jsx)(`a`, {
                                              href: `https://www.google.com/maps/search/?api=1&query=${e.lat},${e.lng}`,
                                              target: `_blank`,
                                              rel: `noopener noreferrer`,
                                              children: (0, D.jsx)(ie, {
                                                size: 13,
                                              }),
                                            }),
                                          ],
                                        },
                                        t,
                                      ),
                                    ),
                                  }),
                                  e.quote.draft.timing === `scheduled` &&
                                    (0, D.jsxs)(`p`, {
                                      className: `notice`,
                                      children: [
                                        `حجز: `,
                                        new Date(
                                          e.quote.draft.scheduled,
                                        ).toLocaleString(`ar-SA`),
                                      ],
                                    }),
                                  e.quote.draft.purchase &&
                                    (0, D.jsx)(`p`, {
                                      className: `notice`,
                                      children: `طلب شراء — تأكد من دفع قيمة المشتريات قبل الشراء للعميل الجديد.`,
                                    }),
                                  (e.waitingAt || e.waitedMinutes > 0) &&
                                    (0, D.jsxs)(`p`, {
                                      className: `waiting`,
                                      children: [
                                        (0, D.jsx)(y, { size: 15 }),
                                        `الانتظار: `,
                                        Math.floor(
                                          Math.max(
                                            0,
                                            e.waitedMinutes +
                                              (e.waitingAt
                                                ? (U - e.waitingAt) / 6e4
                                                : 0),
                                          ),
                                        ),
                                        ` دقيقة — أول ١٥ دقيقة مجانية. لا تُضاف رسوم انتظار آليًا.`,
                                      ],
                                    }),
                                  (0, D.jsxs)(`div`, {
                                    className: `driver-order-actions`,
                                    children: [
                                      e.status === `new` &&
                                        (0, D.jsx)(`button`, {
                                          className: `primary`,
                                          disabled: T,
                                          onClick: () =>
                                            Q(e.id, { status: `accepted` }),
                                          children: `قبول الطلب`,
                                        }),
                                      e.status === `accepted` &&
                                        (0, D.jsx)(`button`, {
                                          className: `primary`,
                                          disabled: T,
                                          onClick: () =>
                                            Q(e.id, { status: `picked` }),
                                          children: `تم الاستلام`,
                                        }),
                                      e.status === `picked` &&
                                        (0, D.jsx)(`button`, {
                                          className: `primary`,
                                          disabled: T,
                                          onClick: () =>
                                            Q(e.id, { status: `delivered` }),
                                          children: `تم التوصيل`,
                                        }),
                                      [`accepted`, `picked`].includes(
                                        e.status,
                                      ) &&
                                        (0, D.jsxs)(`button`, {
                                          className: `secondary`,
                                          disabled: T,
                                          onClick: () =>
                                            Q(e.id, { toggleWait: !0 }),
                                          children: [
                                            (0, D.jsx)(y, { size: 15 }),
                                            e.waitingAt
                                              ? `إيقاف الانتظار`
                                              : `بدء الانتظار`,
                                          ],
                                        }),
                                      e.status !== `cancelled` &&
                                        (0, D.jsxs)(`button`, {
                                          className: `secondary`,
                                          disabled: T,
                                          onClick: () =>
                                            Q(e.id, { paid: !e.paid }),
                                          children: [
                                            e.paid
                                              ? (0, D.jsx)(g, { size: 15 })
                                              : (0, D.jsx)(_e, { size: 15 }),
                                            ` `,
                                            e.paid
                                              ? `مدفوع — تراجع`
                                              : `تسجيل الدفع`,
                                          ],
                                        }),
                                      ![`delivered`, `cancelled`].includes(
                                        e.status,
                                      ) &&
                                        (0, D.jsx)(`button`, {
                                          className: `text-btn danger`,
                                          disabled: T,
                                          onClick: () =>
                                            Q(e.id, { status: `cancelled` }),
                                          children: `إلغاء`,
                                        }),
                                    ],
                                  }),
                                ],
                              },
                              e.id,
                            ),
                          ),
                        }),
                  ],
                }),
          (0, D.jsxs)(`footer`, {
            children: [
              (0, D.jsx)(De, {}),
              (0, D.jsxs)(`span`, {
                children: [
                  `من نجران، وإلى كل دروبها. `,
                  (0, D.jsx)(`a`, {
                    href: `https://www.openstreetmap.org/copyright`,
                    target: `_blank`,
                    rel: `noopener`,
                    children: `بيانات الخرائط © OpenStreetMap`,
                  }),
                  ` · `,
                  (0, D.jsx)(`a`, {
                    href: `/privacy.html`,
                    children: `سياسة الخصوصية`,
                  }),
                ],
              }),
              (0, D.jsxs)(`button`, {
                className: `text-btn`,
                onClick: () => {
                  if (e !== `driver` && !sessionStorage.getItem(`darb-pin`)) {
                    let _p = prompt(`رمز دخول لوحة المندوب`);
                    if (!_p) return;
                    sessionStorage.setItem(`darb-pin`, _p);
                  }
                  (t(e === `driver` ? `order` : `driver`), K(!1), Y());
                },
                children: [
                  (0, D.jsx)(w, { size: 15 }),
                  e === `driver` ? `العودة للطلب` : `لوحة المندوب`,
                ],
              }),
            ],
          }),
        ],
      }),
      Oe &&
        (0, D.jsxs)(`div`, {
          className: `toast`,
          role: `status`,
          children: [
            (0, D.jsx)(v, { size: 18 }),
            Oe,
            (0, D.jsx)(`button`, {
              onClick: () => I(``),
              "aria-label": `إغلاق`,
              children: (0, D.jsx)(E, { size: 15 }),
            }),
          ],
        }),
      Ae !== null &&
        (0, D.jsx)(`div`, {
          className: `modal-backdrop`,
          onClick: () => z(null),
          children: (0, D.jsxs)(`section`, {
            className: `search-modal`,
            role: `dialog`,
            "aria-modal": `true`,
            "aria-labelledby": `search-title`,
            onClick: (e) => e.stopPropagation(),
            children: [
              (0, D.jsxs)(`div`, {
                className: `modal-heading`,
                children: [
                  (0, D.jsx)(`h3`, {
                    id: `search-title`,
                    children: `ابحث عن شارع في نجران`,
                  }),
                  (0, D.jsx)(`button`, {
                    onClick: () => z(null),
                    "aria-label": `إغلاق البحث`,
                    children: (0, D.jsx)(E, { size: 20 }),
                  }),
                ],
              }),
              (0, D.jsxs)(`form`, {
                onSubmit: (e) => {
                  (e.preventDefault(), $e());
                },
                children: [
                  (0, D.jsx)(`input`, {
                    autoFocus: !0,
                    "aria-label": `العنوان`,
                    value: B,
                    onChange: (e) => Ne(e.target.value),
                    placeholder: `اكتب اسم الشارع`,
                  }),
                  (0, D.jsxs)(`button`, {
                    className: `primary`,
                    disabled: T || B.trim().length < 3,
                    children: [
                      T
                        ? (0, D.jsx)(b, { className: `spin`, size: 17 })
                        : (0, D.jsx)(de, { size: 17 }),
                      `بحث`,
                    ],
                  }),
                ],
              }),
              (0, D.jsx)(`p`, {
                className: `hint`,
                children: `يمكنك دائمًا تحديد النقطة مباشرة على الخريطة.`,
              }),
              (0, D.jsx)(`div`, {
                className: `search-results`,
                children: je.map((e, t) =>
                  (0, D.jsxs)(
                    `button`,
                    {
                      onClick: () => {
                        (Z(Ae, {
                          lat: Number(e.lat),
                          lng: Number(e.lon),
                          label: e.display_name.slice(0, 200),
                        }),
                          z(null),
                          Me([]));
                      },
                      children: [
                        (0, D.jsx)(x, { size: 18 }),
                        (0, D.jsx)(`span`, { children: e.display_name }),
                        (0, D.jsx)(m, { size: 16 }),
                      ],
                    },
                    t,
                  ),
                ),
              }),
            ],
          }),
        }),
    ],
  });
}
function ke(e) {
  let t = new Date(e);
  return new Date(t.getTime() - t.getTimezoneOffset() * 6e4)
    .toISOString()
    .slice(0, 16);
}
export { Oe as default };

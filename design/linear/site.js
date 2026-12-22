const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const HORN = { p: "#B307EB", b: "#3198F1", m: "#4EF9BD", r: "#EE1701" };
const MARK = [
  ".........r",
  "...kk...m.",
  "..kk.k.pb.",
  ".kk..kkk..",
  ".k.....k..",
  "kk...k..k.",
  "kk.......k",
  "kk.......k",
  "kk...kk..k",
  "k....k.kk.",
  ".....k....",
];
$$(".mark").forEach(
  (s) =>
    (s.innerHTML = MARK.map((r, y) =>
      [...r]
        .map((c, x) =>
          c === "."
            ? ""
            : `<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${HORN[c] || "#f7f8f8"}"/>`,
        )
        .join(""),
    ).join("")),
);

/* Contribution graph, dark */
const noise = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
function graph(cv, showMark) {
  const w = cv.clientWidth,
    h = cv.clientHeight,
    d = devicePixelRatio || 1;
  if (!w || !h) return;
  cv.width = w * d;
  cv.height = h * d;
  const g = cv.getContext("2d");
  g.scale(d, d);
  const size = w < 700 ? 20 : 26,
    cols = Math.ceil(w / size),
    rows = Math.ceil(h / size),
    greys = ["#0d0e10", "#0d0e10", "#101113", "#141517", "#1b1c1f"],
    hc = Object.values(HORN);
  const left = w < 700 ? 3 : Math.max(3, Math.round((w - 1200) / 2 / size) + 1),
    top = w < 700 ? 4 : 4;
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      let c = greys[Math.floor(noise(x, y) * 5)];
      const mx = x - left,
        my = y - top;
      if (showMark) {
        if (mx >= -1 && mx <= 10 && my >= -1 && my <= 11) c = greys[0];
        const m = MARK[my]?.[mx],
          dx = mx - 9;
        if (m && m !== ".") c = HORN[m] || "#f7f8f8";
        else if (dx > 1) {
          const path = top + Math.sin(dx * 0.35) * 2 + dx * 0.12;
          if (
            Math.abs(y - path) < 1.2 + dx * 0.13 &&
            noise(x + 9, y + 3) < 0.5 - Math.hypot(dx, (top - y) * 2) * 0.014
          )
            c = hc[Math.floor(noise(y, x) * 4)];
        }
      }
      g.fillStyle = c;
      g.beginPath();
      g.roundRect(x * size, y * size, size - 4, size - 4, 3);
      g.fill();
    }
}

/* London, plotted from the real place list. No map tiles needed. */
const PC = { coworking: HORN.m, vc: HORN.p, startup: HORN.b, bigtech: HORN.r };
function dots(svg, r = 3) {
  const w = svg.clientWidth || 340,
    h = svg.clientHeight || 256,
    X0 = -0.215,
    X1 = -0.005,
    Y0 = 51.487,
    Y1 = 51.552;
  const k = Math.min(w / ((X1 - X0) * 0.622), h / (Y1 - Y0)),
    cx = (X0 + X1) / 2,
    cy = (Y0 + Y1) / 2;
  const px = (x) => w / 2 + (x - cx) * 0.622 * k,
    py = (y) => h / 2 - (y - cy) * k;
  const T = [
    [-0.24, 51.468],
    [-0.222, 51.487],
    [-0.196, 51.466],
    [-0.178, 51.482],
    [-0.15, 51.485],
    [-0.129, 51.487],
    [-0.123, 51.5],
    [-0.117, 51.508],
    [-0.098, 51.5095],
    [-0.077, 51.506],
    [-0.06, 51.502],
    [-0.046, 51.508],
    [-0.032, 51.505],
    [-0.028, 51.49],
    [-0.01, 51.484],
    [-0.002, 51.495],
    [0.003, 51.506],
    [0.02, 51.495],
  ];
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.innerHTML =
    `<path d="M${T.map(([x, y]) => px(x).toFixed(1) + " " + py(y).toFixed(1)).join("L")}" fill="none" stroke="#1b1c1f" stroke-width="${r * 3}" stroke-linejoin="round" stroke-linecap="round"/>` +
    PLACES.map(
      (p) =>
        `<rect x="${px(p.x) - r}" y="${py(p.y) - r}" width="${r * 2}" height="${r * 2}" rx="1" fill="${PC[p.c]}"><title>${p.n}</title></rect>`,
    ).join("");
}
const shot = (e) =>
  `<span class="shot" style="background-image:url(img/${e.i}.jpg);display:block"></span>`;
const dl = (m) =>
  `<dl>${m.map(([a, b]) => `<dt>${a}</dt><dd>${b}</dd>`).join("")}</dl>`;
const names = (a) => a.map((n) => `<span>${n}</span>`).join("");

/* Home */
// Portraits and titles from the team page. -1 is an empty seat.
const PEOPLE = [
  ["charlie", "Charlie Cheesman"],
  ["fatema", "Fatema Al Khalifa"],
  ["jiaqi", "Jiaqi Chen"],
  ["david", "David Gelberg"],
  ["eddy", "Eddy"],
  ["henry", "Henry Allen"],
  ["jack", "Jack Jackson"],
  ["adam", "Adam"],
];
const SEATS = [0, -1, 3, 1, 2, 4, -1, -1, -1, 7, 5, -1, 6, -1, -1, -1];
$(".wall").innerHTML = SEATS.map((n) =>
  n < 0
    ? "<i></i>"
    : `<figure${n === 3 ? ' class="on"' : ""}><img src="people/${PEOPLE[n][0]}.jpg" alt=""><figcaption>${PEOPLE[n][1]}</figcaption></figure>`,
).join("");
$(".wall").onmouseover = (e) => {
  const f = e.target.closest("figure");
  if (f) $$(".wall figure").forEach((x) => x.classList.toggle("on", x === f));
};
const LOGOS = [
  ["anthropic", 18],
  ["openai", 46],
  ["google", 60],
  ["meta", 60],
  ["nvidia", 24],
  ["amazon", 56],
  ["palantir-hd", 64],
  ["imperial", 16],
];
const strip = (hidden) =>
  `<div class="strip"${hidden ? ' aria-hidden="true"' : ""}>${LOGOS.map(([l, h]) => `<img src="logos/${l}.svg" style="--h:${h}px" alt="${hidden ? "" : l.replace("-hd", "")}">`).join("")}</div>`;
$(".scroller").innerHTML = strip() + strip(true) + strip(true);

/* Hackathons */
$("#events").innerHTML = EVENTS.map(
  (e, i) =>
    `<button class="lrow" aria-expanded="${i === 0}"><span class="lhead"><span class="d">${e.d}</span><span class="t">${e.t}</span><span class="pl">${e.p}</span><span class="kind"><span class="dot" style="--c:${HORN[e.c]}"></span>${e.k}</span><span>${e.r}</span></span><span class="more"><span>${shot(e)}<span class="cap"><span>${e.s}</span>${e.m
      .filter((m) => m[0] !== "City")
      .map(([a, b]) => `<span>${a} <b>${b}</b></span>`)
      .join("")}</span></span></span></button>`,
).join("");
$("#events").onclick = (e) => {
  const r = e.target.closest(".lrow");
  if (!r) return;
  const open = r.getAttribute("aria-expanded") === "true";
  $$(".lrow").forEach((x) => x.setAttribute("aria-expanded", x === r && !open));
};

/* Companies and sponsors */
$("#companies").innerHTML = names(COMPANIES);
$("#sponsors").innerHTML = names(SPONSORS);

/* London */
const KINDS = [
  ["coworking", "Co-working"],
  ["vc", "VCs"],
  ["startup", "Startups"],
  ["bigtech", "Big tech"],
];
const off = new Set();
function london() {
  $(".kinds").innerHTML = KINDS.map(
    ([k, n]) =>
      `<button data-k="${k}" aria-pressed="${!off.has(k)}"><span class="dot" style="--c:${PC[k]}"></span>${n}<i>${PLACES.filter((p) => p.c === k).length}</i></button>`,
  ).join("");
  const svg = $("#map");
  dots(svg, innerWidth < 860 ? 3 : 5);
  $$("rect", svg).forEach((r, i) => {
    r.dataset.i = i;
    if (off.has(PLACES[i].c)) r.style.display = "none";
  });
}
$(".kinds").onclick = (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  const k = b.dataset.k;
  off.has(k) ? off.delete(k) : off.add(k);
  london();
  $(`[data-k=${k}]`).focus();
};
$("#map").onmouseover = (e) => {
  const i = e.target.dataset?.i;
  $("#place").textContent = i
    ? PLACES[i].n + (PLACES[i].a ? ", " + PLACES[i].a : "")
    : "Point at a place to see its name.";
};

/* Pages */
const PAGES = ["home", "hackathons", "companies", "london", "sponsors"];
function paint() {
  const v = document.body.dataset.view;
  if (v === "home") graph($("#home canvas"), true);
  if (v === "london") london();
}
function go() {
  const v = PAGES.includes(location.hash.slice(1))
    ? location.hash.slice(1)
    : "home";
  document.body.dataset.view = v;
  $$(".nav nav a").forEach((a) =>
    a.toggleAttribute("aria-current", a.hash === "#" + v),
  );
  scrollTo(0, 0);
  paint();
}
function hero(h) {
  document.body.dataset.hero = h;
  $$(".switch button").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.h === h),
  );
  if (document.body.dataset.view !== "home") location.hash = "home";
  else {
    scrollTo(0, 0);
    paint();
  }
}
$(".switch").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) hero(b.dataset.h);
};
$$('a[href="#"]').forEach((a) =>
  a.addEventListener("click", (e) => e.preventDefault()),
);
addEventListener("hashchange", go);
let rt;
addEventListener("resize", () => {
  clearTimeout(rt);
  rt = setTimeout(paint, 100);
});
document.body.dataset.hero = "graph";
go();
$$(".switch button").forEach((b) =>
  b.setAttribute("aria-pressed", b.dataset.h === "graph"),
);

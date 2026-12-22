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
const markCells = (ink, horn = true) =>
  MARK.map((r, y) =>
    [...r]
      .map((c, x) =>
        c === "."
          ? ""
          : `<rect x="${x}" y="${y}" width="1.03" height="1.03" fill="${(horn && HORN[c]) || ink}"/>`,
      )
      .join(""),
  ).join("");
$(".nav .mark").innerHTML = markCells("#f7f8f8");
$("footer .mark").innerHTML = markCells("#fff");

// Portraits and titles from the team page.
const PEOPLE = [
  ["charlie", "Charlie Cheesman", "Founder / Director"],
  ["fatema", "Fatema Al Khalifa", "CEO"],
  ["jiaqi", "Jiaqi Chen", "Chief Hackathon Builder"],
  ["david", "David Gelberg", "Founding member"],
  ["eddy", "Eddy", "Serial founder and AI consultant"],
  ["henry", "Henry Allen", "Founder"],
  ["jack", "Jack Jackson", "Founder"],
  ["adam", "Adam", "CTO and co-founder, Stag"],
];
$(".people").innerHTML = PEOPLE.map(
  ([i, n, r]) =>
    `<div><div class="cut face"><img src="people/${i}.jpg" alt=""></div><h3>${n}</h3><p>${r}</p></div>`,
).join("");

const LOGOS = [
  ["anthropic", 20],
  ["openai", 48],
  ["google", 64],
  ["meta", 64],
  ["nvidia", 26],
  ["amazon", 60],
  ["palantir-hd", 68],
  ["imperial", 18],
];
const strip = (hidden) =>
  `<div class="strip"${hidden ? ' aria-hidden="true"' : ""}>${LOGOS.map(([l, h]) => `<img src="logos/${l}.svg" style="--h:${h}px" alt="${hidden ? "" : l.replace("-hd", "")}">`).join("")}</div>`;
$(".scroller").innerHTML = strip() + strip(true) + strip(true);

$(".events").innerHTML = EVENTS.map(
  (e) =>
    `<article><img class="cut" src="img/${e.i}.jpg" alt=""><h2 class="bit">${e.t}</h2><p>${e.p}, ${e.d}. ${e.s}.</p><p><b>${e.r}</b></p></article>`,
).join("");
const tiles = (a) => a.map((n) => `<span class="cut">${n}</span>`).join("");
$("#companies-list").innerHTML = tiles(COMPANIES);
$("#sponsors-list").innerHTML = tiles(SPONSORS);

/* Contribution graph. Cells drop out towards the bottom instead of fading. */
const noise = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
function graph() {
  const cv = $(".field canvas"),
    w = cv.clientWidth,
    h = cv.clientHeight,
    d = devicePixelRatio || 1;
  if (!w) return;
  cv.width = w * d;
  cv.height = h * d;
  const g = cv.getContext("2d");
  g.scale(d, d);
  const small = w < 700,
    size = small ? 20 : 26,
    cols = Math.ceil(w / size),
    rows = Math.floor(h / size),
    greys = ["#101113", "#101113", "#141517", "#191a1d", "#222327"],
    colors = Object.values(HORN);
  const left = small ? 3 : Math.max(3, Math.round((w - 1248) / 2 / size)),
    top = small ? 6 : 4;
  for (let y = 0; y < rows; y++)
    for (let x = 0; x < cols; x++) {
      const mx = x - left,
        my = y - top,
        m = MARK[my]?.[mx],
        dx = mx - 9;
      let c = greys[Math.floor(noise(x, y) * 5)];
      if (mx >= -1 && mx <= 10 && my >= -1 && my <= 11) c = greys[0];
      if (m && m !== ".") c = HORN[m] || "#f7f8f8";
      else {
        const path = top + Math.sin(dx * 0.35) * 2 + dx * 0.12;
        const spark =
          dx > 1 &&
          y * size > (small ? 100 : 72) &&
          Math.abs(y - path) < 1.2 + dx * 0.13 &&
          noise(x + 9, y + 3) < 0.5 - Math.hypot(dx, (top - y) * 2) * 0.014;
        if (spark) c = colors[Math.floor(noise(y, x) * 4)];
        else if (noise(x + 31, y + 17) < (y - rows * 0.5) / (rows * 0.5))
          continue;
      }
      g.fillStyle = c;
      g.fillRect(x * size, y * size, size - 4, size - 4);
    }
}

/* London, plotted from the real place list */
const KINDS = [
  ["coworking", "Co-working", HORN.m],
  ["vc", "VCs", HORN.p],
  ["startup", "Startups", HORN.b],
  ["bigtech", "Big tech", HORN.r],
];
const THAMES = [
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
const off = new Set();
function london() {
  $(".kinds").innerHTML = KINDS.map(
    ([k, n, c]) =>
      `<button data-k="${k}" aria-pressed="${!off.has(k)}"><em style="--c:${c}"></em>${n}<i>${PLACES.filter((p) => p.c === k).length}</i></button>`,
  ).join("");
  const svg = $("#map"),
    w = svg.clientWidth,
    h = svg.clientHeight,
    r = w < 700 ? 3.5 : 6;
  if (!w) return;
  const k = Math.min(w / (0.21 * 0.622), h / 0.065),
    px = (x) => w / 2 + (x + 0.11) * 0.622 * k,
    py = (y) => h / 2 - (y - 51.5195) * k;
  svg.setAttribute("viewBox", `0 0 ${w} ${h}`);
  svg.innerHTML =
    `<path d="M${THAMES.map(([x, y]) => px(x).toFixed(1) + " " + py(y).toFixed(1)).join("L")}" fill="none" stroke="#1b1c1f" stroke-width="${r * 3}"/>` +
    PLACES.map((p, i) =>
      off.has(p.c)
        ? ""
        : `<rect data-i="${i}" x="${px(p.x) - r}" y="${py(p.y) - r}" width="${r * 2}" height="${r * 2}" fill="${KINDS.find((q) => q[0] === p.c)[2]}"/>`,
    ).join("");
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
  const p = PLACES[e.target.dataset.i];
  $("#place").textContent = p
    ? p.n + (p.a ? ", " + p.a : "")
    : "Point at a place to see its name.";
};

function go() {
  const v = ["hackathons", "companies", "london", "sponsors"].includes(
    location.hash.slice(1),
  )
    ? location.hash.slice(1)
    : "home";
  document.body.dataset.view = v;
  $$(".nav nav a").forEach((a) =>
    a.toggleAttribute("aria-current", a.hash === "#" + v),
  );
  scrollTo(0, 0);
  paint();
}
function paint() {
  if (document.body.dataset.view === "home") graph();
  if (document.body.dataset.view === "london") london();
}
$$('a[href="#"]').forEach((a) =>
  a.addEventListener("click", (e) => e.preventDefault()),
);
addEventListener("hashchange", go);
addEventListener("resize", paint);
go();

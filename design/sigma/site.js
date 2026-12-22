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
$(".nav .mark").innerHTML = markCells("#000");
$("footer .mark").innerHTML = markCells("#fff");
$(".ghost").innerHTML = markCells("#fff", false);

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
const face = (i) => `<img class="cut" src="people/${PEOPLE[i][0]}.jpg" alt="">`;
const block = (c, ink) =>
  `<i class="cut" style="--c:${HORN[c]}"><svg viewBox="0 0 10 11">${markCells(ink, false)}</svg></i>`;
const COLS = [
  [face(0), block("p", "#fff"), face(4), face(5), block("b", "#000")],
  [face(3), face(1), block("m", "#000"), face(7), face(6)],
  [block("r", "#fff"), face(2), face(0), block("p", "#fff"), face(3)],
];
// Each column holds its tiles twice, so the loop has no seam.
$(".columns").innerHTML = COLS.map(
  (c) => `<div class="col">${c.join("") + c.join("")}</div>`,
).join("");
$(".people").innerHTML = PEOPLE.map(
  ([i, n, r]) =>
    `<div><img class="cut" src="people/${i}.jpg" alt=""><h3>${n}</h3><p>${r}</p></div>`,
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
    `<path d="M${THAMES.map(([x, y]) => px(x).toFixed(1) + " " + py(y).toFixed(1)).join("L")}" fill="none" stroke="#e3e8ef" stroke-width="${r * 3}"/>` +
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
  if (v === "london") london();
}
$$('a[href="#"]').forEach((a) =>
  a.addEventListener("click", (e) => e.preventDefault()),
);
addEventListener("hashchange", go);
addEventListener(
  "resize",
  () => document.body.dataset.view === "london" && london(),
);
go();

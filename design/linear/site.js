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

/* 1. Workspace */
const TABS = [
  ["Hackathons", EVENTS.length],
  ["Companies", COMPANIES.length],
  ["London", PLACES.length],
  ["Sponsors", SPONSORS.length],
];
let tab = 0,
  picked = 0;
function workspace() {
  $(".tabs").innerHTML = TABS.map(
    ([n, c], i) =>
      `<button role="tab" aria-selected="${i === tab}" data-i="${i}">${n}<i>${c}</i></button>`,
  ).join("");
  const p = $(".pane"),
    e = EVENTS[picked];
  if (tab === 0)
    p.innerHTML = `<div class="issues"><div class="list">${EVENTS.map((e, i) => `<button class="row" aria-pressed="${i === picked}" data-i="${i}" style="--c:${HORN[e.c]}"><span class="dot"></span><span>${e.t}</span><span class="w">${e.d}</span></button>`).join("")}</div><div class="detail">${shot(e)}<div class="body"><h3 class="bit">${e.t}</h3><p class="sub">${e.s}</p>${dl([["Type", e.k], ["Where", e.p], ...e.m.filter((m) => m[0] !== "City"), ...(e.w ? [["Trophies", e.w]] : [])])}</div></div></div>`;
  if (tab === 1 || tab === 3)
    p.innerHTML = `<div class="fill"><div class="names-grid">${names(tab === 1 ? COMPANIES : SPONSORS)}</div></div>`;
  if (tab === 2) {
    p.innerHTML = `<div class="fill"><svg class="dots"></svg></div>`;
    dots($(".dots", p), 4);
  }
}
$(".tabs").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) {
    tab = +b.dataset.i;
    workspace();
    $$(".tabs button")[tab].focus();
  }
};
$(".pane").onclick = (e) => {
  const b = e.target.closest(".row");
  if (b) {
    picked = +b.dataset.i;
    workspace();
    $$(".row")[picked].focus();
  }
};
$("[data-names=companies]").innerHTML = names(COMPANIES);
$("[data-names=sponsors]").innerHTML = names(SPONSORS);
$(".logos").innerHTML = [
  ["anthropic", 16],
  ["openai", 40],
  ["google", 52],
  ["meta", 52],
  ["nvidia", 20],
  ["amazon", 48],
  ["palantir-hd", 56],
  ["imperial", 14],
]
  .map(
    ([l, h]) =>
      `<img src="logos/${l}.svg" style="--h:${h}px" alt="${l.replace("-hd", "")}">`,
  )
  .join("");

/* 2. Ledger */
$("#ledger-events").innerHTML = EVENTS.map(
  (e, i) =>
    `<button class="lrow" aria-expanded="${i === 3}"><span class="lhead"><span class="d">${e.d}</span><span class="t">${e.t}</span><span class="pl">${e.p}</span><span class="kind"><span class="dot" style="--c:${HORN[e.c]}"></span>${e.k}</span><span>${e.r}</span></span><span class="more"><span>${shot(e)}<span class="cap"><span>${e.s}</span>${e.m
      .filter((m) => m[0] !== "City")
      .map(([a, b]) => `<span>${a} <b>${b}</b></span>`)
      .join("")}</span></span></span></button>`,
).join("");
$("#ledger-events").onclick = (e) => {
  const r = e.target.closest(".lrow");
  if (!r) return;
  const open = r.getAttribute("aria-expanded") === "true";
  $$(".lrow").forEach((x) => x.setAttribute("aria-expanded", x === r && !open));
};
$("#ledger-companies").innerHTML = names(COMPANIES);
$("#ledger-sponsors").innerHTML = names(SPONSORS);

/* 4. Members: portraits and titles from the team page */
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
$("#people-rows").innerHTML = PEOPLE.map(
  ([i, n, r]) =>
    `<div class="person"><img src="people/${i}.jpg" alt=""><b>${n}</b><span>${r}</span></div>`,
).join("");
$("#people-companies").innerHTML = names(COMPANIES);

/* 3. Command */
const ITEMS = [
  ...EVENTS.map((e) => ({
    g: "Hackathons",
    t: e.t,
    n: e.d,
    pv: () =>
      shot(e) +
      `<div class="body"><h4 class="bit">${e.t}</h4><p>${e.s}</p>${dl([["Where", e.p], ...e.m.filter((m) => m[0] !== "City")])}</div>`,
  })),
  {
    g: "Places",
    t: "London map",
    n: PLACES.length + " places",
    pv: () =>
      `<svg class="dots"></svg><div class="body"><h4 class="bit">London</h4><p>Co-working spaces, VCs, startups and big tech.</p></div>`,
  },
  ...COMPANIES.map((c) => ({
    g: "Companies",
    t: c,
    n: "",
    pv: () =>
      `<div class="body"><h4 class="bit">${c}</h4><p>Founded or run by a member.</p></div>`,
  })),
  ...SPONSORS.map((c) => ({
    g: "Sponsors",
    t: c,
    n: "",
    pv: () =>
      `<div class="body"><h4 class="bit">${c}</h4><p>Backs our events.</p></div>`,
  })),
  {
    g: "Door",
    t: "Big Tony",
    n: "",
    secret: true,
    pv: () =>
      `<div class="body"><h4 class="bit">You found the door</h4><p>Tony decides who gets in.</p></div>`,
  },
];
let sel = 0,
  shown = [];
function command(reset) {
  const q = $("#q").value.trim().toLowerCase();
  if (reset) sel = 0;
  shown = ITEMS.filter(
    (i) =>
      (q
        ? i.t.toLowerCase().includes(q) || i.g.toLowerCase().startsWith(q)
        : !i.secret) &&
      (!i.secret || ("big tony".includes(q) && q.length > 2)),
  );
  let last = "";
  $(".results").innerHTML =
    shown
      .map(
        (it, i) =>
          (it.g !== last ? `<h3>${(last = it.g)}</h3>` : "") +
          `<button class="opt" role="option" aria-selected="${i === sel}" data-i="${i}" tabindex="-1"><span>${it.t}</span><i>${it.n}</i></button>`,
      )
      .join("") ||
    `<p class="none">Nothing by that name. Try a city, a company or a sponsor.</p>`;
  $(".preview").innerHTML = shown[sel] ? shown[sel].pv() : "";
  const s = $(".preview .dots");
  if (s) dots(s, 3);
  const o = $(".opt[aria-selected=true]"),
    box = $(".results");
  if (o) {
    const t = o.offsetTop - box.offsetTop;
    if (sel === 0) box.scrollTop = 0;
    else if (t < box.scrollTop + 32) box.scrollTop = t - 32;
    else if (t + 40 > box.scrollTop + box.clientHeight)
      box.scrollTop = t + 48 - box.clientHeight;
  }
}
$("#q").oninput = () => command(true);
$("#q").onkeydown = (e) => {
  const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
  if (step && shown.length) {
    e.preventDefault();
    sel = (sel + step + shown.length) % shown.length;
    command();
  }
  if (e.key === "Escape") {
    e.target.value = "";
    command(true);
  }
};
$(".results").onclick = (e) => {
  const b = e.target.closest(".opt");
  if (b) {
    sel = +b.dataset.i;
    command();
  }
};

/* Switcher */
function view(v) {
  document.body.dataset.view = v;
  $$(".switch button").forEach((b) =>
    b.setAttribute("aria-pressed", b.dataset.v === v),
  );
  scrollTo(0, 0);
  paint();
  if (v === "3") {
    command();
    if (innerWidth > 860) $("#q").focus({ preventScroll: true });
  }
}
function paint() {
  graph($("#v2 canvas"), true);
  graph($("#v3 canvas"), false);
  if (document.body.dataset.view === "1") {
    workspace();
    dots($("#v1 .cell .dots"), 2.5);
  }
}
$(".switch").onclick = (e) => {
  const b = e.target.closest("button");
  if (b) view(b.dataset.v);
};
$$('a[href="#"]').forEach((a) =>
  a.addEventListener("click", (e) => e.preventDefault()),
);
let rt;
addEventListener("resize", () => {
  clearTimeout(rt);
  rt = setTimeout(paint, 100);
});
view(
  ["1", "2", "3", "4"].includes(location.hash.slice(1))
    ? location.hash.slice(1)
    : "1",
);

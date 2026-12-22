const $ = (s, r = document) => r.querySelector(s),
  $$ = (s, r = document) => [...r.querySelectorAll(s)];
const HORN = ["#B307EB", "#3198F1", "#4EF9BD", "#EE1701"];
// Real geometry of public/brand/um-black.svg: 10 x 11 cells. k = ink, p b m r = horn.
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
const COL = {
  k: "#000",
  p: HORN[0],
  b: HORN[1],
  m: HORN[2],
  r: HORN[3],
  w: "#fff",
};
const svg = (g, rx, gap = 0) =>
  `<svg viewBox="0 0 ${g[0].length} ${g.length}" aria-hidden="true">${g.map((r, y) => [...r].map((c, x) => (c === "." ? "" : `<rect x="${x + gap / 2}" y="${y + gap / 2}" width="${1 - gap + (gap ? 0 : 0.02)}" height="${1 - gap + (gap ? 0 : 0.02)}" rx="${rx}" fill="${COL[c] || "currentColor"}"/>`)).join("")).join("")}</svg>`;
const ICON = {
  cal: [
    ".x....x.",
    "xxxxxxxx",
    "x......x",
    "x.x.x..x",
    "x......x",
    "x...xx.x",
    "x...xx.x",
    "xxxxxxxx",
  ],
  demo: [
    "xxxxxxxx",
    "x......x",
    "x.x....x",
    "x..x...x",
    "x.x.xx.x",
    "xxxxxxxx",
    "...xx...",
    "..xxxx..",
  ],
  co: [
    "...xx...",
    "..xxxx..",
    "..x..x..",
    "..xxxx..",
    ".xxxxxx.",
    "xx.xx.xx",
    "x.x..x.x",
    "..x..x..",
  ],
  ppl: [
    "..xx....",
    ".xxxx...",
    ".xxxx.xx",
    "..xx..xx",
    ".xxxx...",
    "xxxxxx.x",
    "xxxxxx.x",
    "xxxxxx.x",
  ],
};
$$("[data-icon]").forEach(
  (e) => (e.innerHTML = svg(ICON[e.dataset.icon], 0.25, 0.12)),
);
$$("[data-mark]").forEach((e) => (e.innerHTML = svg(MARK, 0)));

Object.assign(ICON, {
  cup: [
    "xxxxxxxx",
    "x.xxxx.x",
    "x.xxxx.x",
    ".xxxxxx.",
    "..xxxx..",
    "...xx...",
    "...xx...",
    "..xxxx..",
  ],
  heart: [
    ".xx..xx.",
    "xxxxxxxx",
    "xxxxxxxx",
    "xxxxxxxx",
    ".xxxxxx.",
    "..xxxx..",
    "...xx...",
    "........",
  ],
  news: [
    "xxxxxxx.",
    "x.....x.",
    "x.xxx.xx",
    "x.....xx",
    "x.xxx.xx",
    "x.....xx",
    "x.xxx.xx",
    "xxxxxxxx",
  ],
  open: [
    "........",
    "xxxxxxxx",
    "........",
    "xxxxxxxx",
    "........",
    "xxxxxxxx",
    "........",
    "........",
  ],
  shut: [
    "x......x",
    ".x....x.",
    "..x..x..",
    "...xx...",
    "...xx...",
    "..x..x..",
    ".x....x.",
    "x......x",
  ],
});
const NAV = [
  ["Hackathons", "H"],
  ["Sponsors", "S"],
  ["Events", "E"],
  ["News", "N"],
  ["Demos", "D"],
  ["Team", "T"],
];
$$("[data-nav]").forEach(
  (e) =>
    (e.innerHTML = NAV.map(
      ([l, k]) =>
        `<a href="#">${l}${e.dataset.nav === "keys" ? `<kbd>${k}</kbd>` : ""}</a>`,
    ).join("")),
);
$$("[data-foot]").forEach(
  (e) =>
    (e.innerHTML =
      ["GitHub", "Luma", "LinkedIn", "X", "Big Tony", "Brand"]
        .map((l) => `<a href="#">${l}</a>`)
        .join("") + "<span>UM ©2026</span>"),
);
// [file, height] - heights balance the padding baked into each logo file
const LOGOS = [
  ["anthropic", 18],
  ["openai", 56],
  ["google", 64],
  ["meta", 64],
  ["nvidia", 26],
  ["amazon", 64],
  ["apple", 64],
  ["palantir-hd", 64],
  ["imperial", 18],
  ["ucl", 30],
];
$$("[data-logos]").forEach(
  (e) =>
    (e.innerHTML = LOGOS.map(
      ([n, h]) =>
        `<img src="logos/${n}.svg" alt="${n.replace("-hd", "")}" style="height:${h}px">`,
    ).join("")),
);

const EV = [
  {
    t: "Mozart AI Hackathon",
    d: "Mar 2026",
    c: "London",
    i: "london-mozart",
    s: "300+ signups, with OpenAI and ElevenLabs",
    n: "300+ signups",
    k: HORN[2],
  },
  {
    t: "Project ElevenLabs",
    d: "Dec 2025",
    c: "Warsaw",
    i: "warsaw-pixel",
    s: "A voice AI hackathon with 50+ builders",
    n: "50+ builders",
    k: HORN[1],
  },
  {
    t: "Junction",
    d: "Nov 2025",
    c: "Helsinki",
    i: "helsinki-pixel",
    s: "We flew out 25 hackers and two teams won",
    n: "2 teams won",
    k: "#FF6B5C",
  },
  {
    t: "Mafia in Manhattan",
    d: "Oct 2025",
    c: "New York",
    i: "nyc-pixel",
    s: "35 builders and $100K in prizes",
    n: "$100K prizes",
    k: HORN[0],
    dark: 1,
  },
  {
    t: "HackEurope",
    d: "2025",
    c: "Europe",
    i: "london-hackeurope",
    s: "We flew out 30+ builders to compete",
    n: "30+ builders",
    k: HORN[2],
  },
];
$("[data-cities]").innerHTML = EV.map(
  (e, i) =>
    `<button class="city" ${e.dark ? "data-dark" : ""} style="--c:${e.k}" aria-expanded="${i === 0}"><img src="img/${e.i}.jpg" alt=""><span class="tag">${e.c}</span><span class="card"><span class="bit m">${e.t}</span><span>${e.s}</span><span>${e.c === "Europe" ? "" : e.c + ", "}${e.d}</span></span></button>`,
).join("");
$$(".city").forEach(
  (b) =>
    (b.onclick = () =>
      $$(".city").forEach((x) => x.setAttribute("aria-expanded", x === b))),
);
$("[data-rows]").innerHTML = EV.map(
  (e, i) =>
    `<details name="ev" ${i ? "" : "open"}><summary><span class="mono">${e.d}</span><b>${e.t}</b><span class="mono">${e.n}</span></summary><div class="more"><img src="img/${e.i}.jpg" alt=""><p>${e.s}.</p></div></details>`,
).join("");

$$(".menu").forEach(
  (b) =>
    (b.onclick = () =>
      b.setAttribute(
        "aria-expanded",
        b.parentNode.classList.toggle("is-open"),
      )),
);

// Menu options for direction 3
const ITEMS = [
  ["Hackathons", "cup", "purple"],
  ["Events", "cal", "blue"],
  ["Demos", "demo", "red"],
  ["Team", "ppl", "mint"],
  ["News", "news", "grey"],
  ["Sponsors", "heart", "grey"],
];
const brand =
    '<a class="brand" href="#"><i>' +
    svg(MARK, 0) +
    '</i><img src="logos/wordmark.svg" alt="Unicorn Mafia"></a>',
  join = '<a class="pill" href="#">Apply to join</a>';
const tog = `<button class="tog" aria-expanded="false" aria-label="Menu"><i class="o">${svg(ICON.open, 0)}</i><i class="s">${svg(ICON.shut, 0)}</i></button>`;
$("[data-menus]").innerHTML =
  `<header class="mp">${brand}<nav>${ITEMS.map((i) => `<a href="#">${i[0]}</a>`).join("")}</nav>${join}${tog}</header>
<header class="mt">${brand}${join}${tog}<nav>${ITEMS.map((i) => `<a class="${i[2]}" href="#"><i>${svg(ICON[i[1]], 0.25, 0.12)}</i><span class="bit m">${i[0]}</span></a>`).join("")}</nav></header>
<header class="md">${brand}${join}</header>`;
$("[data-dock]").innerHTML = ITEMS.map(
  (i) =>
    `<a href="#"><i>${svg(ICON[i[1]], 0.25, 0.12)}</i><span>${i[0] === "Hackathons" ? "Hack<b>athon</b>s" : i[0]}</span></a>`,
).join("");
$$(".tog").forEach(
  (b) =>
    (b.onclick = () =>
      b.setAttribute(
        "aria-expanded",
        b.parentNode.classList.toggle("is-open"),
      )),
);

// Prompt
const log = $(".log"),
  CMD = {
    help: () =>
      `<div class="h"><span>join</span><span>apply to the community</span><span>hackathons</span><span>where we have been</span><span>whoami</span><span>what this is</span><span>companies</span><span>what members started</span><span>clear</span><span>empty the screen</span></div>`,
    hackathons: () =>
      `<div class="t">${EV.map((e) => `<span>${e.d}</span><span>${e.t}</span><span>${e.n}</span>`).join("")}</div>`,
    whoami: () =>
      `<div>1,000+ developers and founders in London.<br>500+ hackathon wins. 30+ companies.</div>`,
    companies: () =>
      `<div>Prism, NearHuman, T1V, 60x, Recurse ML, reltix, Remedy, Noggin, Stag Ai, Halkin, and 20+ more.</div>`,
    join: () =>
      `<div>Big Tony is our bouncer. He is an AI, and he is on WhatsApp.<br>Message him to apply.</div>`,
  };
function run(c) {
  c = c.trim().toLowerCase();
  if (!c) return;
  if (c === "clear") {
    log.innerHTML = "";
    return;
  }
  const a = document.createElement("div");
  a.className = "in";
  a.innerHTML = "<b>um</b> ";
  a.append(c);
  log.append(a);
  const o = document.createElement("div");
  if (Object.hasOwn(CMD, c)) o.innerHTML = CMD[c]();
  else {
    o.className = "err";
    o.textContent = `No command called “${c}”. Type help to see them all.`;
  }
  log.append(o);
  log.scrollTop = log.scrollHeight;
}
$(".ask").onsubmit = (e) => {
  e.preventDefault();
  run($("#cmd").value);
  $("#cmd").value = "";
};
$$("[data-c]").forEach((b) => (b.onclick = () => run(b.dataset.c)));
run("whoami");
run("hackathons");

// Commits
const cv = $(".graph canvas"),
  cx = cv.getContext("2d"),
  ROWS = 16;
let G = {},
  raf;
const rnd = (x, y) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};
const GREY = ["#F1F4F8", "#F1F4F8", "#F1F4F8", "#E3E8EF", "#D3DAE3"];
function cell(x, y) {
  const mx = x - G.ox,
    my = y - 3,
    m = MARK[my]?.[mx];
  if (m && m !== ".") return COL[m];
  // sparks leave the tip of the horn and thin out
  const dx = x - (G.ox + 9),
    up = 3 - y,
    far = Math.hypot(dx, up * 2);
  if (
    dx > 1 &&
    Math.abs(y - (3 + Math.sin(dx * 0.35) * 2 + dx * 0.12)) < 1.2 + dx * 0.13 &&
    rnd(x + 9, y + 3) < 0.62 - far * 0.018
  )
    return HORN[Math.floor(rnd(y, x) * 4)];
  // clear space around the mark
  if (mx >= -1 && mx <= 10 && my >= -1 && my <= 11) return GREY[0];
  return GREY[Math.floor(rnd(x, y) * 5)];
}
function draw(p = 1) {
  const d = devicePixelRatio || 1,
    w = cv.clientWidth,
    h = cv.clientHeight;
  if (!w) return;
  cv.width = w * d;
  cv.height = h * d;
  cx.scale(d, d);
  const n = Math.round(w / (h / ROWS)),
    s = w / n;
  G = { n, s, ox: n > 30 ? Math.floor(n * 0.36) - 5 : Math.floor(n / 2) - 6 };
  const g = s * 0.14,
    r = s * 0.26;
  for (let x = 0; x < n; x++)
    for (let y = 0; y < ROWS; y++) {
      const on = x / n < p * 1.25 - rnd(x, y) * 0.25;
      cx.fillStyle = on ? cell(x, y) : GREY[0];
      cx.beginPath();
      cx.roundRect(
        x * s + g / 2,
        y * (h / ROWS) + g / 2,
        s - g,
        h / ROWS - g,
        r,
      );
      cx.fill();
    }
}
function intro() {
  cancelAnimationFrame(raf);
  if (matchMedia("(prefers-reduced-motion:reduce)").matches || still)
    return draw();
  const t0 = performance.now();
  (function f(t) {
    const p = Math.min(1, Math.max(0, (t - t0) / 1100));
    draw(p);
    if (p < 1) raf = requestAnimationFrame(f);
  })(t0);
}

// Controls. Hash form: #3,round,phone
const h = location.hash.slice(1).split(","),
  st = {
    dir: h[0] || "3",
    font: h[1] || "round",
    size: h[2] || "desktop",
    menu: h[3] || "pill",
  },
  still = h[4] === "still";
function apply(k) {
  Object.assign(document.body.dataset, st);
  $$(".seg").forEach((s) =>
    $$("button", s).forEach((b) =>
      b.setAttribute("aria-pressed", b.dataset.v === st[s.dataset.set]),
    ),
  );
  history.replaceState(
    null,
    "",
    "#" + [st.dir, st.font, st.size, st.menu].join(","),
  );
  if (k === "dir") scrollTo(0, 0);
  if (st.dir === "3") k === "dir" ? intro() : draw();
}
$$(".seg").forEach(
  (s) =>
    (s.onclick = (e) => {
      const v = e.target.dataset.v;
      if (v) {
        st[s.dataset.set] = v;
        apply(s.dataset.set);
      }
    }),
);
$$(".page a").forEach((a) =>
  a.addEventListener("click", (e) => e.preventDefault()),
);
new ResizeObserver(() => {
  if (st.dir === "3") draw();
}).observe($(".graph"));
apply("dir");

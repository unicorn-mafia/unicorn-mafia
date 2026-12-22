"use client";

import { useRef, useState, useCallback, useEffect } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";
import PageHeader from "../_components/page/page-header";
import Segmented from "../_components/page/segmented";

// ── Tool / sponsor types (defined early so helpers can reference them) ──────

interface ToolOption {
  id: string;
  label: string;
  iconFile: string;
  canvasFile: string;
  mode: "dark" | "light" | "none";
  invert?: boolean;
  uiInvert?: boolean;
}

// ── Post text variants (dynamic, based on selected tools) ──────────────────

function getPostVariants(
  toolIds: string[],
  toolOptions: ToolOption[],
  platform: "x" | "linkedin",
): string[] {
  const names = toolIds
    .map((id) => toolOptions.find((t) => t.id === id)?.label ?? id)
    .join(", ");
  const tag = platform === "x" ? "@unicorn_mafia" : "@unicorn-mafia";
  return [
    `We're cooking. 🔥

${tag} — To The Americas Hackathon
120 builders. £50k+ prizes. London → SF.

Stack: ${names}`,

    `120 of Europe's best builders. One winner flies to SF. 🏆

I'm coming for it.

${tag} — To The Americas | £50k+

Stack: ${names}`,

    `The build has started. ⚔️

${tag} | To The Americas
London. £50k. SF finale.

Running on: ${names}`,
  ];
}

// ── Background palette config ───────────────────────────────────────────────

interface BgPalette {
  dark: string;
  light: string;
  accent: string;
  burstInner: string; // centre of star gradient
  burstMid: string; // mid star gradient
  burstOuter: string; // outer star gradient
  burstGlow: string; // shadow glow on star
}

const BG_PALETTES: BgPalette[] = [
  {
    dark: "#060e24",
    light: "#0d2a5a",
    accent: "#3198F1",
    burstInner: "#ffffff",
    burstMid: "#44ddff",
    burstOuter: "#0055cc",
    burstGlow: "#00aaff",
  }, // UM blue
  {
    dark: "#1a0035",
    light: "#360068",
    accent: "#B307EB",
    burstInner: "#ffffff",
    burstMid: "#ff66ff",
    burstOuter: "#8800bb",
    burstGlow: "#cc00ff",
  }, // UM purple
  {
    dark: "#001a0d",
    light: "#003828",
    accent: "#4EF9BD",
    burstInner: "#ffffff",
    burstMid: "#ccff44",
    burstOuter: "#00aa55",
    burstGlow: "#00ffaa",
  }, // UM green
  {
    dark: "#200008",
    light: "#480015",
    accent: "#EE1701",
    burstInner: "#ffee22",
    burstMid: "#ff8800",
    burstOuter: "#bb1100",
    burstGlow: "#ff5500",
  }, // UM red
];

// ── Hackathon stats types ───────────────────────────────────────────────────

type Stage = "Ideating" | "Building" | "Shipping" | "Shipped";
type Sleep = "Full" | "Low" | "Fumes";

const STAGE_PROGRESS: Record<Stage, number> = {
  Ideating: 0.2,
  Building: 0.55,
  Shipping: 0.8,
  Shipped: 1.0,
};

const SLEEP_FILL: Record<Sleep, number> = {
  Full: 1.0,
  Low: 0.45,
  Fumes: 0.12,
};

// Hackathon kicked off at 11:00 AM on April 25 2026
const HACKATHON_START = new Date(2026, 3, 25, 11, 0, 0, 0); // month is 0-indexed

function getElapsed(): { h: number; m: number } {
  const ms = Date.now() - HACKATHON_START.getTime();
  const totalMins = Math.max(0, Math.floor(ms / 60_000));
  return { h: Math.floor(totalMins / 60), m: totalMins % 60 };
}

// ── Tool / sponsor config ───────────────────────────────────────────────────

const TOOL_OPTIONS: ToolOption[] = [
  {
    id: "pydantic",
    label: "Pydantic",
    iconFile: "pydantic.png",
    canvasFile: "pydantic.png",
    mode: "none",
  },
  {
    id: "render",
    label: "Render",
    iconFile: "render.png",
    canvasFile: "render_icon.png",
    mode: "dark",
  },
  {
    id: "mubit",
    label: "Mubit",
    iconFile: "mubit.png",
    canvasFile: "mubit_icon.png",
    mode: "dark",
  },
  {
    id: "cognition",
    label: "Cognition",
    iconFile: "cognition.png",
    canvasFile: "cognition.png",
    mode: "dark",
  },
];

// ── Canvas compositing ──────────────────────────────────────────────────────

function loadImage(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const img = new window.Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load: ${src}`));
    img.src = src;
  });
}

async function compositeAsset(
  imageUrl: string,
  toolIds: string[],
  palette: BgPalette,
  stats: {
    sector: string;
    teamSize: number;
    stage: Stage;
    sleep: Sleep;
    hoursIn: number;
    minsIn: number;
  },
): Promise<string> {
  const sprite = await loadImage(imageUrl);
  const W = sprite.naturalWidth;
  const H = sprite.naturalHeight;

  const canvas = document.createElement("canvas");
  canvas.width = W;
  canvas.height = H;
  const ctx = canvas.getContext("2d")!;
  ctx.imageSmoothingEnabled = false;

  // 1. Pure black base
  ctx.fillStyle = "#000000";
  ctx.fillRect(0, 0, W, H);

  // 2. Radial speed lines — brand colour palette
  drawRadialLines(ctx, W, H, palette);

  // 3. Sprite — strip black bg so lines show through behind the character
  const spriteOff = document.createElement("canvas");
  spriteOff.width = W;
  spriteOff.height = H;
  const spriteCtx = spriteOff.getContext("2d")!;
  spriteCtx.imageSmoothingEnabled = false;
  spriteCtx.drawImage(sprite, 0, 0);
  removeSpriteBackground(spriteCtx, W, H);
  ctx.drawImage(spriteOff, 0, 0);

  // 4. Sponsor tool icons — game HUD panel in bottom-right
  await drawToolsPanel(ctx, W, H, toolIds, palette);

  // 5. Stats panel — game HUD top-left
  drawStatsPanel(ctx, W, H, palette, stats);

  // 6. Title label + UM watermark
  drawTitle(ctx, W);
  await drawLogo(ctx, W, H);

  return new Promise((resolve) =>
    canvas.toBlob((blob) => resolve(URL.createObjectURL(blob!)), "image/png"),
  );
}

// Removes background pixels and optionally inverts dark icons to white
// mode: "dark" strips near-black bg, "light" strips near-white bg, "none" = already transparent
// invert: flips pixel colours (for black icons on transparent bg that need to show on dark canvas)
function removeBackground(
  offCtx: CanvasRenderingContext2D,
  w: number,
  h: number,
  mode: "dark" | "light" | "none" = "dark",
  invert = false,
) {
  const imageData = offCtx.getImageData(0, 0, w, h);
  const d = imageData.data;
  for (let i = 0; i < d.length; i += 4) {
    const lum = (d[i] + d[i + 1] + d[i + 2]) / 3;
    if (mode === "dark" && lum < 60) d[i + 3] = 0;
    else if (mode === "light" && lum > 215) d[i + 3] = 0;
    else if (invert) {
      d[i] = 255 - d[i];
      d[i + 1] = 255 - d[i + 1];
      d[i + 2] = 255 - d[i + 2];
    }
  }
  offCtx.putImageData(imageData, 0, 0);
}

// Draws "TO THE AMERICAS HACKATHON" at top-right with a dark backing
function drawTitle(ctx: CanvasRenderingContext2D, W: number) {
  const margin = Math.round(W * 0.03);
  const fontSize = Math.round(W * 0.022);
  const lineHeight = Math.round(fontSize * 1.5);
  const padX = Math.round(fontSize * 0.6);
  const padY = Math.round(fontSize * 0.5);

  ctx.save();
  ctx.font = `${fontSize}px "PP Neue Bit", monospace`;

  const lines = ["TO THE AMERICAS", "HACKATHON"];
  const textW = Math.max(...lines.map((l) => ctx.measureText(l).width));
  const bgW = Math.round(textW + padX * 2);
  const bgH = Math.round(lineHeight * lines.length + padY * 2);
  const x = W - bgW - margin;
  const y = margin;

  // Dark panel
  ctx.fillStyle = "rgba(14, 12, 8, 0.88)";
  ctx.fillRect(x, y, bgW, bgH);

  // White text
  ctx.fillStyle = "#FFFFFF";
  ctx.textBaseline = "top";
  lines.forEach((line, i) => {
    ctx.fillText(line, x + padX, y + padY + i * lineHeight);
  });

  ctx.restore();
}

// Crisp alternating radial speed lines — drawn on black bg before the sprite
// Radial speed-line background — brand palette wedges radiating from centre
function drawRadialLines(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  palette: BgPalette,
) {
  const cx = W * 0.44;
  const cy = H * 0.46;
  const numRays = 20;
  const maxR = Math.hypot(W, H);

  ctx.save();
  for (let i = 0; i < numRays; i++) {
    const startAngle = (i / numRays) * Math.PI * 2;
    const endAngle = ((i + 0.5) / numRays) * Math.PI * 2;
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, maxR, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = i % 2 === 0 ? palette.light : palette.dark;
    ctx.fill();
  }
  ctx.restore();
}

// Remove the sprite background regardless of what colour Gemini chose.
// Samples the four corners to detect the actual bg colour, then removes
// any pixel within `THRESHOLD` colour-distance of that sampled colour.
function removeSpriteBackground(
  offCtx: CanvasRenderingContext2D,
  w: number,
  h: number,
) {
  const imageData = offCtx.getImageData(0, 0, w, h);
  const d = imageData.data;

  // Average the four corner pixels to get the background colour
  const corners = [
    [0, 0],
    [w - 1, 0],
    [0, h - 1],
    [w - 1, h - 1],
  ];
  let bgR = 0,
    bgG = 0,
    bgB = 0;
  for (const [cx, cy] of corners) {
    const idx = (cy * w + cx) * 4;
    bgR += d[idx] / 4;
    bgG += d[idx + 1] / 4;
    bgB += d[idx + 2] / 4;
  }

  // Remove pixels whose colour is close to the sampled background
  const THRESHOLD = 72; // colour-distance tolerance (0–441)
  for (let i = 0; i < d.length; i += 4) {
    const dr = d[i] - bgR;
    const dg = d[i + 1] - bgG;
    const db = d[i + 2] - bgB;
    if (Math.sqrt(dr * dr + dg * dg + db * db) < THRESHOLD) {
      d[i + 3] = 0;
    }
  }

  offCtx.putImageData(imageData, 0, 0);
}

// ── Stats panel — top-left game HUD ────────────────────────────────────────
function drawStatsPanel(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  palette: BgPalette,
  stats: {
    sector: string;
    teamSize: number;
    stage: Stage;
    sleep: Sleep;
    hoursIn: number;
    minsIn: number;
  },
) {
  const MARGIN = Math.round(W * 0.03);
  const FONT_SM = Math.round(W * 0.022);
  const FONT_XS = Math.round(W * 0.018);
  const LINE = Math.round(FONT_SM * 1.75);
  const PAD = Math.round(W * 0.025);
  const BAR_H = Math.round(W * 0.022);
  const BAR_W = Math.round(W * 0.22);

  // Number of rows: timer + sector + team + stage bar + sleep bar
  const ROWS = 5;
  const panelH = PAD * 2 + ROWS * LINE;
  const panelW = BAR_W + PAD * 2 + Math.round(W * 0.06); // label + bar

  ctx.save();

  // ── Dark backing panel ──────────────────────────────────────────────────
  ctx.fillStyle = "rgba(0,0,0,0.75)";
  ctx.fillRect(MARGIN, MARGIN, panelW, panelH);
  ctx.strokeStyle = palette.accent + "cc";
  ctx.lineWidth = Math.max(2, Math.round(W * 0.003));
  ctx.strokeRect(MARGIN, MARGIN, panelW, panelH);

  // ── Helper: label + value on one row ───────────────────────────────────
  const labelX = MARGIN + PAD;
  let rowY = MARGIN + PAD + FONT_SM;

  function drawLabel(label: string, value: string, color = "#ffffff") {
    ctx.font = `${FONT_XS}px "PP Neue Bit", monospace`;
    ctx.fillStyle = palette.accent;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(label, labelX, rowY);
    ctx.font = `${FONT_SM}px "PP Neue Bit", monospace`;
    ctx.fillStyle = color;
    const lw = ctx.measureText(label).width + Math.round(W * 0.01);
    ctx.fillText(value, labelX + lw, rowY);
    rowY += LINE;
  }

  // ── Helper: pixel-art bar ───────────────────────────────────────────────
  function drawBar(
    label: string,
    fill: number,
    fillColor: string,
    emptyColor = "#333",
  ) {
    const LABEL_W = Math.round(W * 0.075);
    const bx = labelX + LABEL_W;
    const by = rowY - FONT_SM + Math.round((FONT_SM - BAR_H) / 2) + 2;

    // Label
    ctx.font = `${FONT_XS}px "PP Neue Bit", monospace`;
    ctx.fillStyle = palette.accent;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(label, labelX, rowY);

    // Empty track
    ctx.fillStyle = emptyColor;
    ctx.fillRect(bx, by, BAR_W, BAR_H);

    // Filled portion — pixel art segments (8 blocks)
    const SEGS = 8;
    const SEG_W = Math.floor((BAR_W - SEGS + 1) / SEGS);
    const filled = Math.round(fill * SEGS);
    for (let s = 0; s < SEGS; s++) {
      const sx = bx + s * (SEG_W + 1);
      ctx.fillStyle = s < filled ? fillColor : emptyColor;
      ctx.fillRect(sx, by, SEG_W, BAR_H);
    }

    // Thin border
    ctx.strokeStyle = palette.accent + "66";
    ctx.lineWidth = 1;
    ctx.strokeRect(bx, by, BAR_W, BAR_H);

    rowY += LINE;
  }

  // (team row uses plain text — no silhouettes)

  // ── Row 1: Timer ───────────────────────────────────────────────────────
  const hStr = String(stats.hoursIn).padStart(2, "0");
  const mStr = String(stats.minsIn).padStart(2, "0");
  drawLabel("TIME", `${hStr}:${mStr}  IN`, palette.burstMid);

  // ── Row 2: Sector ──────────────────────────────────────────────────────
  const sectorDisplay = (stats.sector || "—").toUpperCase().slice(0, 16);
  drawLabel("SECTOR", sectorDisplay);

  // ── Row 3: Team size ───────────────────────────────────────────────────
  const teamLabel = ["SOLO", "DUO", "TRIO"][Math.min(stats.teamSize - 1, 2)];
  drawLabel("TEAM", teamLabel);

  // ── Row 4: Stage progress bar ──────────────────────────────────────────
  drawBar("STAGE", STAGE_PROGRESS[stats.stage], palette.accent, "#1a1a1a");

  // ── Row 5: Sleep bar (health-style — red when low) ─────────────────────
  const fill = SLEEP_FILL[stats.sleep];
  const sleepColor =
    fill > 0.6 ? "#4EF9BD" : fill > 0.3 ? "#ffcc00" : "#EE1701";
  drawBar("SLEEP", fill, sleepColor, "#1a1a1a");

  ctx.restore();
}

// Draws sponsor tool icons as a game HUD row in the bottom-right corner.
// Each icon sits in a pixel-art style slot with a dark panel backing.
async function drawToolsPanel(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
  toolIds: string[],
  palette: BgPalette,
): Promise<void> {
  if (toolIds.length === 0) return;
  const options = TOOL_OPTIONS.filter((t) => toolIds.includes(t.id));
  if (options.length === 0) return;

  const SLOT = Math.round(W * 0.1); // icon slot size (square)
  const GAP = Math.round(W * 0.015); // gap between slots
  const PAD = Math.round(W * 0.018); // inner padding inside each slot
  const MARGIN = Math.round(W * 0.03); // edge margin

  const n = options.length;
  const rowW = n * SLOT + (n - 1) * GAP;
  const startX = W - MARGIN - rowW;
  const startY = H - MARGIN - SLOT;

  // Load all logos first
  const logos = await Promise.all(
    options.map(async (opt) => {
      try {
        return await loadImage(`/sponsors/${opt.canvasFile}`);
      } catch {
        return null;
      }
    }),
  );

  // ── Dark backing panel behind all slots ─────────────────────────────────
  const panelPad = Math.round(GAP * 0.8);
  ctx.save();
  ctx.fillStyle = "rgba(0,0,0,0.72)";
  // Pixel-art sharp corners — no border radius
  ctx.fillRect(
    startX - panelPad,
    startY - panelPad,
    rowW + panelPad * 2,
    SLOT + panelPad * 2,
  );

  // Thin accent border around the panel
  ctx.strokeStyle = palette.accent + "cc";
  ctx.lineWidth = Math.max(2, Math.round(W * 0.003));
  ctx.strokeRect(
    startX - panelPad,
    startY - panelPad,
    rowW + panelPad * 2,
    SLOT + panelPad * 2,
  );
  ctx.restore();

  // ── Each slot ────────────────────────────────────────────────────────────
  for (let i = 0; i < n; i++) {
    const slotX = startX + i * (SLOT + GAP);
    const slotY = startY;
    const img = logos[i];
    const opt = options[i];

    // Slot inner fill (very subtle tint so individual icons are separated)
    ctx.save();
    ctx.fillStyle = palette.dark + "99";
    ctx.fillRect(slotX, slotY, SLOT, SLOT);

    // Slot inner border
    ctx.strokeStyle = palette.accent + "55";
    ctx.lineWidth = Math.max(1, Math.round(W * 0.002));
    ctx.strokeRect(slotX, slotY, SLOT, SLOT);
    ctx.restore();

    if (!img) continue;

    // Draw logo centred + fitted inside slot with padding
    const maxW = SLOT - PAD * 2;
    const maxH = SLOT - PAD * 2;
    const aspect = img.naturalWidth / img.naturalHeight;
    let drawW = maxW;
    let drawH = Math.round(drawW / aspect);
    if (drawH > maxH) {
      drawH = maxH;
      drawW = Math.round(drawH * aspect);
    }
    const drawX = slotX + Math.round((SLOT - drawW) / 2);
    const drawY = slotY + Math.round((SLOT - drawH) / 2);

    // Process logo: strip bg, make visible on dark bg
    const off = document.createElement("canvas");
    off.width = img.naturalWidth;
    off.height = img.naturalHeight;
    const oc = off.getContext("2d")!;
    oc.drawImage(img, 0, 0);
    removeBackground(
      oc,
      img.naturalWidth,
      img.naturalHeight,
      opt.mode,
      opt.invert ?? false,
    );

    ctx.save();
    ctx.imageSmoothingEnabled = true;
    ctx.shadowColor = palette.burstGlow;
    ctx.shadowBlur = Math.round(SLOT * 0.25);
    ctx.drawImage(off, drawX, drawY, drawW, drawH);
    ctx.restore();
  }
}

async function drawLogo(
  ctx: CanvasRenderingContext2D,
  W: number,
  H: number,
): Promise<void> {
  // Fetch SVG, swap black fills → white so logo is visible on dark canvas
  const svgText = await fetch("/um-logo.svg")
    .then((r) => r.text())
    .then((t) => t.replace(/fill="black"/g, 'fill="white"'));

  const blob = new Blob([svgText], { type: "image/svg+xml" });
  const url = URL.createObjectURL(blob);

  try {
    const img = await loadImage(url);
    const size = Math.round(W * 0.1); // 10% of canvas width
    const margin = Math.round(W * 0.03);
    ctx.imageSmoothingEnabled = false;
    ctx.drawImage(img, margin, H - size - margin, size, size);
  } finally {
    URL.revokeObjectURL(url);
  }
}

// ── Component ───────────────────────────────────────────────────────────────

const FOCUS =
  "focus-visible:outline-3 focus-visible:outline-offset-3 focus-visible:outline-black";

const TEAM_SIZES = [
  { value: "1", label: "Solo" },
  { value: "2", label: "Duo" },
  { value: "3", label: "Trio" },
] as const;

const STAGES = (["Ideating", "Building", "Shipping", "Shipped"] as const).map(
  (s) => ({ value: s, label: s }),
);

const SLEEP_LEVELS = [
  { value: "Full", label: "Full" },
  { value: "Low", label: "Low" },
  { value: "Fumes", label: "On fumes" },
] as const;

const PLATFORMS = [
  { value: "x", label: "X" },
  { value: "linkedin", label: "LinkedIn" },
] as const;

const VIBES = [
  { value: "0", label: "Hype" },
  { value: "1", label: "Punchy" },
  { value: "2", label: "Minimal" },
] as const;

function Step({
  number,
  title,
  hint,
  className,
  children,
}: {
  number: number;
  title: string;
  hint?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      className={cn("grid gap-6 rounded-tile bg-fog p-4 md:p-8", className)}
    >
      <div className="grid gap-4">
        <h2 className="bit-m">
          {number}. {title}
        </h2>
        {hint && <p className="text-[17px] leading-6">{hint}</p>}
      </div>
      {children}
    </section>
  );
}

function Field({
  label,
  children,
}: {
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="grid justify-items-start gap-2">
      <p className="text-[15px] font-semibold">{label}</p>
      {children}
    </div>
  );
}

/** Same bar the sprite's game HUD will show. */
function Meter({ value, color }: { value: number; color: string }) {
  return (
    <div className="h-2 w-full overflow-hidden rounded-full bg-white">
      <div
        className="h-full rounded-full transition-[width] duration-300"
        style={{ width: `${value * 100}%`, backgroundColor: color }}
      />
    </div>
  );
}

export default function SpriteGenPage() {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [uploadedFile, setUploadedFile] = useState<File | null>(null);
  const [previewSrc, setPreviewSrc] = useState<string | null>(null);
  const [selectedTools, setSelectedTools] = useState<string[]>([]);
  const [status, setStatus] = useState<string>("");
  const [resultUrl, setResultUrl] = useState<string | null>(null);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const [selectedVariant, setSelectedVariant] = useState(0);
  const [platform, setPlatform] = useState<"x" | "linkedin">("x");

  // ── Hackathon stats ──────────────────────────────────────────────────────
  const [sector, setSector] = useState("");
  const [teamSize, setTeamSize] = useState(1);
  const [stage, setStage] = useState<Stage>("Building");
  const [sleep, setSleep] = useState<Sleep>("Low");
  // Set after load: the server's clock would not match the visitor's
  const [elapsed, setElapsed] = useState<{ h: number; m: number } | null>(null);

  // Live-update the timer every minute
  useEffect(() => {
    setElapsed(getElapsed());
    const id = setInterval(() => setElapsed(getElapsed()), 60_000);
    return () => clearInterval(id);
  }, []);

  const handleFile = useCallback((file: File) => {
    setUploadedFile(file);
    setResultUrl(null);
    setDownloadUrl(null);
    setStatus("");
    const reader = new FileReader();
    reader.onload = (e) => setPreviewSrc(e.target?.result as string);
    reader.readAsDataURL(file);
  }, []);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files[0];
    if (file && ["image/png", "image/jpeg", "image/webp"].includes(file.type))
      handleFile(file);
  };

  const toggleTool = (id: string) => {
    setSelectedTools((prev) =>
      prev.includes(id)
        ? prev.filter((t) => t !== id)
        : prev.length >= 3
          ? prev // already at max — ignore
          : [...prev, id],
    );
  };

  const handleGenerate = async () => {
    if (!uploadedFile || selectedTools.length === 0) return;
    setLoading(true);
    setResultUrl(null);
    setDownloadUrl(null);
    setStatus("Generating your sprite… (~30s)");

    try {
      const snap = getElapsed(); // snapshot at generation time
      const formData = new FormData();
      formData.append("image", uploadedFile);
      formData.append("tools", JSON.stringify(selectedTools));
      formData.append("hoursIn", String(snap.h));
      formData.append("photoMode", "solo");

      const res = await fetch("/api/generate-sprite", {
        method: "POST",
        body: formData,
      });

      if (!res.ok) {
        const { error } = await res
          .json()
          .catch(() => ({ error: res.statusText }));
        throw new Error(error ?? "Generation failed");
      }

      setStatus("Compositing…");
      const blob = await res.blob();
      const imageUrl = URL.createObjectURL(blob);
      // Pick a random brand palette each generation
      const palette =
        BG_PALETTES[Math.floor(Math.random() * BG_PALETTES.length)];
      const finalUrl = await compositeAsset(imageUrl, selectedTools, palette, {
        sector,
        teamSize,
        stage,
        sleep,
        hoursIn: snap.h,
        minsIn: snap.m,
      });
      URL.revokeObjectURL(imageUrl);
      setResultUrl(finalUrl);
      setDownloadUrl(finalUrl);
      setStatus("");
    } catch (err) {
      setStatus(
        `Error: ${err instanceof Error ? err.message : "Unknown error"}`,
      );
    } finally {
      setLoading(false);
    }
  };

  const xVariants = getPostVariants(selectedTools, TOOL_OPTIONS, "x");
  const linkedInVariants = getPostVariants(
    selectedTools,
    TOOL_OPTIONS,
    "linkedin",
  );
  const postVariants = platform === "x" ? xVariants : linkedInVariants;
  const activePost = postVariants[selectedVariant] ?? postVariants[0];

  const handleCopy = async () => {
    await navigator.clipboard.writeText(activePost);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid gap-16 px-4 md:px-8">
      <PageHeader title="Hacker sprite generator">
        <p>Generate your cyberpunk sprite, then share it.</p>
      </PageHeader>

      <div className="grid items-start gap-2 md:gap-4 wide:grid-cols-2">
        <div className="grid min-w-0 gap-2 md:gap-4">
          <Step number={1} title="Upload your photo">
            {!previewSrc ? (
              <label
                className="grid cursor-pointer justify-items-center gap-2 rounded-control bg-white p-12 text-center hover:bg-fog-deep has-focus-visible:outline-3 has-focus-visible:outline-black"
                onDragOver={(e) => e.preventDefault()}
                onDrop={handleDrop}
              >
                <span className="text-[17px] font-semibold">
                  Choose a file or drop it here
                </span>
                <span className="text-[15px] text-soft">PNG, JPG or WEBP</span>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/png,image/jpeg,image/webp"
                  className="sr-only"
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    if (f) handleFile(f);
                  }}
                />
              </label>
            ) : (
              <div className="flex items-center gap-4">
                <Image
                  src={previewSrc}
                  alt="Your photo"
                  width={96}
                  height={96}
                  className="size-24 rounded-inner object-cover [image-rendering:pixelated]"
                />
                <button
                  type="button"
                  onClick={() => {
                    setPreviewSrc(null);
                    setUploadedFile(null);
                  }}
                  className={cn("pill pill-light", FOCUS)}
                >
                  Remove
                </button>
              </div>
            )}
          </Step>

          <Step
            number={2}
            title="Choose your tools"
            hint="What are you building with? Select 1 to 3 sponsors."
          >
            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {TOOL_OPTIONS.map(({ id, label, iconFile, uiInvert }) => {
                const isSelected = selectedTools.includes(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => toggleTool(id)}
                    className={cn(
                      "grid cursor-pointer justify-items-center gap-4 rounded-inner bg-white p-4 text-sm font-medium",
                      isSelected
                        ? "outline-3 -outline-offset-3 outline-horn-purple"
                        : "hover:bg-fog-deep",
                      FOCUS,
                    )}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={`/sponsors/${iconFile}`}
                      alt=""
                      className={cn(
                        "h-8 w-full mix-blend-multiply",
                        // Square files with wide margins: crop to the logo
                        id === "pydantic" || id === "render"
                          ? "object-cover"
                          : "object-contain",
                        uiInvert && "invert",
                      )}
                    />
                    {label}
                  </button>
                );
              })}
            </div>
            {selectedTools.length > 0 && (
              <p className="text-[17px] leading-6">
                Your move:{" "}
                <span className="font-semibold">
                  {selectedTools.length >= 3
                    ? "spinning roundhouse kick"
                    : selectedTools.length === 2
                      ? "double-fist slam"
                      : "devastating uppercut"}
                </span>
              </p>
            )}
          </Step>

          <Step
            number={3}
            title="Your stats"
            hint="Shows on your sprite as a game HUD."
          >
            <Field label="Time in, since 11:00 on 25 April">
              <p className="bit-l tabular-nums">
                {elapsed
                  ? `${String(elapsed.h).padStart(2, "0")}:${String(elapsed.m).padStart(2, "0")}`
                  : "00:00"}
              </p>
            </Field>
            <Field label="Sector">
              <input
                type="text"
                aria-label="Sector"
                placeholder="AI, Fintech, HealthTech"
                maxLength={20}
                value={sector}
                onChange={(e) => setSector(e.target.value)}
                className="h-12 w-full rounded-inner bg-white px-4 text-base placeholder:text-soft focus:outline-3 focus:outline-horn-blue"
              />
            </Field>
            <Field label="Team size">
              <Segmented
                onFog
                label="Team size"
                options={TEAM_SIZES}
                value={String(teamSize) as "1" | "2" | "3"}
                onChange={(v) => setTeamSize(Number(v))}
              />
            </Field>
            <Field label="Stage">
              <Segmented
                onFog
                label="Stage"
                options={STAGES}
                value={stage}
                onChange={setStage}
              />
              <Meter value={STAGE_PROGRESS[stage]} color="#4EF9BD" />
            </Field>
            <Field label="Sleep level">
              <Segmented
                onFog
                label="Sleep level"
                options={SLEEP_LEVELS}
                value={sleep}
                onChange={setSleep}
              />
              <Meter
                value={SLEEP_FILL[sleep]}
                color={
                  SLEEP_FILL[sleep] > 0.6
                    ? "#4EF9BD"
                    : SLEEP_FILL[sleep] > 0.3
                      ? "#ffcc00"
                      : "#EE1701"
                }
              />
            </Field>
          </Step>
        </div>

        <div className="grid min-w-0 gap-2 md:gap-4">
          <Step number={4} title="Generate sprite" className="bg-horn-blue">
            <div className="grid justify-items-start gap-4">
              <button
                type="button"
                onClick={handleGenerate}
                disabled={
                  !uploadedFile || selectedTools.length === 0 || loading
                }
                className={cn("pill", FOCUS)}
              >
                {loading ? "Generating…" : "Generate sprite"}
              </button>
              {!uploadedFile ? (
                <p>Upload a photo first.</p>
              ) : (
                selectedTools.length === 0 && (
                  <p>Select at least one tool in step 2.</p>
                )
              )}
              <p role="status" className="empty:hidden">
                {status}
              </p>
            </div>
            {resultUrl && (
              <div className="grid justify-items-start gap-4">
                <Image
                  src={resultUrl}
                  alt="Your sprite"
                  width={400}
                  height={400}
                  className="w-full rounded-control [image-rendering:pixelated]"
                  unoptimized
                />
                <a
                  href={downloadUrl ?? ""}
                  download="unicorn-mafia-sprite.png"
                  className={cn("pill pill-light", FOCUS)}
                >
                  Download sprite
                </a>
              </div>
            )}
          </Step>

          <Step
            number={5}
            title="Copy your post"
            hint="Pick a platform and vibe, then share."
          >
            <div className="flex flex-wrap gap-2">
              <Segmented
                onFog
                label="Platform"
                options={PLATFORMS}
                value={platform}
                onChange={setPlatform}
              />
              <Segmented
                onFog
                label="Vibe"
                options={VIBES}
                value={String(selectedVariant) as "0" | "1" | "2"}
                onChange={(v) => setSelectedVariant(Number(v))}
              />
            </div>
            <textarea
              readOnly
              aria-label="Post text"
              rows={10}
              value={activePost}
              className="w-full resize-none rounded-inner bg-white p-4 text-base leading-6 focus:outline-3 focus:outline-horn-blue"
            />
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className={cn("pill", FOCUS)}
              >
                {copied ? "Copied" : "Copy text"}
              </button>
              <a
                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(xVariants[selectedVariant] ?? xVariants[0])}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("pill pill-light", FOCUS)}
              >
                Share on X
              </a>
              <a
                href="https://www.linkedin.com/feed/"
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  navigator.clipboard.writeText(
                    linkedInVariants[selectedVariant] ?? linkedInVariants[0],
                  )
                }
                className={cn("pill pill-light", FOCUS)}
              >
                Share on LinkedIn
              </a>
            </div>
            <p className="text-[15px] leading-5 text-soft">
              Sharing on LinkedIn copies the text. Paste it into your post and
              attach your downloaded sprite.
            </p>
          </Step>
        </div>
      </div>
    </div>
  );
}

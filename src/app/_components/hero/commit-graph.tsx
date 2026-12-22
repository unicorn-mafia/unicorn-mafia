"use client";

import { useEffect, useRef } from "react";
import { HORN, MARK } from "../pixel/pixel-art";

const MARK_COLS = MARK[0].length;
const HORN_COLORS = Object.values(HORN);
// Weighted towards the lightest level, like a real contribution graph.
const GREYS = ["#F1F4F8", "#F1F4F8", "#F1F4F8", "#E3E8EF", "#D3DAE3"];
// The graph starts as the headline finishes, then the horn throws its sparks
const GRAPH_START = 600;
const GRAPH_MS = 1200;
const SPARKS_START = GRAPH_START + GRAPH_MS - 200;
const SPARKS_MS = 1100;
const INTRO_MS = SPARKS_START + SPARKS_MS;

/** Deterministic noise, so the pattern is the same on every visit. */
function noise(x: number, y: number) {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
}

function cellColor(
  x: number,
  y: number,
  markLeft: number,
  markTop: number,
  sparked: number,
) {
  const mx = x - markLeft;
  const my = y - markTop;

  const c = MARK[my]?.[mx];
  if (c && c !== ".") {
    return c in HORN ? HORN[c as keyof typeof HORN] : "#000";
  }

  // Sparks leave the tip of the horn, spreading and thinning as they go.
  const dx = mx - (MARK_COLS - 1);
  if (dx > 1 && dx < sparked) {
    const path = markTop + Math.sin(dx * 0.35) * 2 + dx * 0.12;
    const spread = 1.2 + dx * 0.13;
    const distance = Math.hypot(dx, (markTop - y) * 2);
    if (
      Math.abs(y - path) < spread &&
      noise(x + 9, y + 3) < 0.62 - distance * 0.018
    ) {
      return HORN_COLORS[Math.floor(noise(y, x) * HORN_COLORS.length)];
    }
  }

  // Clear space around the mark.
  if (mx >= -1 && mx <= MARK_COLS && my >= -1 && my <= MARK.length) {
    return GREYS[0];
  }
  return GREYS[Math.floor(noise(x, y) * GREYS.length)];
}

/** Draws the intro as it stands `elapsed` ms after it began. */
function draw(canvas: HTMLCanvasElement, elapsed: number) {
  const ctx = canvas.getContext("2d");
  const width = canvas.clientWidth;
  const height = canvas.clientHeight;
  if (!ctx || !width || !height) return;

  const dpr = window.devicePixelRatio || 1;
  canvas.width = width * dpr;
  canvas.height = height * dpr;
  ctx.scale(dpr, dpr);

  const target = width < 620 ? 26 : 29;
  const cols = Math.max(1, Math.round(width / target));
  const rows = Math.max(1, Math.round(height / target));
  const cellW = width / cols;
  const cellH = height / rows;
  const gap = cellW * 0.14;
  // Clear of the fade on the left, level with the headline
  const markLeft = Math.max(
    Math.ceil(cols * 0.28),
    Math.round((cols - MARK_COLS) / 2),
  );
  const markTop = Math.max(1, Math.round((rows - MARK.length) / 2) - 1);

  const progress = Math.max(0, elapsed - GRAPH_START) / GRAPH_MS;
  // How many columns past the horn the sparks have travelled
  const sparked = (Math.max(0, elapsed - SPARKS_START) / SPARKS_MS) * cols;

  for (let x = 0; x < cols; x++) {
    for (let y = 0; y < rows; y++) {
      if (x / cols >= progress * 1.25 - noise(x, y) * 0.25) continue;
      ctx.fillStyle = cellColor(x, y, markLeft, markTop, sparked);
      ctx.beginPath();
      ctx.roundRect(
        x * cellW + gap / 2,
        y * cellH + gap / 2,
        cellW - gap,
        cellH - gap,
        cellW * 0.1,
      );
      ctx.fill();
    }
  }
}

/** The unicorn mark drawn in a contribution graph, filling its parent. */
export default function CommitGraph() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let elapsed = still ? INTRO_MS : 0;
    let frame = 0;
    let start: number | undefined;

    const step = (now: number) => {
      start ??= now;
      elapsed = Math.min(INTRO_MS, now - start);
      draw(canvas, elapsed);
      if (elapsed < INTRO_MS) frame = requestAnimationFrame(step);
    };
    if (!still) frame = requestAnimationFrame(step);

    const observer = new ResizeObserver(() => draw(canvas, elapsed));
    observer.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden="true" className="block size-full" />;
}

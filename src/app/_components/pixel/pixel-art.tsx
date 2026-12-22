/** Pixel art is stored as rows of characters, one character per cell. */
export type Cells = readonly string[];

/** Logo horn colours, bottom to top. */
export const HORN = {
  p: "#B307EB",
  b: "#3198F1",
  m: "#4EF9BD",
  r: "#EE1701",
} as const;

/** The unicorn mark, cell for cell from public/brand/um-black.svg. */
export const MARK: Cells = [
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

export const ICONS = {
  calendar: [
    ".x....x.",
    "xxxxxxxx",
    "x......x",
    "x.x.x..x",
    "x......x",
    "x...xx.x",
    "x...xx.x",
    "xxxxxxxx",
  ],
  people: [
    "..xx....",
    ".xxxx...",
    ".xxxx.xx",
    "..xx..xx",
    ".xxxx...",
    "xxxxxx.x",
    "xxxxxx.x",
    "xxxxxx.x",
  ],
  screen: [
    "xxxxxxxx",
    "x......x",
    "x.x....x",
    "x..x...x",
    "x.x.xx.x",
    "xxxxxxxx",
    "...xx...",
    "..xxxx..",
  ],
  rocket: [
    "...xx...",
    "..xxxx..",
    "..x..x..",
    "..xxxx..",
    ".xxxxxx.",
    "xx.xx.xx",
    "x.x..x.x",
    "..x..x..",
  ],
  chat: [
    "xxxxxxxx",
    "x......x",
    "x.x..x.x",
    "x......x",
    "xxxxxxxx",
    ".xx.....",
    ".x......",
    "........",
  ],
  bag: [
    "..xxxx..",
    "..x..x..",
    "xxxxxxxx",
    "x......x",
    "x......x",
    "x......x",
    "x......x",
    "xxxxxxxx",
  ],
  check: [
    "........",
    ".......x",
    "......xx",
    "x....xx.",
    "xx..xx..",
    ".xxxx...",
    "..xx....",
    "........",
  ],
  pin: [
    "..xxxx..",
    ".xxxxxx.",
    "xxx..xxx",
    "xxx..xxx",
    ".xxxxxx.",
    "..xxxx..",
    "...xx...",
    "...xx...",
  ],
  heart: [
    "........",
    ".xx..xx.",
    "xxxxxxxx",
    "xxxxxxxx",
    "xxxxxxxx",
    ".xxxxxx.",
    "..xxxx..",
    "...xx...",
  ],
  menu: [
    "........",
    "xxxxxxxx",
    "........",
    "xxxxxxxx",
    "........",
    "xxxxxxxx",
    "........",
    "........",
  ],
  close: [
    "x......x",
    ".x....x.",
    "..x..x..",
    "...xx...",
    "...xx...",
    "..x..x..",
    ".x....x.",
    "x......x",
  ],
} satisfies Record<string, Cells>;

interface PixelArtProps {
  cells: Cells;
  className?: string;
  /** Separate the cells and round their corners. */
  beads?: boolean;
}

/** Decorative: always pair it with text or an aria-label on the parent. */
export default function PixelArt({ cells, className, beads }: PixelArtProps) {
  const gap = beads ? 0.12 : 0;
  // Solid cells overlap by a hair so no seams show between them.
  const size = beads ? 1 - gap : 1.02;
  return (
    <svg
      viewBox={`0 0 ${cells[0].length} ${cells.length}`}
      className={className}
      aria-hidden="true"
    >
      {cells.flatMap((row, y) =>
        [...row].map((c, x) =>
          c === "." ? null : (
            <rect
              key={`${x}-${y}`}
              data-c={c}
              x={x + gap / 2}
              y={y + gap / 2}
              width={size}
              height={size}
              rx={beads ? 0.25 : 0}
              fill={c in HORN ? HORN[c as keyof typeof HORN] : "currentColor"}
            />
          ),
        ),
      )}
    </svg>
  );
}

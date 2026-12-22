interface ArrowButtonProps {
  direction: "left" | "right";
  label: string;
  onClick: () => void;
}

/** Round step button for moving through weeks and months. */
export function ArrowButton({ direction, label, onClick }: ArrowButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className="flex size-12 cursor-pointer items-center justify-center rounded-control bg-fog hover:bg-fog-deep focus-visible:outline-3 focus-visible:outline-black"
    >
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="size-4"
        aria-hidden="true"
      >
        <path d={direction === "left" ? "M10 3 5 8l5 5" : "m6 3 5 5-5 5"} />
      </svg>
    </button>
  );
}

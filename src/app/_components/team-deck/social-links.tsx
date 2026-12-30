const ICON_PATHS = {
  LinkedIn:
    "M20.45 20.45h-3.56v-5.57c0-1.33-.02-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.06 2.06 0 1 1 0-4.13 2.06 2.06 0 0 1 0 4.13zM7.12 20.45H3.56V9h3.56v11.45z",
  X: "M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.66l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z",
};

interface SocialLinksProps {
  name: string;
  linkedinUrl?: string;
  xUrl?: string;
  color: string;
}

export function SocialLinks({
  name,
  linkedinUrl,
  xUrl,
  color,
}: SocialLinksProps) {
  const links = [
    { network: "LinkedIn" as const, url: linkedinUrl },
    { network: "X" as const, url: xUrl },
  ].filter((link) => link.url);

  if (links.length === 0) return null;

  return (
    <div className="absolute bottom-1 right-1 z-30 flex gap-1">
      {links.map(({ network, url }) => (
        <a
          key={network}
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${name} on ${network}`}
          // The whole card opens LinkedIn on click, so stop this click reaching it.
          onClick={(e) => e.stopPropagation()}
          className="flex h-5 w-5 sm:h-6 sm:w-6 items-center justify-center rounded-sm transition-transform hover:scale-110 focus-visible:outline focus-visible:outline-1"
          style={{
            color,
            background: "rgba(6,6,12,0.9)",
            border: `1px solid ${color}40`,
          }}
        >
          <svg
            viewBox="0 0 24 24"
            className="h-3 w-3"
            fill="currentColor"
            aria-hidden="true"
          >
            <path d={ICON_PATHS[network]} />
          </svg>
        </a>
      ))}
    </div>
  );
}

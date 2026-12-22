"use client";

import ContactForm from "@/components/contact-form";
import { SPONSORS } from "../../_data/sponsors";
import LogoTile, { TILE_GRID } from "../logo-tile/logo-tile";
import PageHeader from "../page/page-header";

interface SponsorsViewProps {
  title: string;
  intro: string;
  showLabels?: boolean;
}

/** Everything on /s and /sponsors. One client component, not several inside a
 * server page: that version failed to hydrate on a few loads in a hundred. */
export default function SponsorsView({
  title,
  intro,
  showLabels,
}: SponsorsViewProps) {
  return (
    <div className="wrap page">
      <PageHeader
        title={title}
        action={
          <ContactForm title="Become a sponsor">
            <button type="button" className="pill">
              Become a sponsor
            </button>
          </ContactForm>
        }
      >
        <p>{intro}</p>
      </PageHeader>
      <section aria-label="Current and past sponsors" className={TILE_GRID}>
        {SPONSORS.map((s) => (
          <LogoTile
            key={s.name}
            name={s.name}
            href={s.href}
            fallbackLogo={s.logo}
            note={showLabels ? s.label : undefined}
          />
        ))}
      </section>
    </div>
  );
}

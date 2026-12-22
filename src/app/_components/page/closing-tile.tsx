"use client";

import type { ReactNode } from "react";
import ContactForm from "@/components/contact-form";

interface ClosingTileProps {
  id?: string;
  title: string;
  children?: ReactNode;
}

/** Black tile that ends a page with a way to get in touch. */
export default function ClosingTile({ id, title, children }: ClosingTileProps) {
  return (
    <section
      id={id}
      className="flex scroll-mt-24 flex-col items-start justify-between gap-8 rounded-tile bg-ink p-6 text-white md:flex-row md:items-center md:p-12"
    >
      <div className="grid gap-6">
        <h2 className="bit-l max-w-[760px]">{title}</h2>
        {children && (
          <div className="grid max-w-[560px] gap-4 text-[17px] leading-6">
            {children}
          </div>
        )}
      </div>
      <ContactForm>
        <button type="button" className="pill pill-light">
          Get in touch
        </button>
      </ContactForm>
    </section>
  );
}

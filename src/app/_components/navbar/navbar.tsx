"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";
import { cn } from "@/lib/utils";
import { useKeyboardNav, menuItems } from "@/app/_hooks/useKeyboardNav";
import PixelArt, { ICONS, MARK } from "../pixel/pixel-art";
import styles from "./logo.module.css";

export default function Navbar() {
  const pathname = usePathname();
  // Remember where the menu was opened, so any navigation closes it.
  const [openedAt, setOpenedAt] = useState<string | null>(null);
  const open = openedAt === pathname;
  const toggleRef = useRef<HTMLButtonElement>(null);
  useKeyboardNav();

  const setOpen = (next: boolean) => {
    posthog.capture("mobile_menu_toggled", {
      action: next ? "opened" : "closed",
    });
    setOpenedAt(next ? pathname : null);
  };

  return (
    <header
      className="sticky top-0 z-40 px-4 py-4 pointer-events-none md:px-8"
      onKeyDown={(e) => {
        if (e.key === "Escape" && open) {
          setOpen(false);
          toggleRef.current?.focus();
        }
      }}
    >
      <div
        className={cn(
          "pointer-events-auto mx-auto flex w-full flex-wrap items-center gap-2 rounded-[32px] bg-fog p-2 wide:w-fit wide:flex-nowrap wide:gap-4 wide:pl-6",
        )}
      >
        <Link
          href="/"
          aria-label="Unicorn Mafia home"
          className={cn(
            styles.logo,
            "mr-auto ml-2 flex items-center gap-2 wide:mr-4 wide:ml-0",
          )}
        >
          <PixelArt cells={MARK} className="h-8 w-auto" />
          <Image
            src="/brand/wm-black.svg"
            alt=""
            width={136}
            height={18}
            priority
            unoptimized
            className="h-3.5 w-auto wide:h-[18px]"
          />
        </Link>

        <nav
          id="site-menu"
          aria-label="Main"
          className={cn(
            "order-last w-full grid-cols-2 gap-2 wide:order-none wide:flex wide:w-auto wide:gap-0",
            open ? "grid" : "hidden",
          )}
        >
          {menuItems.map((item) => (
            <Link
              key={item.shortcut}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              aria-keyshortcuts={item.shortcut}
              className="rounded-full bg-white px-4 py-4 text-base font-medium leading-6 hover:bg-fog-deep aria-[current=page]:bg-black aria-[current=page]:text-white wide:bg-transparent wide:py-3 wide:hover:bg-white wide:aria-[current=page]:bg-white wide:aria-[current=page]:text-black"
              onClick={() => {
                setOpenedAt(null);
                posthog.capture("nav_link_clicked", {
                  label: item.label,
                  href: item.href,
                });
              }}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <Link
          href="/bt"
          className="pill rounded-full max-wide:px-3 max-wide:py-2 max-wide:text-[15px]"
          onClick={() =>
            posthog.capture("nav_link_clicked", {
              label: "Apply to join",
              href: "/bt",
            })
          }
        >
          Apply to join
        </Link>

        <button
          ref={toggleRef}
          type="button"
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="site-menu"
          onClick={() => setOpen(!open)}
          className="size-10 cursor-pointer rounded-full bg-white p-2.5 hover:bg-fog-deep wide:hidden"
        >
          <PixelArt cells={open ? ICONS.close : ICONS.menu} />
        </button>
      </div>
    </header>
  );
}

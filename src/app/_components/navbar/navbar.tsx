"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import posthog from "posthog-js";
import { cn } from "@/lib/utils";
import { useKeyboardNav, menuItems } from "@/app/_hooks/useKeyboardNav";
import PixelArt, { MARK } from "../pixel/pixel-art";
import styles from "./logo.module.css";

export default function Navbar() {
  const pathname = usePathname();
  useKeyboardNav();

  return (
    <header className="wrap flex h-20 items-center justify-between gap-4 tab:h-24">
      <Link
        href="/"
        aria-label="Unicorn Mafia home"
        className={cn(styles.logo, "flex items-center gap-2 tab:gap-3")}
      >
        <PixelArt cells={MARK} className="h-7 w-auto" />
        <Image
          src="/brand/wm-black.svg"
          alt=""
          width={136}
          height={18}
          priority
          unoptimized
          className="h-3.5 w-auto min-[381px]:h-[18px]"
        />
      </Link>

      <nav
        aria-label="Main"
        className="flex gap-3.5 text-[15px] font-medium min-[381px]:gap-5 min-[381px]:text-base tab:gap-9 tab:text-[17px]"
      >
        {menuItems.map((item) => (
          <Link
            key={item.shortcut}
            href={item.href}
            aria-current={pathname === item.href ? "page" : undefined}
            aria-keyshortcuts={item.shortcut}
            className="py-2.5 text-soft hover:text-black aria-[current=page]:text-black"
            onClick={() =>
              posthog.capture("nav_link_clicked", {
                label: item.label,
                href: item.href,
              })
            }
          >
            {item.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}

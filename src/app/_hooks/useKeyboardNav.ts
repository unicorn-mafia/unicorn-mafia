"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { isHidden } from "../_lib/hidden-pages";

export interface MenuItem {
  label: string;
  href: string;
  shortcut: string;
}

const allItems: MenuItem[] = [
  { label: "Hackathons", href: "/h", shortcut: "H" },
  { label: "Sponsors", href: "/s", shortcut: "S" },
  { label: "Events", href: "/e", shortcut: "E" },
  { label: "News", href: "/n", shortcut: "N" },
  { label: "Demos", href: "/d", shortcut: "D" },
  { label: "Team", href: "/t", shortcut: "T" },
];

export const menuItems = allItems.filter((item) => !isHidden(item.href));

/** Routes reachable via keyboard shortcut but not rendered in the navbar. */
const keyboardOnlyShortcuts: Record<string, string> = {
  L: "/l",
};

export function useKeyboardNav() {
  const router = useRouter();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd+K or Ctrl+K opens Big Tony from anywhere, even while typing. The
      // terminal popup (_components/terminal) used this and is off for now; it
      // has its own Cmd+K handler, so drop this one if it comes back.
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        router.push("/bt");
        return;
      }

      // Ignore if typing in input, textarea, or contenteditable
      const target = e.target as HTMLElement;
      if (
        target instanceof HTMLInputElement ||
        target instanceof HTMLTextAreaElement ||
        target.isContentEditable
      ) {
        return;
      }

      // Ignore if any modifier keys are pressed
      if (e.metaKey || e.ctrlKey || e.altKey) {
        return;
      }

      const key = e.key.toUpperCase();

      // B to go back (but not on home page - would leave the site)
      if (key === "B" && window.location.pathname !== "/") {
        e.preventDefault();
        router.back();
        return;
      }

      const item = menuItems.find((m) => m.shortcut === key);

      if (item) {
        e.preventDefault();
        // Handle hash links for same-page scrolling
        if (item.href.startsWith("/#")) {
          const hash = item.href.slice(1); // Remove leading /
          const element = document.querySelector(hash);
          if (element) {
            element.scrollIntoView({ behavior: "smooth" });
          }
          window.history.pushState(null, "", item.href);
        } else {
          router.push(item.href);
        }
        return;
      }

      const shortcutHref = keyboardOnlyShortcuts[key];
      if (shortcutHref) {
        e.preventDefault();
        router.push(shortcutHref);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [router]);
}

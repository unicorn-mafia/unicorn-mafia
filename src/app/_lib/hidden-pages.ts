/**
 * Pages hidden for now. They redirect to the home page and drop out of the
 * menu, keyboard shortcuts, home tiles, terminal and sitemap.
 * Remove a path to bring its page back, and list it in public/llms.txt again.
 */
export const HIDDEN_PAGES = ["/e", "/n", "/d", "/t"];

/** True for a hidden page and anything below it, such as /d/1. */
export function isHidden(href: string) {
  return HIDDEN_PAGES.some(
    (page) => href === page || href.startsWith(`${page}/`),
  );
}

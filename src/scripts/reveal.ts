/**
 * Shared scroll reveal for every V2 section.
 *
 * Elements marked with `data-v2-reveal` (and the `v2-reveal` class) start
 * hidden in CSS and get `is-visible` once their top enters the viewport. The
 * delay is per element through `--reveal-delay`.
 *
 * Lives in one module so Projects, About and Contact animate exactly like the
 * Experience and study sections instead of each keeping its own observer.
 */

/** Trigger before the element reaches the bottom edge, as a viewport inset. */
const REVEAL_MARGIN = "0px 0px -12% 0px";

export function initV2Reveal(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-v2-reveal]"));
  if (items.length === 0) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

  const showAll = (): void => {
    for (const item of items) {
      item.classList.add("is-visible");
    }
  };

  if (reduceMotion.matches) {
    showAll();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0, rootMargin: REVEAL_MARGIN },
  );

  for (const item of items) {
    observer.observe(item);
  }

  reduceMotion.addEventListener("change", (event) => {
    if (!event.matches) return;
    observer.disconnect();
    showAll();
  });
}

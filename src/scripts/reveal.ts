/**
 * Shared scroll reveal for every section.
 *
 * Elements marked with `data-reveal` (and the `reveal` class) start
 * hidden in CSS and get `is-visible` once their top enters the viewport. The
 * delay is per element through `--reveal-delay`.
 *
 * Lives in one module so Projects, About and Contact animate exactly like the
 * Experience section instead of each keeping its own observer.
 */

/** Trigger before the element reaches the bottom edge, as a viewport inset. */
const REVEAL_MARGIN = "0px 0px -12% 0px";

export function initReveal(): void {
  const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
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

/**
 * V2 experience section:
 * - "unrounding" of the dark section's top corners as the hero is covered
 *
 * Scroll reveals for the timeline rows are handled by the shared
 * `@/scripts/v2/reveal` module.
 */

const MAX_EDGE_RADIUS = 48;

function initEdgeRadius(): void {
  const section = document.querySelector<HTMLElement>("#experience");
  const hero = document.querySelector<HTMLElement>("[data-v2-hero]");
  if (section === null || hero === null) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let ticking = false;

  const update = (): void => {
    ticking = false;

    if (reduceMotion.matches) {
      section.style.setProperty("--v2-lab-radius", "0px");
      return;
    }

    const distance = Math.max(1, hero.offsetHeight * 0.75);
    const progress = Math.min(1, Math.max(0, window.scrollY / distance));
    const radius = MAX_EDGE_RADIUS * (1 - progress);
    section.style.setProperty("--v2-lab-radius", `${radius.toFixed(1)}px`);
  };

  const requestUpdate = (): void => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(update);
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });
  reduceMotion.addEventListener("change", requestUpdate);

  update();
}

export function initV2Experience(): void {
  initEdgeRadius();
}

/**
 * Hero: mesh-wave field anchored to the 12-column art zone.
 *
 * The hero stays sticky, so this script only owns the intro
 * assembly and keeps the mesh aligned with the art zone on resize.
 */

import { mountHeroParticles, type HeroParticleField } from "@/scripts/hero-particles";

const INTRO_MS = 4800;

const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));

/** Sine in-out settle for the intro. */
const easeInOutSine = (value: number): number => {
  const t = clamp(value, 0, 1);
  return 0.5 - Math.cos(Math.PI * t) / 2;
};

export function initHero(): void {
  const hero = document.querySelector<HTMLElement>("[data-hero]");
  const canvas = document.querySelector<HTMLCanvasElement>("[data-particles]");
  const zone = document.querySelector<HTMLElement>("[data-zone]");
  if (!hero || !canvas || !zone) return;

  // El script del componente puede re-ejecutarse (HMR en dev): un segundo
  // init duplicaría observers y rAF loops sobre el mismo canvas.
  if (hero.dataset.heroInit === "1") return;
  hero.dataset.heroInit = "1";

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  /* Sin las 4 filas superiores: la malla nace más abajo, misma densidad. */
  const field: HeroParticleField | null = mountHeroParticles(canvas, { topCutRows: 4 });

  const syncView = (): void => {
    if (!field) return;
    const zoneRect = zone.getBoundingClientRect();
    const heroRect = hero.getBoundingClientRect();
    if (zoneRect.width < 2) return;
    field.setView(
      zoneRect.left + zoneRect.width / 2 - heroRect.left,
      zoneRect.top + zoneRect.height / 2 - heroRect.top,
      zoneRect.width,
    );
  };

  syncView();

  if (field) {
    const heroRect = hero.getBoundingClientRect();
    field.setSpread(1.25 * Math.hypot(heroRect.width, heroRect.height));
    field.setDisperse(reduceMotion.matches ? 0 : 1);
    field.play();
  }

  if (!reduceMotion.matches) {
    // El hero es sticky (top: 0): su rect es estable durante la intro salvo
    // resize (el observer resincroniza). Solo la zona se mide por frame.
    const heroRect = hero.getBoundingClientRect();
    const start = performance.now();
    const intro = (now: number): void => {
      const progress = clamp((now - start) / INTRO_MS, 0, 1);
      field?.setDisperse(1 - easeInOutSine(progress));
      if (field) {
        const zoneRect = zone.getBoundingClientRect();
        if (zoneRect.width >= 2) {
          field.setView(
            zoneRect.left + zoneRect.width / 2 - heroRect.left,
            zoneRect.top + zoneRect.height / 2 - heroRect.top,
            zoneRect.width,
          );
        }
      }
      if (progress < 1) {
        requestAnimationFrame(intro);
      } else {
        field?.setDisperse(0);
      }
    };
    requestAnimationFrame(intro);
  }

  // hero + zone suelen cambiar en el mismo frame: un solo sync por frame.
  let syncFrame = 0;
  const requestSync = (): void => {
    if (syncFrame !== 0) return;
    syncFrame = requestAnimationFrame(() => {
      syncFrame = 0;
      syncView();
    });
  };

  const resizeObserver = new ResizeObserver(requestSync);
  resizeObserver.observe(hero);
  resizeObserver.observe(zone);

  reduceMotion.addEventListener("change", (event) => {
    if (event.matches) {
      field?.setDisperse(0);
      field?.pause();
    } else {
      field?.play();
    }
    syncView();
  });
}

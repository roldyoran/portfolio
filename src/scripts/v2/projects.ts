/**
 * V2 projects — sticky scroll showcase.
 *
 * On desktop the left index pins in the middle of the viewport while the scroll
 * position selects the project shown on the right. Every panel shares one grid
 * cell, so the stage keeps a stable height and switching projects is a soft
 * crossfade instead of a jump. Clicking an index scrolls (smoothly, unless the
 * user asked for reduced motion) to that project's scroll segment.
 *
 * Below the desktop breakpoint there is no scroll track: the panels stack in
 * normal flow, reveal as they enter the viewport, and an index click jumps to
 * the matching block.
 *
 * Project keys come from `data-project-trigger` / `data-project-panel`
 * attributes, so every value is validated at the boundary before use.
 */

/** Every selector lives here so a typo fails at compile time, not at runtime. */
const SELECTORS = {
  root: "[data-v2-projects]",
  track: "[data-project-track]",
  stage: "[data-project-stage]",
  trigger: "[data-project-trigger]",
  panel: "[data-project-panel]",
  counter: "[data-project-counter]",
  progress: "[data-project-progress]",
} as const satisfies Record<string, `[data-${string}]`>;

const DESKTOP_QUERY = "(min-width: 1024px)";
const FALLBACK_STICKY_TOP = 0;

/** Keeps a click's target highlighted while the smooth scroll is in flight. */
const JUMP_LOCK_MS = 900;

type NonEmpty<T> = readonly [T, ...T[]];

type ProjectDataProperty = "projectTrigger" | "projectPanel";

interface ProjectKeyLookup {
  readonly element: HTMLElement;
  readonly property: ProjectDataProperty;
}

interface Showcase {
  readonly track: HTMLElement;
  readonly stage: HTMLElement;
  readonly triggers: NonEmpty<HTMLButtonElement>;
  readonly panels: NonEmpty<HTMLElement>;
  readonly counter: HTMLElement | null;
  readonly progress: HTMLElement | null;
  readonly desktop: MediaQueryList;
  readonly reduceMotion: MediaQueryList;
}

interface ScrollSpan {
  readonly start: number;
  readonly travel: number;
}

function isNonEmpty<T>(items: readonly T[]): items is NonEmpty<T> {
  return items.length > 0;
}

/**
 * `projectTrigger` / `projectPanel` are the camelCase forms of the data
 * attributes; the value is narrowed here and never trusted raw downstream.
 */
function readProjectKey({
  element,
  property,
}: ProjectKeyLookup): string | null {
  const value = element.dataset[property];
  return value === undefined || value === "" ? null : value;
}

function readShowcase(root: HTMLElement): Showcase | null {
  const track = root.querySelector<HTMLElement>(SELECTORS.track);
  const stage = root.querySelector<HTMLElement>(SELECTORS.stage);
  if (track === null || stage === null) return null;

  const triggers: readonly HTMLButtonElement[] = Array.from(
    root.querySelectorAll<HTMLButtonElement>(SELECTORS.trigger),
  );
  const panels: readonly HTMLElement[] = Array.from(
    root.querySelectorAll<HTMLElement>(SELECTORS.panel),
  );
  if (!isNonEmpty(triggers) || !isNonEmpty(panels)) return null;

  return {
    track,
    stage,
    triggers,
    panels,
    counter: root.querySelector<HTMLElement>(SELECTORS.counter),
    progress: root.querySelector<HTMLElement>(SELECTORS.progress),
    desktop: window.matchMedia(DESKTOP_QUERY),
    reduceMotion: window.matchMedia("(prefers-reduced-motion: reduce)"),
  };
}

/** Positional on purpose: this runs on the per-frame scroll path. */
function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

/** Reads the stage's sticky offset from CSS (`top: 0`) with a safe fallback. */
function stickyTop(stage: HTMLElement): number {
  const parsed = Number.parseFloat(window.getComputedStyle(stage).top);
  return Number.isFinite(parsed) ? parsed : FALLBACK_STICKY_TOP;
}

/**
 * Scroll distance that drives the showcase: it starts when the stage pins and
 * ends when the track bottom reaches the stage bottom.
 */
function scrollSpan(showcase: Showcase): ScrollSpan {
  const trackTop =
    showcase.track.getBoundingClientRect().top + window.scrollY;
  const travel = Math.max(
    1,
    showcase.track.offsetHeight - showcase.stage.offsetHeight,
  );
  return { start: trackTop - stickyTop(showcase.stage), travel };
}

function setActive(showcase: Showcase, index: number): void {
  const active = clamp(index, 0, showcase.panels.length - 1);

  showcase.panels.forEach((panel, position) => {
    if (position === active) {
      panel.dataset.active = "true";
    } else {
      delete panel.dataset.active;
    }
  });

  showcase.triggers.forEach((trigger, position) => {
    if (position === active) {
      trigger.setAttribute("aria-current", "true");
    } else {
      trigger.removeAttribute("aria-current");
    }
  });

  if (showcase.counter !== null) {
    showcase.counter.textContent = String(active + 1).padStart(2, "0");
  }
}

function setProgress(showcase: Showcase, progress: number): void {
  if (showcase.progress === null) return;
  showcase.progress.style.transform = `scaleX(${clamp(progress, 0, 1).toFixed(4)})`;
}

/** Mobile: the panel closest to the viewport centre is the current one. */
function nearestPanel(showcase: Showcase): number {
  const viewportCenter = window.innerHeight / 2;
  let nearest = 0;
  let smallest = Number.POSITIVE_INFINITY;

  showcase.panels.forEach((panel, position) => {
    const rect = panel.getBoundingClientRect();
    const distance = Math.abs(rect.top + rect.height / 2 - viewportCenter);
    if (distance >= smallest) return;
    smallest = distance;
    nearest = position;
  });

  return nearest;
}

function revealPanels(showcase: Showcase): void {
  for (const panel of showcase.panels) panel.dataset.visible = "true";
}

/** Mobile entrance: soft reveal once, as each panel reaches the viewport. */
function observeReveals(showcase: Showcase): IntersectionObserver {
  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        if (!(entry.target instanceof HTMLElement)) continue;
        entry.target.dataset.visible = "true";
        observer.unobserve(entry.target);
      }
    },
    { threshold: 0, rootMargin: "0px 0px -10% 0px" },
  );

  for (const panel of showcase.panels) observer.observe(panel);

  return observer;
}

export function initV2Projects(): void {
  const root = document.querySelector<HTMLElement>(SELECTORS.root);
  if (root === null) return;

  /* The script may run twice under HMR; a second bind would duplicate listeners. */
  if (root.dataset.v2ProjectsInit === "1") return;
  root.dataset.v2ProjectsInit = "1";

  const showcase = readShowcase(root);
  if (showcase === null) return;

  let activeIndex = -1;
  let frame = 0;
  let lockUntil = 0;

  const applyActive = (index: number): void => {
    const next = clamp(index, 0, showcase.panels.length - 1);
    if (next === activeIndex) return;
    activeIndex = next;
    setActive(showcase, next);
  };

  const sync = (): void => {
    frame = 0;

    if (showcase.desktop.matches) {
      const { start, travel } = scrollSpan(showcase);
      const progress = (window.scrollY - start) / travel;
      setProgress(showcase, progress);
      if (performance.now() < lockUntil) return;
      applyActive(Math.floor(progress * showcase.panels.length));
      return;
    }

    const index = nearestPanel(showcase);
    applyActive(index);
    setProgress(showcase, (index + 1) / showcase.panels.length);
  };

  const requestSync = (): void => {
    if (frame !== 0) return;
    frame = window.requestAnimationFrame(sync);
  };

  const jumpTo = (index: number): void => {
    const target = clamp(index, 0, showcase.panels.length - 1);
    /* `auto` would still honour the global `scroll-behavior: smooth`, so
       reduced motion asks for an instant jump explicitly. */
    const behavior: ScrollBehavior = showcase.reduceMotion.matches
      ? "instant"
      : "smooth";

    if (showcase.desktop.matches) {
      const { start, travel } = scrollSpan(showcase);
      const segment = travel / showcase.panels.length;
      lockUntil = performance.now() + JUMP_LOCK_MS;
      applyActive(target);
      window.scrollTo({
        top: Math.max(0, start + segment * (target + 0.5)),
        behavior,
      });
      window.setTimeout(requestSync, JUMP_LOCK_MS);
      return;
    }

    applyActive(target);
    showcase.panels[target].scrollIntoView({ behavior, block: "start" });
  };

  const panelPosition = new Map<string, number>();
  showcase.panels.forEach((panel, position) => {
    const key = readProjectKey({ element: panel, property: "projectPanel" });
    if (key !== null) panelPosition.set(key, position);
  });

  for (const trigger of showcase.triggers) {
    trigger.addEventListener("click", () => {
      const key = readProjectKey({
        element: trigger,
        property: "projectTrigger",
      });
      if (key === null) return;
      const position = panelPosition.get(key);
      if (position === undefined) return;
      jumpTo(position);
    });
  }

  const revealObserver = observeReveals(showcase);

  if (showcase.reduceMotion.matches) {
    revealObserver.disconnect();
    revealPanels(showcase);
  }

  showcase.reduceMotion.addEventListener("change", (event) => {
    if (!event.matches) return;
    revealObserver.disconnect();
    revealPanels(showcase);
  });

  showcase.desktop.addEventListener("change", () => {
    activeIndex = -1;
    lockUntil = 0;
    requestSync();
  });

  window.addEventListener("scroll", requestSync, { passive: true });
  window.addEventListener("resize", requestSync, { passive: true });
  window.addEventListener("load", requestSync, { once: true });

  requestSync();
}

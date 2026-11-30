/**
 * AI drift field for the skills page.
 *
 * Repulsion model adapted from the floating-badges reference: the whole AI
 * card is the stage, so the chips float across its free surface below the
 * title. Each chip rests near a scattered home with a gentle sway, flees
 * the pointer inside a 120px radius, and springs back when it leaves. The
 * title row is an exclusion zone homes never enter and chips cannot cross.
 * Semi-implicit Euler
 * integration in px/s with dt clamping, positional separation plus velocity
 * exchange on chip-to-chip hits, wall bounces, one layout read per frame,
 * paused offscreen or when the tab hides, static under reduced motion. The
 * CSS drift stays as the no-JS fallback.
 */

interface DriftChip {
  readonly element: HTMLElement;
  /** Home position as a fraction of the stage size, so resizes adapt for free. */
  homeX: number;
  homeY: number;
  /** Random phase for the idle sway. */
  readonly seed: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  halfW: number;
  halfH: number;
}

/** Spring pull toward the swaying home, per second^2. */
const SPRING = 30;
/** Velocity damping rate, per second. */
const DAMPING = 8;
/** Pointer repulsion radius, in px. */
const REPEL_RADIUS = 120;
/** Strongest repulsion, in px/s^2. */
const REPEL_FORCE = 3200;
/** Idle sway amplitude around home, in px. */
const SWAY = 6;
/** Top speed, in px/s. */
const MAX_SPEED = 900;
/** Breathing room kept between two chips, in px. */
const CHIP_GAP = 6;
/** Restitution of chip-to-chip bounces. */
const RESTITUTION = 0.9;
/** Restitution off the stage walls. */
const WALL_BOUNCE = 0.7;
/** Narrow stages use fewer home columns so chips keep breathing room. */
const NARROW_STAGE = 420;
const WIDE_COLS = 3;
const NARROW_COLS = 2;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function randomRange(min: number, max: number): number {
  return min + Math.random() * (max - min);
}

function columnsFor(stageWidth: number): number {
  return stageWidth < NARROW_STAGE ? NARROW_COLS : WIDE_COLS;
}

/** Scatters one home per chip over the stage, in source order. */
function assignHomes(chips: DriftChip[], cols: number): void {
  const rows = Math.max(1, Math.ceil(chips.length / cols));
  chips.forEach((chip, index) => {
    const col = index % cols;
    const row = Math.floor(index / cols);
    chip.homeX = (col + 0.5) / cols + randomRange(-0.05, 0.05);
    chip.homeY = (row + 0.5) / rows + randomRange(-0.05, 0.05);
  });
}

export function initSkillsAi(): void {
  const root = document.querySelector<HTMLElement>("[data-ai-drift]");
  if (root === null || root.dataset.aiDriftInit === "1") return;
  if (prefersReducedMotion()) return;

  const stageCandidate = root.closest("[data-ai-card]");
  const stage: HTMLElement =
    stageCandidate instanceof HTMLElement ? stageCandidate : root;

  const elements = Array.from(
    root.querySelectorAll<HTMLElement>(":scope > li"),
  );
  if (elements.length === 0) return;

  root.dataset.aiDriftInit = "1";

  const chips: DriftChip[] = elements.map((element) => ({
    element,
    homeX: 0,
    homeY: 0,
    seed: randomRange(0, 6),
    x: 0,
    y: 0,
    vx: 0,
    vy: 0,
    halfW: element.offsetWidth / 2,
    halfH: element.offsetHeight / 2,
  }));

  // The list becomes a full-card overlay; the script parks every chip.
  root.classList.add("is-driven");
  for (const chip of chips) {
    chip.element.style.width = `${chip.halfW * 2}px`;
  }

  const measureStage = (): { width: number; height: number } => {
    const rect = stage.getBoundingClientRect();
    return { width: Math.max(1, rect.width), height: Math.max(1, rect.height) };
  };

  const heading = stage.querySelector("[data-ai-heading]");

  /** Pixels below the stage top where chips may roam; the title stays clear. */
  const measureTop = (): number => {
    if (heading === null) return 0;
    const stageRect = stage.getBoundingClientRect();
    const headRect = heading.getBoundingClientRect();
    return Math.max(0, headRect.bottom - stageRect.top + CHIP_GAP);
  };

  let cols = columnsFor(measureStage().width);
  let zoneTop = measureTop();
  assignHomes(chips, cols);
  const snapToHomes = (): void => {
    const { width, height } = measureStage();
    const zoneHeight = Math.max(1, height - zoneTop);
    for (const chip of chips) {
      chip.x = chip.homeX * width;
      chip.y = zoneTop + chip.homeY * zoneHeight;
      chip.vx = 0;
      chip.vy = 0;
      chip.element.style.transform =
        `translate3d(${(chip.x - chip.halfW).toFixed(1)}px, ${(chip.y - chip.halfH).toFixed(1)}px, 0)`;
    }
  };
  snapToHomes();

  const pointer = { x: 0, y: 0, active: false };
  const trackPointer = (event: PointerEvent): void => {
    const rect = stage.getBoundingClientRect();
    pointer.x = event.clientX - rect.left;
    pointer.y = event.clientY - rect.top;
    pointer.active = true;
  };
  const releasePointer = (): void => {
    pointer.active = false;
  };
  stage.addEventListener("pointermove", trackPointer);
  stage.addEventListener("pointerdown", trackPointer);
  stage.addEventListener("pointerleave", releasePointer);
  stage.addEventListener("pointercancel", releasePointer);

  const collide = (): void => {
    for (let i = 0; i < chips.length; i += 1) {
      const a = chips[i];
      if (a === undefined) continue;
      for (let j = i + 1; j < chips.length; j += 1) {
        const b = chips[j];
        if (b === undefined) continue;
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const overlapX = a.halfW + b.halfW + CHIP_GAP - Math.abs(dx);
        const overlapY = a.halfH + b.halfH + CHIP_GAP - Math.abs(dy);
        if (overlapX <= 0 || overlapY <= 0) continue;
        if (overlapX < overlapY) {
          const sign = dx >= 0 ? 1 : -1;
          a.x -= (sign * overlapX) / 2;
          b.x += (sign * overlapX) / 2;
          const swap = a.vx;
          a.vx = b.vx * RESTITUTION;
          b.vx = swap * RESTITUTION;
        } else {
          const sign = dy >= 0 ? 1 : -1;
          a.y -= (sign * overlapY) / 2;
          b.y += (sign * overlapY) / 2;
          const swap = a.vy;
          a.vy = b.vy * RESTITUTION;
          b.vy = swap * RESTITUTION;
        }
      }
    }
  };

  let running = false;
  let frame = 0;
  let time = 0;
  let last = 0;

  const step = (now: number): void => {
    frame = 0;
    if (!running) return;
    const dt = last > 0 ? Math.min(0.05, (now - last) / 1000) : 0.016;
    last = now;
    time += dt;

    const { width: stageW, height: stageH } = measureStage();

    for (const chip of chips) {
      const homeX =
        chip.homeX * stageW + Math.sin(time * 0.6 + chip.seed) * SWAY;
      const zoneHeight = Math.max(1, stageH - zoneTop);
      const homeY =
        zoneTop +
        chip.homeY * zoneHeight +
        Math.cos(time * 0.5 + chip.seed) * SWAY;
      let ax = (homeX - chip.x) * SPRING;
      let ay = (homeY - chip.y) * SPRING;

      if (pointer.active) {
        const dx = chip.x - pointer.x;
        const dy = chip.y - pointer.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < REPEL_RADIUS) {
          const force = (1 - dist / REPEL_RADIUS) * REPEL_FORCE;
          ax += (dx / dist) * force;
          ay += (dy / dist) * force;
        }
      }

      chip.vx += ax * dt;
      chip.vy += ay * dt;
      const damp = 1 - Math.min(1, dt * DAMPING);
      chip.vx *= damp;
      chip.vy *= damp;
      const speed = Math.hypot(chip.vx, chip.vy);
      if (speed > MAX_SPEED) {
        chip.vx = (chip.vx / speed) * MAX_SPEED;
        chip.vy = (chip.vy / speed) * MAX_SPEED;
      }
      chip.x += chip.vx * dt;
      chip.y += chip.vy * dt;

      chip.x = clamp(
        chip.x,
        chip.halfW,
        Math.max(chip.halfW, stageW - chip.halfW),
      );
      const minY = zoneTop + chip.halfH;
      chip.y = clamp(chip.y, minY, Math.max(minY, stageH - chip.halfH));
      if (
        (chip.x <= chip.halfW && chip.vx < 0) ||
        (chip.x >= stageW - chip.halfW && chip.vx > 0)
      ) {
        chip.vx *= -WALL_BOUNCE;
      }
      if (
        (chip.y <= minY && chip.vy < 0) ||
        (chip.y >= stageH - chip.halfH && chip.vy > 0)
      ) {
        chip.vy *= -WALL_BOUNCE;
      }

      chip.element.style.transform =
        `translate3d(${(chip.x - chip.halfW).toFixed(1)}px, ${(chip.y - chip.halfH).toFixed(1)}px, 0)`;
    }

    collide();

    frame = requestAnimationFrame(step);
  };

  const start = (): void => {
    if (running || frame !== 0) return;
    running = true;
    last = 0;
    frame = requestAnimationFrame(step);
  };
  const stop = (): void => {
    running = false;
    if (frame !== 0) cancelAnimationFrame(frame);
    frame = 0;
  };

  const visibility = new IntersectionObserver((entries) => {
    const entry = entries[0];
    if (entry?.isIntersecting === true) start();
    else stop();
  });
  visibility.observe(stage);

  const onVisibility = (): void => {
    if (document.hidden) stop();
    else start();
  };
  document.addEventListener("visibilitychange", onVisibility);

  const remeasureChips = (): void => {
    for (const chip of chips) {
      chip.element.style.width = "";
      const width = chip.element.offsetWidth;
      const height = chip.element.offsetHeight;
      if (width <= 0 || height <= 0) continue;
      chip.halfW = width / 2;
      chip.halfH = height / 2;
      chip.element.style.width = `${width}px`;
    }
  };

  let relayoutQueued = false;
  const relayout = (): void => {
    relayoutQueued = false;
    const nextCols = columnsFor(measureStage().width);
    zoneTop = measureTop();
    remeasureChips();
    if (nextCols !== cols) {
      cols = nextCols;
      assignHomes(chips, cols);
    }
  };
  const resizeObserver = new ResizeObserver(() => {
    if (relayoutQueued) return;
    relayoutQueued = true;
    requestAnimationFrame(relayout);
  });
  resizeObserver.observe(stage);

  if (typeof document.fonts !== "undefined") {
    void document.fonts.ready.then(() => {
      remeasureChips();
    });
  }

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const onMotionChange = (): void => {
    if (!reduceMotion.matches) return;
    stop();
    resizeObserver.disconnect();
    visibility.disconnect();
    document.removeEventListener("visibilitychange", onVisibility);
    root.classList.remove("is-driven");
    for (const chip of chips) {
      chip.element.style.width = "";
      chip.element.style.transform = "";
    }
  };
  reduceMotion.addEventListener("change", onMotionChange);

  start();
}

/**
 * AI orb backdrop for the skills page.
 *
 * A slowly rotating Fibonacci-sphere dot field drawn on a 2D canvas behind
 * the AI card content. Decorative only: the canvas is `pointer-events: none`
 * and `aria-hidden`, pauses offscreen or when the tab hides, and settles to
 * a single static frame under reduced motion.
 */

const TAU = Math.PI * 2;
const POINTS = 320;
/** Soft white dots over the deep blue card. */
const DOT_COLOR = "#ffffff";
/** Kept low so the field sits quietly behind the chips. */
const DOT_OPACITY = 0.15;

type Vec3 = readonly [number, number, number];

function fibPoint(count: number, index: number): Vec3 {
  const y = 1 - (2 * (index + 0.5)) / count;
  const radius = Math.sqrt(Math.max(0, 1 - y * y));
  const theta = Math.PI * (3 - Math.sqrt(5)) * index;
  return [Math.cos(theta) * radius, y, Math.sin(theta) * radius];
}

const SPHERE: readonly Vec3[] = Array.from({ length: POINTS }, (_, i) =>
  fibPoint(POINTS, i),
);

function drawOrb(
  context: CanvasRenderingContext2D,
  width: number,
  height: number,
  time: number,
): void {
  const size = Math.min(width, height);
  const radius = size * 0.52;
  // Anchored to the bottom-right corner; the card clips the bleed.
  const centerX = width * 0.95;
  const centerY = height * 0.88;
  const rotA = time * 0.4;
  const rotB = 0.3;
  const cosA = Math.cos(rotA);
  const sinA = Math.sin(rotA);
  const cosB = Math.cos(rotB);
  const sinB = Math.sin(rotB);

  context.clearRect(0, 0, width, height);
  context.fillStyle = DOT_COLOR;
  context.globalAlpha = DOT_OPACITY;

  for (const point of SPHERE) {
    const [px, py, pz] = point;
    // Rotate around Y, then tilt around X.
    const x1 = px * cosA + pz * sinA;
    const z1 = -px * sinA + pz * cosA;
    const ox = x1;
    const oy = py * cosB - z1 * sinB;
    const oz = py * sinB + z1 * cosB;

    const pulse = 1 + 0.1 * Math.sin(time * 2 + py * 4);
    context.beginPath();
    context.arc(
      centerX + ox * radius * pulse,
      centerY - oy * radius * pulse,
      2.6 + oz * 0.9,
      0,
      TAU,
    );
    context.fill();
  }
}

export function mountAiOrb(canvas: HTMLCanvasElement): void {
  if (canvas.dataset.aiOrbInit === "1") return;
  canvas.dataset.aiOrbInit = "1";

  const context = canvas.getContext("2d");
  if (context === null) return;

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let width = 1;
  let height = 1;
  let running = false;
  let frame = 0;
  let time = 0;
  let last = 0;

  const resize = (): void => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, rect.width);
    height = Math.max(1, rect.height);
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(width * dpr);
    canvas.height = Math.round(height * dpr);
    context.setTransform(dpr, 0, 0, dpr, 0, 0);
    if (!running) drawOrb(context, width, height, time);
  };

  const frameLoop = (now: number): void => {
    frame = 0;
    if (!running) return;
    if (last > 0) time += Math.min(0.05, (now - last) / 1000);
    last = now;
    drawOrb(context, width, height, time);
    frame = requestAnimationFrame(frameLoop);
  };

  const start = (): void => {
    if (reduceMotion.matches) {
      drawOrb(context, width, height, 0);
      return;
    }
    if (running || frame !== 0) return;
    running = true;
    last = 0;
    frame = requestAnimationFrame(frameLoop);
  };
  const stop = (): void => {
    running = false;
    if (frame !== 0) cancelAnimationFrame(frame);
    frame = 0;
  };

  resize();
  start();

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);

  const visibility = new IntersectionObserver(([entry]) => {
    if (entry?.isIntersecting === true) start();
    else stop();
  });
  visibility.observe(canvas);

  const onVisibility = (): void => {
    if (document.hidden) stop();
    else start();
  };
  document.addEventListener("visibilitychange", onVisibility);
}

/**
 * V2 navbar behaviour.
 *
 * Responsibilities:
 * - Scroll progress indicator (`#v2-scroll-pct`).
 * - Active section highlight on the Starwind NavigationMenu links
 *   (`aria-current="page"` + `data-active`).
 * - Pill surface: follows the tone of the section under the navbar.
 *
 * Surfaces are declared in markup (`data-v2-surface`) as literals and
 * validated here; the script only writes the matching design token into
 * `--v2-nav-bg`. Styling stays in CSS and no color is parsed at runtime.
 *
 * The mobile drawer is owned by Starwind `Sheet`; this module keeps no state
 * for it.
 */

/** Design-token reference for every surface a section may declare. */
const SURFACE_TOKENS = {
  ink: "var(--color-ink)",
  carbon: "var(--color-carbon)",
} as const satisfies Record<string, `var(--color-${string})`>;

type Surface = keyof typeof SURFACE_TOKENS;

/** Surface used when a section does not declare one. */
const DEFAULT_SURFACE: Surface = "ink";

/** Verifies the literal at the DOM boundary; never trusts the attribute. */
function isSurface(value: string): value is Surface {
  return Object.hasOwn(SURFACE_TOKENS, value);
}

/** Line under the navbar (its height plus breathing room), in px. */
const SURFACE_PROBE_Y = 72;
/** Offset used to decide which link is current, in px. */
const ACTIVE_OFFSET = 180;

interface NavSection {
  readonly element: HTMLElement;
  readonly id: string;
  readonly surface: Surface;
}

interface SectionBox {
  readonly section: NavSection;
  /** Distance from the viewport top, measured for the current frame. */
  readonly top: number;
}

/** Breathing room between the fixed pill and the landed title, in px. */
const NAV_GAP = 64;
/** Pill height used before the header is measurable. */
const NAV_FALLBACK_HEIGHT = 68;

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function navOffset(header: HTMLElement | null): number {
  const height = header?.getBoundingClientRect().height;
  if (height === undefined || height === 0) return NAV_FALLBACK_HEIGHT + NAV_GAP;
  return height + NAV_GAP;
}

/**
 * Anchor lands on the labelled heading, not the section edge: the v2
 * sections carry a large top padding (`pt-24`/`md:pt-32`) for the stacked
 * lab look, so jumping to the edge leaves a void above the title.
 */
function scrollTargetFor(section: HTMLElement): HTMLElement {
  const labelledBy = section.getAttribute("aria-labelledby");
  if (labelledBy !== null) {
    const heading = document.getElementById(labelledBy);
    if (heading !== null) return heading;
  }
  return section;
}

function scrollToId(id: string, smooth: boolean, header: HTMLElement | null): void {
  if (id === "" || id === "home") {
    window.scrollTo({ top: 0, behavior: smooth ? "smooth" : "auto" });
    return;
  }
  const section = document.getElementById(id);
  if (section === null) return;
  const target = scrollTargetFor(section);
  const top = target.getBoundingClientRect().top + window.scrollY - navOffset(header);
  window.scrollTo({ top: Math.max(0, top), behavior: smooth ? "smooth" : "auto" });
}

/** Replaces the native anchor jump (section edge) with a title-aware offset. Single delegated listener instead of one per anchor. */
function bindAnchorOffset(header: HTMLElement | null): void {
  document.addEventListener("click", (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const anchor = target.closest('a[href^="#"]');
    if (anchor === null) return;
    const href = anchor.getAttribute("href");
    if (href === null || !href.startsWith("#")) return;
    const id = href.slice(1);
    if (id === "") return;
    // Other listeners (mobile drawer close) still run; only the jump is replaced.
    event.preventDefault();
    scrollToId(id, !prefersReducedMotion(), header);
    window.history.pushState(null, "", href);
  });
}

function formatPercent(value: number): string {
  return `${String(value).padStart(2, "0")}%`;
}

function readSurface(element: HTMLElement): Surface {
  const declared = element.dataset.v2Surface;
  if (declared === undefined) return DEFAULT_SURFACE;
  if (isSurface(declared)) return declared;
  if (import.meta.env.DEV) {
    console.warn(
      `[v2-navbar] Unknown surface "${declared}" on #${element.id}; using "${DEFAULT_SURFACE}".`,
    );
  }
  return DEFAULT_SURFACE;
}

/** Builds the domain type once; `null` drops sections without an id. */
function toSection(element: HTMLElement): NavSection | null {
  const { id } = element;
  if (id === "") return null;
  return { element, id, surface: readSurface(element) };
}

function collectSections(root: ParentNode, selector: string): readonly NavSection[] {
  const elements = Array.from(root.querySelectorAll<HTMLElement>(selector));
  const sections: NavSection[] = [];
  for (const element of elements) {
    const section = toSection(element);
    if (section !== null) sections.push(section);
  }
  return sections;
}

/**
 * Measures section tops in viewport coordinates. Sticky/fixed ancestors make
 * absolute offsets unreliable, so every frame reads the live rects instead of
 * caching them.
 */
function measure(sections: readonly NavSection[]): readonly SectionBox[] {
  return sections.map((section) => ({
    section,
    top: section.element.getBoundingClientRect().top,
  }));
}

/** Last section whose top edge sits above `y`, in document order. */
function sectionAt(boxes: readonly SectionBox[], y: number): NavSection | null {
  let current: NavSection | null = null;
  for (const box of boxes) {
    if (box.top > y) break;
    current = box.section;
  }
  return current;
}

function linkedSectionIds(links: readonly HTMLAnchorElement[]): ReadonlySet<string> {
  const ids = new Set<string>();
  for (const link of links) {
    const href = link.getAttribute("href");
    if (href === null || !href.startsWith("#")) continue;
    const id = href.slice(1);
    if (id !== "") ids.add(id);
  }
  return ids;
}

function syncActiveLinks(links: readonly HTMLAnchorElement[], activeId: string | null): void {
  for (const link of links) {
    const isActive = link.getAttribute("href") === `#${activeId ?? ""}`;
    if (isActive) {
      link.setAttribute("aria-current", "page");
      link.setAttribute("data-active", "");
    } else {
      link.removeAttribute("aria-current");
      link.removeAttribute("data-active");
    }
  }
}

export function initV2Navbar(): void {
  const nav = document.querySelector<HTMLElement>("[data-v2-nav]");
  if (nav === null) return;

  const percentLabel = document.querySelector<HTMLElement>("#v2-scroll-pct");
  const links = Array.from(nav.querySelectorAll<HTMLAnchorElement>("[data-v2-nav-link]"));
  const header = document.querySelector<HTMLElement>("[data-v2-header]");

  bindAnchorOffset(header);

  // Deep links and back/forward land on the title, not the section edge.
  if (window.location.hash.length > 1) {
    requestAnimationFrame(() => scrollToId(window.location.hash.slice(1), false, header));
  }
  window.addEventListener("hashchange", () => {
    scrollToId(window.location.hash.slice(1), false, header);
  });

  /* Top-level sections own the surface; nested ones inherit it and would
     confuse the probe. Active links, however, can point to nested ids.
     All boxes are measured once per frame in document order; the two syncs
     filter views over that single pass instead of reading rects twice. */
  const surfaceSections = collectSections(document, "main > section[id]");
  const surfaceIds = new Set(surfaceSections.map((section) => section.id));
  const linkedIds = linkedSectionIds(links);
  const allSections = collectSections(document, "main section[id]");

  let surface: Surface | null = null;
  let activeId: string | null = null;
  let percent = -1;
  let frame = 0;

  const syncSurface = (boxes: readonly SectionBox[]): void => {
    const next = sectionAt(boxes, SURFACE_PROBE_Y)?.surface ?? DEFAULT_SURFACE;
    if (next === surface) return;
    surface = next;
    nav.style.setProperty("--v2-nav-bg", SURFACE_TOKENS[next]);
  };

  const syncActivity = (boxes: readonly SectionBox[]): void => {
    const next = sectionAt(boxes, ACTIVE_OFFSET)?.id ?? null;
    if (next === activeId) return;
    activeId = next;
    syncActiveLinks(links, next);
  };

  const syncPercent = (): void => {
    if (percentLabel === null) return;
    const { scrollHeight, clientHeight } = document.documentElement;
    const maxScroll = scrollHeight - clientHeight;
    const next = maxScroll > 0 ? Math.round((window.scrollY / maxScroll) * 100) : 0;
    if (next === percent) return;
    percent = next;
    percentLabel.textContent = formatPercent(next);
  };

  const update = (): void => {
    frame = 0;
    syncPercent();
    const boxes = measure(allSections);
    syncSurface(boxes.filter((box) => surfaceIds.has(box.section.id)));
    syncActivity(boxes.filter((box) => linkedIds.has(box.section.id)));
  };

  const requestUpdate = (): void => {
    if (frame !== 0) return;
    frame = requestAnimationFrame(update);
  };

  window.addEventListener("scroll", requestUpdate, { passive: true });
  window.addEventListener("resize", requestUpdate, { passive: true });

  /* Late content (fonts, images, stats) moves the section boundaries without
     a scroll event; re-measure when the layout changes. */
  const layoutObserver = new ResizeObserver(requestUpdate);
  layoutObserver.observe(document.documentElement);

  update();
}

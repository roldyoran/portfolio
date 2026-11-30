/**
 * Skills section bootstrap.
 *
 * The grid lives inside a Starwind Accordion panel that starts `hidden`;
 * mounting the orb canvas and the AI drift field there would measure a
 * zero-sized stage, so both wait for the first open. If the component is
 * rendered outside a panel, it initializes immediately.
 */

import { mountAiOrb } from "@/scripts/ai-orb";
import { initReveal } from "@/scripts/reveal";
import { initSkillsAi } from "@/scripts/skills-ai";

/** Starwind's generated panel attribute. */
const PANEL_SELECTOR = "[data-sw-accordion-content]";

/** Roots whose visuals are already mounted (dev HMR may re-run this module). */
const activated = new WeakSet<HTMLElement>();

function isPanelOpen(panel: HTMLElement): boolean {
  return panel.dataset.state === "open" && !panel.hidden;
}

function activate(root: HTMLElement): void {
  if (activated.has(root)) return;
  activated.add(root);
  initReveal();
  initSkillsAi();
  for (const canvas of root.querySelectorAll<HTMLCanvasElement>("[data-ai-orb]")) {
    mountAiOrb(canvas);
  }
}

export function initSkillsSection(): void {
  const root = document.getElementById("skills");
  if (root === null) return;

  const panel = root.querySelector<HTMLElement>(PANEL_SELECTOR);
  if (panel === null || isPanelOpen(panel)) {
    activate(root);
    return;
  }

  // The runtime's `starwind:value-change` event fires *before* it un-hides the
  // panel, so listening to it would measure a display:none stage. The observer
  // runs after the attributes change, when the grid already has its real size.
  const observer = new MutationObserver((): void => {
    if (!isPanelOpen(panel)) return;
    observer.disconnect();
    activate(root);
  });
  observer.observe(panel, {
    attributes: true,
    attributeFilter: ["hidden", "data-state"],
  });
}

import type { Project } from "@/data/types";
import type { Lang } from "@/i18n/config";

/** Locale-resolved, layout-ready view of a project. */
export interface ProjectView {
  /** Position label, `A`, `B`… derived from the list order. */
  readonly index: string;
  readonly name: string;
  readonly tagline: string;
  readonly tech: readonly string[];
  readonly metrics: readonly string[];
  readonly demo: string | null;
  readonly github: string;
  readonly image: string | null;
}

/**
 * Picks the Spanish value when the page is in Spanish and falls back to the
 * English one, so a missing translation never renders an empty slot.
 */
function pickLang(lang: Lang, es: string, en: string): string {
  return lang === "es" ? es : en;
}

/** Converts a 1-based position to a capital letter (`1` to `A`). */
export function toLetter(value: number): string {
  const alphabet = 26;
  let rest = Math.max(1, Math.floor(value));
  let out = "";
  while (rest > 0) {
    const remainder = (rest - 1) % alphabet;
    out = String.fromCharCode(65 + remainder) + out;
    rest = Math.floor((rest - 1) / alphabet);
  }
  return out;
}

export function toProjectViews(projects: readonly Project[], lang: Lang): readonly ProjectView[] {
  return projects.map((project, position) => ({
    index: toLetter(position + 1),
    name: pickLang(lang, project.nameEs, project.name),
    tagline: pickLang(lang, project.taglineEs, project.tagline),
    tech: project.tech,
    metrics:
      lang === "es"
        ? (project.metricsEs ?? project.metrics ?? [])
        : (project.metrics ?? []),
    demo: project.demo,
    github: project.github,
    image: project.image ?? null,
  }));
}

import type { Project } from "@/data/types";
import type { Lang } from "@/i18n/config";

/** Locale-resolved, layout-ready view of a project. */
export interface ProjectView {
  /** Position label, `01`, `02`… derived from the list order. */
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

export function toProjectViews(projects: readonly Project[], lang: Lang): readonly ProjectView[] {
  return projects.map((project, position) => ({
    index: String(position + 1).padStart(2, "0"),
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

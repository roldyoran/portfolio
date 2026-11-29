import type { Experience } from "@/data/types";
import type { Lang } from "@/i18n/config";

/** Locale-resolved, layout-ready view of an experience entry. */
export interface ExperienceView {
  /** Position label, `01`, `02`… derived from the list order. */
  readonly index: string;
  readonly period: string;
  readonly role: string;
  readonly company: string;
  readonly location: string;
  readonly description: string;
  readonly tech: readonly string[];
  readonly highlights: readonly { readonly value: string; readonly label: string }[];
  readonly link: string | null;
}

export function toExperienceViews(
  entries: readonly Experience[],
  lang: Lang,
): readonly ExperienceView[] {
  return entries.map((entry, position) => ({
    index: String(position + 1).padStart(2, "0"),
    period:
      lang === "es"
        ? `${entry.period.startEs} a ${entry.period.endEs}`
        : `${entry.period.start} to ${entry.period.end}`,
    role: lang === "es" ? entry.roleEs : entry.role,
    company: entry.company,
    location: entry.location,
    description: lang === "es" ? entry.descriptionEs : entry.description,
    tech: entry.tech,
    highlights: (entry.highlights ?? []).map((highlight) => ({
      value: highlight.value,
      label: lang === "es" ? highlight.labelEs : highlight.label,
    })),
    link: entry.link ?? null,
  }));
}

export interface SocialLinks {
  linkedin: string;
  github: string;
  twitter: string;
}

export interface Hero {
  role: string;
  roleEs: string;
  namePrimary: string;
  nameAccent: string;
  description: string;
  descriptionEs: string;
}

/** Inline run of the About lead; `emphasis` renders in the accent color. */
export interface AboutLeadSegment {
  readonly text: string;
  readonly emphasis?: boolean;
}

/** One numbered note in the About section. */
export interface AboutNote {
  readonly index: string;
  readonly title: string;
  readonly text: string;
}

/** Text-only copy for the About section. */
export interface AboutSection {
  readonly lead: readonly AboutLeadSegment[];
  readonly notes: readonly AboutNote[];
}

export interface Config {
  name: string;
  title: string;
  /** Spanish page title segment; falls back to `title` when omitted */
  titleEs?: string;
  githubUsername: string;
  location: string;
  locationEs: string;
  available: boolean;
  email: string;
  social: SocialLinks;
  /** CV path relative to the site base, e.g. `cv/CV-....pdf`. */
  cvFile: string;
  hero: Hero;
}

export interface Period {
  start: string;
  startEs: string;
  end: string;
  endEs: string;
}

export interface ExperienceHighlight {
  value: string;
  label: string;
  labelEs: string;
}

export interface Experience {
  id: number;
  company: string;
  location: string;
  role: string;
  roleEs: string;
  period: Period;
  description: string;
  descriptionEs: string;
  tech: string[];
  highlights?: ExperienceHighlight[];
  link?: string;
}

export interface Project {
  id: number;
  name: string;
  nameEs: string;
  tagline: string;
  taglineEs: string;
  tech: string[];
  demo: string | null;
  github: string;
  /** Optional public path to a project image shown in the Projects section */
  image?: string;
  /** Metric badges: first entry is the accent (orange) one, rest are neutral */
  metrics?: string[];
  metricsEs?: string[];
}

export type SkillCategory =
  | "Language"
  | "Frontend"
  | "Backend"
  | "Database"
  | "DevOps"
  | "Cloud"
  | "AI";

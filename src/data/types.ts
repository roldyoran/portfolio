import type { TablerTechIcon } from "./tabler-icons";

export interface SocialLinks {
  linkedin: string;
  github: string;
  twitter: string;
}

export interface Hero {
  index: string;
  role: string;
  roleEs: string;
  namePrimary: string;
  nameAccent: string;
  backdrop: string;
  description: string;
  descriptionEs: string;
  tagline: string;
  taglineEs: string;
  years: string;
  focus: string;
  /** Legacy placeholder for tagline templates; prefer `focus` */
  products?: string;
  reqDay: string;
  uptime: string;
}

export interface Bio {
  text: string;
  textEs?: string;
}

/** Inline run of the v2 About lead; `emphasis` renders in the accent color. */
export interface AboutLeadSegment {
  readonly text: string;
  readonly emphasis?: boolean;
}

/** One numbered note in the v2 About section. */
export interface AboutNote {
  readonly index: string;
  readonly title: string;
  readonly text: string;
}

/** Text-only copy for the v2 About section. */
export interface AboutSection {
  readonly lead: readonly AboutLeadSegment[];
  readonly notes: readonly AboutNote[];
}

export interface GithubStats {
  yearsExp: number;
  repos: number;
  contributions: number;
  followers: number;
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
  hero: Hero;
  bio: Bio[];
  bioEs: Bio[];
  marquee: string[];
  githubStats: GithubStats;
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

export interface Skill {
  name: string;
  category: SkillCategory;
}

export interface SkillWithIcon extends Skill {
  icon: TablerTechIcon | null;
  iconProps: {
    size: number;
    class: string;
  };
}

export type IconProps = {
  size: number;
  class: string;
};

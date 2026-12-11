/**
 * Single editable module: site copy, experience, projects and tech icon maps.
 * Types live in ./types.ts
 */
import type { AboutSection, Config, Experience, Project } from "./types";
import { tablerBrandLabels } from "./technologies";

/**
 * Hero logo strip: Tabler brand glyphs plus the project's .astro logos that
 * the owner wants in the hero. The hero renders with `tone="mono"`, so the
 * custom OpenCode, Claude Code and Pi logos are forced to white, and
 * PostgreSQL uses its white outline variant (`mono` file).
 */
export const heroLogoLabels: string[] = [
  "OpenCode",
  "Claude Code",
  "Pi",
  ...tablerBrandLabels.filter((label) => label !== "GraphQL"),
  "Linux",
  "PostgreSQL",
  "RabbitMQ",
];

export const experience: Experience[] = [
  {
    id: 1,
    company: "Universidad de San Carlos de Guatemala (USAC)",
    location: "Guatemala",
    role: "Academic Tutor, Operating Systems I Lab",
    roleEs: "Tutor Académico, Laboratorio de Sistemas Operativos I",
    period: {
      start: "July 2025",
      startEs: "Julio 2025",
      end: "May 2026",
      endEs: "Mayo 2026",
    },
    highlights: [
      { value: "139", label: "Students", labelEs: "Estudiantes" },
      { value: "2", label: "Semesters", labelEs: "Semestres" },
      { value: "5+", label: "Technologies", labelEs: "Tecnologías" },
    ],
    description:
      "I trained students in the USAC Operating Systems I lab as engineers. Above all, I taught them Linux fundamentals, Docker, advanced Kubernetes, microservices, and virtualization with VirtManager. We also covered messaging with Kafka and RabbitMQ and distributed caching with Redis. I then assigned projects so they could put it all into practice and graded every delivery against production standards.",
    descriptionEs:
      "Formé a estudiantes del laboratorio de Sistemas Operativos I de la USAC como ingenieros. Sobre todo les enseñé las bases de Linux, Docker, Kubernetes avanzado, microservicios y virtualización con VirtManager. Además trabajamos mensajería con Kafka y RabbitMQ y caché distribuida con Redis. Después les asigné proyectos para ponerlo todo en práctica y evalué cada entrega con estándares de producción.",
    tech: ["Linux", "Kubernetes", "gRPC", "Redis", "Grafana"],
    link: "https://roly.top/tutordtt",
  },
];

/**
 * About section: text-only, focused on AI agents and automation.
 */
export const about: AboutSection = {
  lead: [
    { text: "I am passionate about building " },
    { text: "complex programs", emphasis: true },
    { text: " and about using " },
    { text: "AI", emphasis: true },
    { text: " in different parts of my workflow." },
  ],
  notes: [
    {
      index: "01",
      title: "Origin",
      text: "I studied Computer Science and Systems Engineering at USAC and was a teaching assistant for the Operating Systems I lab for two semesters. There I taught Linux, Docker, Kubernetes, kernel modules, virtual machines and Google Cloud.",
    },
    {
      index: "02",
      title: "Systems",
      text: "I build backend APIs in Go, Python and TypeScript and run them on Kubernetes with continuous integration and delivery.",
    },
    {
      index: "03",
      title: "Agents and automation",
      text: "I use AI agents every day. Claude Code, OpenCode, Pi and Oh-my-pi run with my own config files, and I use different language models (LLMs) to automate deployments and code reviews.",
    },
  ],
};

export const aboutEs: AboutSection = {
  lead: [
    { text: "Me apasiona construir " },
    { text: "programas complejos", emphasis: true },
    { text: " y, a su vez, usar " },
    { text: "IA", emphasis: true },
    { text: " en distintas partes de mi flujo de trabajo." },
  ],
  notes: [
    {
      index: "01",
      title: "Origen",
      text: "Estudié Ingeniería en Ciencias y Sistemas en la USAC y fui auxiliar docente del laboratorio de Sistemas Operativos I durante dos semestres. Ahí enseñé Linux, Docker, Kubernetes, módulos del kernel, máquinas virtuales y Google Cloud.",
    },
    {
      index: "02",
      title: "Sistemas",
      text: "Construyo APIs backend en Go, Python y TypeScript y las opero sobre Kubernetes con integración y entrega continuas.",
    },
    {
      index: "03",
      title: "Agentes y automatización",
      text: "Uso agentes de IA todos los días. Claude Code, OpenCode, Pi y Oh-my-pi corren con mis propios archivos de configuración, y uso distintos modelos de lenguaje (LLM) para automatizar despliegues y revisiones de código.",
    },
  ],
};

export const projects: Project[] = [
  {
    id: 1,
    name: "URL Shortener",
    nameEs: "URL Shortener",
    tagline:
      "URL shortener on serverless at the edge. It issues custom codes, counts visits live, manages your shorturls and more.",
    taglineEs:
      "Acortador de URLs con funcionamiento serverless en el edge. Emite códigos personalizados, cuenta visitas en vivo, administra tus shorturl y más funcionalidades.",
    tech: ["TypeScript", "Hono", "Drizzle ORM", "Cloudflare Workers", "Cloudflare D1", "Vue.js"],
    demo: "https://roly.top",
    github: "https://github.com/roldyoran/shorturl",
    // Image shown in the Projects section. Expected public path includes the 'porfolio' prefix per deployment.
    image: "/portfolio/imgs/url-shortener-demo-roldyoran.webp",
    metrics: ["Live · p99 under 60ms", "Free to use", "REST API + OAuth", "Workers + D1"],
    metricsEs: ["En vivo · p99 menos de 60ms", "Uso gratuito", "API REST + OAuth", "Workers + D1"],
  },
  {
    id: 2,
    name: "Olympic Monitoring Platform",
    nameEs: "Plataforma de Monitoreo Olímpico",
    tagline:
      "Monitoring platform for live data. Go and Rust microservices publish through Kafka. Grafana shows the metrics. The platform autoscales on Google Kubernetes Engine.",
    taglineEs:
      "Plataforma de monitoreo de datos en vivo. Microservicios en Go y Rust publican con Kafka. Grafana muestra las métricas. La plataforma autoescala en Google Kubernetes Engine.",
    tech: [
      "Go",
      "Rust",
      "gRPC",
      "Redis",
      "Prometheus",
      "Grafana",
      "Google Kubernetes Engine",
      "Docker",
    ],
    demo: null,
    github: "https://github.com/roldyoran/gke-k8s-olympic-microservices",
    // Image shown in the Projects section. Expected public path includes the 'porfolio' prefix per deployment.
    image: "/portfolio/imgs/gke-olimpic-platform-roldyoran.webp",
    metrics: ["Google Kubernetes Engine autoscaling", "gRPC + Kafka", "Prometheus / Grafana"],
    metricsEs: ["Autoescalado en Google Kubernetes Engine", "gRPC + Kafka", "Prometheus / Grafana"],
  },
  {
    id: 3,
    name: "AI Front Skills",
    nameEs: "AI Front Skills",
    tagline:
      "Central registry of frontend design skills for AI agents. Each entry shows the visual before and after of using the skill. It works with any agent.",
    taglineEs:
      "Registro centralizado de skills de diseño e interfaces para agentes de IA. Cada entrada muestra la comparativa visual del antes y el después de usar la skill. Funciona con cualquier agente.",
    tech: ["Astro", "TypeScript", "Tailwind CSS", "Svelte"],
    demo: "https://ai-front-skills.vercel.app",
    github: "https://github.com/roldyoran/ai-front-skills",
    // Image shown in the Projects section. Expected public path includes the 'porfolio' prefix per deployment.
    image: "/portfolio/imgs/ai-front-skills-demo-roldyoran.webp",
    metrics: ["Live registry", "Before/after visuals", "Search + filters"],
    metricsEs: ["Registro en vivo", "Comparativas visuales", "Búsqueda + filtros"],
  },
];

const config: Config = {
  name: "Edgar Rolando Alvarez Rodriguez",
  title: "DevOps & Systems Engineer",
  titleEs: "Ingeniero de Sistemas y DevOps",
  githubUsername: "roldyoran",
  location: "Prados de Villa Hermosa, San Miguel Petapa, Guatemala",
  locationEs: "Prados de Villa Hermosa, San Miguel Petapa, Guatemala",
  available: true,
  email: "edgaralvarez4204@gmail.com",
  cvFile: "cv/CV-Edgar-Alvarez-estudiante-ingenieria-en-sistemas.pdf",
  social: {
    linkedin: "https://www.linkedin.com/in/roldyoran",
    github: "https://github.com/roldyoran",
    twitter: "#",
  },
  hero: {
    role: "DevOps and Systems Engineer, AI agents",
    roleEs: "Ingeniero de Sistemas y DevOps, agentes de IA",
    namePrimary: "Edgar",
    nameAccent: "Alvarez",
    description:
      "Systems engineer in Guatemala City, specializing in DevOps and cloud security. I build and operate backend software in the cloud, focused on reliable systems, AI and automation.",
    descriptionEs:
      "Ingeniero en Sistemas en la Ciudad de Guatemala, especializado en DevOps y seguridad en la nube. Construyo y opero software backend en la nube, con foco en sistemas confiables, IA y automatización.",
  },
};

export default config;

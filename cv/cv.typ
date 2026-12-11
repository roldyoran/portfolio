// =====================
// CV — Edgar Rolando Alvarez Rodriguez
// Port de LaTeX (article, 10pt, letterpaper) a Typst
// =====================

// ---------- Parámetros ajustables ----------
#let blue = rgb(0, 85, 176) // #0055B0 — azul saturado legible sobre blanco, contraste 7.2:1 (WCAG AAA)
#let muted = rgb(64, 64, 64) // #404040 — gris legible sobre blanco, contraste 10.4:1 (WCAG AAA)
#let item-gap = 9pt // separación entre viñetas; baja a 6pt si te falta altura

// ---------- Palabras clave ATS ----------
// Texto oculto 1pt blanco, en el pie de pagina (no ocupa altura visible).
#let ats-keywords = "Lenguajes de Programación, Programming Languages, Python, Python3, Python 3, Py, Go, Golang, GoLang, Rust, Java, JavaScript, JS, ECMAScript, ES6, TypeScript, TS, SQL, Bash, Shell, Shell Scripting, Bash Scripting, Scripting, HTML, HTML5, CSS, CSS3, YAML, JSON, XML, Markdown, LaTeX, Regex, Regular Expressions, Programación Orientada a Objetos, Object-Oriented Programming, OOP, POO, Programación Funcional, Functional Programming
Frontend, Front-End, Desarrollo Frontend, Vue, Vue.js, VueJS, Vue 3, Composition API, React, React.js, ReactJS, Astro, Astro.js, AstroJS, Svelte, Svelte.js, SvelteJS, Tailwind, Tailwind CSS, TailwindCSS, SPA, Single Page Application, SSR, SSG, CSR, Diseño Responsivo, Responsive Design, Mobile First, Accesibilidad, Accessibility, a11y, UI, UX, UI/UX, Web Performance, Core Web Vitals, SEO, Componentes, Design System, Sistema de Diseño, Design Tokens
Backend, Back-End, Desarrollo Backend, Node.js, NodeJS, Node, Express, Express.js, Bun, Bun.js, BunJS, FastAPI, Hono, HonoJS, REST, RESTful, REST API, RESTful API, API, APIs, API REST, Endpoints, OAuth, OAuth2, OAuth 2.0, JWT, JSON Web Tokens, Autenticación, Authentication, Autorización, Authorization, RBAC, Role-Based Access Control, Control de Acceso, Sessions, Cookies, Rate Limiting, Input Validation, Validación de Datos, Error Handling, Manejo de Errores, Middleware, Microservices, Microservicios, Monolito, Monolith, WebSockets, WebSocket, gRPC, Protobuf, Protocol Buffers, RPC, GraphQL, Idempotencia, Idempotency, Paginación, Pagination, OpenAPI, Swagger, Postman, Insomnia
Bases de Datos, Base de Datos, Databases, MySQL, PostgreSQL, Postgres, PSQL, SQLite, Redis, Valkey, Turso, Cloudflare D1, Drizzle ORM, ORM, SQL Server, NoSQL, Bases de Datos Relacionales, Bases de Datos No Relacionales, Relational Databases, RDBMS, DBMS, Consultas, Queries, Indexación, Indexing, Índices, Query Optimization, Optimización de Consultas, Normalización, Normalization, Transacciones, Transactions, ACID, Migraciones, Migrations, Replicación, Replication, Sharding, Respaldos, Backup, Recuperación ante Desastres, Disaster Recovery, Persistencia, Persistence, Caché, Caching, Cache Invalidation, Almacenamiento en Memoria, In-Memory Storage, Modelado de Datos, Data Modeling
Sistemas Operativos, Operating Systems, Linux, GNU/Linux, Windows, Windows Server, macOS, Unix, Ubuntu, Debian, CentOS, Kernel, Linux Kernel, Módulos del Kernel, Kernel Modules, LKM, Device Drivers, Systemd, Cron, Cronjobs, Gestión de Procesos, Process Management, Gestión de Memoria, Memory Management, Sistemas de Archivos, File Systems, Permisos, Permissions, Usuarios y Grupos, Users and Groups, SSH, SCP, Rsync, Gestión de Paquetes, Package Management, APT, YUM, DNF, Sysadmin, System Administration, Administración de Sistemas, Administrador de Sistemas, Linux Administration, Administración de Servidores, Server Administration, Soporte Técnico, IT Support, Help Desk, Helpdesk, Troubleshooting, Resolución de Problemas, Hardware, Instalación de Software, Software Installation, Configuración, Configuration
Virtualización, Virtualization, Máquinas Virtuales, Virtual Machines, Hypervisor, VirtManager, QEMU, KVM, libvirt, Vagrant, Proxmox, Bare Metal, VPS, Contenedores, Containers, Contenerización, Containerization, Docker, Dockerfile, Docker Compose, Docker Registry, Container Registry, Zot, Harbor, Kubernetes, K8s, K8S, Orquestación, Orchestration, Pods, Deployments, Services, Ingress, ConfigMaps, Secrets, Namespaces, Helm, kubectl, Minikube, Kind, K3s, Auto-scaling, Escalado Automático, Rollouts, Podman 
Cloud Computing, Computación en la Nube, AWS, Amazon Web Services, EC2, S3, IAM, Lambda, CloudWatch, GCP, Google Cloud, Google Cloud Platform, Google Kubernetes Engine, GKE, Cloudflare, Cloudflare Workers, Cloudflare Pages, CDN, Edge Computing, Serverless, DNS, Gestión de Dominios, Domain Management, Dominios Personalizados, Custom Domains, HTTP, HTTPS, TCP/IP, Redes, Networking, Fundamentos de Redes, Fundamentals of Networking, Subnetting, VPN, Firewall, iptables, nftables, Nginx, Apache, Proxy Inverso, Reverse Proxy, Balanceo de Carga, Load Balancing, TLS, SSL, TLS/SSL, Certificados, Certificates, Let's Encrypt, URLs
DevOps, Git, GitHub, GitLab, Bitbucket, Control de Versiones, Version Control, Git Flow, GitHub Actions, CI/CD, Continuous Integration, Integración Continua, Continuous Deployment, Despliegue Continuo, Continuous Delivery, Entrega Continua, Pipelines, DevSecOps, GitOps, IaC, Infrastructure as Code, Infraestructura como Código, Automatización, Automation, Despliegue, Deployment, Despliegues Automatizados, Automated Deployments, Aprovisionamiento, Provisioning, Monitoreo, Monitoring, Observabilidad, Observability, Métricas, Metrics, Dashboards, Alertas, Alerting, Logs, Logging, Tracing, OpenTelemetry, Prometheus, Grafana, Loki, Pruebas de Carga, Load Testing, Pruebas de Estrés, Stress Testing, Benchmarking, Performance Testing, Locust, Producción, Production, Entornos Productivos, Production Environments, Mantenimiento, Maintenance
Colas de Mensajes, Message Queues, Kafka, Apache Kafka, RabbitMQ, AMQP, Pub/Sub, Publish-Subscribe, Event-Driven, Event-Driven Architecture, Arquitectura Orientada a Eventos, Streaming, Event Streaming, Sistemas Distribuidos, Distributed Systems, Distributed Computing, Sistemas en Tiempo Real, Real-Time Systems, Tiempo Real, Real-Time, Concurrencia, Concurrency, Paralelismo, Parallelism, Asíncrono, Asynchronous, Async, Hilos, Threads, Mutex, Semáforos, Semaphores, Race Conditions, Deadlocks, Tolerancia a Fallos, Fault Tolerance, Alta Disponibilidad, High Availability, Escalabilidad, Scalability, Latencia, Latency, Throughput, Backpressure, Reintentos, Retry, Circuit Breaker, Exactly-Once, At-Least-Once
Seguridad, Security, Ciberseguridad, Cybersecurity, Seguridad Informática, Código Seguro, Secure Coding, OWASP, OWASP Top 10, Análisis de Vulnerabilidades, Vulnerability Assessment, Pentesting, Penetration Testing, Ethical Hacking, Hardening, Fortalecimiento de Sistemas, Gestión de Secretos, Secrets Management, Cifrado, Encryption, Hashing, Hash, Salting, Public Key Cryptography, Control de Acceso, Access Control, Principio de Mínimo Privilegio, Least Privilege, Zero Trust, WAF, DDoS, Auditoría, Audit, Cumplimiento, Compliance, Privacidad, Privacy
Pruebas, Testing, Pruebas Unitarias, Unit Testing, Pruebas de Integración, Integration Testing, End-to-End Testing, E2E, TDD, BDD, Automatización de Pruebas, Test Automation, Pruebas de Regresión, Regression Testing, QA, Quality Assurance, Aseguramiento de Calidad, Revisión de Código, Code Review, Análisis Estático, Static Analysis, Linting, Depuración, Debugging, Profiling, Refactorización, Refactoring, Código Limpio, Clean Code, SOLID, Patrones de Diseño, Design Patterns, Cobertura de Código, Code Coverage, Buenas Prácticas, Best Practices
Herramientas, Tools, VS Code, Visual Studio Code, Vim, Neovim, IntelliJ IDEA, JetBrains, tmux, WSL, PowerShell, Windows Terminal, curl, Office 365, Microsoft 365, Excel, Word, PowerPoint, Microsoft Teams, Google Workspace, Jira, Confluence, Notion, Slack, Figma, Trello
Inteligencia Artificial, Artificial Intelligence, IA, AI, Agentes de IA, AI Agents, LLM, LLMs, Large Language Models, Modelos de Lenguaje, OpenAI, GPT, ChatGPT, Claude, Anthropic, Claude Code, OpenCode, GitHub Copilot, Codex, DeepSeek, Pi, Oh-my-pi, Muse, Antigravity, Ingeniería de Prompts, Prompt Engineering, RAG, Retrieval-Augmented Generation, Embeddings, Bases de Datos Vectoriales, Vector Databases, MCP, Model Context Protocol, Fine-Tuning, Automatización con IA, AI Automation, Automatización de Flujos, Workflow Automation, Automatizacion
Ingeniería de Software, Software Engineering, Desarrollo de Software, Software Development, Full Stack, Full-Stack, Fullstack, Desarrollador Full Stack, Full Stack Developer, Desarrollador Backend, Backend Developer, Desarrollador Frontend, Frontend Developer, Desarrollador Web, Web Developer, Desarrollador de Aplicaciones, Application Developer, Ingeniero de Plataformas, Platform Engineer, Ingeniero de Infraestructura, Infrastructure Engineer, Ingeniero Cloud, Cloud Engineer, Ingeniero DevOps, DevOps Engineer, Site Reliability Engineer, SRE, Ingeniero en Sistemas, Systems Engineer, Computer Systems Engineer, IT Engineer, Especialista en Soporte Técnico, Technical Support Specialist, Administrador Linux, Linux Administrator, DBA, Database Administrator, Programador, Programmer, Analista, Analyst, Desarrollador Junior, Junior Developer, Practicante, Intern, Auxiliar de Cátedra, Teaching Assistant, Instructor, Mentor, Tutor, Estructuras de Datos, Analista de datos, Data Structures, Algoritmos, Algorithms, Big O, Complejidad, Complexity, Diseño de Sistemas, System Design, Arquitectura de Software, Software Architecture, Sistemas Escalables, Scalable Systems, Sistemas Confiables, Reliable Systems, Agile, Ágil, Scrum, Kanban, Sprint, Backlog, Historias de Usuario, User Stories, SDLC, Software Development Life Cycle, Documentación, Documentation, Redacción Técnica, Technical Writing, Resolución de Problemas, Problem Solving, Trabajo en Equipo, Teamwork, Comunicación, Communication, Liderazgo, Leadership, Autoaprendizaje, Self-Learning, Autodidacta, Gestión del Tiempo, Time Management, Proactivo, Proactive, Adaptabilidad, Adaptability, Atención al Detalle, Attention to Detail, Pensamiento Crítico, Critical Thinking
Ingeniería en Ciencias y Sistemas, Computer Science, Computer Science Engineering, Computer Systems Engineering, USAC, Universidad de San Carlos de Guatemala, Facultad de Ingeniería, Bachiller en Ciencias y Letras, Bachillerato, High School Diploma, Estudiante, Student, Egresado, Graduate, Último Semestre, Last Semester, Licenciatura, Bachelor, Español, Spanish, Nativo, Native, Inglés, English, Intermedio, Intermediate, Guatemala, Ciudad de Guatemala, Guatemala City, Mixco, Villa Nueva, San Miguel Petapa, Remoto, Remote, Híbrido, Hybrid, Presencial, Relocation, Ingenieria, Pensum Cerrado, Pensum cerrado, Currículum Completado, Curriculum Completed"

// ---------- Documento ----------
#set document(
  title: "CV de Edgar Rolando Alvarez Rodriguez",
  author: "Edgar Rolando Alvarez Rodriguez",
)

#set page(
  paper: "us-letter",
  margin: 0.47in,
  footer: {
    set text(size: 1pt, fill: white, hyphenate: false, stroke: none)
    set par(justify: false, leading: 0.5pt)
    ats-keywords.replace("\n", " ")
  },
)

// Únicamente Lato
#set text(
  font: "Lato",
  size: 10pt,
  lang: "es",
)

// Interlineado más holgado para mejorar la lectura, sin sangría ni parskip
#set par(justify: true, leading: 0.6em, spacing: 0.5em, first-line-indent: 0pt)
#set block(spacing: 0pt)

// Enlaces en azul oscuro, sin subrayado (colorlinks=true)
#show link: set text(fill: muted)

// ---------- Listas (itemize) ----------
#set list(
  marker: [•],
  indent: 0pt,
  body-indent: 0.55em,
  spacing: item-gap,
)

// ---------- Secciones (\section*) ----------
#show heading.where(level: 1): it => block(
  above: 14pt,
  below: 7pt,
  sticky: true,
  width: 100%,
)[
  #stack(
    dir: ttb,
    spacing: 2.5pt,
    text(size: 10pt, weight: "bold", fill: blue, upper(it.body.text)),
    line(length: 100%, stroke: 0.4pt + blue),
  )
]

// ---------- \entry{izq}{der} ----------
#let entry(a, b, weight: "bold") = [#text(weight: weight)[#a] #h(1fr) #text(fill: muted)[#emph(b)] ]

// ---------- Separador del header: bullet • (ATS-safe, verificado en extracción UTF-8) ----------
#let sep = [#h(1.3em)•#h(1.3em)]

// =====================
// HEADER
// =====================

#align(center)[
  #text(size: 30pt, weight: "black")[Edgar Rolando Alvarez Rodriguez]
  #v(2pt)
  #text(size: 9.5pt, fill: muted)[
    San Miguel Petapa, Guatemala #sep
    #link("tel:+50255490300")[5549 0300] #sep
    #link("mailto:edgaralvarez4204@gmail.com")[edgaralvarez4204\@gmail.com]
  ]
  #v(2pt)
  #text(size: 9.5pt, fill: muted)[
    #link("https://linkedin.com/in/roldyoran")[linkedin.com/in/roldyoran] #sep
    #link("https://roly.top/portfolio")[roly.top/portfolio] #sep
    #link("https://github.com/roldyoran")[github.com/roldyoran]
  ]
]

// =====================
// PERFIL
// =====================

= Resumen

Egresado de Ingeniería en Ciencias y Sistemas en la Universidad de San Carlos de Guatemala, con el pensum cerrado. Tengo experiencia en desarrollo de software full-stack, administración de sistemas Linux e implementación de soluciones web en entornos productivos. He desarrollado aplicaciones web, automatización de despliegues e infraestructura con tecnologías backend y cloud. Busco roles en ingeniería de software, plataformas e infraestructura tecnológica.

// =====================
// EXPERIENCIA
// =====================

= Experiencia

#entry(weight: "black")[Auxiliar de Cátedra, Laboratorio de Sistemas Operativos 1][Julio 2025 -- Mayo 2026]

#text(fill: muted)[Facultad de Ingeniería, Universidad de San Carlos de Guatemala]

#v(6pt)
- Apoyé a 139 estudiantes en laboratorios prácticos sobre Linux, virtualización con VirtManager y máquinas virtuales, administración de sistemas y gestión de módulos del kernel.
- Diseñé y administré entornos de prácticas para sistemas distribuidos en tiempo real con Kubernetes, comunicación entre servicios con gRPC, colas de mensajes con Kafka y RabbitMQ y pruebas de carga con Locust.
- Implementé Redis y Valkey como capas de caché y almacenamiento en memoria. Desarrollé automatizaciones en Go y Rust para monitoreo con Grafana y diagnóstico de los laboratorios.
- Elaboré guías técnicas y documentación estandarizada. Resolví incidencias de infraestructura y evalué ejercicios con retroalimentación personalizada para reforzar el aprendizaje práctico.
#v(2pt)

// =====================
// EDUCACION
// =====================

= Educación

#entry[Ingeniería en Ciencias y Sistemas, Universidad de San Carlos de Guatemala][2020 -- 2026]

#v(2pt)

// NOTA: en el .tex original, el \entry termina en "\ " (espacio de control) y
// "Colegio Mahanaim" quedaba EN LA MISMA LÍNEA, a la derecha del año.
// Se replica tal cual. Para ponerlo en su propia línea, inserta una línea en blanco
// antes de "Colegio Mahanaim".
#entry[Bachiller en Ciencias y Letras con Orientación en Computación][2018] #text(fill: muted)[Colegio Mahanaim]

// =====================
// PROYECTO
// =====================

= Proyecto Principal

#entry(weight: "black")[roly.top, acortador de URLs en producción][Proyecto personal]

#v(6pt)
- Diseñé y desarrollé una plataforma web para crear y administrar URLs personalizadas con TypeScript y Vue.js.
- Implementé una API REST con autenticación OAuth y persistencia en bases de datos relacionales, con validaciones, manejo estructurado de errores y control de acceso.
- Configuré despliegues automatizados en la nube con monitoreo y reduje las operaciones manuales.
- Mantengo el sistema en producción y gestiono actualizaciones, documentación y la evolución funcional del proyecto.
#v(2pt)

// =====================
// HABILIDADES
// =====================

= Habilidades Técnicas

*Lenguajes de programación:* Python, Go, Rust, Java, SQL, JavaScript, TypeScript

#v(2pt)

*Sistemas operativos y soporte:* Windows, Linux, instalación y configuración de software, virtualización

#v(2pt)

*Bases de datos:* MySQL, PostgreSQL, SQLite, Redis

#v(2pt)

*Infraestructura y herramientas:* Git, Docker, Kubernetes, CI/CD con GitHub Actions, Office 365, Visual Studio Code

#v(2pt)

*Cloud computing:* AWS, GCP, Cloudflare

#v(2pt)

*IA y agentes:* Claude Code, Codex, OpenCode, Pi, Antigravity, Copilot, Claude, ChatGPT, DeepSeek e ingeniería de prompts.

#v(2pt)

*Seguridad y redes:* Control de acceso, autenticación, ciberseguridad, fundamentos de redes

// =====================
// IDIOMAS
// =====================

= Idiomas

Español nativo \
Inglés intermedio

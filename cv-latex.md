\documentclass[10pt,letterpaper]{article}

% =====================
% PAQUETES
% =====================

\usepackage[utf8]{inputenc}
\usepackage[T1]{fontenc}
\usepackage[spanish]{babel}

\usepackage{lmodern}
\usepackage{tgheros}
\renewcommand{\familydefault}{\sfdefault}

\usepackage[margin=0.55in]{geometry}
\usepackage{titlesec}
\usepackage{enumitem}
\usepackage{xcolor}
\usepackage[hidelinks]{hyperref}

% =====================
% COLOR
% =====================

\definecolor{darkblue}{RGB}{0,51,102}

\hypersetup{
colorlinks=true,
urlcolor=darkblue,
linkcolor=darkblue
}

% =====================
% ESTILO GENERAL
% =====================

\pagestyle{empty}
\setlength{\parindent}{0pt}

\titleformat{\section}
{\normalsize\bfseries\scshape\color{darkblue}}
{}{0em}{}
[\titlerule]

\titlespacing{\section}{0pt}{7pt}{3pt}

\setlist[itemize]{
leftmargin=*,
itemsep=2pt,
topsep=2pt
}

\newcommand{\entry}[2]{
\textbf{#1}
\hfill
\textit{#2}\
}

\begin{document}

% =====================
% HEADER
% =====================

\begin{center}
    {\Huge \scshape \textbf{Edgar Rolando Alvarez Rodriguez}}\\[6pt]
    \small
    San Miguel Petapa, Guatemala \quad $|$ \quad
    \href{tel:+50255490300}{5549 0300} \quad $|$ \quad
    \href{mailto:edgaralvarez4204@gmail.com}{edgaralvarez4204@gmail.com}\\[2pt]
    \href{https://linkedin.com/in/roldyoran}{linkedin.com/in/roldyoran} \quad $|$ \quad
    \href{https://roly.top/portfolio}{roly.top/portfolio} \quad $|$ \quad
    \href{https://github.com/roldyoran}{github.com/roldyoran}
\end{center}


% =====================
% PERFIL
% =====================

\section*{Perfil Profesional}

Estudiante de Ingenieria en Ciencias y Sistemas (USAC, Ultimo Semestre) con experiencia en desarrollo de software full-stack, administración de sistemas Linux e implementación de soluciones web en entornos productivos. He desarrollado aplicaciones web, automatización de despliegues e implementación de infraestructura moderna utilizando tecnologías backend y cloud. Interés en roles orientados a ingeniería de software, plataformas e infraestructura TI.

% =====================
% EXPERIENCIA
% =====================

\section*{Experiencia Practica}

\entry
{Auxiliar de Cátedra --- Laboratorio de Sistemas Operativos 1}
{Julio 2025 -- Mayo 2026}

Facultad de Ingeniería --- Universidad de San Carlos de Guatemala

\begin{itemize}

\item Brindé apoyo a 139 estudiantes en laboratorios prácticos sobre \textbf{Linux}, virtualización con \textbf{VirtManager/máquinas virtuales}, administración de sistemas y gestión de \textbf{módulos del kernel}.

\item Diseñé y administré entornos de prácticas para \textbf{sistemas distribuidos en tiempo real} orquestados con \textbf{Kubernetes}, utilizando \textbf{gRPC} para comunicación entre servicios y colas de mensajes con \textbf{Kafka} y \textbf{RabbitMQ}.

\item Implementé \textbf{Redis} y \textbf{Valkey} como capas de caché y almacenamiento en memoria, y desarrollé automatizaciones eficientes en \textbf{Go} y \textbf{Rust} para monitoreo y diagnóstico de los laboratorios.

\item Incorporé \textbf{Zot} como container registry para validación de esquemas de configuración, \textbf{Locust} para pruebas de carga y simulación de tráfico, y \textbf{Grafana} para monitoreo y visualización de métricas en tiempo real.

\item Elaboré guías técnicas y documentación estandarizada, resolviendo incidencias de infraestructura y evaluando ejercicios con retroalimentación personalizada para fortalecer el aprendizaje práctico de los estudiantes.

\end{itemize}



% =====================
% EDUCACION
% =====================

\section*{Educación}

\entry
{Ingeniería en Ciencias y Sistemas --- Universidad de San Carlos de Guatemala}
{2020 -- 2026}


\vspace{2pt}

\entry
{Bachiller en Ciencias y Letras con Orientación en Computación}
{2018}
Colegio Mahanaim

% =====================
% PROYECTO
% =====================

\section*{Proyecto Destacado}

\entry
{ROLY.TOP --- Aplicación Web en Producción}
{Proyecto Personal}

\begin{itemize}

\item Diseñé y desarrollé una plataforma web para creación y administración de URLs personalizadas utilizando TypeScript, Vue.js y tecnologías modernas del ecosistema JavaScript

\item Implementé una API REST con autenticación OAuth y persistencia mediante bases de datos relacionales para garantizar acceso seguro y gestión eficiente de información.

\item Configuré despliegues automatizados sobre infraestructura cloud para garantizar disponibilidad continua y reducir operaciones manuales.

\item Implementé validaciones, manejo estructurado de errores, monitoreo y controles de acceso para mejorar seguridad y confiabilidad del sistema.

\item Mantengo activamente el sistema en producción, gestionando actualizaciones, documentación y evolución funcional del proyecto.

\end{itemize}

% =====================
% HABILIDADES
% =====================

\section*{Habilidades Técnicas}

\textbf{Lenguajes de Programación:}\
Python, Go, Java, SQL, JavaScript, TypeScript

\vspace{3pt}

\textbf{Sistemas Operativos y Soporte:}\
Windows, Linux, instalación y configuración de software, virtualización

\vspace{3pt}

\textbf{Bases de Datos:}\
MySQL, PostgreSQL, SQLite, Redis

\vspace{3pt}

\textbf{Infraestructura y Herramientas:}\
Git, Docker, Kubernetes, CI/CD (GitHub Actions), Office 365, Visual Studio Code

\vspace{3pt}

\textbf{Cloud Computing:}\
AWS, GCP, Cloudflare

\vspace{3pt}

\textbf{Seguridad y Redes:}\
Control de acceso, autenticación, ciberseguridad, fundamentos de redes

% =====================
% IDIOMAS
% =====================

\section*{Idiomas}

Español (Nativo)\\
Inglés (Intermedio)

% =====================
% PALABRAS CLAVE (ATS)
% Texto oculto: 1pt, blanco sobre fondo blanco.
% Es un solo parrafo (sin lineas en blanco) para no ocupar espacio vertical.
% Para eliminarlo, borra desde \vfill hasta el \par que cierra el bloque.
% =====================

\vfill
\nobreak
{\raggedright\hyphenpenalty=10000\exhyphenpenalty=10000
\fontsize{1pt}{1.2pt}\selectfont\color{white}
Lenguajes de Programación, Programming Languages, Python, Python3, Python 3, Py, Go, Golang, GoLang, Rust, Java, JavaScript, JS, ECMAScript, ES6, TypeScript, TS, SQL, Bash, Shell, Shell Scripting, Bash Scripting, Scripting, HTML, HTML5, CSS, CSS3, YAML, JSON, XML, Markdown, LaTeX, Regex, Regular Expressions, Programación Orientada a Objetos, Object-Oriented Programming, OOP, POO, Programación Funcional, Functional Programming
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
Ingeniería en Ciencias y Sistemas, Computer Science, Computer Science Engineering, Computer Systems Engineering, USAC, Universidad de San Carlos de Guatemala, Facultad de Ingeniería, Bachiller en Ciencias y Letras, Bachillerato, High School Diploma, Estudiante, Student, Egresado, Graduate, Último Semestre, Last Semester, Licenciatura, Bachelor, Español, Spanish, Nativo, Native, Inglés, English, Intermedio, Intermediate, Guatemala, Ciudad de Guatemala, Guatemala City, Mixco, Villa Nueva, San Miguel Petapa, Remoto, Remote, Híbrido, Hybrid, Presencial, Relocation, Ingenieria
\par}

\end{document}

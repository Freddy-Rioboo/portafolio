/**
 * Lightweight Bilingual i18n Engine (EN default / ES instant toggle)
 * Updates text content, placeholders, aria/alt attributes, <html lang>, <title>, and SEO meta tags.
 */
const PORTFOLIO_I18N = {
    en: {
        // Page SEO Metadata
        "meta.index.title": "Freddy Riobo | Python Backend & Full-Stack Developer · AI Workflows",
        "meta.index.description": "Freddy Riobo — Python Backend & Full-Stack Developer in A Coruña, Spain. Building production web architectures, clinical SaaS platforms (Prescriba.net), and LLM-powered workflows with Python, Flask, PostgreSQL, and n8n.",
        "meta.projects.title": "Projects — Freddy Riobo | Python Backend, SaaS & AI Workflows",
        "meta.projects.description": "Production clinical SaaS applications, GPT-4 + n8n conversational agents, e-learning platforms, and custom web architectures engineered by Freddy Riobo.",
        "meta.services.title": "Engineering & AI Automation Services — Freddy Riobo",
        "meta.services.description": "Custom Python backend & web application engineering, n8n + LLM workflow automation, and conversational AI agents by Freddy Riobo.",

        // Navigation
        "nav.about": "About",
        "nav.principles": "Principles",
        "nav.projects": "Projects",
        "nav.experience": "Experience",
        "nav.education": "Education",
        "nav.skills": "Skills",
        "nav.services": "Services",
        "nav.contact": "Contact",

        // Hero Section
        "hero.kicker": "Available for Backend, Full-Stack & AI Roles · A Coruña & EU Remote",
        "hero.subtitle": "Python Backend & Full-Stack Developer | AI Workflows & Orchestrated Development",
        "hero.description": "Building production web architectures, clinical SaaS platforms, and LLM-powered workflows with Python, Flask, PostgreSQL, and n8n—combining AI coding agents with strict human review and security auditing.",
        "hero.cta_projects": "View Projects",
        "hero.cta_contact": "Contact Me",
        "hero.badge": "A Coruña, Spain",

        // About & Engineering Principles
        "about.kicker": "Profile & Architecture",
        "about.heading_1": "About",
        "about.heading_2": "Me",
        "about.p1": "I am a Python Backend & Full-Stack Developer based in A Coruña, Spain, focused on building reliable, secure software that solves real operational challenges. I created and architected Prescriba.net, a multi-specialty clinical SaaS platform running in production and actively used by physicians.",
        "about.p2": "My engineering workflow combines solid backend architecture (Python, Flask, SQLAlchemy, PostgreSQL) and AI agent automation (n8n + LLMs) with AI-orchestrated development under strict human quality control and security auditing. My background as a university technology professor strengthens my technical communication, documentation rigor, and ability to translate business needs into software within Agile teams.",
        "about.chip_1": "A Coruña, Spain · EU Remote",
        "about.chip_2": "Production SaaS & Backend",
        "about.chip_3": "AI Workflows & Agile",
        "principles.title": "Engineering Principles",
        "principles.subtitle": "Core standards guiding every system I design, review, and ship to production:",
        "principles.1.title": "Security & Data Privacy First",
        "principles.1.desc": "Application-level encryption (AES-GCM), strict input validation, and hardened production environments.",
        "principles.2.title": "Production-Grade Architecture",
        "principles.2.desc": "Maintainable modular code, controlled database migrations, and reliable runtime performance.",
        "principles.3.title": "AI-Orchestrated Productivity",
        "principles.3.desc": "Structured technical planning, human security auditing, and strict quality control over AI-assisted code.",
        "principles.4.title": "User-Centered Execution",
        "principles.4.desc": "Clear, intuitive software purpose-built to solve real clinical and business workflows.",

        // Projects Section (Shared Index & Projects Page)
        "projects.kicker": "Production Systems",
        "projects.heading_1": "Featured",
        "projects.heading_2": "Projects",
        "projects.intro": "Production platforms, LLM-powered automation systems, and custom web architectures.",
        "projects.view_project": "View Live Project",
        "projects.view_all": "Explore Full Project Catalog",
        "projects.prescriba.badge": "Flagship Production SaaS",
        "projects.prescriba.title": "Prescriba.net",
        "projects.prescriba.desc": "Multi-specialty clinical SaaS platform in production used by practicing physicians. Python backend (Flask, SQLAlchemy) and PostgreSQL (80+ Alembic migrations deployed on Render), application-level AES-GCM encryption for medical records, automated ultrasound PDF report parsing (pdfplumber), dynamic medical reports (ReportLab), Cloudflare R2 storage, and AI-assisted clinical workflows. Under continuous architectural refactoring and security hardening.",
        "projects.mundovision.badge": "AI Agent + Web",
        "projects.mundovision.title": "Mundo Visión Centro Óptico",
        "projects.mundovision.desc": "Mobile-First responsive One-Page website integrated with a production conversational AI agent powered by GPT-4 and n8n connected to WhatsApp for automated customer support and appointment booking.",
        "projects.modoconsciente.badge": "E-Learning Platform",
        "projects.modoconsciente.title": "Modo Consciente (E-Learning Platform)",
        "projects.modoconsciente.desc": "Web application for selling and managing online courses with user registration and authentication, cloud content management, and a student dashboard to track progress and enroll in new programs.",
        "projects.charleston.badge": "Bilingual Corporate Web",
        "projects.charleston.title": "Charleston Custom Painting",
        "projects.charleston.desc": "Fast, custom bilingual (EN/ES) responsive corporate website for a U.S.-based company, designed in Figma and built with clean HTML, CSS, and JavaScript.",

        // Additional Projects Page Content
        "projects_page.hero_1": "Engineering",
        "projects_page.hero_2": "Portfolio",
        "projects_page.hero_sub": "Production SaaS platforms, conversational AI workflows, e-learning systems, and responsive web applications built for real users.",
        "projects_page.lead_title": "Software engineered for reliability, security, and real business impact",
        "projects_page.lead_desc": "From encrypted multi-specialty medical platforms in PostgreSQL to automated WhatsApp agents in n8n and custom web platforms.",
        "projects_page.filter_all": "All",
        "projects_page.filter_fullstack": "Full-Stack & SaaS",
        "projects_page.filter_ai": "AI & Automation",
        "projects_page.filter_frontend": "Frontend & Web",
        "projects.menalca.badge": "Corporate Web + AI",
        "projects.menalca.title": "Inspecciones Menalca",
        "projects.menalca.desc": "Multi-page corporate website redesign for an industrial non-destructive testing (NDT) inspection and certification firm, featuring clear service architecture and automated WhatsApp customer routing.",
        "projects.sinideas.badge": "SEO & UX Web",
        "projects.sinideas.title": "Sin Ideas Agency",
        "projects.sinideas.desc": "Mobile-first commercial website built with technical SEO optimization, high-conversion UX architecture, and 24/7 automated lead capture integration.",
        "projects.upel.badge": "Academic Portal",
        "projects.upel.title": "UPEL-IPB Academic Software Portal",
        "projects.upel.desc": "Institutional web platform architected and directed in collaboration with university students in the Applied Educational Software curriculum at UPEL-IPB.",
        "projects.upel.status": "Academic Program Project",

        // Experience Section
        "exp.kicker": "Career Track",
        "exp.heading_1": "Work",
        "exp.heading_2": "Experience",
        "exp.lead_title": "Production engineering, AI orchestration, and clear technical communication",
        "exp.lead_desc": "Hands-on experience owning end-to-end Python web systems in production, integrating LLM automation workflows, and collaborating with stakeholders in international environments.",
        "exp.chip_1": "Production Ownership",
        "exp.chip_2": "Security & Clean Architecture",
        "exp.chip_3": "Agile Communication",

        "exp.1.role": "Founder & Python Backend Developer",
        "exp.1.company": "Prescriba.net",
        "exp.1.meta": "Apr 2024 – Present · A Coruña, Spain",
        "exp.1.b1": "Architected and maintain a production clinical SaaS backend with Python (Flask, SQLAlchemy) and PostgreSQL, managing 80+ controlled Alembic migrations deployed on Render.",
        "exp.1.b2": "Implemented application-level AES-GCM encryption for clinical records and integrated Cloudflare R2 object storage.",
        "exp.1.b3": "Built automated ultrasound PDF report parsing (pdfplumber), dynamic clinical PDF reports (ReportLab), and AI-assisted medical workflows.",
        "exp.1.b4": "Lead continuous architectural refactoring and security hardening, orchestrating AI coding agents under strict human review.",

        "exp.2.role": "Full-Stack Web & AI Workflow Developer",
        "exp.2.company": "Freelance",
        "exp.2.meta": "Sep 2022 – Present · A Coruña, Spain / Remote",
        "exp.2.b1": "Engineered a production GPT-4 conversational AI agent in n8n integrated with WhatsApp for Mundo Visión Centro Óptico (customer support and automated appointment booking).",
        "exp.2.b2": "Developed the Modo Consciente (modoconsciente.com) e-learning platform featuring user authentication, cloud content delivery, and a student dashboard.",
        "exp.2.b3": "Built custom performance- and SEO-optimized websites for international clients, including Charleston Custom Painting (U.S.) and UPEL-IPB.",

        "exp.3.role": "University Professor — Software & Educational Technology",
        "exp.3.company": "UPEL-IPB",
        "exp.3.meta": "Apr 2026 – Present · Remote",
        "exp.3.b1": "Teach ICT 3 and Applied Educational Software, training university students in digital technologies and structured technical workflows.",
        "exp.3.b2": "Mentor collaborative web development projects and digital documentation practices.",

        // Education & Certifications
        "edu.kicker": "Academic & Verified Credentials",
        "edu.heading_1": "Education &",
        "edu.heading_2": "Certifications",
        "edu.degrees_title": "Academic Education",
        "edu.1.degree": "Master of Psychopedagogy (Socio-Laboral Guidance)",
        "edu.1.school": "Universidade da Coruña (UDC), Spain",
        "edu.1.date": "Oct 2026 – Jun 2027",
        "edu.2.degree": "Official Master's Degree in Music Pedagogy (Educational/Instructional Technology)",
        "edu.2.school": "Universidad Internacional de La Rioja (UNIR), Spain",
        "edu.2.date": "Dec 2023 – Mar 2025",
        "edu.3.degree": "Bachelor's Degree in Music Education",
        "edu.3.school": "UPEL-IPB",
        "edu.3.date": "2008 – 2015",

        "cert.heading": "Verified Certifications",
        "cert.1.title": "Scrum Foundation Professional Certificate (SFPC)",
        "cert.1.issuer": "CertiProf",
        "cert.1.tag": "Agile / Scrum",
        "cert.2.title": "Accessing Web Data with Python: Web Scraping and APIs (Verified Certificate)",
        "cert.2.issuer": "edX",
        "cert.2.tag": "Python & APIs",
        "cert.3.title": "EF SET English Certificate (C1 / Full Professional)",
        "cert.3.issuer": "EF Standard English Test (EF SET)",
        "cert.3.tag": "English C1",
        "cert.4.title": "Introduction to Web Development: HTML & CSS (1/2 & 2/2)",
        "cert.4.issuer": "Google Actívate",
        "cert.4.tag": "Web Development",
        "cert.coursework_label": "Additional Coursework:",
        "cert.coursework_value": "CS50's Web Programming with Python and JavaScript — HarvardX (edX)",

        // Skills & Languages
        "skills.kicker": "Core Stack",
        "skills.heading_1": "Skills &",
        "skills.heading_2": "Technologies",
        "skills.lead_title": "Modern Python backend, AI workflows, and cloud deployment stack",
        "skills.lead_desc": "Focused on building maintainable backend services, relational data models, automated LLM pipelines, and clean web interfaces.",
        "skills.cat_backend": "Backend & Data",
        "skills.list_backend": "Python, Flask, Django, FastAPI, SQLAlchemy, PostgreSQL, Alembic, SQLite, REST APIs",
        "skills.cat_ai": "AI & Automation",
        "skills.list_ai": "AI-Orchestrated Development, n8n, OpenAI & Gemini APIs, LLM Workflows, Conversational Agents",
        "skills.cat_frontend": "Frontend",
        "skills.list_frontend": "HTML5, CSS3, JavaScript, Bootstrap",
        "skills.cat_infra": "Infra & Tools",
        "skills.list_infra": "Docker, Cloudflare R2, Render, DigitalOcean, Git, GitHub, Vercel, Scrum (SFPC)",
        "skills.lang_heading": "Languages",
        "skills.lang_en_name": "English",
        "skills.lang_en_level": "Full Professional (C1)",
        "skills.lang_es_badge": "Native",
        "skills.lang_es_name": "Spanish",
        "skills.lang_es_level": "Native",

        // Contact & Footer
        "contact.kicker": "Direct Contact",
        "contact.heading": "Contact Me",
        "contact.sub": "Looking for a Python Backend, Full-Stack, or AI Workflow Developer in A Coruña or EU Remote? Let's connect.",
        "contact.form.name": "Name",
        "contact.form.email": "Email",
        "contact.form.phone": "Phone",
        "contact.form.message": "Message",
        "contact.form.submit": "Send Message",
        "contact.form.cancel": "Cancel",
        "contact.info.title": "Contact Information",
        "contact.info.email_label": "Email",
        "contact.info.github_label": "GitHub",
        "contact.info.linkedin_label": "LinkedIn",
        "contact.info.location_label": "Location",
        "contact.info.location_value": "A Coruña, Galicia, Spain",
        "contact.info.availability_label": "Availability",
        "contact.info.availability_value": "Open to Full-Time Roles (Backend Python / Full-Stack / AI Workflows — A Coruña & EU Remote)",

        "footer.subtitle": "Python Backend & Full-Stack Developer | AI Workflows & Orchestrated Development",
        "footer.rights": "© 2026 Freddy Riobo. All rights reserved.",

        // Services Page
        "services.kicker": "Capabilities",
        "services.hero_1": "Engineering & AI",
        "services.hero_2": "Services",
        "services.hero_sub": "Backend web applications, LLM workflow automation with n8n, and high-performance websites tailored to real operational goals.",
        "services.heading_1": "How I Can",
        "services.heading_2": "Help You",
        "services.intro": "Practical software engineering and AI automation focused on reliability, security, and measurable time savings.",
        "services.cta_btn": "Request Consultation",
        "services.s1.title": "Custom Web Platforms & SaaS",
        "services.s1.desc": "Full-stack web applications engineered with Python (Flask/Django/FastAPI), PostgreSQL, secure authentication, and cloud storage.",
        "services.s1.b1": "Relational database modeling and controlled migrations.",
        "services.s1.b2": "Role-based authentication, data encryption, and PDF generation.",
        "services.s1.b3": "Cloud deployment on Render, DigitalOcean, Cloudflare R2, or Vercel.",
        "services.s2.title": "AI Agents & Conversational Workflows",
        "services.s2.desc": "Production conversational assistants powered by OpenAI/Gemini and n8n integrated directly with WhatsApp, web chat, or Telegram.",
        "services.s2.b1": "24/7 customer triage, lead qualification, and appointment booking.",
        "services.s2.b2": "Context-aware responses connected to your business rules.",
        "services.s2.b3": "Seamless handoff to human teams when needed.",
        "services.s3.title": "Business Process Automation (n8n + APIs)",
        "services.s3.desc": "Eliminate repetitive administrative work with automated pipelines connecting APIs, databases, PDFs, spreadsheets, and notifications.",
        "services.s3.b1": "Automated document parsing, classification, and data extraction.",
        "services.s3.b2": "Real-time synchronization across CRMs, databases, and email.",
        "services.s3.b3": "Automated alerts and operational reporting.",
        "services.s4.title": "High-Performance Corporate Websites",
        "services.s4.desc": "Fast, responsive, bilingual (EN/ES) websites built with clean code, technical SEO, and modern UX.",
        "services.s4.b1": "Mobile-first responsive design aligned with your brand.",
        "services.s4.b2": "Bilingual EN/ES architecture and Core Web Vitals optimization.",
        "services.s4.b3": "Direct conversion flows via forms and WhatsApp.",
        "services.approach.title": "Engineering Approach",
        "services.approach.desc": "Every engagement combines structured discovery, clean maintainable architecture, and human-audited security.",
        "services.approach.c1_title": "Technical Clarity",
        "services.approach.c1_desc": "Clear scope, data model, and architecture defined before writing code.",
        "services.approach.c2_title": "Production Quality",
        "services.approach.c2_desc": "Secure, documented, and maintainable solutions built to scale.",
        "services.modal.kicker": "Service Inquiry"
    },

    es: {
        // Page SEO Metadata
        "meta.index.title": "Freddy Riobo | Desarrollador Backend Python & Full-Stack · Flujos de IA",
        "meta.index.description": "Freddy Riobo — Desarrollador Backend Python y Full-Stack en A Coruña, España. Arquitecturas web en producción, plataformas SaaS clínicas (Prescriba.net) y flujos con LLMs usando Python, Flask, PostgreSQL y n8n.",
        "meta.projects.title": "Proyectos — Freddy Riobo | Backend Python, SaaS y Flujos de IA",
        "meta.projects.description": "Plataformas SaaS en producción, agentes conversacionales con GPT-4 y n8n, plataformas e-learning y arquitecturas web desarrolladas por Freddy Riobo.",
        "meta.services.title": "Servicios de Ingeniería Web y Automatización IA — Freddy Riobo",
        "meta.services.description": "Desarrollo de aplicaciones web en Python, automatización de flujos con n8n + LLMs y agentes conversacionales de IA por Freddy Riobo.",

        // Navigation
        "nav.about": "Sobre mí",
        "nav.principles": "Principios",
        "nav.projects": "Proyectos",
        "nav.experience": "Experiencia",
        "nav.education": "Educación",
        "nav.skills": "Habilidades",
        "nav.services": "Servicios",
        "nav.contact": "Contacto",

        // Hero Section
        "hero.kicker": "Disponible para roles Backend, Full-Stack e IA · A Coruña y Remoto UE",
        "hero.subtitle": "Desarrollador Backend Python & Full-Stack | Flujos de IA y Desarrollo Orquestado",
        "hero.description": "Construyo arquitecturas web en producción, plataformas SaaS y flujos con LLMs usando Python, Flask, PostgreSQL y n8n, combinando agentes de IA con revisión humana y auditoría de seguridad.",
        "hero.cta_projects": "Ver Proyectos",
        "hero.cta_contact": "Contáctame",
        "hero.badge": "A Coruña, España",

        // About & Engineering Principles
        "about.kicker": "Perfil y Arquitectura",
        "about.heading_1": "Sobre",
        "about.heading_2": "mí",
        "about.p1": "Soy desarrollador Backend Python y Full-Stack basado en A Coruña, España, enfocado en construir software fiable y seguro que resuelva problemas operativos reales. Soy creador y arquitecto de Prescriba.net, una plataforma SaaS clínica multiespecialidad en producción utilizada por médicos reales.",
        "about.p2": "Mi flujo de trabajo combina ingeniería backend sólida (Python, Flask, SQLAlchemy, PostgreSQL) y automatización con agentes de IA (n8n + LLMs) junto con desarrollo orquestado con IA bajo estricto control de calidad humano y auditoría de seguridad. Mi trayectoria como docente universitario de tecnología refuerza mi comunicación técnica clara, documentación rigurosa y traducción efectiva de necesidades de negocio a software en equipos Agile.",
        "about.chip_1": "A Coruña, España · Remoto UE",
        "about.chip_2": "SaaS en Producción & Backend",
        "about.chip_3": "Flujos de IA & Agile",
        "principles.title": "Principios de Ingeniería",
        "principles.subtitle": "Estándares técnicos que guían cada sistema que diseño, audito y despliego en producción:",
        "principles.1.title": "Security & Data Privacy First",
        "principles.1.desc": "Cifrado a nivel de aplicación (AES-GCM), validación estricta de datos y entornos de producción seguros.",
        "principles.2.title": "Production-Grade Architecture",
        "principles.2.desc": "Código modular mantenible, migraciones de base de datos controladas y rendimiento sólido.",
        "principles.3.title": "AI-Orchestrated Productivity",
        "principles.3.desc": "Planificación técnica estructurada, auditoría humana y control de calidad estricto sobre código generado por IA.",
        "principles.4.title": "User-Centered Execution",
        "principles.4.desc": "Software claro e intuitivo orientado a resolver flujos de trabajo clínicos y de negocio reales.",

        // Projects Section (Shared Index & Projects Page)
        "projects.kicker": "Sistemas en Producción",
        "projects.heading_1": "Mis",
        "projects.heading_2": "Proyectos",
        "projects.intro": "Plataformas SaaS en producción, sistemas de automatización con LLMs y arquitecturas web a medida.",
        "projects.view_project": "Ver Proyecto en Vivo",
        "projects.view_all": "Ver Catálogo Completo de Proyectos",
        "projects.prescriba.badge": "Proyecto Estrella · SaaS en Producción",
        "projects.prescriba.title": "Prescriba.net",
        "projects.prescriba.desc": "Plataforma SaaS clínica multiespecialidad en producción utilizada por médicos reales. Backend en Python (Flask, SQLAlchemy) y PostgreSQL (+80 migraciones con Alembic desplegadas en Render), cifrado AES-GCM a nivel de aplicación para historiales clínicos, lectura automática de informes ecográficos en PDF (pdfplumber), reportes médicos dinámicos (ReportLab), almacenamiento en Cloudflare R2 y flujos clínicos asistidos por IA. En refactorización continua de arquitectura y refuerzo de seguridad.",
        "projects.mundovision.badge": "Agente IA + Web",
        "projects.mundovision.title": "Mundo Visión Centro Óptico",
        "projects.mundovision.desc": "Sitio web responsivo Mobile-First One-Page integrado con un agente conversacional en producción basado en GPT-4 y n8n conectado a WhatsApp para atención al cliente y reserva automática de citas.",
        "projects.modoconsciente.badge": "Plataforma E-Learning",
        "projects.modoconsciente.title": "Modo Consciente (Plataforma E-Learning)",
        "projects.modoconsciente.desc": "Aplicación web para venta y gestión de cursos online con registro y autenticación de usuarios, gestión de contenido en la nube y panel de alumnos para consultar progreso y adquirir nuevos cursos.",
        "projects.charleston.badge": "Web Corporativa Bilingüe",
        "projects.charleston.title": "Charleston Custom Painting",
        "projects.charleston.desc": "Sitio web corporativo bilingüe (EN/ES), rápido y responsivo a medida para empresa en EE. UU., diseñado en Figma y desarrollado en HTML, CSS y JavaScript limpio.",

        // Additional Projects Page Content
        "projects_page.hero_1": "Portafolio de",
        "projects_page.hero_2": "Proyectos",
        "projects_page.hero_sub": "Plataformas SaaS en producción, flujos conversacionales con IA, sistemas e-learning y aplicaciones web responsivas en operación real.",
        "projects_page.lead_title": "Software diseñado con foco en fiabilidad, seguridad e impacto real",
        "projects_page.lead_desc": "Desde plataformas médicas multiespecialidad cifradas sobre PostgreSQL hasta agentes automatizados en WhatsApp con n8n y plataformas web a medida.",
        "projects_page.filter_all": "Todos",
        "projects_page.filter_fullstack": "Full-Stack & SaaS",
        "projects_page.filter_ai": "IA & Automatización",
        "projects_page.filter_frontend": "Frontend & Web",
        "projects.menalca.badge": "Web Corporativa + IA",
        "projects.menalca.title": "Inspecciones Menalca",
        "projects.menalca.desc": "Rediseño web corporativo multipágina para empresa de inspección y certificación industrial de ensayos no destructivos (NDT), con arquitectura clara de servicios y canal automatizado de atención por WhatsApp.",
        "projects.sinideas.badge": "Web SEO & UX",
        "projects.sinideas.title": "Agencia Sin Ideas",
        "projects.sinideas.desc": "Sitio web comercial Mobile-First desarrollado con optimización SEO técnica, arquitectura UX orientada a conversión y captación automatizada 24/7.",
        "projects.upel.badge": "Portal Académico",
        "projects.upel.title": "Portal Académico de Software UPEL-IPB",
        "projects.upel.desc": "Plataforma web institucional cuya arquitectura, componentes y flujo colaborativo dirijo junto a los estudiantes de Software Aplicado a la Educación en la UPEL-IPB.",
        "projects.upel.status": "Proyecto Académico Institucional",

        // Experience Section
        "exp.kicker": "Trayectoria Profesional",
        "exp.heading_1": "Experiencia",
        "exp.heading_2": "Laboral",
        "exp.lead_title": "Ingeniería en producción, orquestación de IA y comunicación técnica clara",
        "exp.lead_desc": "Experiencia real liderando sistemas web Python de extremo a extremo en producción, integrando flujos automatizados con LLMs y colaborando con clientes y equipos internacionales.",
        "exp.chip_1": "Sistemas en Producción",
        "exp.chip_2": "Seguridad y Arquitectura Limpia",
        "exp.chip_3": "Comunicación Agile",

        "exp.1.role": "Founder & Python Backend Developer",
        "exp.1.company": "Prescriba.net",
        "exp.1.meta": "Abr 2024 – Presente · A Coruña, España",
        "exp.1.b1": "Arquitectura y mantenimiento backend en Python (Flask, SQLAlchemy) y PostgreSQL, gestionando +80 migraciones controladas con Alembic desplegadas en Render.",
        "exp.1.b2": "Implementación de cifrado AES-GCM a nivel de aplicación para historiales clínicos y almacenamiento en la nube con Cloudflare R2.",
        "exp.1.b3": "Procesamiento automático de informes ecográficos en PDF (pdfplumber), generación dinámica de reportes médicos (ReportLab) e IA clínica integrada.",
        "exp.1.b4": "Refactorización continua y hardening de seguridad orquestando agentes de IA bajo revisión humana estricta.",

        "exp.2.role": "Full-Stack Web & AI Workflow Developer",
        "exp.2.company": "Freelance",
        "exp.2.meta": "Sep 2022 – Presente · A Coruña, España / Remoto",
        "exp.2.b1": "Desarrollo y puesta en producción de agente conversacional con GPT-4 en n8n conectado a WhatsApp para Mundo Visión Centro Óptico (atención y reserva automática de citas).",
        "exp.2.b2": "Desarrollo de la plataforma e-learning Modo Consciente (modoconsciente.com) con autenticación de usuarios, contenido en la nube y panel de progreso.",
        "exp.2.b3": "Desarrollo de sitios y aplicaciones web a medida optimizados para rendimiento y SEO para clientes internacionales (Charleston Custom Painting, UPEL-IPB, entre otros).",

        "exp.3.role": "University Professor — Software & Educational Technology",
        "exp.3.company": "UPEL-IPB",
        "exp.3.meta": "Abr 2026 – Presente · Remoto",
        "exp.3.b1": "Docencia universitaria en TIC 3 y Software aplicado a la educación.",
        "exp.3.b2": "Mentoría técnica en flujos de trabajo digitales y proyectos web colaborativos.",

        // Education & Certifications
        "edu.kicker": "Formación y Credenciales",
        "edu.heading_1": "Educación y",
        "edu.heading_2": "Certificaciones",
        "edu.degrees_title": "Formación Académica",
        "edu.1.degree": "Máster Universitario en Psicopedagogía (Orientación Sociolaboral)",
        "edu.1.school": "Universidade da Coruña (UDC), España",
        "edu.1.date": "Oct 2026 – Jun 2027",
        "edu.2.degree": "Máster Universitario Oficial en Pedagogía Musical (Tecnología Educativa)",
        "edu.2.school": "Universidad Internacional de La Rioja (UNIR), España",
        "edu.2.date": "Dic 2023 – Mar 2025",
        "edu.3.degree": "Profesor / Licenciado en Educación Musical",
        "edu.3.school": "UPEL-IPB",
        "edu.3.date": "2008 – 2015",

        "cert.heading": "Certificaciones Verificables",
        "cert.1.title": "Scrum Foundation Professional Certificate (SFPC)",
        "cert.1.issuer": "CertiProf",
        "cert.1.tag": "Agile / Scrum",
        "cert.2.title": "Accessing Web Data with Python: Web Scraping and APIs (Certificado Verificado)",
        "cert.2.issuer": "edX",
        "cert.2.tag": "Python & APIs",
        "cert.3.title": "EF SET English Certificate (C1 / Competencia Profesional Completa)",
        "cert.3.issuer": "EF Standard English Test (EF SET)",
        "cert.3.tag": "Inglés C1",
        "cert.4.title": "Introducción al Desarrollo Web: HTML y CSS (1/2 y 2/2)",
        "cert.4.issuer": "Google Actívate",
        "cert.4.tag": "Desarrollo Web",
        "cert.coursework_label": "Formación complementaria:",
        "cert.coursework_value": "CS50's Web Programming with Python and JavaScript — HarvardX (edX)",

        // Skills & Languages
        "skills.kicker": "Stack Tecnológico",
        "skills.heading_1": "Habilidades y",
        "skills.heading_2": "Tecnologías",
        "skills.lead_title": "Stack moderno en Python Backend, flujos con IA y despliegue en la nube",
        "skills.lead_desc": "Enfocado en construir servicios backend mantenibles, modelos relacionales sólidos, automatizaciones con LLMs e interfaces web limpias.",
        "skills.cat_backend": "Backend & Data",
        "skills.list_backend": "Python, Flask, Django, FastAPI, SQLAlchemy, PostgreSQL, Alembic, SQLite, REST APIs",
        "skills.cat_ai": "IA y Automatización",
        "skills.list_ai": "Desarrollo Orquestado con IA, n8n, APIs de OpenAI y Gemini, Flujos con LLMs, Agentes Conversacionales",
        "skills.cat_frontend": "Frontend",
        "skills.list_frontend": "HTML5, CSS3, JavaScript, Bootstrap",
        "skills.cat_infra": "Infraestructura y Herramientas",
        "skills.list_infra": "Docker, Cloudflare R2, Render, DigitalOcean, Git, GitHub, Vercel, Scrum (SFPC)",
        "skills.lang_heading": "Idiomas",
        "skills.lang_en_name": "Inglés",
        "skills.lang_en_level": "Competencia Profesional Completa (C1)",
        "skills.lang_es_badge": "Nativo",
        "skills.lang_es_name": "Español",
        "skills.lang_es_level": "Nativo",

        // Contact & Footer
        "contact.kicker": "Contacto Directo",
        "contact.heading": "Contáctame",
        "contact.sub": "¿Buscas un Desarrollador Backend Python, Full-Stack o de Flujos de IA en A Coruña o Remoto en la UE? Hablemos.",
        "contact.form.name": "Nombre",
        "contact.form.email": "Email",
        "contact.form.phone": "Teléfono",
        "contact.form.message": "Mensaje",
        "contact.form.submit": "Enviar Mensaje",
        "contact.form.cancel": "Cancelar",
        "contact.info.title": "Información de Contacto",
        "contact.info.email_label": "Email",
        "contact.info.github_label": "GitHub",
        "contact.info.linkedin_label": "LinkedIn",
        "contact.info.location_label": "Ubicación",
        "contact.info.location_value": "A Coruña, Galicia, España",
        "contact.info.availability_label": "Disponibilidad",
        "contact.info.availability_value": "Disponible para incorporación (Backend Python / Full-Stack / AI Workflows — A Coruña y Remoto UE)",

        "footer.subtitle": "Desarrollador Backend Python & Full-Stack | Flujos de IA y Desarrollo Orquestado",
        "footer.rights": "© 2026 Freddy Riobo. Todos los derechos reservados.",

        // Services Page
        "services.kicker": "Soluciones",
        "services.hero_1": "Servicios de",
        "services.hero_2": "Ingeniería e IA",
        "services.hero_sub": "Aplicaciones web en Python, automatización de procesos con n8n + LLMs y sitios web de alto rendimiento orientados a resultados operativos.",
        "services.heading_1": "Cómo puedo",
        "services.heading_2": "ayudarte",
        "services.intro": "Ingeniería de software práctica y automatización con IA enfocadas en fiabilidad, seguridad y ahorro medible de tiempo.",
        "services.cta_btn": "Solicitar Consulta",
        "services.s1.title": "Plataformas Web a Medida y SaaS",
        "services.s1.desc": "Aplicaciones web full-stack desarrolladas con Python (Flask/Django/FastAPI), PostgreSQL, autenticación segura y almacenamiento cloud.",
        "services.s1.b1": "Modelado de bases de datos relacionales y migraciones controladas.",
        "services.s1.b2": "Autenticación de usuarios, cifrado de datos y generación dinámica de PDFs.",
        "services.s1.b3": "Despliegue en Render, DigitalOcean, Cloudflare R2 o Vercel.",
        "services.s2.title": "Agentes de IA y Flujos Conversacionales",
        "services.s2.desc": "Asistentes conversacionales en producción basados en OpenAI/Gemini y n8n integrados en WhatsApp, web o Telegram.",
        "services.s2.b1": "Atención 24/7, cualificación de clientes y reserva automática de citas.",
        "services.s2.b2": "Respuestas contextuales alineadas a las reglas de tu negocio.",
        "services.s2.b3": "Derivación fluida a atención humana cuando se requiere.",
        "services.s3.title": "Automatización de Procesos (n8n + APIs)",
        "services.s3.desc": "Eliminación de tareas administrativas repetitivas conectando APIs, bases de datos, lectura de PDFs, hojas de cálculo y alertas.",
        "services.s3.b1": "Extracción y clasificación automática de datos y documentos.",
        "services.s3.b2": "Sincronización en tiempo real entre bases de datos, CRM y correo.",
        "services.s3.b3": "Alertas operativas y reportes automatizados.",
        "services.s4.title": "Sitios Web Corporativos de Alto Rendimiento",
        "services.s4.desc": "Sitios web rápidos, responsivos y bilingües (EN/ES) con código limpio, SEO técnico y experiencia de usuario moderna.",
        "services.s4.b1": "Diseño responsivo Mobile-First alineado a tu identidad profesional.",
        "services.s4.b2": "Arquitectura bilingüe EN/ES y optimización de velocidad de carga.",
        "services.s4.b3": "Flujos claros de conversión mediante formularios y WhatsApp.",
        "services.approach.title": "Enfoque de Ingeniería",
        "services.approach.desc": "Cada proyecto combina levantamiento técnico claro, arquitectura mantenible y revisión humana de seguridad.",
        "services.approach.c1_title": "Claridad Técnica",
        "services.approach.c1_desc": "Alcance, modelo de datos y arquitectura definidos antes de escribir código.",
        "services.approach.c2_title": "Calidad de Producción",
        "services.approach.c2_desc": "Soluciones seguras, documentadas y fáciles de escalar a medio y largo plazo.",
        "services.modal.kicker": "Solicitud de Servicio"
    }
};

(function initPortfolioI18n() {
    const STORAGE_KEY = "freddy_portfolio_lang";
    const DEFAULT_LANG = "en";

    function getSavedLang() {
        try {
            const saved = localStorage.getItem(STORAGE_KEY);
            if (saved === "en" || saved === "es") {
                return saved;
            }
        } catch (_) {
            // Ignore storage errors in restricted browsing modes
        }
        return DEFAULT_LANG;
    }

    function saveLang(lang) {
        try {
            localStorage.setItem(STORAGE_KEY, lang);
        } catch (_) {
            // Ignore storage errors
        }
    }

    function applyLanguage(lang) {
        const activeLang = PORTFOLIO_I18N[lang] ? lang : DEFAULT_LANG;
        const dict = PORTFOLIO_I18N[activeLang];

        // 1. Update <html lang="...">
        document.documentElement.lang = activeLang;

        // 2. Update <title> and <meta name="description"> + Open Graph tags
        const pageKey = document.body.dataset.page || "index";
        const titleKey = `meta.${pageKey}.title`;
        const descKey = `meta.${pageKey}.description`;

        if (dict[titleKey]) {
            document.title = dict[titleKey];
            const ogTitle = document.querySelector('meta[property="og:title"]');
            if (ogTitle) ogTitle.setAttribute("content", dict[titleKey]);
        }
        if (dict[descKey]) {
            const metaDesc = document.querySelector('meta[name="description"]');
            if (metaDesc) metaDesc.setAttribute("content", dict[descKey]);
            const ogDesc = document.querySelector('meta[property="og:description"]');
            if (ogDesc) ogDesc.setAttribute("content", dict[descKey]);
        }

        // 3. Update all [data-i18n] elements
        document.querySelectorAll("[data-i18n]").forEach((el) => {
            const key = el.getAttribute("data-i18n");
            if (dict[key] !== undefined) {
                el.textContent = dict[key];
            }
        });

        // 4. Update placeholders if any [data-i18n-placeholder]
        document.querySelectorAll("[data-i18n-placeholder]").forEach((el) => {
            const key = el.getAttribute("data-i18n-placeholder");
            if (dict[key] !== undefined) {
                el.setAttribute("placeholder", dict[key]);
            }
        });

        // 5. Update language toggle button active states
        document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
            const btnLang = btn.getAttribute("data-lang-switch");
            const isActive = btnLang === activeLang;
            btn.classList.toggle("active", isActive);
            btn.setAttribute("aria-pressed", isActive ? "true" : "false");
        });

        window.currentPortfolioLang = activeLang;
        document.dispatchEvent(new CustomEvent("portfolio:langchange", { detail: { lang: activeLang } }));
    }

    window.setPortfolioLanguage = function (lang) {
        if (!PORTFOLIO_I18N[lang]) return;
        saveLang(lang);
        applyLanguage(lang);
    };

    document.addEventListener("DOMContentLoaded", () => {
        document.querySelectorAll("[data-lang-switch]").forEach((btn) => {
            btn.addEventListener("click", () => {
                const targetLang = btn.getAttribute("data-lang-switch");
                window.setPortfolioLanguage(targetLang);
            });
        });

        applyLanguage(getSavedLang());
    });
})();

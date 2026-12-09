// Textos en los dos idiomas. Las claves "project.<key>.*" alimentan las tarjetas de projects.js.
window.I18N = {
  es: {
    "nav.projects": "Proyectos", "nav.experience": "Experiencia", "nav.skills": "Skills", "nav.contact": "Contacto",
    "hero.eyebrow": "Desarrollador de software",
    "hero.title": "Construyo aplicaciones web y las llevo a producción.",
    "hero.lead": "Me enfoco en backend con Python y en todo lo que rodea al código: tests, contenedores, CI y despliegue.",
    "hero.cta1": "Ver proyectos", "hero.cta2": "Contacto",
    "projects.title": "Proyectos",
    "project.live": "Ver en vivo", "project.repo": "Código",
    "project.taskhud.name": "TaskHUD",
    "project.taskhud.summary": "Tablero Kanban colaborativo con proyectos, roles, comentarios, feed de actividad y notificaciones. Desplegado en producción.",
    "project.taskhud.points": [
      "API REST con FastAPI y SQLAlchemy 2, autenticación JWT, roles de propietario y miembro, y migraciones con Alembic.",
      "Seguridad: límite de intentos por persona, cabeceras y CSP, validación de la clave secreta al arrancar.",
      "160 tests con pytest y 48 de punta a punta con Cypress, ejecutados en GitHub Actions en cada cambio.",
      "Docker y manifiestos de Kubernetes (Kustomize), probados en CI con un clúster kind.",
      "Migraciones seguras con varias réplicas mediante un candado consultivo de PostgreSQL."
    ],
    "exp.title": "Experiencia y formación",
    "exp.g.when": "[Fechas de la pasantía]",
    "exp.g.text": "[Tu puesto y 1-2 líneas de qué hiciste y con qué tecnologías.]",
    "exp.u.when": "[Años de cursada]", "exp.u.title": "Formación universitaria", "exp.u.text": "[Carrera y universidad.]",
    "skills.title": "Skills", "skills.backend": "Backend", "skills.frontend": "Frontend", "skills.devops": "Testing y DevOps",
    "contact.title": "Contacto", "contact.lead": "¿Querés hablar de una oportunidad o ver el código? Escribime.",
    "footer": "Sitio estático, sin cookies ni rastreo."
  },
  en: {
    "nav.projects": "Projects", "nav.experience": "Experience", "nav.skills": "Skills", "nav.contact": "Contact",
    "hero.eyebrow": "Software developer",
    "hero.title": "I build web applications and take them to production.",
    "hero.lead": "I focus on Python backend and everything around the code: tests, containers, CI and deployment.",
    "hero.cta1": "See projects", "hero.cta2": "Contact",
    "projects.title": "Projects",
    "project.live": "Live demo", "project.repo": "Source code",
    "project.taskhud.name": "TaskHUD",
    "project.taskhud.summary": "Collaborative Kanban board with projects, roles, comments, activity feed and notifications. Deployed to production.",
    "project.taskhud.points": [
      "REST API with FastAPI and SQLAlchemy 2, JWT authentication, owner and member roles, and Alembic migrations.",
      "Security: per-person rate limiting, security headers and CSP, secret key validation at startup.",
      "160 pytest tests and 48 end-to-end Cypress tests, run on GitHub Actions on every change.",
      "Docker and Kubernetes manifests (Kustomize), tested in CI on a kind cluster.",
      "Multi-replica-safe migrations using a PostgreSQL advisory lock."
    ],
    "exp.title": "Experience and education",
    "exp.g.when": "[Internship dates]",
    "exp.g.text": "[Your role and 1-2 lines on what you did and with which technologies.]",
    "exp.u.when": "[Years of study]", "exp.u.title": "University studies", "exp.u.text": "[Degree and university.]",
    "skills.title": "Skills", "skills.backend": "Backend", "skills.frontend": "Frontend", "skills.devops": "Testing and DevOps",
    "contact.title": "Contact", "contact.lead": "Want to talk about an opportunity or see the code? Get in touch.",
    "footer": "Static site, no cookies, no tracking."
  }
};

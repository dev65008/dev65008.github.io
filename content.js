// Todo el contenido del sitio vive acá. Para actualizar el CV online, editá este archivo.
// Cada texto tiene versión en inglés (en) y en español (es).

window.SITE = {
  name: "Marcos Daniel González",
  email: "daniel.gonzalez.dev2@gmail.com",
  linkedin: "https://www.linkedin.com/in/daniel-gonz%C3%A1lez-dev2/",
  github: "", // completar cuando tengas repos públicos, ej. "https://github.com/usuario"
  cvUrl: "", // completar si querés un botón para descargar el CV en PDF, ej. "assets/CV_Marcos_Gonzalez.pdf"
  photo: "assets/foto.jpg", // si el archivo no existe, se muestran las iniciales
};

window.CONTENT = {
  en: {
    nav: { about: "About", work: "Work", ai: "AI", experience: "Experience", contact: "Contact", email: "Email me", cv: "Download CV" },
    hero: {
      tag: "> remote · LATAM · GMT-3",
      title: "I build Python backends and AI-powered APIs.",
      lead: "13 years turning business problems into production software: REST APIs with FastAPI and Django, data pipelines, and LLM features that real teams rely on.",
      ctaWork: "See the work",
      ctaEmail: "Send me an email",
      caption: "Posadas, Misiones, Argentina",
    },
    stats: [
      { value: "13", label: "years in software" },
      { value: "9+", label: "years of Python" },
      { value: "100%", label: "remote-ready" },
    ],
    about: {
      kicker: "About",
      title: "From ERP modules to AI-powered backends.",
      paragraphs: [
        "I started in 2013 writing OpenERP (now Odoo) modules in Python and PostgreSQL. Since then I've built enterprise software in PHP, ETL and BI models for an industrial company, and since 2020 I've focused on Python backends.",
        "I've worked inside large teams, like at Globant, building data pipelines for tier-1 banks, and on my own as a freelancer, owning APIs from design to deployment: telemetry processing for an aerospace company and LLM-powered APIs for a growth-marketing company.",
        "Today I also mentor new developers. I care about clean architecture, tests, and understanding what the business actually needs before writing code.",
      ],
    },
    services: {
      kicker: "What I build",
      title: "What I can build for your team",
      items: [
        { title: "REST APIs that hold up", text: "FastAPI and Django REST Framework services on PostgreSQL, with clean architecture, async processing and data validation." },
        { title: "AI features in real products", text: "LLM integrations and specialized agents that work on your own data and documents, built into the product instead of a demo." },
        { title: "Data pipelines and automation", text: "ETL with PySpark and Apache Airflow, and Playwright scrapers that collect and structure data from the web." },
        { title: "Performance and caching", text: "Redis and Memcached caching, schema design and SQL query optimization, so response times stay low as data grows." },
        { title: "Payments and critical systems", text: "Integrations with online payment gateways for systems that process sensitive digital transactions." },
        { title: "Containers, cloud and CI/CD", text: "Docker, GCP and AWS, containers that scale with the workload, and CI/CD with GitHub Actions and Jenkins." },
      ],
    },
    work: {
      kicker: "Work",
      title: "Selected projects",
      intro: "Production systems with real users. Client names are omitted for confidentiality.",
      labels: { challenge: "The challenge", built: "What I built", details: "Under the hood", result: "Result", role: "Role", stack: "Stack" },
      items: [
        {
          tag: "AI · Production",
          title: "Automated tender analysis for an engineering company",
          challenge: "The company's engineers had to review every public tender in Chile to decide which ones were worth pursuing, and each tender came with text notes, scanned PDFs, images and engineering drawings.",
          built: "A platform that collects every tender automatically, classifies it as viable, not viable or needs human review, and sends the engineers a report on how well it fits the company's expertise.",
          details: [
            "Playwright scrapers download all available tender data and attachments on a schedule.",
            "Instead of one general prompt, I proposed and built specialized agents: one for text notes, one for PDFs and images, and one for engineering drawings.",
            "Their outputs are combined into a single feasibility report per tender.",
            "FastAPI and SQLModel backend running on GCP.",
          ],
          result: "With more complete information from every attachment, fewer tenders ended up as \"needs human review\", so engineers could focus on the cases that really needed their judgment.",
          role: "Backend and AI developer",
          stack: ["Python", "FastAPI", "SQLModel", "Playwright", "OpenAI", "GCP"],
        },
        {
          tag: "Aerospace · Data",
          title: "Telemetry processing in a ground segment",
          challenge: "Receive and process telemetry data in the ground segment of an aerospace engineering company, where the data volume changes a lot over time.",
          built: "REST APIs that receive the telemetry, and workflows that process it with containers that scale with the incoming volume.",
          details: [
            "APIs built with Django REST Framework and Flask.",
            "Processing workflows orchestrated with Apache Airflow.",
            "Docker containers started on demand as the data volume grew, and shut down as they were released.",
          ],
          result: "Processing capacity followed the data volume: containers ran only while there was data to process.",
          role: "Backend developer (freelance)",
          stack: ["Python", "Django REST Framework", "Flask", "Apache Airflow", "Docker"],
        },
        {
          tag: "GovTech · Payments",
          title: "Government systems with online payments",
          challenge: "Core government backend systems that process critical digital transactions through online payment gateways.",
          built: "Backend systems integrated with payment gateways, plus Python services alongside the main platform. Today I also mentor the new developers on the team.",
          details: [
            "PHP/Laravel and PostgreSQL as the main platform, with Python (FastAPI) services.",
            "Database schema design and optimization of complex SQL queries.",
            "CI/CD pipelines with Jenkins and GitHub Actions.",
          ],
          result: "Lower latency and more accurate reporting after optimizing schemas and queries.",
          role: "Backend developer and technical mentor",
          stack: ["PHP", "Laravel", "PostgreSQL", "Python", "FastAPI", "Jenkins"],
        },
        {
          tag: "Banking · Data engineering",
          title: "Data pipelines for tier-1 banks",
          challenge: "ETL and data processing pipelines for international tier-1 banking clients, in large Agile teams.",
          built: "PySpark pipelines on Azure Synapse orchestrated with Apache Airflow, and API caching to keep response times low.",
          details: [
            "ETL pipelines in Python (PySpark) on Azure Synapse.",
            "API caching with Redis and Memcached, and MongoDB for document storage.",
            "Best practices, data modeling, code reviews and Git Flow across the team.",
          ],
          result: "Faster API responses thanks to caching, and pipelines built to team-wide engineering standards.",
          role: "Data engineer at Globant",
          stack: ["Python", "PySpark", "Azure Synapse", "Apache Airflow", "Redis", "MongoDB"],
        },
      ],
      soon: "Open-source projects coming soon on GitHub.",
    },
    ai: {
      kicker: "AI",
      title: "How I work with AI",
      blocks: [
        {
          title: "AI inside the product",
          text: "I integrate LLMs into backend APIs, and I split complex analysis into specialized agents, each with a focused task and the model that fits its content best.",
        },
        {
          title: "AI in my workflow",
          text: "I use Claude Code every day as a pair programmer, not as an autopilot. I keep reusable skills and custom agents for planning, testing, refactoring and code review, and I review every diff before accepting it.",
        },
        {
          title: "A lesson I keep in mind",
          text: "An AI assistant once suggested running a scheduler inside a FastAPI app. It worked locally, but in production every worker would start its own scheduler and run the same job several times. I moved it to a separate process. Since then, I check AI suggestions against how the code actually runs in production.",
        },
      ],
    },
    experience: {
      kicker: "Experience",
      title: "Where I've worked",
      items: [
        { dates: "Dec 2023 – Present", role: "Backend Developer (Part-time)", company: "Freelance · Growth-marketing company (Data & AI)", text: "FastAPI and Flask APIs on GCP that integrate LLMs into growth-marketing products." },
        { dates: "Jun 2020 – Present", role: "Backend Developer & Technical Mentor", company: "Police Department of Misiones", text: "Government systems with online payments (Laravel, PostgreSQL, FastAPI). Mentoring new developers." },
        { dates: "Oct 2021 – Dec 2023", role: "Data Engineer", company: "Globant", text: "PySpark pipelines on Azure Synapse for tier-1 banks, Airflow, API caching with Redis and Memcached." },
        { dates: "May 2020 – Oct 2021", role: "Backend Developer (Part-time)", company: "Freelance · Aerospace engineering company", text: "Telemetry APIs in the ground segment, Airflow workflows and on-demand Docker containers." },
        { dates: "Jun 2020 – May 2021", role: "CRM Developer (Part-time)", company: "Marandu Comunicaciones SE", text: "Flask APIs with PostgreSQL and MySQL for a municipal CRM, AWS integrations with Boto3." },
        { dates: "Mar 2018 – May 2020", role: "Planning & BI Analyst", company: "Arauco Argentina", text: "ETL from SAP ERP into Qlik Sense and Power BI, dashboards and JavaScript extensions." },
        { dates: "Sep 2016 – Feb 2018", role: "Full Stack Developer", company: "TDI", text: "Enterprise features for the RENTAX system with PHP, JavaScript and Oracle." },
        { dates: "Jan 2016 – Aug 2016", role: "Odoo Developer (Freelance)", company: "Construction company", text: "Custom Odoo modules in Python and PostgreSQL for HR and purchasing." },
        { dates: "Dec 2013 – Dec 2015", role: "Software Developer", company: "Soltic", text: "Custom OpenERP (now Odoo) modules in Python and PostgreSQL." },
      ],
    },
    skills: {
      kicker: "Skills",
      title: "Tools I use",
      groups: [
        { title: "Backend", items: ["Python", "FastAPI", "Django", "Django REST Framework", "Flask", "Pydantic", "SQLAlchemy", "SQLModel", "Alembic"] },
        { title: "Databases", items: ["PostgreSQL", "MySQL", "Oracle", "MongoDB", "Redis", "Memcached"] },
        { title: "Cloud & DevOps", items: ["Docker", "GCP", "AWS", "Terraform", "GitHub Actions", "Jenkins"] },
        { title: "AI", items: ["LLM integration", "Specialized agents", "Claude Code", "ChatGPT"] },
        { title: "Data", items: ["PySpark", "Apache Airflow", "Polars", "dbt", "Playwright"] },
        { title: "Other", items: ["PHP", "Laravel", "JavaScript", "Odoo"] },
      ],
    },
    contact: {
      kicker: "Contact",
      title: "Let's talk.",
      text: "I'm open to full-time remote roles as a Python backend engineer. The fastest way to reach me is by email.",
      languages: "Spanish (native) · English (B1, actively improving)",
    },
    footer: "Built with plain HTML, CSS and JavaScript. Hosted on GitHub Pages.",
  },

  es: {
    nav: { about: "Sobre mí", work: "Proyectos", ai: "IA", experience: "Experiencia", contact: "Contacto", email: "Escribime", cv: "Descargar CV" },
    hero: {
      tag: "> remoto · LATAM · GMT-3",
      title: "Construyo backends en Python y APIs con IA.",
      lead: "13 años convirtiendo problemas de negocio en software en producción: APIs REST con FastAPI y Django, pipelines de datos y funciones con LLMs que usan equipos reales.",
      ctaWork: "Ver proyectos",
      ctaEmail: "Enviame un email",
      caption: "Posadas, Misiones, Argentina",
    },
    stats: [
      { value: "13", label: "años en software" },
      { value: "9+", label: "años con Python" },
      { value: "100%", label: "listo para remoto" },
    ],
    about: {
      kicker: "Sobre mí",
      title: "De módulos ERP a backends con IA.",
      paragraphs: [
        "Empecé en 2013 programando módulos de OpenERP (hoy Odoo) en Python y PostgreSQL. Después construí software empresarial en PHP, modelos de ETL y BI para una empresa industrial, y desde 2020 me enfoco en backends en Python.",
        "Trabajé dentro de equipos grandes, como en Globant, construyendo pipelines de datos para bancos de primer nivel, y por mi cuenta como freelance, haciéndome cargo de APIs desde el diseño hasta el deploy: procesamiento de telemetría para una empresa aeroespacial y APIs con LLMs para una empresa de growth marketing.",
        "Hoy además soy mentor de desarrolladores nuevos. Me importan la arquitectura limpia, los tests y entender qué necesita realmente el negocio antes de escribir código.",
      ],
    },
    services: {
      kicker: "Qué construyo",
      title: "Qué puedo construir para tu equipo",
      items: [
        { title: "APIs REST que aguantan", text: "Servicios con FastAPI y Django REST Framework sobre PostgreSQL, con arquitectura limpia, procesamiento asíncrono y validación de datos." },
        { title: "IA dentro del producto", text: "Integraciones con LLMs y agentes especializados que trabajan sobre tus propios datos y documentos, dentro del producto y no como una demo." },
        { title: "Pipelines de datos y automatización", text: "ETL con PySpark y Apache Airflow, y scrapers con Playwright que recolectan y estructuran datos de la web." },
        { title: "Rendimiento y caché", text: "Caché con Redis y Memcached, diseño de esquemas y optimización de consultas SQL, para que los tiempos de respuesta se mantengan bajos aunque crezcan los datos." },
        { title: "Pagos y sistemas críticos", text: "Integraciones con pasarelas de pago online para sistemas que procesan transacciones digitales sensibles." },
        { title: "Contenedores, nube y CI/CD", text: "Docker, GCP y AWS, contenedores que escalan con la carga de trabajo, y CI/CD con GitHub Actions y Jenkins." },
      ],
    },
    work: {
      kicker: "Proyectos",
      title: "Proyectos destacados",
      intro: "Sistemas en producción con usuarios reales. Los nombres de los clientes se omiten por confidencialidad.",
      labels: { challenge: "El desafío", built: "Qué construí", details: "Por dentro", result: "Resultado", role: "Rol", stack: "Stack" },
      items: [
        {
          tag: "IA · Producción",
          title: "Análisis automático de licitaciones para una empresa de ingeniería",
          challenge: "Los ingenieros de la empresa tenían que revisar cada licitación pública de Chile para decidir cuáles valía la pena presentar, y cada una venía con notas de texto, PDFs escaneados, imágenes y planos.",
          built: "Una plataforma que recolecta cada licitación automáticamente, la clasifica como viable, no viable o requiere control humano, y les envía a los ingenieros un informe sobre su afinidad con lo que hace la empresa.",
          details: [
            "Scrapers con Playwright descargan periódicamente todos los datos y adjuntos disponibles de cada licitación.",
            "En lugar de un único prompt general, propuse y construí agentes especializados: uno para las notas de texto, otro para PDFs e imágenes y otro para los planos.",
            "Sus resultados se combinan en un único informe de viabilidad por licitación.",
            "Backend con FastAPI y SQLModel corriendo en GCP.",
          ],
          result: "Con información más completa de cada adjunto, menos licitaciones quedaban en \"requiere control humano\", y los ingenieros podían concentrarse en los casos que realmente necesitaban su criterio.",
          role: "Desarrollador backend e IA",
          stack: ["Python", "FastAPI", "SQLModel", "Playwright", "OpenAI", "GCP"],
        },
        {
          tag: "Aeroespacial · Datos",
          title: "Procesamiento de telemetría en un segmento terreno",
          challenge: "Recibir y procesar datos de telemetría en el segmento terreno de una empresa de ingeniería aeroespacial, donde el volumen de datos varía mucho en el tiempo.",
          built: "APIs REST que reciben la telemetría y flujos que la procesan con contenedores que escalan según el volumen entrante.",
          details: [
            "APIs construidas con Django REST Framework y Flask.",
            "Flujos de procesamiento orquestados con Apache Airflow.",
            "Contenedores Docker que se levantaban a demanda cuando crecía el volumen de datos y se apagaban a medida que se liberaban.",
          ],
          result: "La capacidad de procesamiento acompañaba el volumen de datos: los contenedores solo corrían mientras había datos para procesar.",
          role: "Desarrollador backend (freelance)",
          stack: ["Python", "Django REST Framework", "Flask", "Apache Airflow", "Docker"],
        },
        {
          tag: "GovTech · Pagos",
          title: "Sistemas de gobierno con pagos online",
          challenge: "Sistemas backend centrales de gobierno que procesan transacciones digitales críticas a través de pasarelas de pago online.",
          built: "Sistemas backend integrados con pasarelas de pago, más servicios en Python junto a la plataforma principal. Hoy además soy mentor de los desarrolladores nuevos del equipo.",
          details: [
            "PHP/Laravel y PostgreSQL como plataforma principal, con servicios en Python (FastAPI).",
            "Diseño de esquemas de base de datos y optimización de consultas SQL complejas.",
            "Pipelines de CI/CD con Jenkins y GitHub Actions.",
          ],
          result: "Menor latencia y reportes más precisos después de optimizar esquemas y consultas.",
          role: "Desarrollador backend y mentor técnico",
          stack: ["PHP", "Laravel", "PostgreSQL", "Python", "FastAPI", "Jenkins"],
        },
        {
          tag: "Banca · Ingeniería de datos",
          title: "Pipelines de datos para bancos de primer nivel",
          challenge: "Pipelines de ETL y procesamiento de datos para clientes bancarios internacionales de primer nivel, en equipos Agile grandes.",
          built: "Pipelines con PySpark sobre Azure Synapse orquestados con Apache Airflow, y caché de APIs para mantener bajos los tiempos de respuesta.",
          details: [
            "Pipelines de ETL en Python (PySpark) sobre Azure Synapse.",
            "Caché de APIs con Redis y Memcached, y MongoDB para almacenar documentos.",
            "Buenas prácticas, modelado de datos, code reviews y Git Flow en todo el equipo.",
          ],
          result: "Respuestas más rápidas de las APIs gracias al caché, y pipelines construidos con los estándares de ingeniería del equipo.",
          role: "Data engineer en Globant",
          stack: ["Python", "PySpark", "Azure Synapse", "Apache Airflow", "Redis", "MongoDB"],
        },
      ],
      soon: "Pronto, proyectos open source en GitHub.",
    },
    ai: {
      kicker: "IA",
      title: "Cómo trabajo con IA",
      blocks: [
        {
          title: "IA dentro del producto",
          text: "Integro LLMs en APIs backend, y divido los análisis complejos en agentes especializados, cada uno con una tarea concreta y el modelo que mejor se adapta a su contenido.",
        },
        {
          title: "IA en mi forma de trabajar",
          text: "Uso Claude Code todos los días como un compañero de programación, no como piloto automático. Tengo skills reutilizables y agentes propios para planificar, testear, refactorizar y revisar código, y reviso cada cambio antes de aceptarlo.",
        },
        {
          title: "Una lección que tengo presente",
          text: "Un asistente de IA me sugirió correr un scheduler dentro de una app FastAPI. Funcionaba en local, pero en producción cada worker iba a iniciar su propio scheduler y ejecutar la misma tarea varias veces. Lo moví a un proceso separado. Desde entonces, contrasto las sugerencias de la IA con cómo corre realmente el código en producción.",
        },
      ],
    },
    experience: {
      kicker: "Experiencia",
      title: "Dónde trabajé",
      items: [
        { dates: "Dic 2023 – Hoy", role: "Backend Developer (part-time)", company: "Freelance · Empresa de growth marketing (datos e IA)", text: "APIs con FastAPI y Flask en GCP que integran LLMs en productos de growth marketing." },
        { dates: "Jun 2020 – Hoy", role: "Backend Developer y mentor técnico", company: "Policía de Misiones", text: "Sistemas de gobierno con pagos online (Laravel, PostgreSQL, FastAPI). Mentoría de desarrolladores nuevos." },
        { dates: "Oct 2021 – Dic 2023", role: "Data Engineer", company: "Globant", text: "Pipelines con PySpark en Azure Synapse para bancos de primer nivel, Airflow, caché de APIs con Redis y Memcached." },
        { dates: "May 2020 – Oct 2021", role: "Backend Developer (part-time)", company: "Freelance · Empresa de ingeniería aeroespacial", text: "APIs de telemetría en el segmento terreno, flujos con Airflow y contenedores Docker a demanda." },
        { dates: "Jun 2020 – May 2021", role: "CRM Developer (part-time)", company: "Marandu Comunicaciones SE", text: "APIs con Flask, PostgreSQL y MySQL para un CRM municipal, integraciones con AWS usando Boto3." },
        { dates: "Mar 2018 – May 2020", role: "Analista de Planificación y BI", company: "Arauco Argentina", text: "ETL desde SAP ERP hacia Qlik Sense y Power BI, dashboards y extensiones en JavaScript." },
        { dates: "Sep 2016 – Feb 2018", role: "Full Stack Developer", company: "TDI", text: "Funcionalidades del sistema RENTAX con PHP, JavaScript y Oracle." },
        { dates: "Ene 2016 – Ago 2016", role: "Desarrollador Odoo (freelance)", company: "Empresa constructora", text: "Módulos de Odoo en Python y PostgreSQL para recursos humanos y compras." },
        { dates: "Dic 2013 – Dic 2015", role: "Desarrollador de software", company: "Soltic", text: "Módulos de OpenERP (hoy Odoo) en Python y PostgreSQL." },
      ],
    },
    skills: {
      kicker: "Habilidades",
      title: "Herramientas que uso",
      groups: [
        { title: "Backend", items: ["Python", "FastAPI", "Django", "Django REST Framework", "Flask", "Pydantic", "SQLAlchemy", "SQLModel", "Alembic"] },
        { title: "Bases de datos", items: ["PostgreSQL", "MySQL", "Oracle", "MongoDB", "Redis", "Memcached"] },
        { title: "Nube y DevOps", items: ["Docker", "GCP", "AWS", "Terraform", "GitHub Actions", "Jenkins"] },
        { title: "IA", items: ["Integración de LLMs", "Agentes especializados", "Claude Code", "ChatGPT"] },
        { title: "Datos", items: ["PySpark", "Apache Airflow", "Polars", "dbt", "Playwright"] },
        { title: "Otros", items: ["PHP", "Laravel", "JavaScript", "Odoo"] },
      ],
    },
    contact: {
      kicker: "Contacto",
      title: "Hablemos.",
      text: "Estoy abierto a puestos remotos full-time como backend engineer en Python. La forma más rápida de contactarme es por email.",
      languages: "Español (nativo) · Inglés (B1, mejorándolo activamente)",
    },
    footer: "Hecho con HTML, CSS y JavaScript. Publicado en GitHub Pages.",
  },
};

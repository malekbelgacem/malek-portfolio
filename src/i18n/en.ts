import type { Dictionary } from './types';

export const en: Dictionary = {
  meta: {
    title: 'Malek Belgacem — Software Engineer | Full Stack & AI',
    description:
      'Portfolio of Malek Belgacem, Software Engineer based in Sousse, Tunisia: Java & Spring Boot backend development, Full Stack (Angular, React), AI / Machine Learning and DevOps.',
  },
  skipToContent: 'Skip to main content',
  nav: {
    home: 'Home',
    about: 'About',
    skills: 'Skills',
    projects: 'Projects',
    experience: 'Experience',
    education: 'Education',
    contact: 'Contact',
    downloadCv: 'Download CV',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
    primary: 'Main navigation',
  },
  hero: {
    location: 'Software Engineer · Sousse, Tunisia',
    title: 'Software Engineer | Full Stack & AI',
    intro:
      'I design and build reliable backend services and full stack applications with Java, Spring Boot, Angular and React — and bring AI into real products, from machine-learning fraud scoring to intelligent chatbots.',
    viewProjects: 'View My Projects',
    downloadCv: 'Download My CV',
    contactMe: 'Contact Me',
    photoAlt: 'Portrait of Malek Belgacem',
    socialLabel: 'Find me online',
    cards: [
      { label: 'Backend', value: 'Java · Spring Boot' },
      { label: 'AI', value: 'Machine Learning · GenAI' },
      { label: 'DevOps', value: 'Docker · Kubernetes' },
    ],
    badge: { label: 'Engineering degree', value: 'Excellent honors' },
  },
  about: {
    title: 'About Me',
    subtitle: 'A software engineer who enjoys turning complex requirements into clean, dependable systems.',
    paragraphs: [
      'I am a Software Engineer who graduated from École Polytechnique Internationale (EPI) in Sousse with Excellent honors, after a bachelor’s degree in Electronics and Embedded Systems. That path took me from microcontrollers and sensors all the way to distributed web platforms.',
      'Today I work as a Backend Developer (Spring Boot) at Matrixcel Business, where I build MessageHub, a platform that centralizes customer conversations from Gmail, Facebook, WhatsApp Web, eBay and more. I specialize in Full Stack and backend development (Java, Spring Boot, Angular, React.js), REST API design, third-party integrations and Chrome extensions.',
      'I am also experienced in AI solutions — Machine Learning, Generative AI and NLP — and in DevOps with Docker, Kubernetes and CI/CD. In the evenings, I teach web development, robotics and game development at Declitech.',
      'My goal is to keep growing as an engineer who ships robust, intelligent applications in Agile teams: rigorous, autonomous and results-driven.',
    ],
    factsTitle: 'At a glance',
    facts: [
      { label: 'Based in', value: 'Sousse, Tunisia' },
      { label: 'Currently', value: 'Backend Developer at Matrixcel Business' },
      { label: 'Also', value: 'Freelance instructor at Declitech' },
      { label: 'Degree', value: 'Software Engineering, EPI — Excellent' },
      { label: 'Languages', value: 'French (professional) · English (B2 – TOEIC)' },
    ],
    focusTitle: 'What I focus on',
    focus: {
      software: {
        title: 'Software Engineering',
        text: 'Layered and microservice architectures, clean code and Agile Scrum delivery.',
      },
      backend: {
        title: 'Backend Development',
        text: 'Secure REST APIs with Spring Boot, Spring Security, JWT, JPA and Hibernate.',
      },
      fullstack: {
        title: 'Full Stack Development',
        text: 'Angular and React.js interfaces connected to robust Java backends.',
      },
      ai: {
        title: 'Artificial Intelligence',
        text: 'Generative AI and NLP, such as an OpenAI-powered guidance chatbot.',
      },
      ml: {
        title: 'Machine Learning',
        text: 'XGBoost models served through FastAPI for real-time fraud risk scoring.',
      },
    },
  },
  skills: {
    title: 'Technical Skills',
    subtitle: 'The languages, frameworks and tools I use to design, build and ship software.',
    coreLabel: 'Core stack',
    coreText: 'What I work with every day',
    count: (n) => `${n} ${n === 1 ? 'skill' : 'skills'}`,
    categories: {
      backend: { title: 'Backend Development', description: 'APIs, security and data access' },
      frontend: { title: 'Frontend Development', description: 'Modern, responsive interfaces' },
      languages: { title: 'Programming Languages', description: 'Languages I write code in' },
      databases: { title: 'Databases', description: 'Relational and NoSQL storage' },
      ai: { title: 'AI & Machine Learning', description: 'Intelligent features and models' },
      devops: { title: 'DevOps & Tools', description: 'Build, ship, monitor and collaborate' },
      architecture: { title: 'Software Architecture', description: 'How I structure applications' },
      embedded: { title: 'Robotics & Embedded', description: 'Where my engineering journey began' },
    },
    terms: {},
  },
  projects: {
    title: 'Projects',
    subtitle: 'Professional and academic work, from multi-platform messaging to AI-powered fraud detection.',
    filterLabel: 'Filter projects',
    filters: { all: 'All', backend: 'Backend', ai: 'AI', web: 'Web', embedded: 'Embedded' },
    featured: 'Featured',
    highlightsLabel: 'Key contributions',
    techLabel: 'Technologies',
    repo: 'GitHub repository',
    demo: 'Live demo',
    moreTitle: 'More on GitHub',
    moreText: 'Browse my repositories, experiments and code samples.',
    moreButton: 'Visit my GitHub',
    items: {
      messagehub: {
        name: 'MessageHub',
        context: 'Matrixcel Business · Backend Developer',
        status: 'Tested and validated — preparing for production deployment',
        description:
          'A centralized messaging platform that consolidates customer conversations through API integrations for Gmail, Facebook Pages, eBay and BOnline, alongside Chrome extension integrations for WhatsApp Web, Facebook Messenger and Facebook Marketplace.',
        highlights: [
          'Gmail integration through the official Gmail REST API and Google OAuth 2.0: sending, full backfill and incremental sync with users.history.list',
          'WhatsApp Web ingestion with LID-to-phone-number identity mapping, validation and duplicate prevention',
          'Layered Spring Boot architecture with Spring Data JPA, Hibernate and Microsoft SQL Server',
          'Scheduled synchronization with checkpoints, retry/error handling and JUnit tests',
        ],
      },
      novabank: {
        name: 'NOVABANK',
        context: 'iMaxeam (Log Système) · Final Year Project',
        description:
          'An intelligent platform for banking fraud detection and financial transaction monitoring, built with a Full Stack architecture and a machine-learning microservice.',
        highlights: [
          'XGBoost model served through a FastAPI microservice for real-time fraud risk scoring',
          'REST APIs secured with Spring Security, JWT and Hibernate',
          'CI/CD with Jenkins, Docker and Kubernetes; monitoring with Prometheus and Grafana',
        ],
      },
      guideapp: {
        name: 'GuideApp',
        context: 'Educom-Agency · Full Stack Developer Intern',
        description:
          'A web platform for high-school student career guidance, combining a personality test with an AI chatbot for tailored recommendations.',
        highlights: [
          'MBTI personality test to deliver personalized guidance',
          'Intelligent chatbot built with the OpenAI API',
          'REST APIs connecting the React.js frontend and Spring Boot backend',
        ],
      },
      ecommerce: {
        name: 'E-commerce Platform',
        context: 'NANOSOFT · Web Developer Intern',
        description: 'A responsive e-commerce platform inspired by major online retailers.',
        highlights: [
          'Navigation, product display and shopping cart features',
          'Development, testing and user-experience optimization',
        ],
      },
      mri: {
        name: 'MRI Equipment Monitoring System',
        context: 'Centre IRM Sousse · Embedded Systems Intern',
        description:
          'An embedded system for the monitoring and preventive maintenance of MRI equipment, using temperature and water-level sensors.',
        highlights: [
          'Automatic GSM alerts to notify technicians of malfunctions',
          'Design, development, testing and validation on ESP32 and Arduino',
        ],
      },
    },
  },
  experience: {
    title: 'Experience',
    subtitle: 'Where I have built, shipped and taught software.',
    present: 'Present',
    current: 'Current',
    techLabel: 'Technologies',
    items: {
      matrixcel: {
        role: 'Backend Developer (Spring Boot)',
        location: 'On-site',
        points: [
          'Design and develop backend services in Java and Spring Boot for business applications, including the MessageHub platform.',
          'Build messaging integrations for Gmail (Gmail REST API, Google OAuth 2.0), Facebook Pages, eBay and BOnline, plus Chrome-extension ingestion for WhatsApp Web, Messenger and Marketplace.',
        ],
      },
      declitech: {
        role: 'Instructor (Freelance)',
        location: 'Evening classes',
        points: [
          'Teach Web Development to learners of different levels.',
          'Teach Intelligent Robotics with Python.',
          'Teach Robotics Design with C++.',
          'Teach Video Game Development with JavaScript.',
        ],
      },
      imaxeam: {
        role: 'Software Engineering Intern (Final Year Project)',
        location: 'Sousse, Tunisia',
        points: [
          'Designed and developed NOVABANK, an intelligent platform for banking fraud detection and financial transaction monitoring.',
          'Built a Full Stack architecture with Java, Spring Boot, Angular and PostgreSQL.',
          'Integrated a Machine Learning model (XGBoost) through a FastAPI microservice for real-time fraud risk scoring.',
          'Designed and secured REST APIs with Spring Security, JWT and Hibernate.',
          'Implemented a CI/CD pipeline (Jenkins, Docker, Kubernetes) and application monitoring with Prometheus and Grafana.',
          'Worked in an Agile Scrum team.',
        ],
      },
      educom: {
        role: 'Full Stack Developer Intern',
        location: 'Laouina, Tunis',
        points: [
          'Designed and developed GuideApp, a web platform for high-school student career guidance.',
          'Integrated an MBTI personality test to deliver personalized guidance.',
          'Built an intelligent chatbot using the OpenAI API to provide tailored recommendations.',
          'Designed and integrated REST APIs connecting frontend and backend in an Agile environment.',
        ],
      },
      nanosoft: {
        role: 'Web Developer Intern',
        location: 'Sahloul, Sousse',
        points: [
          'Developed a responsive e-commerce platform inspired by major online retailers.',
          'Implemented navigation, product display and shopping cart features.',
          'Contributed to development, testing and user-experience optimization.',
        ],
      },
      irm: {
        role: 'Embedded Systems Intern',
        location: 'Sahloul, Sousse',
        points: [
          'Developed an embedded system for monitoring and preventive maintenance of MRI equipment.',
          'Implemented an automatic GSM alert system to notify technicians of malfunctions.',
          'Participated in design, development, testing and validation.',
        ],
      },
    },
  },
  education: {
    title: 'Education & Certifications',
    subtitle: 'The academic foundation behind my work, and the certifications I have earned.',
    degreesTitle: 'Education',
    certificationsTitle: 'Certifications',
    honorsLabel: 'Honors',
    degrees: {
      engineering: {
        degree: 'National Engineering Degree in Software Engineering',
        school: 'École Polytechnique Internationale (EPI), Sousse',
        honors: 'Excellent',
      },
      bachelor: {
        degree: "National Bachelor's Degree in Electronics and Embedded Systems",
        school: 'ISIMM, Monastir',
        honors: 'Very Good',
      },
    },
  },
  contact: {
    title: 'Contact',
    subtitle: 'Have a project, a role or a question in mind? I would be glad to hear from you.',
    cta: "Let's build something amazing together!",
    ctaText: 'Send me a message through the form, or reach me directly by email, on LinkedIn or on GitHub.',
    emailLabel: 'Email',
    linkedinLabel: 'LinkedIn',
    githubLabel: 'GitHub',
    locationLabel: 'Location',
    locationValue: 'Sousse, Tunisia',
    copy: 'Copy email address',
    copied: 'Copied!',
    form: {
      title: 'Send a message',
      name: 'Name',
      email: 'Email',
      subject: 'Subject',
      message: 'Message',
      namePlaceholder: 'Your name',
      emailPlaceholder: 'you@example.com',
      subjectPlaceholder: 'What is it about?',
      messagePlaceholder: 'Tell me about your project or opportunity…',
      submit: 'Send message',
      required: 'This field is required.',
      invalidEmail: 'Please enter a valid email address.',
      opened: 'Your email app should now be open with your message ready to send.',
      note: 'Sending opens your email app with the message pre-filled.',
    },
  },
  footer: {
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
    tagline: 'Software Engineer · Full Stack & AI',
  },
};

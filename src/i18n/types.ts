export type Lang = 'en' | 'fr' | 'de';

export type SectionId = 'home' | 'about' | 'skills' | 'projects' | 'experience' | 'education' | 'contact';

export type SkillCategoryId =
  | 'backend'
  | 'frontend'
  | 'languages'
  | 'databases'
  | 'ai'
  | 'devops'
  | 'architecture'
  | 'embedded';

export type ProjectId = 'messagehub' | 'novabank' | 'guideapp' | 'ecommerce' | 'mri';
export type ProjectFilter = 'all' | 'backend' | 'ai' | 'web' | 'embedded';
export type ExperienceId = 'matrixcel' | 'declitech' | 'imaxeam' | 'educom' | 'nanosoft' | 'irm';
export type FocusId = 'software' | 'backend' | 'fullstack' | 'ai' | 'ml';
export type DegreeId = 'engineering' | 'bachelor';

interface LabelValue {
  label: string;
  value: string;
}

/** Every piece of visible text on the site, for one language. */
export interface Dictionary {
  meta: { title: string; description: string };
  skipToContent: string;
  nav: Record<SectionId, string> & {
    downloadCv: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    primary: string;
  };
  hero: {
    location: string;
    title: string;
    intro: string;
    viewProjects: string;
    downloadCv: string;
    contactMe: string;
    photoAlt: string;
    socialLabel: string;
    cards: LabelValue[];
    badge: LabelValue;
  };
  about: {
    title: string;
    subtitle: string;
    paragraphs: string[];
    factsTitle: string;
    facts: LabelValue[];
    focusTitle: string;
    focus: Record<FocusId, { title: string; text: string }>;
  };
  skills: {
    title: string;
    subtitle: string;
    coreLabel: string;
    coreText: string;
    count: (n: number) => string;
    categories: Record<SkillCategoryId, { title: string; description: string }>;
    /** Translations of skill / technology names that are not brand names. */
    terms: Record<string, string>;
  };
  projects: {
    title: string;
    subtitle: string;
    filterLabel: string;
    filters: Record<ProjectFilter, string>;
    featured: string;
    highlightsLabel: string;
    techLabel: string;
    repo: string;
    demo: string;
    moreTitle: string;
    moreText: string;
    moreButton: string;
    items: Record<
      ProjectId,
      { name: string; context: string; status?: string; description: string; highlights: string[] }
    >;
  };
  experience: {
    title: string;
    subtitle: string;
    present: string;
    current: string;
    techLabel: string;
    items: Record<ExperienceId, { role: string; location: string; mode?: string; points: string[] }>;
  };
  education: {
    title: string;
    subtitle: string;
    degreesTitle: string;
    certificationsTitle: string;
    honorsLabel: string;
    degrees: Record<DegreeId, { degree: string; school: string; honors: string }>;
  };
  contact: {
    title: string;
    subtitle: string;
    cta: string;
    ctaText: string;
    emailLabel: string;
    linkedinLabel: string;
    githubLabel: string;
    locationLabel: string;
    locationValue: string;
    copy: string;
    copied: string;
    form: {
      title: string;
      name: string;
      email: string;
      subject: string;
      message: string;
      namePlaceholder: string;
      emailPlaceholder: string;
      subjectPlaceholder: string;
      messagePlaceholder: string;
      submit: string;
      required: string;
      invalidEmail: string;
      opened: string;
      note: string;
    };
  };
  footer: { rights: string; backToTop: string; tagline: string };
}

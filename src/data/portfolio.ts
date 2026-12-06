import type { IconType } from 'react-icons';
import { FaMicrosoft } from 'react-icons/fa6';
import {
  LuActivity,
  LuBoxes,
  LuBrain,
  LuCode,
  LuCpu,
  LuDatabase,
  LuLayers,
  LuMessagesSquare,
  LuMonitorSmartphone,
  LuServer,
  LuShieldCheck,
  LuShoppingCart,
  LuCompass,
  LuSparkles,
  LuWrench,
} from 'react-icons/lu';
import { SiCisco, SiUdemy } from 'react-icons/si';
import { LuCloud } from 'react-icons/lu';
import type { ExperienceId, FocusId, ProjectFilter, ProjectId, SkillCategoryId } from '../i18n/types';

/* ---------------------------------------------------------------------------
 * Language-independent data taken from the CV.
 * All visible sentences live in src/i18n/{en,fr,de}.ts.
 * ------------------------------------------------------------------------- */

export const coreStack = ['Java', 'Spring Boot', 'Angular', 'React.js'];

export const skillCategories: { id: SkillCategoryId; icon: IconType; skills: string[] }[] = [
  {
    id: 'backend',
    icon: LuServer,
    skills: ['Spring Boot', 'Spring Data JPA', 'Hibernate', 'Spring Security', 'REST APIs', 'Keycloak', 'FastAPI'],
  },
  { id: 'frontend', icon: LuMonitorSmartphone, skills: ['React.js', 'Angular', 'HTML5', 'CSS3'] },
  { id: 'languages', icon: LuCode, skills: ['Java', 'Python', 'C++', 'JavaScript', 'TypeScript'] },
  { id: 'databases', icon: LuDatabase, skills: ['MySQL', 'PostgreSQL', 'Microsoft SQL Server', 'MongoDB'] },
  {
    id: 'ai',
    icon: LuBrain,
    skills: ['Machine Learning', 'Generative AI', 'Natural Language Processing (NLP)', 'XGBoost', 'OpenAI API'],
  },
  {
    id: 'devops',
    icon: LuWrench,
    skills: [
      'Docker',
      'Kubernetes',
      'Jenkins',
      'CI/CD',
      'Prometheus',
      'Grafana',
      'Git',
      'GitHub',
      'GitLab',
      'Maven',
      'Postman',
      'IntelliJ IDEA',
      'VS Code',
      'Eclipse',
      'NetBeans',
      'Android Studio',
      'Google Colab',
      'Chrome Extensions',
    ],
  },
  { id: 'architecture', icon: LuBoxes, skills: ['MVC', 'MVVM', 'Microservices', 'Layered Architecture'] },
  {
    id: 'embedded',
    icon: LuCpu,
    skills: ['Intelligent Robotics (Python)', 'Robotics Design (C++)', 'ESP32', 'Arduino'],
  },
];

export const focusAreas: { id: FocusId; icon: IconType }[] = [
  { id: 'software', icon: LuLayers },
  { id: 'backend', icon: LuServer },
  { id: 'fullstack', icon: LuCode },
  { id: 'ai', icon: LuSparkles },
  { id: 'ml', icon: LuBrain },
];

export interface ProjectData {
  id: ProjectId;
  icon: IconType;
  tags: Exclude<ProjectFilter, 'all'>[];
  tech: string[];
  /** Words shown on the project illustration. */
  visual: string[];
  featured?: boolean;
  /** Add links here when a repository or a live demo is public. */
  repo?: string;
  demo?: string;
}

export const projects: ProjectData[] = [
  {
    id: 'messagehub',
    icon: LuMessagesSquare,
    tags: ['backend'],
    featured: true,
    visual: ['Gmail', 'WhatsApp Web', 'Messenger', 'Marketplace', 'eBay', 'Facebook Pages', 'BOnline'],
    tech: [
      'Java',
      'Spring Boot',
      'Spring Data JPA',
      'Hibernate',
      'Microsoft SQL Server',
      'REST APIs',
      'Gmail REST API',
      'Google OAuth 2.0',
      'JUnit',
      'Maven',
      'GitLab',
      'Postman',
      'JavaScript',
      'Chrome Extensions',
    ],
  },
  {
    id: 'novabank',
    icon: LuShieldCheck,
    tags: ['ai', 'backend'],
    visual: ['XGBoost', 'FastAPI', 'Spring Boot', 'Angular'],
    tech: [
      'Java',
      'Spring Boot',
      'Angular',
      'PostgreSQL',
      'FastAPI',
      'XGBoost',
      'Docker',
      'Kubernetes',
      'Jenkins',
      'Prometheus',
      'Grafana',
    ],
  },
  {
    id: 'guideapp',
    icon: LuCompass,
    tags: ['web', 'ai'],
    visual: ['MBTI', 'OpenAI', 'React.js'],
    tech: ['React.js', 'Spring Boot', 'PostgreSQL', 'OpenAI API'],
  },
  {
    id: 'ecommerce',
    icon: LuShoppingCart,
    tags: ['web'],
    visual: ['HTML5', 'CSS3', 'JavaScript'],
    tech: ['HTML5', 'CSS3', 'JavaScript'],
  },
  {
    id: 'mri',
    icon: LuActivity,
    tags: ['embedded'],
    visual: ['ESP32', 'Arduino', 'GSM'],
    tech: ['ESP32', 'Arduino', 'GSM Module', 'Sensors'],
  },
];

export interface ExperienceData {
  id: ExperienceId;
  company: string;
  start?: string;
  end?: string;
  current?: boolean;
  tech: string[];
}

export const experiences: ExperienceData[] = [
  {
    id: 'matrixcel',
    company: 'Matrixcel Business',
    current: true,
    tech: ['Java', 'Spring Boot', 'Spring Data JPA', 'Hibernate', 'Microsoft SQL Server', 'REST APIs', 'Gmail REST API'],
  },
  { id: 'declitech', company: 'Declitech', current: true, tech: ['JavaScript', 'Python', 'C++'] },
  {
    id: 'imaxeam',
    company: 'iMaxeam (Log Système)',
    start: '02/2026',
    end: '06/2026',
    tech: ['Java', 'Spring Boot', 'Angular', 'PostgreSQL', 'FastAPI', 'XGBoost', 'Docker', 'Kubernetes', 'Jenkins', 'Prometheus', 'Grafana'],
  },
  {
    id: 'educom',
    company: 'Educom-Agency',
    start: '07/2025',
    end: '08/2025',
    tech: ['React.js', 'Spring Boot', 'PostgreSQL', 'OpenAI API'],
  },
  { id: 'nanosoft', company: 'NANOSOFT', start: '07/2024', end: '08/2024', tech: ['HTML5', 'CSS3', 'JavaScript'] },
  {
    id: 'irm',
    company: 'Centre IRM Sousse',
    start: '02/2023',
    end: '05/2023',
    tech: ['ESP32', 'Arduino', 'GSM Module', 'Sensors'],
  },
];

export const degrees = [
  { id: 'engineering' as const, start: '09/2023', end: '07/2026', highlight: true },
  { id: 'bachelor' as const, start: '09/2020', end: '07/2023', highlight: false },
];

export const certifications: { name: string; issuer: string; icon: IconType }[] = [
  { name: 'CCNA 1 & 2', issuer: 'Cisco', icon: SiCisco },
  { name: 'Azure AI-900', issuer: 'Microsoft', icon: FaMicrosoft },
  {
    name: 'Oracle Cloud Infrastructure 2025 Generative AI Professional (1Z0-1127-25)',
    issuer: 'Oracle',
    icon: LuCloud,
  },
  { name: 'HTML5, CSS3, JavaScript, SQL', issuer: 'Udemy', icon: SiUdemy },
];

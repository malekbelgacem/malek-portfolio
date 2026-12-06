import type { Lang } from '../i18n/types';

/** Builds a URL to a file in /public that works whatever base path the site is deployed under. */
export const asset = (path: string) => `${import.meta.env.BASE_URL}${path.replace(/^\//, '')}`;

export const profile = {
  name: 'Malek Belgacem',
  initials: 'MB',
  email: 'belgacemmalek2001@gmail.com',
  github: 'https://github.com/malekbelgacem',
  githubHandle: 'malekbelgacem',
  linkedin: 'https://www.linkedin.com/in/malek-belgacem-aa09452a2/',
  linkedinHandle: 'malek-belgacem-aa09452a2',
  /**
   * Profile photo. Put your picture in /public (for example public/profile.jpg)
   * and set this to 'profile.jpg'. While it is empty, an elegant monogram is shown.
   */
 photo: 'profile.png',
} as const;

/** CV file offered for each language (there is no German CV yet, so German visitors get the English one). */
export const cvByLang: Record<Lang, { file: string; downloadName: string }> = {
  en: { file: 'cv/Malek_Belgacem_CV_EN.pdf', downloadName: 'Malek_Belgacem_CV_EN.pdf' },
  fr: { file: 'cv/Malek_Belgacem_CV_FR.pdf', downloadName: 'Malek_Belgacem_CV_FR.pdf' },
  de: { file: 'cv/Malek_Belgacem_CV_EN.pdf', downloadName: 'Malek_Belgacem_CV_EN.pdf' },
};

import { useId } from 'react';
import type { Lang } from '../../i18n/types';

/** Small inline SVG flags (emoji flags do not render on Windows). */
export function Flag({ lang, className = 'h-3.5 w-5' }: { lang: Lang; className?: string }) {
  const clipId = useId();
  const common = { className: `${className} shrink-0 overflow-hidden rounded-[3px] shadow-[0_0_0_1px_rgb(0_0_0/0.08)]`, 'aria-hidden': true } as const;

  if (lang === 'fr') {
    return (
      <svg viewBox="0 0 3 2" {...common}>
        <rect width="1" height="2" fill="#002654" />
        <rect x="1" width="1" height="2" fill="#fff" />
        <rect x="2" width="1" height="2" fill="#CE1126" />
      </svg>
    );
  }
  if (lang === 'de') {
    return (
      <svg viewBox="0 0 5 3" {...common} preserveAspectRatio="none">
        <rect width="5" height="1" fill="#000" />
        <rect y="1" width="5" height="1" fill="#DD0000" />
        <rect y="2" width="5" height="1" fill="#FFCE00" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 60 30" {...common} preserveAspectRatio="none">
      <clipPath id={clipId}>
        <path d="M30,15 h30 v15 z v15 h-30 z h-30 v-15 z v-15 h30 z" />
      </clipPath>
      <rect width="60" height="30" fill="#012169" />
      <path d="M0,0 L60,30 M60,0 L0,30" stroke="#fff" strokeWidth="6" />
      <path d="M0,0 L60,30 M60,0 L0,30" clipPath={`url(#${clipId})`} stroke="#C8102E" strokeWidth="4" />
      <path d="M30,0 v30 M0,15 h60" stroke="#fff" strokeWidth="10" />
      <path d="M30,0 v30 M0,15 h60" stroke="#C8102E" strokeWidth="6" />
    </svg>
  );
}

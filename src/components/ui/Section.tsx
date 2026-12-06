import type { ReactNode } from 'react';
import { cn } from '../../lib/cn';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  title: string;
  subtitle?: string;
  children: ReactNode;
  className?: string;
}

/** Page section with a consistent heading, spacing and anchor offset. */
export function Section({ id, title, subtitle, children, className }: SectionProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={cn('relative py-20 sm:py-28', className)}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <Reveal className="mb-12 max-w-2xl sm:mb-14">
          <h2 id={`${id}-title`} className="text-3xl font-extrabold tracking-tight sm:text-[2.6rem] sm:leading-[1.1]">
            {title}
          </h2>
          <span aria-hidden="true" className="mt-5 block h-1.5 w-16 rounded-full bg-linear-to-r from-blush-500 to-blush-200" />
          {subtitle && <p className="mt-5 text-lg leading-relaxed text-ink-500">{subtitle}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}

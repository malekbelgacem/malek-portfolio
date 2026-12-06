import { LuBriefcase, LuCalendar, LuMapPin } from 'react-icons/lu';
import { experiences } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { cn } from '../lib/cn';
import { Reveal } from './ui/Reveal';
import { Section } from './ui/Section';
import { TechChip } from './ui/TechChip';

export function Experience() {
  const { t } = useLanguage();
  const { experience } = t;

  return (
    <Section id="experience" title={experience.title} subtitle={experience.subtitle} className="bg-blush-50/60">
      <ol className="relative mx-auto max-w-4xl">
        {/* the timeline line */}
        <span
          aria-hidden="true"
          className="absolute bottom-4 left-[19px] top-4 w-0.5 rounded-full bg-linear-to-b from-blush-500 via-blush-300 to-blush-100 sm:left-[23px]"
        />
        {experiences.map((item, i) => {
          const text = experience.items[item.id];
          const period = item.current
            ? experience.present
            : `${item.start ?? ''}${item.start && item.end ? ' – ' : ''}${item.end ?? ''}`;
          return (
            <li key={item.id} className="relative pb-8 pl-14 last:pb-0 sm:pl-20">
              <span
                aria-hidden="true"
                className={cn(
                  'absolute left-0 top-5 grid size-10 place-items-center rounded-full border-4 border-white shadow-soft sm:size-12',
                  item.current ? 'bg-linear-to-br from-blush-400 to-blush-600 text-white' : 'bg-blush-100 text-blush-700',
                )}
              >
                <LuBriefcase className="size-4 sm:size-5" />
              </span>

              <Reveal delay={i * 40}>
                <article className="card card-hover p-6 sm:p-7">
                  <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3">
                    <div>
                      <h3 className="text-lg font-bold sm:text-xl">{text.role}</h3>
                      <p className="mt-1 font-semibold text-blush-700">{item.company}</p>
                    </div>
                    <div className="flex flex-wrap items-center gap-2">
                      {item.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-800 ring-1 ring-emerald-100">
                          <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" />
                          {experience.current}
                        </span>
                      )}
                      <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-blush-50 px-3 py-1 text-xs font-semibold text-ink-700 ring-1 ring-blush-100">
                        <LuCalendar aria-hidden="true" className="size-3.5 text-blush-600" />
                        {period}
                      </span>
                    </div>
                  </div>

                  <p className="mt-3 inline-flex items-center gap-1.5 text-sm text-ink-500">
                    <LuMapPin aria-hidden="true" className="size-4 text-blush-500" />
                    {text.location}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {text.points.map((point) => (
                      <li key={point} className="flex gap-2.5 text-[15px] leading-relaxed text-ink-700">
                        <span aria-hidden="true" className="mt-[9px] size-1.5 shrink-0 rounded-full bg-blush-500" />
                        {point}
                      </li>
                    ))}
                  </ul>

                  <h4 className="sr-only">{experience.techLabel}</h4>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {item.tech.map((name) => (
                      <TechChip key={name} name={name} />
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

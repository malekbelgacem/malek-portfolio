import { LuAward, LuBadgeCheck, LuCalendar, LuGraduationCap } from 'react-icons/lu';
import { certifications, degrees } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { cn } from '../lib/cn';
import { Reveal } from './ui/Reveal';
import { Section } from './ui/Section';

export function Education() {
  const { t, lang } = useLanguage();
  const { education } = t;

  return (
    <Section id="education" title={education.title} subtitle={education.subtitle}>
      <div className="grid gap-12 lg:grid-cols-[1.15fr_1fr] lg:gap-10">
        <div>
          <Reveal>
            <h3 className="flex items-center gap-2.5 text-xl font-bold">
              <LuGraduationCap aria-hidden="true" className="size-6 text-blush-600" />
              {education.degreesTitle}
            </h3>
          </Reveal>
          <ul className="mt-6 space-y-5">
            {degrees.map((d, i) => {
              const text = education.degrees[d.id];
              return (
                <li key={d.id}>
                  <Reveal delay={i * 90}>
                    <article
                      className={cn(
                        'card-hover relative overflow-hidden rounded-3xl p-7 transition duration-300',
                        d.highlight
                          ? 'bg-linear-to-br from-blush-500 to-blush-700 text-white shadow-lift'
                          : 'card',
                      )}
                    >
                      {d.highlight && (
                        <>
                          <div aria-hidden="true" className="absolute -right-12 -top-12 size-48 rounded-full bg-white/10" />
                          <LuGraduationCap aria-hidden="true" className="absolute -bottom-6 right-4 size-32 text-white/10" />
                        </>
                      )}
                      <div className="relative">
                        <p
                          className={cn(
                            'inline-flex items-center gap-1.5 text-xs font-semibold',
                            d.highlight ? 'text-blush-100' : 'text-ink-500',
                          )}
                        >
                          <LuCalendar aria-hidden="true" className="size-3.5" />
                          {d.start} – {d.end}
                        </p>
                        <h4 className={cn('mt-3 text-xl font-extrabold leading-snug', d.highlight ? 'text-white' : 'text-ink-900')}>
                          {text.degree}
                        </h4>
                        <p className={cn('mt-1.5 font-medium', d.highlight ? 'text-blush-50' : 'text-blush-700')}>{text.school}</p>
                        <p
                          className={cn(
                            'mt-5 inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-bold',
                            d.highlight ? 'bg-white text-blush-700' : 'bg-blush-50 text-blush-800 ring-1 ring-blush-100',
                          )}
                        >
                          <LuAward aria-hidden="true" className="size-4" />
                          {education.honorsLabel}
                          {lang === 'fr' ? ' : ' : ': '}
                          {text.honors}
                        </p>
                      </div>
                    </article>
                  </Reveal>
                </li>
              );
            })}
          </ul>
        </div>

        <div>
          <Reveal>
            <h3 className="flex items-center gap-2.5 text-xl font-bold">
              <LuBadgeCheck aria-hidden="true" className="size-6 text-blush-600" />
              {education.certificationsTitle}
            </h3>
          </Reveal>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {certifications.map(({ name, issuer, icon: Icon }, i) => (
              <li key={name}>
                <Reveal delay={i * 70} className="h-full">
                  <article className="card card-hover group flex h-full items-center gap-4 p-5">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blush-100 text-blush-700 transition duration-300 group-hover:bg-blush-500 group-hover:text-white">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-bold leading-snug text-ink-900">{name}</h4>
                      <p className="mt-0.5 text-sm font-medium text-blush-700">{issuer}</p>
                    </div>
                  </article>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}

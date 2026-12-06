import { focusAreas } from '../data/portfolio';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './ui/Reveal';
import { Section } from './ui/Section';

export function About() {
  const { t } = useLanguage();
  const { about } = t;

  return (
    <Section id="about" title={about.title} subtitle={about.subtitle}>
      <div className="grid gap-10 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
        <Reveal className="space-y-5 text-[17px] leading-relaxed text-ink-700">
          {about.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </Reveal>

        <Reveal delay={120}>
          <div className="card relative overflow-hidden p-7">
            <div aria-hidden="true" className="absolute -right-16 -top-16 size-44 rounded-full bg-blush-100/70" />
            <h3 className="relative text-lg font-bold">{about.factsTitle}</h3>
            <dl className="relative mt-5 divide-y divide-blush-100">
              {about.facts.map((fact) => (
                <div key={fact.label} className="grid gap-1 py-3.5 sm:grid-cols-[7.5rem_1fr] sm:gap-4">
                  <dt className="text-sm font-semibold text-blush-700">{fact.label}</dt>
                  <dd className="text-[15px] font-medium text-ink-900">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <h3 className="text-xl font-bold">{about.focusTitle}</h3>
      </Reveal>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        {focusAreas.map(({ id, icon: Icon }, i) => (
          <li key={id}>
            <Reveal delay={i * 70} className="h-full">
              <div className="card card-hover group h-full p-6">
                <span className="grid size-12 place-items-center rounded-2xl bg-linear-to-br from-blush-100 to-blush-200 text-blush-700 transition duration-300 group-hover:from-blush-400 group-hover:to-blush-600 group-hover:text-white">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h4 className="mt-5 font-bold text-ink-900">{about.focus[id].title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-ink-500">{about.focus[id].text}</p>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

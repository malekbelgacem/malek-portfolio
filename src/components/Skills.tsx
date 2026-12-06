import { coreStack, skillCategories } from '../data/portfolio';
import { techIcons } from '../data/techIcons';
import { useLanguage } from '../i18n/LanguageContext';
import { Reveal } from './ui/Reveal';
import { Section } from './ui/Section';
import { TechChip } from './ui/TechChip';

export function Skills() {
  const { t } = useLanguage();
  const { skills } = t;

  return (
    <Section id="skills" title={skills.title} subtitle={skills.subtitle} className="bg-blush-50/60">
      {/* Core stack, as stated in the CV profile */}
      <Reveal>
        <div className="relative overflow-hidden rounded-3xl bg-linear-to-br from-blush-500 via-blush-500 to-blush-700 p-7 text-white shadow-lift sm:p-9">
          <div aria-hidden="true" className="absolute -right-10 -top-20 size-64 rounded-full bg-white/10" />
          <div aria-hidden="true" className="absolute -bottom-24 right-40 size-56 rounded-full bg-white/10" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-sm font-semibold text-blush-100">{skills.coreLabel}</p>
              <p className="mt-1 text-2xl font-extrabold">{skills.coreText}</p>
            </div>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {coreStack.map((name) => {
                const Icon = techIcons[name];
                return (
                  <li
                    key={name}
                    className="flex items-center gap-3 rounded-2xl bg-white/15 px-4 py-3 font-semibold ring-1 ring-white/25 backdrop-blur transition duration-300 hover:-translate-y-0.5 hover:bg-white/25"
                  >
                    {Icon && <Icon aria-hidden="true" className="size-6 shrink-0" />}
                    {name}
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </Reveal>

      <ul className="mt-8 grid grid-flow-dense gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {skillCategories.map(({ id, icon: Icon, skills: list }, i) => {
          const category = skills.categories[id];
          const wide = list.length > 10;
          return (
            <li key={id} className={wide ? 'lg:col-span-2' : undefined}>
              <Reveal delay={(i % 3) * 80} className="h-full">
                <article className="card card-hover group flex h-full flex-col p-6">
                  <div className="flex items-start gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-blush-100 text-blush-700 transition duration-300 group-hover:bg-blush-500 group-hover:text-white">
                      <Icon aria-hidden="true" className="size-6" />
                    </span>
                    <div className="min-w-0">
                      <h3 className="font-bold leading-snug">{category.title}</h3>
                      <p className="mt-0.5 text-sm text-ink-500">{category.description}</p>
                    </div>
                  </div>

                  {/* Visual indicator: how much of the category this card holds */}
                  <div className="mt-5 flex items-center gap-3" aria-hidden="true">
                    <div className="flex flex-1 gap-1">
                      {list.map((name) => (
                        <span key={name} className="h-1.5 flex-1 rounded-full bg-linear-to-r from-blush-300 to-blush-500" />
                      ))}
                    </div>
                  </div>
                  <p className="mt-2 text-xs font-semibold text-blush-700">{skills.count(list.length)}</p>

                  <ul className="mt-4 flex flex-wrap gap-2">
                    {list.map((name) => (
                      <TechChip key={name} name={name} className="group-hover:border-blush-200 group-hover:bg-white" />
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          );
        })}
      </ul>
    </Section>
  );
}

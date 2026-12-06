import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { LuArrowRight, LuAward, LuBrain, LuDownload, LuMail, LuMapPin, LuServer, LuContainer } from 'react-icons/lu';
import { asset, cvByLang, profile } from '../data/profile';
import { useLanguage } from '../i18n/LanguageContext';
import { ProfilePhoto } from './ProfilePhoto';
import { ButtonLink } from './ui/Button';

const cardIcons = [LuServer, LuBrain, LuContainer];
const cardPositions = [
  'left-[-1.25rem] top-[12%] sm:left-[-2.5rem]',
  'right-[-0.75rem] top-[71%] sm:right-[-2.25rem] sm:top-[64%]',
  'left-[-0.75rem] bottom-[4%] sm:left-[-1.75rem]',
];

export function Hero() {
  const { t, lang } = useLanguage();
  const cv = cvByLang[lang];

  const socials = [
    { href: profile.github, label: 'GitHub', icon: FaGithub },
    { href: profile.linkedin, label: 'LinkedIn', icon: FaLinkedinIn },
    { href: `mailto:${profile.email}`, label: profile.email, icon: LuMail },
  ];

  return (
    <section id="home" aria-labelledby="home-title" className="bg-hero relative overflow-hidden pt-[72px]">
      {/* Decorative background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <div className="bg-dots absolute inset-0 opacity-70" />
        <div className="absolute -right-24 top-24 size-[28rem] animate-blob rounded-full bg-blush-200/50 blur-3xl" />
        <div className="absolute -left-32 bottom-0 size-[22rem] animate-blob rounded-full bg-blush-100/80 blur-3xl [animation-delay:-6s]" />
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-12 sm:px-8 sm:pt-16 lg:min-h-[calc(100svh-72px)] lg:grid-cols-[1.15fr_0.85fr] lg:gap-10 lg:pb-24">
        <div className="reveal is-visible">
          <p className="inline-flex items-center gap-2 rounded-full border border-blush-200 bg-white/80 px-4 py-1.5 text-sm font-semibold text-blush-700 shadow-sm">
            <LuMapPin aria-hidden="true" className="size-4" />
            {t.hero.location}
          </p>

          <h1 id="home-title" className="mt-6 text-[clamp(2.6rem,7vw,4.6rem)] font-extrabold leading-[1.02] tracking-tight">
            {profile.name}
          </h1>
          <p className="text-gradient mt-4 text-[clamp(1.2rem,2.6vw,1.6rem)] font-bold leading-snug">{t.hero.title}</p>
          <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-ink-500">{t.hero.intro}</p>

          <div className="mt-9 flex flex-wrap gap-3">
            <ButtonLink href="#projects" iconRight={<LuArrowRight aria-hidden="true" className="size-4" />}>
              {t.hero.viewProjects}
            </ButtonLink>
            <ButtonLink
              href={asset(cv.file)}
              download={cv.downloadName}
              variant="outline"
              icon={<LuDownload aria-hidden="true" className="size-4 text-blush-600" />}
            >
              {t.hero.downloadCv}
            </ButtonLink>
            <ButtonLink href="#contact" variant="soft" icon={<LuMail aria-hidden="true" className="size-4" />}>
              {t.hero.contactMe}
            </ButtonLink>
          </div>

          <div className="mt-10 flex items-center gap-4">
            <span className="text-sm font-semibold text-ink-500">{t.hero.socialLabel}</span>
            <span aria-hidden="true" className="h-px w-8 bg-blush-200" />
            <ul className="flex gap-2.5">
              {socials.map(({ href, label, icon: Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    aria-label={label}
                    title={label}
                    {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="grid size-11 place-items-center rounded-full border border-blush-100 bg-white text-ink-700 shadow-sm transition duration-300 hover:-translate-y-0.5 hover:border-blush-300 hover:bg-blush-500 hover:text-white"
                  >
                    <Icon aria-hidden="true" className="size-[18px]" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Photo area with floating highlight cards */}
        <div className="relative mx-auto w-full max-w-[22rem] sm:max-w-sm lg:max-w-[25rem]">
          <div aria-hidden="true" className="absolute -inset-3 rounded-[2.75rem] bg-linear-to-br from-blush-300 via-blush-100 to-white opacity-80 blur-[2px]" />
          <div className="relative rounded-[2.5rem] bg-white p-2.5 shadow-lift">
            <ProfilePhoto />
          </div>

          <ul>
            {t.hero.cards.map((card, i) => {
              const Icon = cardIcons[i] ?? LuServer;
              return (
                <li
                  key={card.label}
                  className={`absolute ${cardPositions[i]} flex items-center gap-3 rounded-2xl border border-blush-100 bg-white/95 py-2.5 pl-2.5 pr-4 shadow-card backdrop-blur ${i === 1 ? 'animate-float-slow' : 'animate-float'}`}
                  style={{ animationDelay: `${i * -2}s` }}
                >
                  <span className="grid size-9 place-items-center rounded-xl bg-blush-100 text-blush-700">
                    <Icon aria-hidden="true" className="size-[18px]" />
                  </span>
                  <span className="leading-tight">
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-blush-600">{card.label}</span>
                    <span className="block text-[13px] font-semibold text-ink-900">{card.value}</span>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="absolute -top-4 right-4 flex items-center gap-2 rounded-full bg-ink-900 px-4 py-2 text-xs font-semibold text-white shadow-lift">
            <LuAward aria-hidden="true" className="size-4 text-blush-300" />
            {t.hero.badge.label} · {t.hero.badge.value}
          </p>
        </div>
      </div>
    </section>
  );
}

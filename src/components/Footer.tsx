import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { LuArrowUp, LuMail } from 'react-icons/lu';
import { profile } from '../data/profile';
import { useLanguage } from '../i18n/LanguageContext';
import { sectionIds } from './Navbar';

export function Footer() {
  const { t } = useLanguage();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-blush-100 bg-white">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8">
        <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3">
            <span className="grid size-11 place-items-center rounded-2xl bg-linear-to-br from-blush-400 to-blush-600 font-extrabold text-white">
              {profile.initials}
            </span>
            <div>
              <p className="font-bold text-ink-900">{profile.name}</p>
              <p className="text-sm text-ink-500">{t.footer.tagline}</p>
            </div>
          </div>

          <nav aria-label={t.nav.primary}>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-sm font-semibold text-ink-500">
              {sectionIds.map((id) => (
                <li key={id}>
                  <a href={`#${id}`} className="transition-colors hover:text-blush-700">
                    {t.nav[id]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-10 flex flex-col-reverse gap-6 border-t border-blush-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-ink-500">
            © {year} {profile.name}. {t.footer.rights}
          </p>
          <div className="flex items-center gap-2">
            {[
              { href: profile.github, label: 'GitHub', icon: FaGithub },
              { href: profile.linkedin, label: 'LinkedIn', icon: FaLinkedinIn },
              { href: `mailto:${profile.email}`, label: profile.email, icon: LuMail },
            ].map(({ href, label, icon: Icon }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="grid size-10 place-items-center rounded-full text-ink-500 transition hover:bg-blush-50 hover:text-blush-700"
              >
                <Icon aria-hidden="true" className="size-[18px]" />
              </a>
            ))}
            <a
              href="#home"
              className="ml-2 inline-flex min-h-10 items-center gap-1.5 rounded-full bg-blush-50 px-4 text-sm font-semibold text-blush-800 transition hover:bg-blush-100"
            >
              <LuArrowUp aria-hidden="true" className="size-4" />
              {t.footer.backToTop}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}

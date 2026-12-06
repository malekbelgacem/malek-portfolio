import { useEffect, useState } from 'react';
import { LuDownload, LuMenu, LuX } from 'react-icons/lu';
import { asset, cvByLang, profile } from '../data/profile';
import { useActiveSection } from '../hooks/useActiveSection';
import { useLanguage } from '../i18n/LanguageContext';
import type { SectionId } from '../i18n/types';
import { cn } from '../lib/cn';
import { LanguageSwitcher } from './LanguageSwitcher';
import { ButtonLink } from './ui/Button';

export const sectionIds: readonly SectionId[] = [
  'home',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'contact',
];

export function Navbar() {
  const { t, lang } = useLanguage();
  const active = useActiveSection(sectionIds);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const cv = cvByLang[lang];

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Close the mobile menu with Escape, and when the viewport becomes wide.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    const mq = window.matchMedia('(min-width: 1024px)');
    const onMq = () => mq.matches && setOpen(false);
    window.addEventListener('keydown', onKey);
    mq.addEventListener('change', onMq);
    return () => {
      window.removeEventListener('keydown', onKey);
      mq.removeEventListener('change', onMq);
    };
  }, [open]);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled || open
          ? 'border-b border-blush-100/80 bg-white/85 shadow-[0_8px_30px_-20px_rgb(207_68_117/0.35)] backdrop-blur-xl'
          : 'bg-transparent',
      )}
    >
      <nav aria-label={t.nav.primary} className="mx-auto flex h-[72px] max-w-6xl items-center gap-4 px-5 sm:px-8">
        <a href="#home" className="group flex items-center gap-2.5" onClick={() => setOpen(false)}>
          <span className="grid size-10 place-items-center rounded-2xl bg-linear-to-br from-blush-400 to-blush-600 text-sm font-extrabold text-white shadow-soft transition-transform duration-300 group-hover:rotate-6">
            {profile.initials}
          </span>
          <span className="hidden whitespace-nowrap font-bold text-ink-900 sm:block lg:hidden 2xl:block">{profile.name}</span>
        </a>

        <ul className="ml-auto hidden items-center gap-1 lg:flex">
          {sectionIds.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={cn(
                  'relative whitespace-nowrap rounded-full px-2.5 py-2 text-sm font-semibold transition-colors duration-200 xl:px-3',
                  active === id ? 'text-blush-700' : 'text-ink-500 hover:text-ink-900',
                )}
              >
                {t.nav[id]}
                <span
                  aria-hidden="true"
                  className={cn(
                    'absolute inset-x-2.5 -bottom-0.5 h-0.5 rounded-full bg-blush-500 transition-transform duration-300',
                    active === id ? 'scale-x-100' : 'scale-x-0',
                  )}
                />
              </a>
            </li>
          ))}
        </ul>

        <div className="ml-auto flex items-center gap-2 lg:ml-2">
          <LanguageSwitcher />
          <ButtonLink
            href={asset(cv.file)}
            download={cv.downloadName}
            size="sm"
            icon={<LuDownload aria-hidden="true" className="size-4" />}
            className="whitespace-nowrap max-xl:hidden"
          >
            {t.nav.downloadCv}
          </ButtonLink>
          <button
            type="button"
            className="grid size-11 place-items-center rounded-full border border-blush-100 bg-white text-ink-900 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t.nav.closeMenu : t.nav.openMenu}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <LuX className="size-5" aria-hidden="true" /> : <LuMenu className="size-5" aria-hidden="true" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        hidden={!open}
        className="border-t border-blush-100 bg-white/95 px-5 pb-6 pt-3 backdrop-blur-xl lg:hidden"
      >
        <ul className="grid gap-1">
          {sectionIds.map((id) => (
            <li key={id}>
              <a
                href={`#${id}`}
                onClick={() => setOpen(false)}
                aria-current={active === id ? 'true' : undefined}
                className={cn(
                  'flex min-h-12 items-center rounded-2xl px-4 font-semibold',
                  active === id ? 'bg-blush-50 text-blush-700' : 'text-ink-700 hover:bg-blush-50',
                )}
              >
                {t.nav[id]}
              </a>
            </li>
          ))}
        </ul>
        <ButtonLink
          href={asset(cv.file)}
          download={cv.downloadName}
          icon={<LuDownload aria-hidden="true" className="size-4" />}
          className="mt-4 w-full"
        >
          {t.nav.downloadCv}
        </ButtonLink>
      </div>
    </header>
  );
}

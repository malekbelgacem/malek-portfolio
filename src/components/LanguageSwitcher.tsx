import { languages, useLanguage } from '../i18n/LanguageContext';
import type { Lang } from '../i18n/types';
import { cn } from '../lib/cn';
import { Flag } from './ui/Flag';

const names: Record<Lang, string> = { en: 'English', fr: 'Français', de: 'Deutsch' };

/** EN / FR / DE segmented control. Switching is instant — no reload. */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { lang, setLang, t } = useLanguage();

  return (
    <div
      role="group"
      aria-label={t.nav.language}
      className={cn('inline-flex items-center rounded-full border border-blush-100 bg-white/80 p-1 shadow-sm', className)}
    >
      {languages.map((code) => {
        const active = code === lang;
        return (
          <button
            key={code}
            type="button"
            lang={code}
            aria-pressed={active}
            aria-label={names[code]}
            title={names[code]}
            onClick={() => setLang(code)}
            className={cn(
              'inline-flex min-h-9 items-center gap-1.5 rounded-full px-2.5 text-xs font-bold tracking-wide transition-colors duration-200',
              active ? 'bg-blush-500 text-white shadow-sm' : 'text-ink-500 hover:bg-blush-50 hover:text-ink-900',
            )}
          >
            <Flag lang={code} className="h-3 w-[18px]" />
            {code.toUpperCase()}
          </button>
        );
      })}
    </div>
  );
}

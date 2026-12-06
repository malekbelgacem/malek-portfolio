import { useState } from 'react';
import { asset, profile } from '../data/profile';
import { useLanguage } from '../i18n/LanguageContext';

/**
 * Profile photo area. Shows the photo set in data/profile.ts,
 * or an elegant monogram when no photo is configured (or it fails to load).
 */
export function ProfilePhoto() {
  const { t } = useLanguage();
  const [failed, setFailed] = useState(false);
  const showPhoto = Boolean(profile.photo) && !failed;

  return (
    <div className="relative aspect-[4/5] w-full overflow-hidden rounded-[2.25rem] bg-linear-to-br from-blush-100 via-white to-blush-200">
      {showPhoto ? (
        <img
          src={asset(profile.photo)}
          alt={t.hero.photoAlt}
          width={480}
          height={600}
          className="size-full object-cover"
          onError={() => setFailed(true)}
        />
      ) : (
        <div role="img" aria-label={t.hero.photoAlt} className="relative grid size-full place-items-center">
          <svg aria-hidden="true" viewBox="0 0 400 500" className="absolute inset-0 size-full" preserveAspectRatio="xMidYMid slice">
            <defs>
              <radialGradient id="pp-glow" cx="50%" cy="38%" r="60%">
                <stop offset="0" stopColor="#fff" stopOpacity="0.95" />
                <stop offset="1" stopColor="#fff" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="pp-arc" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0" stopColor="#f48aae" />
                <stop offset="1" stopColor="#cf4475" />
              </linearGradient>
            </defs>
            <circle cx="200" cy="190" r="210" fill="url(#pp-glow)" />
            <circle cx="200" cy="200" r="138" fill="none" stroke="url(#pp-arc)" strokeOpacity="0.35" strokeWidth="1.5" />
            <circle cx="200" cy="200" r="168" fill="none" stroke="#e8628f" strokeOpacity="0.18" strokeDasharray="2 8" strokeWidth="2" />
            <path d="M40 470 C 120 380, 280 380, 360 470" fill="none" stroke="url(#pp-arc)" strokeOpacity="0.25" strokeWidth="1.5" />
          </svg>
          <div className="relative -mt-[8%] flex flex-col items-center">
            <span className="grid size-40 place-items-center rounded-full bg-linear-to-br from-blush-400 to-blush-600 text-5xl font-extrabold tracking-tight text-white shadow-lift ring-8 ring-white/70 sm:size-44">
              {profile.initials}
            </span>
          </div>
        </div>
      )}
    </div>
  );
}

import { useState, type FormEvent } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { LuCheck, LuCopy, LuMail, LuMapPin, LuSend } from 'react-icons/lu';
import { profile } from '../data/profile';
import { useLanguage } from '../i18n/LanguageContext';
import { cn } from '../lib/cn';
import { buttonClasses } from './ui/Button';
import { Reveal } from './ui/Reveal';
import { Section } from './ui/Section';

type Field = 'name' | 'email' | 'subject' | 'message';
type Values = Record<Field, string>;

const empty: Values = { name: '', email: '', subject: '', message: '' };
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function Contact() {
  const { t } = useLanguage();
  const { contact } = t;
  const f = contact.form;

  const [values, setValues] = useState<Values>(empty);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const validate = (v: Values) => {
    const next: Partial<Record<Field, string>> = {};
    (Object.keys(v) as Field[]).forEach((k) => {
      if (!v[k].trim()) next[k] = f.required;
    });
    if (v.email.trim() && !emailPattern.test(v.email.trim())) next.email = f.invalidEmail;
    return next;
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length) {
      const first = (['name', 'email', 'subject', 'message'] as Field[]).find((k) => found[k]);
      if (first) document.getElementById(`contact-${first}`)?.focus();
      return;
    }
    // No backend needed: open the visitor's email app with everything pre-filled.
    const body = `${values.message.trim()}\n\n— ${values.name.trim()} (${values.email.trim()})`;
    const href = `mailto:${profile.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(body)}`;
    window.location.href = href;
    setSent(true);
  };

  const update = (field: Field) => (e: { target: { value: string } }) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [field]: value }));
    if (errors[field]) setErrors((er) => ({ ...er, [field]: undefined }));
    setSent(false);
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable: the address is visible on screen anyway */
    }
  };

  const channels = [
    { label: contact.emailLabel, value: profile.email, href: `mailto:${profile.email}`, icon: LuMail },
    { label: contact.linkedinLabel, value: profile.linkedinHandle, href: profile.linkedin, icon: FaLinkedinIn },
    { label: contact.githubLabel, value: profile.githubHandle, href: profile.github, icon: FaGithub },
    { label: contact.locationLabel, value: contact.locationValue, icon: LuMapPin },
  ];

  const inputClass = (field: Field) =>
    cn(
      'w-full rounded-2xl border bg-white px-4 py-3 text-base text-ink-900 placeholder:text-ink-300 transition focus:outline-none focus:ring-4',
      errors[field]
        ? 'border-red-400 focus:ring-red-100'
        : 'border-blush-100 hover:border-blush-200 focus:border-blush-400 focus:ring-blush-100',
    );

  const fields: { id: Field; label: string; placeholder: string; type?: string; autoComplete?: string }[] = [
    { id: 'name', label: f.name, placeholder: f.namePlaceholder, autoComplete: 'name' },
    { id: 'email', label: f.email, placeholder: f.emailPlaceholder, type: 'email', autoComplete: 'email' },
    { id: 'subject', label: f.subject, placeholder: f.subjectPlaceholder },
  ];

  return (
    <Section id="contact" title={contact.title} subtitle={contact.subtitle} className="bg-hero">
      <div className="grid gap-8 lg:grid-cols-[1fr_1.15fr] lg:gap-10">
        <Reveal>
          <div className="relative h-full overflow-hidden rounded-3xl bg-ink-900 p-8 text-white shadow-lift sm:p-10">
            <div aria-hidden="true" className="absolute -right-20 -top-24 size-72 rounded-full bg-blush-500/30 blur-2xl" />
            <div aria-hidden="true" className="absolute -bottom-24 -left-10 size-60 rounded-full bg-blush-400/20 blur-2xl" />
            <div className="relative">
              <p className="text-[clamp(1.6rem,3.4vw,2.2rem)] font-extrabold leading-tight text-white">{contact.cta}</p>
              <p className="mt-4 leading-relaxed text-blush-100/90">{contact.ctaText}</p>

              <ul className="mt-8 space-y-3">
                {channels.map(({ label, value, href, icon: Icon }) => {
                  const inner = (
                    <>
                      <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-white/10 text-blush-200 ring-1 ring-white/15 transition group-hover:bg-blush-500 group-hover:text-white">
                        <Icon aria-hidden="true" className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-xs font-semibold text-blush-200">{label}</span>
                        <span className="block break-all font-semibold text-white">{value}</span>
                      </span>
                    </>
                  );
                  return (
                    <li key={label} className="flex items-center gap-2">
                      {href ? (
                        <a
                          href={href}
                          {...(href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                          className="group flex flex-1 items-center gap-4 rounded-2xl p-2 transition hover:bg-white/5"
                        >
                          {inner}
                        </a>
                      ) : (
                        <div className="group flex flex-1 items-center gap-4 p-2">{inner}</div>
                      )}
                      {label === contact.emailLabel && (
                        <button
                          type="button"
                          onClick={copyEmail}
                          aria-label={contact.copy}
                          title={contact.copy}
                          className="grid size-11 shrink-0 place-items-center rounded-xl text-blush-200 transition hover:bg-white/10 hover:text-white"
                        >
                          {copied ? <LuCheck aria-hidden="true" className="size-5" /> : <LuCopy aria-hidden="true" className="size-5" />}
                        </button>
                      )}
                    </li>
                  );
                })}
              </ul>
              <p aria-live="polite" className="sr-only">
                {copied ? contact.copied : ''}
              </p>
            </div>
          </div>
        </Reveal>

        <Reveal delay={120}>
          <form noValidate onSubmit={onSubmit} className="card h-full p-7 sm:p-9" aria-labelledby="contact-form-title">
            <h3 id="contact-form-title" className="text-xl font-bold">
              {f.title}
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              {fields.map(({ id, label, placeholder, type, autoComplete }) => (
                <div key={id} className={id === 'subject' ? 'sm:col-span-2' : undefined}>
                  <label htmlFor={`contact-${id}`} className="mb-2 block text-sm font-semibold text-ink-900">
                    {label}
                  </label>
                  <input
                    id={`contact-${id}`}
                    name={id}
                    type={type ?? 'text'}
                    autoComplete={autoComplete}
                    value={values[id]}
                    onChange={update(id)}
                    placeholder={placeholder}
                    aria-invalid={Boolean(errors[id])}
                    aria-describedby={errors[id] ? `contact-${id}-error` : undefined}
                    className={inputClass(id)}
                  />
                  {errors[id] && (
                    <p id={`contact-${id}-error`} className="mt-1.5 text-sm font-medium text-red-600">
                      {errors[id]}
                    </p>
                  )}
                </div>
              ))}
              <div className="sm:col-span-2">
                <label htmlFor="contact-message" className="mb-2 block text-sm font-semibold text-ink-900">
                  {f.message}
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  value={values.message}
                  onChange={update('message')}
                  placeholder={f.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={cn(inputClass('message'), 'resize-y')}
                />
                {errors.message && (
                  <p id="contact-message-error" className="mt-1.5 text-sm font-medium text-red-600">
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <div className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-sm text-ink-500">{f.note}</p>
              <button type="submit" className={cn(buttonClasses('primary'), 'shrink-0')}>
                <LuSend aria-hidden="true" className="size-4" />
                {f.submit}
              </button>
            </div>
            <p aria-live="polite" className={cn('text-sm font-semibold text-emerald-700', sent ? 'mt-4' : 'sr-only')}>
              {sent ? f.opened : ''}
            </p>
          </form>
        </Reveal>
      </div>
    </Section>
  );
}

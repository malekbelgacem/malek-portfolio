import { techIcons } from '../../data/techIcons';
import { useLanguage } from '../../i18n/LanguageContext';
import { cn } from '../../lib/cn';

interface TechChipProps {
  name: string;
  className?: string;
}

/** A small pill with the technology's logo and its (translated) name. */
export function TechChip({ name, className }: TechChipProps) {
  const { term } = useLanguage();
  const Icon = techIcons[name];
  return (
    <li className={cn('chip', className)}>
      {Icon && <Icon aria-hidden="true" className="size-3.5 shrink-0 text-blush-600" />}
      {term(name)}
    </li>
  );
}

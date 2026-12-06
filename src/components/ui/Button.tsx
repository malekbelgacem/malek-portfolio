import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { cn } from '../../lib/cn';

type Variant = 'primary' | 'outline' | 'soft';
type Size = 'md' | 'sm';

interface ButtonLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  iconRight?: ReactNode;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
}

const variants: Record<Variant, string> = {
  primary:
    'bg-linear-to-r from-blush-500 to-blush-600 text-white shadow-soft hover:from-blush-600 hover:to-blush-700 hover:shadow-lift',
  outline: 'border border-blush-200 bg-white text-ink-900 hover:border-blush-400 hover:bg-blush-50',
  soft: 'bg-blush-100 text-blush-800 hover:bg-blush-200',
};

const sizes: Record<Size, string> = {
  md: 'min-h-12 px-6 text-[15px]',
  sm: 'min-h-10 px-4 text-sm',
};

export const buttonClasses = (variant: Variant = 'primary', size: Size = 'md') =>
  cn(
    'group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition duration-300 hover:-translate-y-0.5 active:translate-y-0',
    variants[variant],
    sizes[size],
  );

/** A link styled as a button (all calls to action on this site are navigation or downloads). */
export function ButtonLink({
  variant = 'primary',
  size = 'md',
  icon,
  iconRight,
  external,
  className,
  children,
  ...rest
}: ButtonLinkProps) {
  return (
    <a
      className={cn(buttonClasses(variant, size), className)}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      {...rest}
    >
      {icon}
      <span>{children}</span>
      {iconRight && <span className="transition-transform duration-300 group-hover:translate-x-0.5">{iconRight}</span>}
    </a>
  );
}

import type { AnchorHTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

export type LinkVariant = 'nav' | 'utility' | 'brand';

export interface LinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variant?: LinkVariant;
  accent?: boolean;
  children: ReactNode;
}

const VARIANT_CLASSES: Record<LinkVariant, string> = {
  // Footer & nav links: 14px Roboto Mono, rgba(255,255,255,0.7) -> #ffffff over 0.4s cubic-bezier(0.44,0,0.56,1)
  nav: 'type-body-sm text-ink-link hover:text-ink-primary',
  // "More Details", "Technical Specs": 16px Roboto Mono, #878787 -> #ffffff
  utility: 'type-body text-ink-subtle hover:text-ink-primary underline-offset-4 hover:underline',
  // "MORAE®" wordmark: 18px Inter SemiBold -0.08em
  brand: 'type-brand',
};

export function Link({
  variant = 'nav',
  accent = false,
  className,
  children,
  ...rest
}: LinkProps) {
  return (
    <a
      className={clsx(
        'inline-flex items-center transition-colors duration-400 ease-framer',
        'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:rounded-sm',
        VARIANT_CLASSES[variant],
        variant === 'brand' &&
          (accent
            ? 'text-accent hover:text-ink-primary'
            : 'text-ink-offwhite hover:text-accent'),
        className
      )}
      {...rest}
    >
      {children}
    </a>
  );
}

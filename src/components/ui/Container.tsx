import type { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

type ContainerTag = 'div' | 'section' | 'header' | 'footer' | 'main';

export interface ContainerProps extends HTMLAttributes<HTMLElement> {
  as?: ContainerTag;
  bleed?: boolean;
  children: ReactNode;
}

/**
 * Centered max-width container matching `_reference/tokens.json`:
 * `maxWidth: 1440px`, desktop horizontal gutter `56px`, mobile `20px`.
 */
export function Container({
  as = 'div',
  bleed = false,
  className,
  children,
  ...rest
}: ContainerProps) {
  const Tag = as;

  return (
    <Tag
      className={clsx(
        'w-full max-w-container mx-auto',
        bleed ? 'px-0' : 'px-gutter-mobile md:px-gutter-desktop',
        className
      )}
      {...rest}
    >
      {children}
    </Tag>
  );
}

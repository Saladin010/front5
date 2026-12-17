import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

export type ButtonVariant = 'primary' | 'cart' | 'secondary' | 'variant' | 'icon';

interface BaseProps {
  variant?: ButtonVariant;
  active?: boolean;
  children: ReactNode;
  className?: string;
}

type ButtonAsButton = BaseProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, keyof BaseProps> & {
    href?: undefined;
  };

type ButtonAsAnchor = BaseProps &
  Omit<AnchorHTMLAttributes<HTMLAnchorElement>, keyof BaseProps> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsAnchor;

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  // Hero "Buy Now": #ffffff -> #fc721b bg, #0a0a0a -> #ffffff text, 6px radius, 12px 28px padding
  primary:
    'bg-white text-ink-inverted rounded-md px-[28px] py-[12px] type-body hover:bg-accent hover:text-ink-primary',
  // Product Card "ADD TO CART": #ffffff bg, #0a0a0a -> #111111 text, 4px radius, 1px white -> black border
  cart:
    'bg-white text-ink-inverted rounded-sm px-[32px] pt-[11px] pb-[12px] type-body uppercase border border-white hover:bg-ink-offwhite hover:text-ink-inverted-hover hover:border-black',
  // Floating Bar "ADD TO CART" Secondary: #262626 bg, #d9d9d9 text, 6px radius, 12px 28px padding
  secondary:
    'bg-surface-3 text-ink-light rounded-md px-[28px] py-[12px] type-body uppercase hover:bg-accent hover:text-ink-primary',
  // Color Variant Selector ("Orange", "Gray", "Black"): transparent, pr-[4px], 14px mono
  variant: 'bg-transparent p-0 pr-[4px] type-body-sm',
  // Minimal Icon / Stepper Control
  icon: 'bg-transparent p-1 text-ink-muted hover:text-ink-primary',
};

export function Button({
  variant = 'primary',
  active = false,
  className,
  children,
  ...rest
}: ButtonProps) {
  const baseClass = clsx(
    'inline-flex items-center justify-center select-none cursor-pointer',
    'transition-colors duration-400 ease-framer',
    'focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-canvas',
    'disabled:opacity-40 disabled:pointer-events-none',
    VARIANT_CLASSES[variant],
    variant === 'variant' &&
      (active ? 'text-accent' : 'text-ink-subtle hover:text-ink-primary'),
    className
  );

  if ('href' in rest && typeof rest.href === 'string') {
    const { href, ...anchorProps } = rest;
    return (
      <a href={href} className={baseClass} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as Omit<ButtonAsButton, keyof BaseProps>;
  return (
    <button type={buttonProps.type ?? 'button'} className={baseClass} {...buttonProps}>
      {children}
    </button>
  );
}

import type { HTMLAttributes, ReactNode } from 'react';
import { clsx } from 'clsx';

export type PillVariant = 'eyebrow' | 'index' | 'micro' | 'glass' | 'badge';

export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: PillVariant;
  tone?: 'default' | 'accent';
  children: ReactNode;
}

const VARIANT_CLASSES: Record<PillVariant, string> = {
  // Section Eyebrow ("Highlights", "MORAE Sound", "Testimonials")
  eyebrow: 'type-h5 text-ink-secondary',
  // Feature step brackets ("[1]".."[5]")
  index: 'type-body-lg text-accent',
  // Micro mono badge/caption ("Distortion in clarity")
  micro: 'type-micro text-ink-secondary',
  // Frosted glass overlay surface (rgba(15,15,15,0.7), blur(35px), 6px radius)
  glass:
    'bg-glass backdrop-blur-glass-sm border border-border-subtle rounded-md px-3 py-1.5 type-body-sm text-ink-primary',
  // Surface pill badge (#252525, 32px radius)
  badge:
    'bg-surface-2 border border-border-subtle rounded-xl px-3 py-1 type-micro text-ink-secondary',
};

export function Pill({
  variant = 'eyebrow',
  tone = 'default',
  className,
  children,
  ...rest
}: PillProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center',
        VARIANT_CLASSES[variant],
        tone === 'accent' && 'text-accent',
        className
      )}
      {...rest}
    >
      {children}
    </span>
  );
}

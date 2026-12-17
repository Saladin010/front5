import type { ReactNode } from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';
import { TRANSITION_REVEAL, VIEWPORT } from './presets';

type MotionTag = 'div' | 'section' | 'header' | 'footer' | 'article' | 'span';

interface RevealOnScrollProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
  /** Matches `data-framer-appear-id` immediate mount reveals vs scroll-triggered reveals */
  immediate?: boolean;
  viewport?: { once?: boolean; amount?: number | 'some' | 'all' };
  as?: MotionTag;
}

const MOTION_COMPONENTS: Record<MotionTag, React.ElementType<HTMLMotionProps<any>>> = {
  div: motion.div,
  section: motion.section,
  header: motion.header,
  footer: motion.footer,
  article: motion.article,
  span: motion.span,
};

/**
 * Matches Framer's `will-change: transform; opacity: 0; transform: translateY(20px)` reveal pattern.
 */
export function RevealOnScroll({
  children,
  className,
  delay = 0,
  yOffset = 20,
  immediate = false,
  viewport = VIEWPORT.once,
  as = 'div',
}: RevealOnScrollProps) {
  const Component = MOTION_COMPONENTS[as];
  const transition = { ...TRANSITION_REVEAL, delay };

  if (immediate) {
    return (
      <Component
        className={className}
        initial={{ opacity: 0, y: yOffset }}
        animate={{ opacity: 1, y: 0 }}
        transition={transition}
      >
        {children}
      </Component>
    );
  }

  return (
    <Component
      className={className}
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={viewport}
      transition={transition}
    >
      {children}
    </Component>
  );
}

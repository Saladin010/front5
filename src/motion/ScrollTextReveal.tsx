import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'framer-motion';

interface ScrollTextRevealProps {
  /** Statement text split word-by-word for progressive scroll illumination */
  text: string;
  className?: string;
  wordClassName?: string;
  /** Scroll offset passed to Framer Motion `useScroll` */
  offset?: NonNullable<Parameters<typeof useScroll>[0]>['offset'];
}

interface WordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  className?: string;
}

function RevealWord({ word, progress, range, className }: WordProps) {
  const opacity = useTransform(progress, range, [0.1, 1]);

  return (
    <span className="relative inline-block mr-[0.26em]">
      <motion.span style={{ opacity }} className={className}>
        {word}
      </motion.span>
    </span>
  );
}

/**
 * Scroll-scrubbed statement text reveal matching the `MORAE Sound` section:
 * illuminates from `rgba(255, 255, 255, 0.1)` (`--color-text-dim`) to `#ffffff`.
 */
export function ScrollTextReveal({
  text,
  className,
  wordClassName,
  offset = ['start 0.85', 'end 0.35'],
}: ScrollTextRevealProps) {
  const containerRef = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset,
  });

  const words = text.trim().split(/\s+/);

  return (
    <p ref={containerRef} className={className}>
      {words.map((word, index) => {
        const start = index / words.length;
        const end = (index + 1) / words.length;
        return (
          <RevealWord
            key={`${word}-${index}`}
            word={word}
            progress={scrollYProgress}
            range={[start, end]}
            className={wordClassName}
          />
        );
      })}
    </p>
  );
}

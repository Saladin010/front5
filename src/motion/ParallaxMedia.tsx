import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

interface ParallaxMediaProps {
  children: ReactNode;
  className?: string;
  yRange?: [number, number];
  xRange?: [number, number];
  scaleRange?: [number, number];
  smooth?: boolean;
  offset?: NonNullable<Parameters<typeof useScroll>[0]>['offset'];
}

/**
 * Scroll-linked transform wrapper matching `_reference/motion.json` `scrollLinkedTransforms`
 * (`Scroll Video Media` scale `1 -> 0.93`, image stack vertical parallax offsets).
 */
export function ParallaxMedia({
  children,
  className,
  yRange = [0, 0],
  xRange = [0, 0],
  scaleRange = [1, 1],
  smooth = false,
  offset = ['start end', 'end start'],
}: ParallaxMediaProps) {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset,
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    mass: 0.4,
  });
  const progress = smooth ? smoothProgress : scrollYProgress;

  const y = useTransform(progress, [0, 1], yRange);
  const x = useTransform(progress, [0, 1], xRange);
  const scale = useTransform(progress, [0, 1], scaleRange);

  return (
    <div ref={targetRef} className={className}>
      <motion.div style={{ y, x, scale }} className="w-full h-full will-change-transform">
        {children}
      </motion.div>
    </div>
  );
}

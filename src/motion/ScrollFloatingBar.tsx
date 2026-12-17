import { useEffect, useState, type ReactNode } from 'react';
import { motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { clsx } from 'clsx';
import { SPRING_CRISP } from './presets';

interface ScrollFloatingBarProps {
  children: ReactNode;
  className?: string;
  /** ScrollY pixel threshold before the bar slides up into view */
  threshold?: number;
  /** Hide the floating bar once this target selector (e.g. `#buy-now`) enters the viewport */
  hideWhenInViewSelector?: string;
}

/**
 * Fixed bottom floating bar matching `_reference/motion.json` (`translateY(110px)` -> `0`, `z-index: 8`).
 */
export function ScrollFloatingBar({
  children,
  className,
  threshold = 650,
  hideWhenInViewSelector = '#buy-now',
}: ScrollFloatingBarProps) {
  const { scrollY } = useScroll();
  const [pastThreshold, setPastThreshold] = useState(false);
  const [nearBottomTarget, setNearBottomTarget] = useState(false);

  const checkBottomTarget = () => {
    if (!hideWhenInViewSelector) return false;
    const el = document.querySelector(hideWhenInViewSelector);
    if (!el) return false;
    const rect = el.getBoundingClientRect();
    return rect.top < window.innerHeight * 0.92;
  };

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setPastThreshold(latest >= threshold);
    setNearBottomTarget(checkBottomTarget());
  });

  useEffect(() => {
    setNearBottomTarget(checkBottomTarget());
  }, [hideWhenInViewSelector]);

  const visible = pastThreshold && !nearBottomTarget;

  return (
    <motion.div
      initial={{ y: 110, opacity: 0 }}
      animate={visible ? { y: 0, opacity: 1 } : { y: 110, opacity: 0 }}
      transition={SPRING_CRISP}
      aria-hidden={!visible}
      className={clsx(
        'fixed bottom-5 left-0 right-0 flex justify-center z-floating-bar pointer-events-none',
        className
      )}
    >
      <div className={visible ? 'pointer-events-auto' : 'pointer-events-none'}>
        {children}
      </div>
    </motion.div>
  );
}

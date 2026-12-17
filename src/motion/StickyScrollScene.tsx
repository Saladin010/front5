import { createContext, useContext, useRef, type ReactNode } from 'react';
import { useScroll, type MotionValue } from 'framer-motion';
import { clsx } from 'clsx';

const StickyScrollContext = createContext<MotionValue<number> | null>(null);

export function useStickyScrollProgress(): MotionValue<number> | null {
  return useContext(StickyScrollContext);
}

interface StickyScrollSceneProps {
  children: ReactNode | ((progress: MotionValue<number>) => ReactNode);
  /** Outer track className (sets tall scroll height e.g. `h-[1750px]` or `h-[4425px]`) */
  className?: string;
  /** Inner sticky frame className */
  stickyClassName?: string;
  offset?: NonNullable<Parameters<typeof useScroll>[0]>['offset'];
}

/**
 * Sticky scroll track container matching `Hero Content` (`1750px` / sticky `Hero Textt`)
 * and `Features` (`4425px` / sticky viewport stage).
 */
export function StickyScrollScene({
  children,
  className,
  stickyClassName,
  offset = ['start start', 'end end'],
}: StickyScrollSceneProps) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset,
  });

  return (
    <StickyScrollContext.Provider value={scrollYProgress}>
      <div ref={trackRef} className={clsx('relative w-full', className)}>
        <div className={clsx('sticky top-0 h-screen w-full overflow-hidden', stickyClassName)}>
          {typeof children === 'function' ? children(scrollYProgress) : children}
        </div>
      </div>
    </StickyScrollContext.Provider>
  );
}

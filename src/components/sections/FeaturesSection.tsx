import { useRef, useState } from 'react';
import {
  motion,
  MotionValue,
  useMotionTemplate,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion';
import { FEATURES_DATA } from '@/data/product';
import { RevealOnScroll } from '@/motion';

const MASK_RANGES: readonly [number, number][] = [
  [0.215, 0.33],
  [0.373, 0.491],
  [0.522, 0.639],
  [0.671, 0.792],
  [0.822, 0.946],
];

interface FeatureMaskPanelProps {
  image: string;
  alt: string;
  zIndex: number;
  range: readonly [number, number];
  scrollYProgress: MotionValue<number>;
}

/**
 * Stacked desktop visual layer revealed from bottom to top via CSS mask gradient.
 */
function FeatureMaskPanel({
  image,
  alt,
  zIndex,
  range,
  scrollYProgress,
}: FeatureMaskPanelProps) {
  const pct = useTransform(scrollYProgress, [range[0], range[1]], [0, 100]);
  const maskImage = useMotionTemplate`linear-gradient(0deg, rgb(0, 0, 0) ${pct}%, rgba(0, 0, 0, 0) ${pct}%, rgba(0, 0, 0, 0) 100%)`;

  return (
    <motion.div
      style={{ zIndex, maskImage, WebkitMaskImage: maskImage }}
      className="absolute inset-0 w-full h-full overflow-hidden will-change-[mask-image]"
    >
      <img
        src={image}
        alt={alt}
        className="w-full h-full object-cover object-center"
      />
    </motion.div>
  );
}

/**
 * Section 08: Features (`1440x4425px` desktop, `390x1855px` mobile).
 * Matches the original Framer transition 100%:
 * 1. Sticky stage enters full-width (`100%` / `1440px`) showing the concrete-cube intro (`0`),
 *    then shrinks horizontally on the left to `50%` (`720px`).
 * 2. Stacked desktop layers (`0` -> `1..5`) stay stationary inside the `720px` sticky frame
 *    while each subsequent panel wipes cleanly from bottom to top via `linear-gradient(0deg, ...)`.
 */
export function FeaturesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress: rawProgress } = useScroll({
    target: trackRef,
    offset: ['start 0.3', 'end 0.1'],
  });

  // Match Framer's crisp scroll-linked spring smoothing while keeping Lenis in sync
  const scrollYProgress = useSpring(rawProgress, {
    stiffness: 180,
    damping: 28,
    mass: 0.25,
    restDelta: 0.0005,
  });

  // Shrink sticky visual from 100% (1440px) -> 50% (720px) as user scrolls into Features
  const visualWidth = useTransform(scrollYProgress, [0.035, 0.095], ['100%', '50%']);

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    let idx = 0;
    for (let i = MASK_RANGES.length - 1; i >= 0; i -= 1) {
      if (p >= MASK_RANGES[i][0]) {
        idx = i;
        break;
      }
    }
    if (idx !== activeIndex) {
      setActiveIndex(idx);
    }
  });

  return (
    <section
      id="features"
      data-section-id="section-08-features"
      className="relative z-[7] bg-canvas pt-[80px] md:pt-[130px] md:pb-[100px]"
    >
      {/* Desktop: 4195px sticky track (total section 4425px, matching reference 4768..9193) */}
      <div
        ref={trackRef}
        className="hidden md:block relative h-[4195px] w-full max-w-container mx-auto"
      >
        {/* Sticky Visual Stage */}
        <div className="sticky top-0 h-screen w-full overflow-hidden pointer-events-none">
          <motion.div
            style={{ width: visualWidth }}
            className="relative h-full overflow-hidden bg-black will-change-[width]"
          >
            {/* Base Layer [0]: Concrete cube portrait */}
            <div className="absolute inset-0 w-full h-full overflow-hidden">
              <img
                src={FEATURES_DATA.heroBanner.image}
                alt={FEATURES_DATA.heroBanner.alt}
                className="w-full h-full object-cover object-center"
              />
            </div>

            {/* Stacked Layers [1]..[5] revealed via bottom-up mask wipe */}
            {FEATURES_DATA.items.map((item, idx) => (
              <FeatureMaskPanel
                key={item.index}
                image={item.image}
                alt={item.alt}
                zIndex={idx + 1}
                range={MASK_RANGES[idx]}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </motion.div>
        </div>

        {/* Right Scrolling Feature Blocks ([1]..[5]) */}
        <div className="absolute right-0 top-[1327px] w-[557px] flex flex-col gap-[400px] pr-[56px]">
          {FEATURES_DATA.items.map((item, idx) => {
            const isActive = idx === activeIndex;
            return (
              <div
                key={item.index}
                className="h-[220px] flex flex-col justify-start transition-opacity duration-400 ease-framer"
                style={{ opacity: isActive ? 1 : 0.45 }}
              >
                <span className="type-body-lg text-accent mb-[16px]">{item.index}</span>
                <h3 className="type-h3 text-ink-primary max-w-[301px] mb-[24px]">
                  {item.title}
                </h3>
                <p className="type-body text-ink-secondary max-w-[288px]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile: Clean Vertical Feature Stack */}
      <div className="md:hidden w-full pb-[60px] flex flex-col gap-[48px]">
        <div className="w-full aspect-[16/10] overflow-hidden">
          <img
            src={FEATURES_DATA.heroBanner.image}
            alt={FEATURES_DATA.heroBanner.alt}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="px-gutter-mobile flex flex-col gap-[56px]">
          {FEATURES_DATA.items.map((item) => (
            <RevealOnScroll key={item.index} className="flex flex-col gap-[16px]">
              <div className="w-full aspect-[4/5] rounded-sm overflow-hidden bg-surface-1">
                <img
                  src={item.image}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-[10px]">
                <span className="type-body-lg text-accent">{item.index}</span>
                <h3 className="type-h3 text-[32px] text-ink-primary">{item.title}</h3>
                <p className="type-body text-ink-secondary">{item.description}</p>
              </div>
            </RevealOnScroll>
          ))}
        </div>
      </div>
    </section>
  );
}

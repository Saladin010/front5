import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { HIGHLIGHTS_DATA } from '@/data/product';
import { RevealOnScroll } from '@/motion';

/**
 * Section 05: Highlights (`1440x907px` desktop, `390x1187px` mobile).
 * Replicates Framer's opposing vertical scroll-linked parallax + staggered opacity reveal:
 * - Left card (`The Beauty of Clarity`): drifts downward slowly (`y: 35 -> 185`)
 * - Center card (`Transparent Acoustic Shell`): drifts downward faster (`y: 55 -> 320`)
 * - Right card (`Ultra-Soft Memory Foam`): rises strongly upward (`y: 40 -> -340`)
 */
export function HighlightsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [clarity, shell, foam] = HIGHLIGHTS_DATA.cards;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Desktop scroll-linked transforms matching extracted reference samples
  const clarityY = useTransform(scrollYProgress, [0, 1], [35, 185]);
  const clarityOpacity = useTransform(scrollYProgress, [0.05, 0.25], [0, 1]);

  const shellY = useTransform(scrollYProgress, [0, 1], [55, 320]);
  const shellOpacity = useTransform(scrollYProgress, [0.1, 0.3], [0, 1]);

  const foamY = useTransform(scrollYProgress, [0, 1], [40, -340]);
  const foamOpacity = useTransform(scrollYProgress, [0.14, 0.34], [0, 1]);

  // Mobile scroll-linked transforms matching extracted mobile samples
  const mClarityY = useTransform(scrollYProgress, [0, 1], [35, 115]);
  const mShellY = useTransform(scrollYProgress, [0, 1], [16, 130]);
  const mFoamY = useTransform(scrollYProgress, [0, 1], [75, 15]);

  return (
    <section
      id="highlights"
      ref={sectionRef}
      data-section-id="section-05-highlights"
      className="relative z-[7] bg-canvas pt-[130px] pb-[60px] md:pb-0 h-[1080px] md:h-[907px] overflow-hidden"
    >
      <div className="w-full max-w-container mx-auto relative h-full">
        {/* Centered Header */}
        <RevealOnScroll className="relative z-10 w-[264px] mx-auto text-center flex flex-col items-center">
          <h5 className="type-h5 text-ink-secondary mb-[4px]">
            {HIGHLIGHTS_DATA.eyebrow}
          </h5>
          <h4 className="type-h4 text-ink-primary mb-[20px]">
            {HIGHLIGHTS_DATA.title}
          </h4>
          <p className="type-body text-ink-secondary">
            {HIGHLIGHTS_DATA.description}
          </p>
        </RevealOnScroll>

        {/* Desktop Opposing Scroll-Parallax Cards */}
        <div className="hidden md:block">
          {/* Card 1: The Beauty of Clarity */}
          <motion.div
            style={{ y: clarityY, opacity: clarityOpacity }}
            className="absolute left-[13.89%] top-[145px] w-[254px] h-[362px] will-change-transform"
          >
            <div className="relative w-full h-full rounded-sm overflow-hidden shadow-ambient-deep">
              <img
                src={clarity.image}
                alt={clarity.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-[100px] bg-gradient-to-t from-black/75 to-transparent" />
              <p className="absolute left-[16px] bottom-[16px] type-card-title text-ink-primary">
                {clarity.caption}
              </p>
            </div>
          </motion.div>

          {/* Card 2: Transparent Acoustic Shell */}
          <motion.div
            style={{ y: shellY, opacity: shellOpacity }}
            className="absolute left-[calc(50%-127px)] top-[220px] w-[254px] h-[362px] will-change-transform"
          >
            <div className="relative w-full h-full rounded-sm overflow-hidden shadow-ambient-deep">
              <img
                src={shell.image}
                alt={shell.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-[100px] bg-gradient-to-t from-black/75 to-transparent" />
              <p className="absolute left-[16px] bottom-[16px] type-card-title text-ink-primary">
                {shell.caption}
              </p>
            </div>
          </motion.div>

          {/* Card 3: Ultra-Soft Memory Foam (moves upward as user scrolls down) */}
          <motion.div
            style={{ y: foamY, opacity: foamOpacity }}
            className="absolute right-[13.82%] top-[505px] w-[254px] will-change-transform"
          >
            <div className="relative w-full h-[362px] rounded-sm overflow-hidden shadow-ambient-deep">
              <img
                src={foam.image}
                alt={foam.caption}
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 h-[100px] bg-gradient-to-t from-black/75 to-transparent" />
              <p className="absolute left-[16px] bottom-[16px] type-card-title text-ink-primary">
                {foam.caption}
              </p>
            </div>
            <p className="mt-[12px] type-body-sm text-ink-secondary">
              {HIGHLIGHTS_DATA.footnote}
            </p>
          </motion.div>
        </div>

        {/* Mobile Staggered 3-Card Layout (matches 152x217 / 0.6 scale) */}
        <div className="md:hidden relative w-full h-[680px]">
          <motion.div
            style={{ y: mShellY, opacity: shellOpacity }}
            className="absolute left-[calc(50%-76px)] top-[12px] w-[152px] h-[217px] rounded-sm overflow-hidden shadow-ambient-deep will-change-transform"
          >
            <img src={shell.image} alt={shell.caption} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-[72px] bg-gradient-to-t from-black/80 to-transparent" />
            <p className="absolute left-[10px] bottom-[10px] type-card-title text-[13px] leading-[1.15] text-ink-primary">
              {shell.caption}
            </p>
          </motion.div>

          <motion.div
            style={{ y: mClarityY, opacity: clarityOpacity }}
            className="absolute left-[10px] top-[240px] w-[152px] h-[217px] rounded-sm overflow-hidden shadow-ambient-deep will-change-transform"
          >
            <img src={clarity.image} alt={clarity.caption} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-[72px] bg-gradient-to-t from-black/80 to-transparent" />
            <p className="absolute left-[10px] bottom-[10px] type-card-title text-[13px] leading-[1.15] text-ink-primary">
              {clarity.caption}
            </p>
          </motion.div>

          <motion.div
            style={{ y: mFoamY, opacity: foamOpacity }}
            className="absolute right-[10px] top-[360px] w-[152px] h-[217px] rounded-sm overflow-hidden shadow-ambient-deep will-change-transform"
          >
            <img src={foam.image} alt={foam.caption} className="w-full h-full object-cover" />
            <div className="absolute inset-x-0 bottom-0 h-[72px] bg-gradient-to-t from-black/80 to-transparent" />
            <p className="absolute left-[10px] bottom-[10px] type-card-title text-[13px] leading-[1.15] text-ink-primary">
              {foam.caption}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

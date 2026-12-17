import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { VIDEO_SECTION_DATA } from '@/data/product';

/**
 * Section 09: Full-width widescreen Video section (`1440x960px` desktop & `390x960px` mobile).
 * Replicates Framer's cinema shutter reveal (`Top Blank` bars):
 * - Top & bottom `270px` black bars stay closed on entry, then slide completely open
 *   (`0% -> -100%` / `0% -> +100%`) as the video reaches viewport center.
 * - `Moments That Matter` fades in (`0 -> 1`) once the cinema bars have opened.
 */
export function VideoSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'start -0.35'],
  });

  const topShutterY = useTransform(scrollYProgress, [0, 1], ['0%', '-92%']);
  const bottomShutterY = useTransform(scrollYProgress, [0, 1], ['0%', '92%']);
  const captionOpacity = useTransform(scrollYProgress, [0, 0.25], [0, 1]);

  return (
    <section
      id="video"
      ref={sectionRef}
      data-section-id="section-09-video"
      className="relative z-[7] bg-canvas h-[540px] md:h-[960px] flex items-center justify-center overflow-hidden"
    >
      <div className="relative w-full h-[380px] md:h-[636px] overflow-hidden">
        <video
          src={VIDEO_SECTION_DATA.videoUrl}
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />

        {/* Top & Bottom Cinema Shutter Bars */}
        <motion.div
          style={{ y: topShutterY }}
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-[42.5%] bg-canvas pointer-events-none will-change-transform"
        />
        <motion.div
          style={{ y: bottomShutterY }}
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-[42.5%] bg-canvas pointer-events-none will-change-transform"
        />

        {/* Centered Caption */}
        <motion.div
          style={{ opacity: captionOpacity }}
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
        >
          <p className="type-body-sm text-ink-primary tracking-[-0.02em]">
            {VIDEO_SECTION_DATA.caption}
          </p>
        </motion.div>
      </div>
    </section>
  );
}

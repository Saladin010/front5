import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { EDITORIAL_IMAGES_DATA } from '@/data/product';

/**
 * Section 07: Staggered Editorial Images (`1440x1245px` desktop, `390x1143px` mobile).
 * Replicates Framer's exact scroll-linked scale + XY convergence choreography:
 * - Image 1 (orange studio, 557x366): `scale(0.45 -> 1)`, `x(-186 -> 0)`, `y(131 -> 0)`
 * - Image 2 (concrete B&W, 362x524): `scale(1.65 -> 1)`, `x(136 -> 0)`, `y(167 -> 0)`
 * - Image 3 (glowing headphones, 408x604): `scale(0.61 -> 1)`, `x(85 -> 0)`, `y(132 -> 0)`
 */
export function EditorialImagesSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const [orangeStudio, concreteBw, glowingDesk] = EDITORIAL_IMAGES_DATA;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });

  // Image 1: grows from 0.45x to 1x while moving right (+186px) and up (-131px)
  const img1X = useTransform(scrollYProgress, [0.05, 0.9], [-186, 0]);
  const img1Y = useTransform(scrollYProgress, [0.05, 0.9], [131, 0]);
  const img1Scale = useTransform(scrollYProgress, [0.05, 0.9], [0.45, 1]);

  // Image 2: shrinks from 1.65x to 1x while moving left (-136px) and up (-167px)
  const img2X = useTransform(scrollYProgress, [0.05, 0.9], [136, 0]);
  const img2Y = useTransform(scrollYProgress, [0.05, 0.9], [167, 0]);
  const img2Scale = useTransform(scrollYProgress, [0.05, 0.9], [1.65, 1]);

  // Image 3: grows from 0.61x to 1x while moving left (-85px) and up (-132px)
  const img3X = useTransform(scrollYProgress, [0.05, 0.9], [85, 0]);
  const img3Y = useTransform(scrollYProgress, [0.05, 0.9], [132, 0]);
  const img3Scale = useTransform(scrollYProgress, [0.05, 0.9], [0.61, 1]);

  // Mobile scaled transforms (proportional to 390px viewport)
  const mImg1X = useTransform(scrollYProgress, [0.05, 0.9], [-40, 0]);
  const mImg1Y = useTransform(scrollYProgress, [0.05, 0.9], [65, 0]);
  const mImg1Scale = useTransform(scrollYProgress, [0.05, 0.9], [0.55, 1]);

  const mImg2X = useTransform(scrollYProgress, [0.05, 0.9], [35, 0]);
  const mImg2Y = useTransform(scrollYProgress, [0.05, 0.9], [80, 0]);
  const mImg2Scale = useTransform(scrollYProgress, [0.05, 0.9], [1.45, 1]);

  const mImg3X = useTransform(scrollYProgress, [0.05, 0.9], [30, 0]);
  const mImg3Y = useTransform(scrollYProgress, [0.05, 0.9], [65, 0]);
  const mImg3Scale = useTransform(scrollYProgress, [0.05, 0.9], [0.65, 1]);

  return (
    <section
      id="editorial-images"
      ref={sectionRef}
      data-section-id="section-07-images"
      className="relative z-[7] bg-canvas pb-[80px] md:pb-[130px] overflow-hidden"
    >
      {/* Desktop 1186x1115 Centered Composition */}
      <div className="hidden md:block w-full max-w-[1186px] mx-auto relative h-[1115px]">
        {/* Image 2: Center Tall Portrait (362x524 base, starts at 1.65x) */}
        <motion.div
          style={{ x: img2X, y: img2Y, scale: img2Scale }}
          className="absolute left-[336px] top-[72px] w-[362px] h-[524px] will-change-transform z-[1]"
        >
          <img
            src={concreteBw.image}
            alt={concreteBw.alt}
            className="w-full h-full object-cover shadow-ambient-deep"
          />
        </motion.div>

        {/* Image 1: Bottom-Left Orange Studio (557x366 base, starts at 0.45x) */}
        <motion.div
          style={{ x: img1X, y: img1Y, scale: img1Scale }}
          className="absolute left-0 bottom-0 w-[557px] h-[366px] will-change-transform z-[2]"
        >
          <img
            src={orangeStudio.image}
            alt={orangeStudio.alt}
            className="w-full h-full object-cover shadow-ambient-deep"
          />
        </motion.div>

        {/* Image 3: Right Glowing Headphones (408x604 base, starts at 0.61x) */}
        <motion.div
          style={{ x: img3X, y: img3Y, scale: img3Scale }}
          className="absolute left-[773px] top-[410px] w-[408px] h-[604px] will-change-transform z-[2]"
        >
          <img
            src={glowingDesk.image}
            alt={glowingDesk.alt}
            className="w-full h-full object-cover shadow-ambient-deep"
          />
        </motion.div>
      </div>

      {/* Mobile Composition with proportional scale + XY convergence */}
      <div className="md:hidden relative w-full h-[980px] px-gutter-mobile">
        <motion.div
          style={{ x: mImg2X, y: mImg2Y, scale: mImg2Scale }}
          className="absolute left-[84px] top-[40px] w-[195px] aspect-[362/524] will-change-transform z-[1]"
        >
          <img
            src={concreteBw.image}
            alt={concreteBw.alt}
            className="w-full h-full object-cover shadow-ambient-deep"
          />
        </motion.div>

        <motion.div
          style={{ x: mImg3X, y: mImg3Y, scale: mImg3Scale }}
          className="absolute right-[16px] top-[470px] w-[185px] aspect-[408/604] will-change-transform z-[2]"
        >
          <img
            src={glowingDesk.image}
            alt={glowingDesk.alt}
            className="w-full h-full object-cover shadow-ambient-deep"
          />
        </motion.div>

        <motion.div
          style={{ x: mImg1X, y: mImg1Y, scale: mImg1Scale }}
          className="absolute left-[16px] bottom-[30px] w-[225px] aspect-[557/366] will-change-transform z-[3]"
        >
          <img
            src={orangeStudio.image}
            alt={orangeStudio.alt}
            className="w-full h-full object-cover shadow-ambient-deep"
          />
        </motion.div>
      </div>
    </section>
  );
}

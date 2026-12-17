import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Button } from '@/components/ui';
import { HERO_DATA } from '@/data/product';
import { RevealOnScroll, useLenis } from '@/motion';

/**
 * Section 03: Sticky 1750px Hero Content layer (`z-index: 6`) over the fixed Hero Video.
 */
export function HeroContent() {
  const trackRef = useRef<HTMLElement>(null);
  const lenis = useLenis();
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start start', 'end end'],
  });

  // Floating micro callouts fade in only after scrolling into the hero track
  const floatOpacity = useTransform(scrollYProgress, [0, 0.14, 0.35, 0.78, 1], [0, 0, 1, 1, 0]);
  const floatLeftY = useTransform(scrollYProgress, [0, 1], [20, -50]);
  const floatRightY = useTransform(scrollYProgress, [0, 1], [30, -80]);

  const handleBuyNow = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector('#buy-now');
    if (target) {
      if (lenis) {
        lenis.scrollTo(target as HTMLElement);
      } else {
        target.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="hero"
      ref={trackRef}
      data-section-id="section-03-hero-content"
      className="relative z-hero-text h-[1750px] w-full pointer-events-none"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        {/* Desktop Floating Micro Callouts */}
        <motion.p
          style={{ opacity: floatOpacity, y: floatLeftY }}
          className="hidden md:block absolute left-[32.8%] top-[27%] w-[180px] type-micro text-ink-secondary will-change-transform"
        >
          {HERO_DATA.floatLeft}
        </motion.p>

        <motion.p
          style={{ opacity: floatOpacity, y: floatRightY }}
          className="hidden md:block absolute left-[60.8%] top-[41.3%] w-[180px] type-micro text-accent will-change-transform"
        >
          {HERO_DATA.floatRight}
        </motion.p>

        {/* Bottom Sticky Typography & CTA Row */}
        <div className="w-full max-w-container mx-auto h-full px-gutter-mobile md:px-gutter-desktop pb-[160px] md:pb-[56px] flex flex-col justify-end">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-[20px] md:gap-[24px]">
            {/* Left: Main Display Headline */}
            <RevealOnScroll immediate>
              <h1 className="type-h1 text-ink-primary text-[44px] md:text-[56px] max-w-[350px] md:max-w-[371px]">
                {HERO_DATA.headline}
              </h1>
            </RevealOnScroll>

            {/* Right: [Scroll] + Subcopy + Buy Now CTA */}
            <div className="flex flex-col md:flex-row md:items-end gap-[20px] md:gap-[100px] pointer-events-auto">
              <RevealOnScroll immediate delay={0.08}>
                <span className="type-body text-ink-primary block">
                  {HERO_DATA.scrollLabel}
                </span>
              </RevealOnScroll>

              <RevealOnScroll
                immediate
                delay={0.14}
                className="hidden md:flex flex-col items-start gap-[14px] w-[197px]"
              >
                <p className="type-body text-ink-primary">{HERO_DATA.subcopy}</p>
                <Button variant="primary" href="#buy-now" onClick={handleBuyNow}>
                  {HERO_DATA.ctaLabel}
                </Button>
              </RevealOnScroll>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

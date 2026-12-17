import { CircleRingIcon } from '@/components/icons/MoraeIcons';
import { MORAE_SOUND_DATA } from '@/data/product';
import { RevealOnScroll, ScrollTextReveal } from '@/motion';

/**
 * Section 06: MORAE Sound (`1440x866px` desktop, `390x551px` mobile).
 */
export function MoraeSoundSection() {
  return (
    <section
      id="morae-sound"
      data-section-id="section-06-morae-sound"
      className="relative z-[7] bg-canvas pt-[100px] pb-[80px] md:h-[866px] md:pt-[140px] md:pb-[130px] md:flex md:flex-col md:justify-center overflow-hidden"
    >
      <div className="w-full max-w-container mx-auto px-gutter-mobile md:px-gutter-desktop relative flex flex-col items-center">
        {/* Decorative Flanking Ring Icons (Desktop) */}
        <CircleRingIcon
          aria-hidden="true"
          className="hidden md:block absolute left-[10.9%] top-[64%] w-[21px] h-[21px] text-accent"
        />
        <CircleRingIcon
          aria-hidden="true"
          className="hidden md:block absolute right-[10.9%] top-[36%] w-[21px] h-[21px] text-ink-subtle"
        />

        <RevealOnScroll className="flex flex-col items-center text-center">
          <h5 className="type-h5 text-ink-secondary mb-[24px]">
            {MORAE_SOUND_DATA.eyebrow}
          </h5>

          <ScrollTextReveal
            text={MORAE_SOUND_DATA.statement}
            className="type-display-statement text-[36px] md:text-[80px] leading-[1.06] md:leading-[0.94] tracking-[-0.05em] text-ink-primary max-w-[330px] md:max-w-[662px] text-center"
          />
        </RevealOnScroll>
      </div>
    </section>
  );
}

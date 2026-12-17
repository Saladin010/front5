import { QuoteIcon } from '@/components/icons/MoraeIcons';
import { TESTIMONIALS_DATA } from '@/data/product';
import { RevealOnScroll } from '@/motion';

interface TestimonialCardProps {
  quote: string;
  author: string;
}

function TestimonialCard({ quote, author }: TestimonialCardProps) {
  return (
    <article className="w-[310px] md:w-[409px] h-[220px] md:h-[240px] rounded-sm border border-border-hairline bg-canvas p-[28px] md:p-[40px] flex flex-col justify-between shrink-0">
      <div className="flex flex-col gap-[24px]">
        <QuoteIcon className="w-[20px] h-[14px] text-accent shrink-0" />
        <p className="type-body-lg text-[16px] md:text-[18px] text-ink-secondary">
          {quote}
        </p>
      </div>
      <h5 className="type-h5 text-ink-secondary">{author}</h5>
    </article>
  );
}

/**
 * Section 10: Testimonials (`1440x1116px` desktop, `390x1124px` mobile)
 * with 2-row dual-direction infinite marquee and left/right edge fade gradients.
 */
export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      data-section-id="section-10-testimonials"
      className="relative z-[7] bg-canvas pt-[100px] pb-[100px] md:pt-[180px] md:pb-[160px] overflow-hidden"
    >
      {/* Header */}
      <RevealOnScroll className="w-full max-w-[516px] mx-auto px-gutter-mobile text-center mb-[32px]">
        <h5 className="type-h5 text-ink-secondary mb-[4px]">
          {TESTIMONIALS_DATA.eyebrow}
        </h5>
        <h2 className="type-h2 text-ink-primary">{TESTIMONIALS_DATA.title}</h2>
      </RevealOnScroll>

      {/* Dual Marquee Tracks with Left/Right Fade Overlays */}
      <div className="relative w-full overflow-hidden py-[12px]">
        {/* Edge Fade Gradients */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-[60px] md:w-[200px] z-10 bg-fade-x"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-[60px] md:w-[200px] z-10 bg-fade-x rotate-180"
        />

        <div className="flex flex-col gap-[24px]">
          {/* Row 1 */}
          <div className="flex w-max gap-[24px] animate-marquee-left hover:[animation-play-state:paused]">
            {[...TESTIMONIALS_DATA.row1, ...TESTIMONIALS_DATA.row1].map((item, idx) => (
              <TestimonialCard
                key={`r1-${idx}-${item.author}`}
                quote={item.quote}
                author={item.author}
              />
            ))}
          </div>

          {/* Row 2 */}
          <div className="flex w-max gap-[24px] animate-marquee-right hover:[animation-play-state:paused]">
            {[...TESTIMONIALS_DATA.row2, ...TESTIMONIALS_DATA.row2].map((item, idx) => (
              <TestimonialCard
                key={`r2-${idx}-${item.author}`}
                quote={item.quote}
                author={item.author}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Bottom Right Footnote */}
      <div className="w-full max-w-container mx-auto px-gutter-mobile md:px-gutter-desktop mt-[40px] flex justify-start md:justify-end">
        <p className="type-body-sm text-ink-subtle">{TESTIMONIALS_DATA.footnote}</p>
      </div>
    </section>
  );
}

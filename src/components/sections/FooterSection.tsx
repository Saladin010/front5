import { Link } from '@/components/ui';
import { FOOTER_DATA } from '@/data/product';
import { useLenis } from '@/motion';

/**
 * Section 12: Footer (`1440x403px` desktop, `390x292px` mobile).
 */
export function FooterSection() {
  const lenis = useLenis();

  const handleAnchor = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#')) {
      e.preventDefault();
      const target = document.querySelector(href);
      if (target) {
        if (lenis) {
          lenis.scrollTo(target as HTMLElement);
        } else {
          target.scrollIntoView({ behavior: 'smooth' });
        }
      }
    }
  };

  return (
    <footer
      id="footer"
      data-section-id="section-12-footer"
      className="relative z-[7] bg-canvas w-full max-w-container mx-auto px-gutter-mobile md:px-gutter-desktop py-[32px] md:py-[40px] flex flex-col gap-[20px]"
    >
      {/* Top Orange Brand Wordmark */}
      <div>
        <Link
          href="#hero"
          variant="brand"
          accent
          onClick={(e) => handleAnchor(e, '#hero')}
        >
          {FOOTER_DATA.brand}
        </Link>
      </div>

      {/* Giant Editorial Display Lockup ("Build for quiet clarity") */}
      <div className="w-full overflow-hidden">
        <img
          src={FOOTER_DATA.displayImage}
          alt={FOOTER_DATA.displayAlt}
          className="w-full h-auto aspect-[3136/491] object-contain"
        />
      </div>

      {/* Bottom Links & Socials */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-[20px] pt-[4px]">
        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-[16px]">
          {FOOTER_DATA.links.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              variant="nav"
              onClick={(e) => handleAnchor(e, item.href)}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex flex-col items-start md:items-end gap-[8px]">
          <div className="flex flex-wrap items-center gap-[16px]">
            {FOOTER_DATA.socials.map((soc) => (
              <Link
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noopener noreferrer"
                variant="nav"
              >
                {soc.label}
              </Link>
            ))}
          </div>

          <p className="type-body-sm text-ink-subtle">
            © 2025 -{' '}
            <a
              href="https://www.framer.com/@framespace/?via=xquad"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-link hover:text-ink-primary transition-colors duration-400 ease-framer"
            >
              FrameSpace
            </a>{' '}
            - <span className="text-accent">MORAE</span> POWERED BY{' '}
            <a
              href="https://framer.com/?via=xquad"
              target="_blank"
              rel="noopener noreferrer"
              className="text-ink-link hover:text-ink-primary transition-colors duration-400 ease-framer"
            >
              Framer
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}

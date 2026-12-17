import { MinusIcon, PlusIcon } from '@/components/icons/MoraeIcons';
import { Button, Link } from '@/components/ui';
import { PRODUCT } from '@/data/product';
import { useStore } from '@/context/StoreContext';
import { ScrollFloatingBar, useLenis } from '@/motion';

/**
 * Section 04: Fixed bottom floating quick-shop bar (`743x84px` desktop, `351x76px` mobile).
 */
export function FloatingShopBar() {
  const {
    selectedVariant,
    setSelectedVariant,
    quantity,
    incrementQuantity,
    decrementQuantity,
    addToCart,
  } = useStore();
  const lenis = useLenis();

  const activeVariant =
    PRODUCT.variants.find((v) => v.id === selectedVariant) ?? PRODUCT.variants[0];

  const handleMoreDetails = (e: React.MouseEvent<HTMLAnchorElement>) => {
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
    <ScrollFloatingBar threshold={850}>
      <div
        data-section-id="section-04-content"
        className="w-[351px] md:w-[743px] h-[76px] md:h-[84px] bg-glass backdrop-blur-glass-sm rounded-md px-[12px] md:px-[20px] flex items-center justify-between gap-[8px] md:gap-[24px] border border-border-subtle"
      >
        {/* Left: Thumbnail + Product Name + Variant Selector */}
        <div className="flex items-center gap-[10px] md:gap-[24px] min-w-0">
          <div className="w-[40px] h-[40px] md:w-[46px] md:h-[46px] rounded-sm overflow-hidden bg-black shrink-0">
            <img
              src={activeVariant.image}
              alt={`${PRODUCT.name} - ${activeVariant.label}`}
              className="w-full h-full object-contain"
            />
          </div>

          <div className="flex flex-col gap-[2px] min-w-0">
            <h5 className="type-h5 text-ink-secondary truncate text-[15px] md:text-[20px] leading-[1.2]">
              {PRODUCT.name}
            </h5>
            <div className="flex items-center gap-[6px] md:gap-[8px]">
              {PRODUCT.variants.map((variant) => (
                <Button
                  key={variant.id}
                  variant="variant"
                  active={selectedVariant === variant.id}
                  onClick={() => setSelectedVariant(variant.id)}
                  className="text-[12px] md:text-[14px] pr-[2px] md:pr-[4px]"
                >
                  {variant.label}
                </Button>
              ))}
            </div>
          </div>
        </div>

        {/* Middle: Price & More Details (Desktop) */}
        <div className="hidden md:flex flex-col items-end gap-[4px] shrink-0">
          <span className="type-body text-ink-subtle">{PRODUCT.priceFormatted}</span>
          <Link href="#buy-now" variant="utility" onClick={handleMoreDetails}>
            More Details
          </Link>
        </div>

        {/* Right: Quantity Stepper + ADD TO CART */}
        <div className="flex items-center gap-[12px] shrink-0">
          <div className="hidden md:flex items-center justify-between w-[110px] h-[46px] rounded-md bg-surface-2 px-[20px]">
            <button
              type="button"
              aria-label="Decrease quantity"
              onClick={decrementQuantity}
              className="text-icon-muted hover:text-ink-primary transition-colors duration-400 ease-framer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
            >
              <MinusIcon className="w-[16px] h-[16px]" />
            </button>
            <span className="type-body text-ink-muted select-none">{quantity}</span>
            <button
              type="button"
              aria-label="Increase quantity"
              onClick={incrementQuantity}
              className="text-icon-muted hover:text-ink-primary transition-colors duration-400 ease-framer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
            >
              <PlusIcon className="w-[16px] h-[16px]" />
            </button>
          </div>

          <Button
            variant="secondary"
            onClick={() => addToCart(selectedVariant, quantity)}
            className="px-[12px] md:px-[28px] py-[10px] md:py-[12px] text-[12px] md:text-[16px] whitespace-nowrap"
          >
            ADD TO CART
          </Button>
        </div>
      </div>
    </ScrollFloatingBar>
  );
}

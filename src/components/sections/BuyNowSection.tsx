import {
  AncSpecIcon,
  BatterySpecIcon,
  MinusIcon,
  PlusIcon,
  SoundSpecIcon,
} from '@/components/icons/MoraeIcons';
import { Button } from '@/components/ui';
import { PRODUCT } from '@/data/product';
import { useStore } from '@/context/StoreContext';
import { RevealOnScroll } from '@/motion';

/**
 * Section 11: Buy Now Product Card (`1440x605px` desktop, `390x926px` mobile).
 */
export function BuyNowSection() {
  const {
    selectedVariant,
    setSelectedVariant,
    quantity,
    incrementQuantity,
    decrementQuantity,
    addToCart,
    openSpecs,
  } = useStore();

  const activeVariant =
    PRODUCT.variants.find((v) => v.id === selectedVariant) ?? PRODUCT.variants[0];

  return (
    <section
      id="buy-now"
      data-section-id="section-11-buy-now"
      className="relative z-[7] bg-canvas px-[20px] md:px-[56px] py-[80px] md:pt-[120px] md:pb-[100px]"
    >
      <RevealOnScroll className="w-full max-w-[601px] mx-auto rounded-sm border border-border-subtle p-[24px] md:p-[40px] bg-canvas">
        {/* Top Header */}
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-[8px]">
          <div className="flex flex-col gap-[4px]">
            <h3 className="type-h3 text-ink-primary text-[34px] md:text-[44px] leading-none">
              {PRODUCT.name}
            </h3>
            <p className="type-body text-ink-subtle">{PRODUCT.tagline}</p>
          </div>

          <button
            type="button"
            onClick={openSpecs}
            className="self-start type-body text-ink-subtle hover:text-ink-primary underline underline-offset-4 transition-colors duration-400 ease-framer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
          >
            Technical Specs
          </button>
        </div>

        {/* Middle Content: Specs + Variant + Price | Product Image */}
        <div className="mt-[24px] flex flex-col md:flex-row items-stretch md:items-start justify-between gap-[24px]">
          <div className="flex flex-col gap-[12px]">
            {/* 3 Quick Spec Rows */}
            <ul className="flex flex-col gap-[8px]">
              <li className="flex items-center gap-[10px] type-body text-ink-secondary">
                <BatterySpecIcon className="text-ink-subtle shrink-0" />
                <span>40-Hour Battery Life</span>
              </li>
              <li className="flex items-center gap-[10px] type-body text-ink-secondary">
                <AncSpecIcon className="text-ink-subtle shrink-0" />
                <span>Active Noise Cancellation 2.0</span>
              </li>
              <li className="flex items-center gap-[10px] type-body text-ink-secondary">
                <SoundSpecIcon className="text-ink-subtle shrink-0" />
                <span>Adaptive Sound Balance</span>
              </li>
            </ul>

            {/* Color Variant Selector */}
            <div className="flex items-center gap-[8px] mt-[4px]">
              {PRODUCT.variants.map((variant) => (
                <Button
                  key={variant.id}
                  variant="variant"
                  active={selectedVariant === variant.id}
                  onClick={() => setSelectedVariant(variant.id)}
                >
                  {variant.label}
                </Button>
              ))}
            </div>

            {/* Price */}
            <span className="type-price text-ink-price">{PRODUCT.priceFormatted}</span>
          </div>

          {/* Right Product Thumbnail */}
          <div className="order-first md:order-last w-full md:w-[147px] aspect-square md:h-[147px] rounded-sm border border-border-hairline overflow-hidden bg-black shrink-0">
            <img
              src={activeVariant.image}
              alt={`${PRODUCT.name} - ${activeVariant.label}`}
              className="w-full h-full object-contain"
            />
          </div>
        </div>

        {/* Bottom Action Row: Quantity Stepper + ADD TO CART */}
        <div className="mt-[24px] flex flex-col md:flex-row items-stretch md:items-center gap-[10px]">
          <div className="w-full md:w-[109px] h-[44px] rounded-sm bg-surface-2 px-[20px] flex items-center justify-between">
            <button
              type="button"
              aria-label="Decrease product quantity"
              onClick={decrementQuantity}
              className="text-icon-muted hover:text-ink-primary transition-colors duration-400 ease-framer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
            >
              <MinusIcon className="w-[16px] h-[16px]" />
            </button>
            <span className="type-body text-ink-muted select-none">{quantity}</span>
            <button
              type="button"
              aria-label="Increase product quantity"
              onClick={incrementQuantity}
              className="text-icon-muted hover:text-ink-primary transition-colors duration-400 ease-framer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm"
            >
              <PlusIcon className="w-[16px] h-[16px]" />
            </button>
          </div>

          <Button
            variant="cart"
            onClick={() => addToCart(selectedVariant, quantity)}
            className="flex-1 h-[44px]"
          >
            ADD TO CART
          </Button>
        </div>
      </RevealOnScroll>
    </section>
  );
}

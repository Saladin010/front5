import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  CartBagIcon,
  CloseIcon,
  MenuIcon,
  MinusIcon,
  PlusIcon,
} from '@/components/icons/MoraeIcons';
import { Button, Link } from '@/components/ui';
import { NAV_MENU_LINKS, PRODUCT } from '@/data/product';
import { useStore } from '@/context/StoreContext';
import { SPRING_CRISP, useLenis } from '@/motion';

export function Navbar() {
  const {
    isMenuOpen,
    isCartOpen,
    toggleMenu,
    toggleCart,
    closeAllOverlays,
    cartItems,
    totalCartCount,
    totalCartPrice,
    updateCartItemQuantity,
    removeCartItem,
  } = useStore();
  const lenis = useLenis();

  const handleNavClick = (href: string) => {
    closeAllOverlays();
    if (href.startsWith('#')) {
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

  const isExpanded = isMenuOpen || isCartOpen;

  useEffect(() => {
    const img = new Image();
    img.src = PRODUCT.cartEmptyImage;
  }, []);

  return (
    <>
      <AnimatePresence>
        {isExpanded && (
          <motion.div
            key="nav-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeAllOverlays}
            className="fixed inset-0 z-[9] bg-black/50"
            aria-hidden="true"
          />
        )}
      </AnimatePresence>

      <nav
        aria-label="Primary navigation"
        className="fixed top-0 left-0 right-0 z-navbar flex justify-center pointer-events-none pt-[16px] md:pt-[20px]"
      >
        <motion.div
          layout
          transition={SPRING_CRISP}
          className="pointer-events-auto w-full md:w-[390px] bg-glass backdrop-blur-glass-sm rounded-md px-[20px] py-[20px] md:py-[14px] overflow-hidden"
        >
          {/* Header Row (350px x 20px inside 390px pill) */}
          <div className="relative flex items-center justify-between h-[20px]">
            {/* Left: Menu / Close Button */}
            <button
              type="button"
              onClick={toggleMenu}
              aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={isMenuOpen}
              className={
                isCartOpen
                  ? 'relative w-[20px] h-[20px] flex items-center justify-center opacity-0 pointer-events-none'
                  : 'relative w-[20px] h-[20px] flex items-center justify-center text-white/70 hover:text-white transition-colors duration-400 ease-framer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm'
              }
            >
              {isMenuOpen ? <CloseIcon className="w-[10px] h-[10px]" /> : <MenuIcon className="w-[14px] h-[10px]" />}
            </button>

            {/* Center: MORAE® / Menu / Cart */}
            <div className="relative flex items-center justify-center h-[22px]">
              <AnimatePresence mode="popLayout" initial={false}>
                {isMenuOpen ? (
                  <motion.span
                    key="label-menu"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="font-sans font-medium text-[15px] tracking-[-0.02em] text-ink-light"
                  >
                    Menu
                  </motion.span>
                ) : isCartOpen ? (
                  <motion.span
                    key="label-cart"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                    className="font-sans font-medium text-[15px] tracking-[-0.02em] text-ink-light"
                  >
                    Cart
                  </motion.span>
                ) : (
                  <motion.div
                    key="label-brand"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16 }}
                  >
                    <Link
                      href="#hero"
                      variant="brand"
                      onClick={(e) => {
                        e.preventDefault();
                        handleNavClick('#hero');
                      }}
                    >
                      MORAE®
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Right: Cart / Close Button */}
            <button
              type="button"
              onClick={toggleCart}
              aria-label={isCartOpen ? 'Close shopping cart' : 'Open shopping cart'}
              aria-expanded={isCartOpen}
              className={
                isMenuOpen
                  ? 'relative w-[20px] h-[20px] flex items-center justify-center opacity-0 pointer-events-none'
                  : 'relative w-[20px] h-[20px] flex items-center justify-center text-white/70 hover:text-white transition-colors duration-400 ease-framer focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-accent rounded-sm'
              }
            >
              {isCartOpen ? (
                <CloseIcon className="w-[10px] h-[10px]" />
              ) : (
                <>
                  <CartBagIcon className="w-[15px] h-[16px]" />
                  {totalCartCount > 0 && (
                    <span
                      aria-label={`${totalCartCount} items in cart`}
                      className="absolute -top-1 -right-1.5 min-w-[14px] h-[14px] px-1 rounded-full bg-accent text-ink-primary text-[9px] font-mono leading-[14px] text-center"
                    >
                      {totalCartCount}
                    </span>
                  )}
                </>
              )}
            </button>
          </div>

          {/* Expanded Menu Content */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                key="menu-content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={SPRING_CRISP}
                className="overflow-hidden"
              >
                <ul className="flex flex-col items-center gap-[20px] pt-[40px] pb-[28px]">
                  {NAV_MENU_LINKS.map((item) => (
                    <li key={item.label}>
                      <a
                        href={item.href}
                        onClick={(e) => {
                          e.preventDefault();
                          handleNavClick(item.href);
                        }}
                        className="type-h3 text-ink-secondary hover:text-ink-primary transition-colors duration-400 ease-framer"
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}

            {/* Expanded Cart Content */}
            {isCartOpen && (
              <motion.div
                key="cart-content"
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={SPRING_CRISP}
                className="overflow-hidden"
              >
                {cartItems.length === 0 ? (
                  <div className="flex flex-col items-center justify-center pt-[64px] pb-[180px] text-center">
                    <img
                      src={PRODUCT.cartEmptyImage}
                      alt="Empty cart"
                      className="w-[210px] h-[210px] object-contain mb-[12px]"
                    />
                    <p className="type-body-sm text-ink-subtle mb-[24px]">
                      Your cart is empty
                    </p>
                    <Button
                      variant="primary"
                      onClick={() => handleNavClick('#buy-now')}
                    >
                      Continue Shopping
                    </Button>
                  </div>
                ) : (
                  <div className="flex flex-col gap-[20px] pt-[28px] pb-[16px]">
                    <div className="flex flex-col gap-[14px] max-h-[320px] overflow-y-auto">
                      {cartItems.map((item) => {
                        const variant = PRODUCT.variants.find((v) => v.id === item.variant)!;
                        return (
                          <div
                            key={item.variant}
                            className="flex items-center justify-between gap-[12px] p-[12px] rounded-sm border border-border-subtle bg-black/40"
                          >
                            <div className="flex items-center gap-[12px]">
                              <img
                                src={variant.image}
                                alt={variant.label}
                                className="w-[46px] h-[46px] rounded-sm object-contain bg-black"
                              />
                              <div className="flex flex-col gap-[2px]">
                                <span className="type-h5 text-ink-primary">{PRODUCT.name}</span>
                                <span className="type-body-sm text-ink-subtle">
                                  {variant.label} · ${(PRODUCT.price * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            </div>
                            <div className="flex flex-col items-end gap-[6px]">
                              <div className="flex items-center gap-[8px] px-[8px] py-[4px] rounded-sm bg-surface-1">
                                <button
                                  type="button"
                                  aria-label={`Decrease ${variant.label} quantity`}
                                  onClick={() => updateCartItemQuantity(item.variant, item.quantity - 1)}
                                  className="text-icon-muted hover:text-ink-primary transition-colors"
                                >
                                  <MinusIcon className="w-[14px] h-[14px]" />
                                </button>
                                <span className="type-body-sm text-ink-muted min-w-[14px] text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  type="button"
                                  aria-label={`Increase ${variant.label} quantity`}
                                  onClick={() => updateCartItemQuantity(item.variant, item.quantity + 1)}
                                  className="text-icon-muted hover:text-ink-primary transition-colors"
                                >
                                  <PlusIcon className="w-[14px] h-[14px]" />
                                </button>
                              </div>
                              <button
                                type="button"
                                onClick={() => removeCartItem(item.variant)}
                                className="type-micro text-ink-subtle hover:text-accent transition-colors"
                              >
                                Remove
                              </button>
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-center justify-between pt-[12px] border-t border-border-subtle">
                      <span className="type-body-sm text-ink-subtle">Subtotal</span>
                      <span className="type-price text-ink-primary">
                        ${totalCartPrice.toFixed(2)}
                      </span>
                    </div>

                    <Button
                      variant="cart"
                      className="w-full"
                      onClick={() => handleNavClick('#buy-now')}
                    >
                      PROCEED TO CHECKOUT
                    </Button>
                  </div>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </nav>
    </>
  );
}

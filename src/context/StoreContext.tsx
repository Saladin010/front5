import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react';
import { PRODUCT, type VariantId } from '@/data/product';

export interface CartItem {
  variant: VariantId;
  quantity: number;
}

interface StoreContextValue {
  selectedVariant: VariantId;
  setSelectedVariant: (variant: VariantId) => void;
  quantity: number;
  setQuantity: (qty: number) => void;
  incrementQuantity: () => void;
  decrementQuantity: () => void;
  cartItems: CartItem[];
  totalCartCount: number;
  totalCartPrice: number;
  addToCart: (variant?: VariantId, qty?: number) => void;
  updateCartItemQuantity: (variant: VariantId, qty: number) => void;
  removeCartItem: (variant: VariantId) => void;
  isMenuOpen: boolean;
  isCartOpen: boolean;
  isSpecsOpen: boolean;
  toggleMenu: () => void;
  toggleCart: () => void;
  openSpecs: () => void;
  closeAllOverlays: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [selectedVariant, setSelectedVariant] = useState<VariantId>('Orange');
  const [quantity, setQuantity] = useState(1);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSpecsOpen, setIsSpecsOpen] = useState(false);

  const incrementQuantity = useCallback(() => {
    setQuantity((q) => Math.min(99, q + 1));
  }, []);

  const decrementQuantity = useCallback(() => {
    setQuantity((q) => Math.max(1, q - 1));
  }, []);

  const closeAllOverlays = useCallback(() => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
    setIsSpecsOpen(false);
  }, []);

  const toggleMenu = useCallback(() => {
    setIsCartOpen(false);
    setIsSpecsOpen(false);
    setIsMenuOpen((prev) => !prev);
  }, []);

  const toggleCart = useCallback(() => {
    setIsMenuOpen(false);
    setIsSpecsOpen(false);
    setIsCartOpen((prev) => !prev);
  }, []);

  const openSpecs = useCallback(() => {
    setIsMenuOpen(false);
    setIsCartOpen(false);
    setIsSpecsOpen(true);
  }, []);

  const addToCart = useCallback(
    (variant: VariantId = selectedVariant, qty: number = quantity) => {
      setCartItems((prev) => {
        const existing = prev.find((item) => item.variant === variant);
        if (existing) {
          return prev.map((item) =>
            item.variant === variant
              ? { ...item, quantity: item.quantity + qty }
              : item
          );
        }
        return [...prev, { variant, quantity: qty }];
      });
      setIsMenuOpen(false);
      setIsSpecsOpen(false);
      setIsCartOpen(true);
    },
    [selectedVariant, quantity]
  );

  const updateCartItemQuantity = useCallback((variant: VariantId, qty: number) => {
    if (qty <= 0) {
      setCartItems((prev) => prev.filter((item) => item.variant !== variant));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) => (item.variant === variant ? { ...item, quantity: qty } : item))
    );
  }, []);

  const removeCartItem = useCallback((variant: VariantId) => {
    setCartItems((prev) => prev.filter((item) => item.variant !== variant));
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeAllOverlays();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeAllOverlays]);

  const totalCartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalCartPrice = totalCartCount * PRODUCT.price;

  return (
    <StoreContext.Provider
      value={{
        selectedVariant,
        setSelectedVariant,
        quantity,
        setQuantity,
        incrementQuantity,
        decrementQuantity,
        cartItems,
        totalCartCount,
        totalCartPrice,
        addToCart,
        updateCartItemQuantity,
        removeCartItem,
        isMenuOpen,
        isCartOpen,
        isSpecsOpen,
        toggleMenu,
        toggleCart,
        openSpecs,
        closeAllOverlays,
      }}
    >
      {children}
    </StoreContext.Provider>
  );
}

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside <StoreProvider>');
  }
  return ctx;
}

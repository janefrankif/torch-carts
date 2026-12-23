'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from './products';
import {
  FREE_SHIPPING_THRESHOLD,
  MINIMUM_ORDER_AMOUNT,
  VALID_COUPON_CODE,
  VALID_COUPON_DISCOUNT_RATE,
} from './order-constants';

export interface CartItem {
  id: string; // unique item key: productId + flavor
  product: Product;
  selectedFlavor: string;
  quantity: number;
}

interface CartContextType {
  cart: CartItem[];
  addToCart: (product: Product, flavor?: string, quantity?: number) => void;
  removeFromCart: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, newQty: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isSearchOpen: boolean;
  setIsSearchOpen: (open: boolean) => void;
  isAiAdvisorOpen: boolean;
  setIsAiAdvisorOpen: (open: boolean) => void;
  cartCount: number;
  subtotal: number;
  discount: number;
  couponCode: string;
  applyCoupon: (code: string) => boolean;
  removeCoupon: () => void;
  total: number;
  freeShippingThreshold: number;
  amountNeededForFreeShipping: number;
  minimumOrderAmount: number;
  amountNeededForMinimumOrder: number;
  meetsMinimumOrder: boolean;
  ageVerified: boolean;
  isAgeVerified: boolean;
  verifyAge: () => void;
  wishlist: string[];
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  toastMessage: string | null;
  setToastMessage: (msg: string | null) => void;
  showToast: (msg: string) => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAiAdvisorOpen, setIsAiAdvisorOpen] = useState(false);
  const [couponCode, setCouponCode] = useState<string>('');
  const [discountPercent, setDiscountPercent] = useState<number>(0);
  const [ageVerified, setAgeVerified] = useState<boolean>(true);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const freeShippingThreshold = FREE_SHIPPING_THRESHOLD;
  const minimumOrderAmount = MINIMUM_ORDER_AMOUNT;

  // Load state from localStorage on mount (deferred to prevent hydration mismatch and lint warning)
  useEffect(() => {
    queueMicrotask(() => {
      try {
        const savedCart = localStorage.getItem('torch_cart');
        if (savedCart) setCart(JSON.parse(savedCart));

        const savedWishlist = localStorage.getItem('torch_wishlist');
        if (savedWishlist) setWishlist(JSON.parse(savedWishlist));

        const savedAge = localStorage.getItem('torch_age_verified');
        if (savedAge !== 'true') {
          setAgeVerified(false);
        }

        const savedCoupon = localStorage.getItem('torch_coupon');
        if (savedCoupon === VALID_COUPON_CODE) {
          setCouponCode(VALID_COUPON_CODE);
          setDiscountPercent(VALID_COUPON_DISCOUNT_RATE);
        }
      } catch (e) {
        console.error('Failed loading local state', e);
      }
    });
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('torch_cart', JSON.stringify(cart));
    } catch (e) {
      console.error('Error saving cart', e);
    }
  }, [cart]);

  // Save wishlist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem('torch_wishlist', JSON.stringify(wishlist));
    } catch (e) {
      console.error('Error saving wishlist', e);
    }
  }, [wishlist]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const addToCart = (product: Product, flavor?: string, quantity: number = 1) => {
    const chosenFlavor = flavor || (product.flavors && product.flavors[0]) || product.strainFlavor.split(' - ')[0] || 'Default';
    const cartItemId = `${product.id}__${chosenFlavor}`;

    setCart((prevCart) => {
      const existingIndex = prevCart.findIndex((item) => item.id === cartItemId);
      if (existingIndex > -1) {
        const updated = [...prevCart];
        updated[existingIndex].quantity += quantity;
        return updated;
      } else {
        return [...prevCart, { id: cartItemId, product, selectedFlavor: chosenFlavor, quantity }];
      }
    });

    showToast(`Added ${quantity}x ${product.name} (${chosenFlavor}) to cart!`);
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId: string) => {
    setCart((prev) => prev.filter((item) => item.id !== cartItemId));
  };

  const updateQuantity = (cartItemId: string, newQty: number) => {
    if (newQty <= 0) {
      removeFromCart(cartItemId);
      return;
    }
    setCart((prev) =>
      prev.map((item) => (item.id === cartItemId ? { ...item, quantity: newQty } : item))
    );
  };

  const clearCart = () => {
    setCart([]);
  };

  const applyCoupon = (code: string): boolean => {
    const cleanCode = code.trim().toUpperCase();
    if (cleanCode === VALID_COUPON_CODE) {
      setCouponCode(VALID_COUPON_CODE);
      setDiscountPercent(VALID_COUPON_DISCOUNT_RATE);
      localStorage.setItem('torch_coupon', VALID_COUPON_CODE);
      showToast('🎉 Promo code TORCH20 applied! 20% discount unlocked!');
      return true;
    } else {
      showToast('❌ Invalid promo code. Try TORCH20!');
      return false;
    }
  };

  const removeCoupon = () => {
    setCouponCode('');
    setDiscountPercent(0);
    localStorage.removeItem('torch_coupon');
  };

  const verifyAge = () => {
    setAgeVerified(true);
    try {
      localStorage.setItem('torch_age_verified', 'true');
    } catch (e) {
      console.error(e);
    }
  };

  const toggleWishlist = (productId: string) => {
    setWishlist((prev) => {
      if (prev.includes(productId)) {
        showToast('Removed item from your wishlist');
        return prev.filter((id) => id !== productId);
      } else {
        showToast('❤️ Added item to your wishlist!');
        return [...prev, productId];
      }
    });
  };

  const isInWishlist = (productId: string) => wishlist.includes(productId);

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const subtotal = cart.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const discount = subtotal * discountPercent;
  const total = Math.max(0, subtotal - discount);
  const amountNeededForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const amountNeededForMinimumOrder = Math.max(0, minimumOrderAmount - subtotal);
  const meetsMinimumOrder = subtotal >= minimumOrderAmount;

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        isSearchOpen,
        setIsSearchOpen,
        isAiAdvisorOpen,
        setIsAiAdvisorOpen,
        cartCount,
        subtotal,
        discount,
        couponCode,
        applyCoupon,
        removeCoupon,
        total,
        freeShippingThreshold,
        amountNeededForFreeShipping,
        minimumOrderAmount,
        amountNeededForMinimumOrder,
        meetsMinimumOrder,
        ageVerified,
        isAgeVerified: ageVerified,
        verifyAge,
        wishlist,
        toggleWishlist,
        isInWishlist,
        toastMessage,
        setToastMessage,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
}

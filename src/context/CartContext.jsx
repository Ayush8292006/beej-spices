import React, { createContext, useContext, useState, useCallback, useEffect, useMemo } from 'react';
import {
  getDefaultVariant,
  checkPinServiceability,
  evaluateCoupon,
  formatINR,
} from '../utils/ecommerce';
import { trackEvent } from '../utils/analytics';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('beej_cart_v2');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [couponCode, setCouponCode] = useState(() => {
    try {
      return localStorage.getItem('beej_coupon_v2') || '';
    } catch {
      return '';
    }
  });

  const [pinCode, setPinCode] = useState(() => {
    try {
      return localStorage.getItem('beej_pin_v2') || '';
    } catch {
      return '';
    }
  });

  const [lang, setLang] = useState('en');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('beej_cart_v2', JSON.stringify(items));
    } catch {
      // ignore storage errors
    }
  }, [items]);

  useEffect(() => {
    try {
      localStorage.setItem('beej_coupon_v2', couponCode);
    } catch {
      // ignore
    }
  }, [couponCode]);

  useEffect(() => {
    try {
      localStorage.setItem('beej_pin_v2', pinCode);
    } catch {
      // ignore
    }
  }, [pinCode]);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const addToCart = useCallback(
    (product, variantInput = null, quantity = 1, openDrawer = false) => {
      const variant =
        typeof variantInput === 'string'
          ? product.variants?.find((v) => v.size === variantInput) || getDefaultVariant(product)
          : variantInput || getDefaultVariant(product);

      if (product.stockStatus === 'out_of_stock' || variant.stockStatus === 'out_of_stock') {
        showToast(`${product.name} (${variant.size}) is currently out of stock.`);
        return;
      }

      setItems((prev) => {
        const key = `${product.id}__${variant.size}`;
        const existing = prev.find((i) => i.key === key);
        if (existing) {
          return prev.map((i) =>
            i.key === key ? { ...i, quantity: i.quantity + quantity } : i
          );
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            slug: product.slug,
            name: product.name,
            category: product.category,
            size: variant.size,
            price: variant.price,
            mrp: variant.mrp || variant.price,
            sku: variant.sku,
            quantity,
            image: product.image,
            fallbackImage: product.fallbackImage,
            alt: product.alt,
          },
        ];
      });

      trackEvent('add_to_cart', {
        currency: 'INR',
        value: variant.price * quantity,
        items: [{ item_id: variant.sku, item_name: product.name, item_variant: variant.size, price: variant.price, quantity }],
      });

      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`Added ${product.name} (${variant.size}) — ${formatINR(variant.price)}`);
      }
    },
    [showToast]
  );

  const updateQuantity = useCallback((key, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((key) => {
    setItems((prev) => prev.filter((item) => item.key !== key));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCouponCode('');
  }, []);

  const subtotal = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const couponEval = useMemo(
    () => (couponCode ? evaluateCoupon(couponCode, subtotal) : { valid: false, discount: 0, message: '' }),
    [couponCode, subtotal]
  );

  const discountAmount = couponEval.valid ? couponEval.discount : 0;
  const discountedSubtotal = Math.max(0, subtotal - discountAmount);

  const pinResult = useMemo(
    () => (pinCode ? checkPinServiceability(pinCode, discountedSubtotal) : null),
    [pinCode, discountedSubtotal]
  );

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        subtotal,
        discountAmount,
        discountedSubtotal,
        couponCode,
        setCouponCode,
        couponEval,
        pinCode,
        setPinCode,
        pinResult,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        lang,
        setLang,
        toast,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}

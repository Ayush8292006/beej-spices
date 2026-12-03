import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem('beej_cart_v1');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteDefaultType, setQuoteDefaultType] = useState('HoReCa');
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem('beej_cart_v1', JSON.stringify(items));
    } catch {
      // Ignore storage errors
    }
  }, [items]);

  const showToast = useCallback((message) => {
    setToast(message);
    setTimeout(() => {
      setToast((prev) => (prev === message ? null : prev));
    }, 2600);
  }, []);

  const addToCart = useCallback(
    (product, size = product.defaultSize, quantity = 1, openDrawer = false) => {
      setItems((prev) => {
        const key = `${product.id}__${size}`;
        const existing = prev.find((item) => item.key === key);
        if (existing) {
          return prev.map((item) =>
            item.key === key ? { ...item, quantity: item.quantity + quantity } : item
          );
        }
        return [
          ...prev,
          {
            key,
            id: product.id,
            slug: product.slug,
            name: product.name,
            hindiName: product.hindiName,
            size,
            quantity,
            priceDisplay: product.priceDisplay,
            packBg: product.packBg,
            packText: product.packText,
            accentColor: product.accentColor,
            packType: product.packType,
          },
        ];
      });
      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`Added ${product.name} (${size}) to your spice bag`);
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

  const clearCart = useCallback(() => setItems([]), []);

  const openQuoteModal = useCallback((type = 'HoReCa') => {
    setQuoteDefaultType(type);
    setIsQuoteModalOpen(true);
  }, []);

  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        isCartOpen,
        setIsCartOpen,
        addToCart,
        updateQuantity,
        removeItem,
        clearCart,
        isQuoteModalOpen,
        setIsQuoteModalOpen,
        quoteDefaultType,
        openQuoteModal,
        toast,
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

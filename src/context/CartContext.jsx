import React, { createContext, useState, useContext, useEffect, useCallback } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem('luxe-cart')) || []; } catch { return []; }
  });
  const [wishlist, setWishlist] = useState(() => {
    try { return JSON.parse(localStorage.getItem('luxe-wishlist')) || []; } catch { return []; }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [notification, setNotification] = useState(null);

  useEffect(() => { localStorage.setItem('luxe-cart', JSON.stringify(cartItems)); }, [cartItems]);
  useEffect(() => { localStorage.setItem('luxe-wishlist', JSON.stringify(wishlist)); }, [wishlist]);

  const showNotification = useCallback((message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  }, []);

  const addToCart = useCallback((product, quantity = 1, size = null, color = null) => {
    setCartItems(prev => {
      const idx = prev.findIndex(i => i.id === product.id && i.selectedSize === size && i.selectedColor === color);
      if (idx > -1) {
        const updated = [...prev];
        updated[idx] = { ...updated[idx], quantity: updated[idx].quantity + quantity };
        return updated;
      }
      return [...prev, { ...product, quantity, selectedSize: size, selectedColor: color }];
    });
    showNotification(`${product.name} added to cart!`);
    setIsCartOpen(true);
  }, [showNotification]);

  const removeFromCart = useCallback((id, size, color) => {
    setCartItems(prev => prev.filter(i => !(i.id === id && i.selectedSize === size && i.selectedColor === color)));
  }, []);

  const updateQuantity = useCallback((id, size, color, qty) => {
    if (qty < 1) { removeFromCart(id, size, color); return; }
    setCartItems(prev => {
      const idx = prev.findIndex(i => i.id === id && i.selectedSize === size && i.selectedColor === color);
      if (idx > -1) { const u = [...prev]; u[idx] = { ...u[idx], quantity: qty }; return u; }
      return prev;
    });
  }, [removeFromCart]);

  const clearCart = useCallback(() => setCartItems([]), []);

  const toggleWishlist = useCallback((product) => {
    setWishlist(prev => {
      const exists = prev.some(p => p.id === product.id);
      if (exists) { showNotification(`${product.name} removed from wishlist`, 'info'); return prev.filter(p => p.id !== product.id); }
      showNotification(`${product.name} added to wishlist!`);
      return [...prev, product];
    });
  }, [showNotification]);

  const isWishlisted = useCallback((id) => wishlist.some(p => p.id === id), [wishlist]);

  const cartTotal = cartItems.reduce((t, i) => t + i.price * i.quantity, 0);
  const cartItemCount = cartItems.reduce((c, i) => c + i.quantity, 0);

  return (
    <CartContext.Provider value={{ cartItems, addToCart, removeFromCart, updateQuantity, clearCart, cartTotal, cartItemCount, wishlist, toggleWishlist, isWishlisted, isCartOpen, setIsCartOpen, notification }}>
      {children}
    </CartContext.Provider>
  );
};

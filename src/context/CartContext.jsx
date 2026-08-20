import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import * as cartService from '../services/cartService';
import { useAuth } from './AuthContext';

const CartContext = createContext(null);

export const CartProvider = ({ children }) => {
  const { isAuthenticated, token } = useAuth();
  const [cart, setCart] = useState({ items: [], totalPrice: 0 });
  const [loading, setLoading] = useState(false);

  const fetchCart = useCallback(async () => {
    if (!isAuthenticated) {
      setCart({ items: [], totalPrice: 0 });
      return;
    }
    setLoading(true);
    try {
      const data = await cartService.getCart(token);
      setCart(data);
    } catch {
      setCart({ items: [], totalPrice: 0 });
    } finally {
      setLoading(false);
    }
  }, [isAuthenticated, token]);

  useEffect(() => {
    fetchCart();
  }, [fetchCart]);

  const addToCart = useCallback(async (productId, quantity = 1) => {
    const data = await cartService.addToCart(token, productId, quantity);
    setCart(data);
    return data;
  }, [token]);

  const updateItem = useCallback(async (productId, quantity) => {
    const data = await cartService.updateCartItem(token, productId, quantity);
    setCart(data);
    return data;
  }, [token]);

  const removeItem = useCallback(async (productId) => {
    const data = await cartService.removeFromCart(token, productId);
    setCart(data);
    return data;
  }, [token]);

  const clearCart = useCallback(async () => {
    await cartService.clearCart(token);
    setCart({ items: [], totalPrice: 0 });
  }, [token]);

  const cartCount = cart.items?.reduce((sum, item) => sum + item.quantity, 0) || 0;

  const value = {
    cart,
    cartCount,
    loading,
    fetchCart,
    addToCart,
    updateItem,
    removeItem,
    clearCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
};

export const useCart = () => {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
};

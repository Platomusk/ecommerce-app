import React, { createContext, useContext, useEffect, useState } from 'react';
import { CartItem } from '../types';

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (product: any, qty: number) => void;
  removeFromCart: (productId: string) => void;
  updateQty: (productId: string, qty: number) => void;
  clearCart: () => void;
  cartTotal: number;
  itemCount: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    const savedCart = localStorage.getItem('cartItems');
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem('cartItems', JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (product: any, qty: number) => {
    setCartItems((prevItems: CartItem[]) => {
      const existingItem = prevItems.find((item) => item.product === product._id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.product === product._id
            ? { ...item, qty: item.qty + qty }
            : item
        );
      }
      return [
        ...prevItems,
        {
          product: product._id,
          name: product.name,
          image: product.image,
          price: product.price,
          qty,
          countInStock: product.stock,
        },
      ];
    });
  };

  const removeFromCart = (productId: string) => {
    setCartItems((prevItems: CartItem[]) =>
      prevItems.filter((item) => item.product !== productId)
    );
  };

  const updateQty = (productId: string, qty: number) => {
    setCartItems((prevItems: CartItem[]) =>
      prevItems.map((item) =>
        item.product === productId ? { ...item, qty } : item
      )
    );
  };

  const clearCart = () => {
    setCartItems([]);
  };

  const cartTotal = cartItems.reduce(
    (acc: number, item: CartItem) => acc + item.price * item.qty,
    0
  );

  const itemCount = cartItems.reduce(
    (acc: number, item: CartItem) => acc + item.qty,
    0
  );

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQty,
        clearCart,
        cartTotal,
        itemCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (context === undefined) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

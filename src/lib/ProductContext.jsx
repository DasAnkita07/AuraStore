import React, { createContext, useContext, useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';

const ProductContext = createContext();

export const ProductProvider = ({ children }) => {
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase.from('products').select('*');
      
      if (error || !data || data.length === 0) {
        throw new Error('Supabase not configured');
      }
      setProducts(data);
    } catch (err) {
      console.log('Using mock data as Supabase is not configured or empty');
      const mockProducts = [
        { id: 1, name: 'Nebula Pro Watch', price: 299, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=800', category: 'Wearables', description: 'Experience the future on your wrist.' },
        { id: 2, name: 'Quantum Buds', price: 159, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=800', category: 'Audio', description: 'Immersive sound with neural noise cancellation.' },
        { id: 3, name: 'Aura Smart Speaker', price: 199, image: 'https://images.unsplash.com/photo-1589492477829-5e65395b66cc?auto=format&fit=crop&q=80&w=800', category: 'Home', description: 'The heart of your smart home.' },
        { id: 4, name: 'Lumina Pad', price: 499, image: 'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&q=80&w=800', category: 'Electronics', description: 'Crystal clear display for infinite creativity.' },
        { id: 5, name: 'Zenith Camera', price: 899, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&q=80&w=800', category: 'Photography', description: 'Capture moments in cinematic detail.' },
        { id: 6, name: 'Titan Gaming Console', price: 449, image: 'https://images.unsplash.com/photo-1486401899868-0e435ed85128?auto=format&fit=crop&q=80&w=800', category: 'Gaming', description: 'Unleash next-gen performance.' },
      ];
      setProducts(mockProducts);
    } finally {
      setLoading(false);
    }
  };

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  const removeFromCart = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const updateQuantity = (id, delta) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  return (
    <ProductContext.Provider value={{ products, cart, addToCart, removeFromCart, updateQuantity, cartTotal, loading, setCart }}>
      {children}
    </ProductContext.Provider>
  );
};

export const useProducts = () => useContext(ProductContext);

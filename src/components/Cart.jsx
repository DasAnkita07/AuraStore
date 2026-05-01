import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ShoppingBag, Plus, Minus, Trash2, ArrowRight } from 'lucide-react';
import { useProducts } from '../lib/ProductContext';
import { handlePayment } from '../lib/razorpay';

import { supabase } from '../lib/supabase';

const Cart = ({ isOpen, onClose }) => {
  const { cart, removeFromCart, updateQuantity, cartTotal, setCart } = useProducts();

  const saveOrder = async (paymentId) => {
    try {
      const { data: userData } = await supabase.auth.getUser();
      const userId = userData?.user?.id;

      // 1. Create Order
      const { data: order, error: orderError } = await supabase
        .from('orders')
        .insert([{ 
          user_id: userId, 
          total_amount: cartTotal, 
          payment_id: paymentId,
          status: 'completed'
        }])
        .select()
        .single();

      if (orderError) throw orderError;

      // 2. Create Order Items
      const orderItems = cart.map(item => ({
        order_id: order.id,
        product_id: item.id,
        quantity: item.quantity,
        price_at_purchase: item.price
      }));

      const { error: itemsError } = await supabase.from('order_items').insert(orderItems);
      if (itemsError) throw itemsError;

      // 3. Clear Cart
      setCart([]);
      return true;
    } catch (err) {
      console.error('Error saving order:', err);
      return false;
    }
  };

  const handleCheckout = async () => {
    await handlePayment(cartTotal, cart, async (response) => {
      const saved = await saveOrder(response.razorpay_payment_id);
      if (saved) {
        alert('Order placed successfully! Thank you for shopping.');
        onClose();
      } else {
        alert('Payment successful but failed to save order. Please contact support.');
      }
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
          />
          
          {/* Sidebar */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed top-0 right-0 h-full w-full max-w-md bg-card border-l border-white/10 z-[70] shadow-2xl flex flex-col"
          >
            <div className="p-6 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <ShoppingBag className="w-6 h-6 text-primary" />
                <h2 className="text-xl font-bold font-heading">Your Cart</h2>
              </div>
              <button onClick={onClose} className="p-2 hover:bg-white/5 rounded-full">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-6">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center space-y-4">
                  <div className="bg-white/5 p-8 rounded-full">
                    <ShoppingBag className="w-12 h-12 text-muted" />
                  </div>
                  <h3 className="text-xl font-medium">Your cart is empty</h3>
                  <p className="text-muted-foreground">Add some items to get started!</p>
                  <button 
                    onClick={onClose}
                    className="bg-primary hover:bg-primary/80 px-8 py-3 rounded-full font-bold transition-all"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div key={item.id} className="flex gap-4 animate-fade-in">
                    <div className="w-24 h-24 rounded-2xl overflow-hidden bg-white/5 flex-shrink-0">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 space-y-2">
                      <div className="flex justify-between items-start">
                        <h3 className="font-semibold text-lg leading-tight">{item.name}</h3>
                        <p className="font-bold text-primary">${item.price}</p>
                      </div>
                      <p className="text-sm text-muted-foreground line-clamp-1">{item.category}</p>
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center gap-3 bg-white/5 rounded-full px-3 py-1">
                          <button 
                            onClick={() => updateQuantity(item.id, -1)}
                            className="p-1 hover:text-primary transition-colors"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <span className="font-medium min-w-[20px] text-center">{item.quantity}</span>
                          <button 
                            onClick={() => updateQuantity(item.id, 1)}
                            className="p-1 hover:text-primary transition-colors"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>
                        <button 
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 hover:bg-red-500/10 hover:text-red-500 rounded-full transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {cart.length > 0 && (
              <div className="p-6 border-t border-white/10 space-y-4 bg-white/[0.02]">
                <div className="flex justify-between items-center text-lg">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span className="font-bold text-2xl">${cartTotal.toFixed(2)}</span>
                </div>
                <button 
                  onClick={handleCheckout}
                  className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-2xl font-bold flex items-center justify-center gap-2 group transition-all"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="text-center text-xs text-muted-foreground">
                  Secure Checkout Powered by Razorpay
                </p>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};

export default Cart;

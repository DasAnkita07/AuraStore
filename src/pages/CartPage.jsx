import React, { useState } from 'react';
import { useProducts } from '../lib/ProductContext';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, Tag, ChevronRight } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

const CartPage = () => {
  const { cart, removeFromCart, updateQuantity, cartTotal } = useProducts();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const navigate = useNavigate();

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'AURA20') {
      setAppliedCoupon({ code: 'AURA20', discount: 0.2 });
      alert('Coupon applied! 20% discount added.');
    } else {
      alert('Invalid coupon code.');
    }
  };

  const finalTotal = appliedCoupon 
    ? cartTotal * (1 - appliedCoupon.discount) 
    : cartTotal;

  if (cart.length === 0) {
    return (
      <div style={{ minHeight: '80vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', backgroundColor: '#f1f3f6', padding: '40px' }}>
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          style={{ textAlign: 'center', backgroundColor: 'white', padding: '60px', borderRadius: '16px', boxShadow: '0 4px 20px rgba(0,0,0,0.05)' }}
        >
          <ShoppingBag style={{ width: '80px', height: '80px', color: '#cbd5e1', marginBottom: '24px' }} />
          <h2 style={{ fontSize: '2rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '16px' }}>Your cart is empty</h2>
          <p style={{ color: '#64748b', marginBottom: '32px', fontSize: '1.1rem' }}>Looks like you haven't added anything to your cart yet.</p>
          <Link to="/" style={{ 
            backgroundColor: '#2874f0', 
            color: 'white', 
            padding: '16px 40px', 
            borderRadius: '8px', 
            fontWeight: 'bold', 
            textDecoration: 'none',
            display: 'inline-block',
            boxShadow: '0 4px 12px rgba(40, 116, 240, 0.3)'
          }}>
            Continue Shopping
          </Link>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ backgroundColor: '#f1f3f6', minHeight: '100vh', padding: '40px 0' }}>
      <div className="container">
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '32px' }}>
          <button onClick={() => navigate(-1)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', color: '#64748b' }}>
            <ArrowLeft style={{ width: '24px' }} />
          </button>
          <h1 style={{ fontSize: '2.5rem', fontWeight: '900', color: '#001f3f' }}>Your Shopping Cart</h1>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 350px', gap: '32px', alignItems: 'start' }}>
          
          {/* Cart Items List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
            <AnimatePresence>
              {cart.map((item) => (
                <motion.div 
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  style={{ 
                    backgroundColor: 'white', 
                    borderRadius: '12px', 
                    padding: '24px', 
                    display: 'flex', 
                    gap: '24px', 
                    alignItems: 'center',
                    boxShadow: '0 2px 8px rgba(0,0,0,0.03)'
                  }}
                >
                  <img src={item.image} alt={item.name} style={{ width: '100px', height: '100px', objectFit: 'contain' }} />
                  <div style={{ flex: 1 }}>
                    <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#1e293b', marginBottom: '4px' }}>{item.name}</h3>
                    <p style={{ color: '#64748b', fontSize: '0.9rem', marginBottom: '12px' }}>Seller: AuraStore Official</p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', border: '1px solid #e2e8f0', borderRadius: '6px' }}>
                        <button 
                          onClick={() => updateQuantity(item.id, Math.max(1, item.quantity - 1))}
                          style={{ padding: '4px 8px', background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          <Minus style={{ width: '16px' }} />
                        </button>
                        <span style={{ padding: '0 12px', fontWeight: 'bold' }}>{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          style={{ padding: '4px 8px', background: 'none', border: 'none', cursor: 'pointer' }}
                        >
                          <Plus style={{ width: '16px' }} />
                        </button>
                      </div>
                      <button 
                        onClick={() => removeFromCart(item.id)}
                        style={{ color: '#ef4444', background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '4px', fontSize: '0.9rem', fontWeight: 'bold' }}
                      >
                        <Trash2 style={{ width: '16px' }} /> Remove
                      </button>
                    </div>
                  </div>
                  <div style={{ textAlign: 'right' }}>
                    <p style={{ fontSize: '1.3rem', fontWeight: '900', color: '#1e293b' }}>₹{item.price * item.quantity}</p>
                    <p style={{ fontSize: '0.9rem', color: '#388e3c', fontWeight: 'bold' }}>₹{item.price} each</p>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Price Summary & Coupon Section */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            
            {/* Coupon Section */}
            <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
               <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
                  <Tag style={{ width: '20px', color: '#fb641b' }} />
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold' }}>Apply Coupon</h3>
               </div>
               <div style={{ display: 'flex', gap: '8px' }}>
                  <input 
                    type="text" 
                    placeholder="Enter Code (e.g. AURA20)"
                    value={couponCode}
                    onChange={(e) => setCouponCode(e.target.value)}
                    style={{ 
                      flex: 1, 
                      padding: '10px', 
                      border: '1px solid #e0e0e0', 
                      borderRadius: '4px', 
                      outline: 'none',
                      fontSize: '0.9rem'
                    }}
                  />
                  <button 
                    onClick={handleApplyCoupon}
                    style={{ backgroundColor: '#001f3f', color: 'white', border: 'none', padding: '10px 16px', borderRadius: '4px', fontWeight: 'bold', cursor: 'pointer' }}
                  >
                    Apply
                  </button>
               </div>
               {appliedCoupon && (
                 <div style={{ marginTop: '12px', color: '#388e3c', fontSize: '0.85rem', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '4px' }}>
                    <Sparkles style={{ width: '14px' }} />
                    Coupon {appliedCoupon.code} applied!
                 </div>
               )}
            </div>

            {/* Total Summary */}
            <div style={{ backgroundColor: 'white', borderRadius: '12px', padding: '24px', boxShadow: '0 2px 8px rgba(0,0,0,0.03)' }}>
              <h3 style={{ fontSize: '1.1rem', fontWeight: 'bold', color: '#64748b', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '20px', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}>
                Price Details
              </h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Price ({cart.length} items)</span>
                  <span>₹{cartTotal}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span>Delivery Charges</span>
                  <span style={{ color: '#388e3c' }}>FREE</span>
                </div>
                {appliedCoupon && (
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: '#388e3c' }}>
                    <span>Coupon Discount</span>
                    <span>-₹{Math.round(cartTotal * appliedCoupon.discount)}</span>
                  </div>
                )}
                <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '20px', paddingTop: '20px', borderTop: '2px dashed #f1f5f9', fontSize: '1.4rem', fontWeight: '900', color: '#1e293b' }}>
                  <span>Total Amount</span>
                  <span>₹{Math.round(finalTotal)}</span>
                </div>
              </div>
              <button 
                style={{ 
                  width: '100%', 
                  backgroundColor: '#fb641b', 
                  color: 'white', 
                  border: 'none', 
                  padding: '16px', 
                  borderRadius: '4px', 
                  fontWeight: '900', 
                  fontSize: '1.1rem', 
                  marginTop: '24px',
                  cursor: 'pointer',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px',
                  boxShadow: '0 4px 12px rgba(251, 100, 27, 0.3)'
                }}
              >
                PLACE ORDER <ChevronRight style={{ width: '20px' }} />
              </button>
            </div>

            <div style={{ textAlign: 'center', color: '#64748b', fontSize: '0.85rem' }}>
              <p>Safe and Secure Payments. 100% Authentic products.</p>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CartPage;

import React from 'react';
import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { useProducts } from '../lib/ProductContext';
import { Link } from 'react-router-dom';
import { useTheme } from '../lib/ThemeContext';

const ProductCard = ({ product }) => {
  const { addToCart } = useProducts();
  const { darkMode } = useTheme();

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      style={{ 
        backgroundColor: darkMode ? '#1e293b' : '#ffffff', 
        borderRadius: '12px', 
        overflow: 'hidden', 
        padding: '16px',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        boxShadow: darkMode ? '0 10px 20px rgba(0,0,0,0.4)' : '0 4px 12px rgba(0,0,0,0.05)',
        cursor: 'pointer',
        transition: 'all 0.3s ease',
        border: darkMode ? '1px solid #334155' : '1px solid #f1f5f9'
      }}
    >
      <Link to={`/product/${product.id}`} style={{ width: '100%', display: 'flex', justifyContent: 'center', marginBottom: '16px' }}>
        <img 
          src={product.image} 
          alt={product.name} 
          style={{ height: '150px', objectFit: 'contain' }}
        />
      </Link>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', width: '100%' }}>
        <Link to={`/product/${product.id}`} style={{ textDecoration: 'none' }}>
          <h3 style={{ fontSize: '0.9rem', fontWeight: '500', color: '#212121', height: '40px', overflow: 'hidden' }}>{product.name}</h3>
        </Link>
        
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <div style={{ backgroundColor: '#388e3c', color: 'white', fontSize: '0.75rem', fontWeight: 'bold', padding: '2px 6px', borderRadius: '4px', display: 'flex', alignItems: 'center', gap: '2px' }}>
            4.8 <Star style={{ width: '10px', height: '10px', fill: 'white' }} />
          </div>
          <span style={{ color: '#878787', fontSize: '0.8rem', fontWeight: '500' }}>(1,284)</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1rem', fontWeight: 'bold', color: '#212121' }}>₹{product.price}</span>
          <span style={{ color: darkMode ? '#94a3b8' : '#878787', fontSize: '0.8rem', fontWeight: '500' }}>(1,284)</span>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px' }}>
          <span style={{ fontSize: '1rem', fontWeight: 'bold', color: darkMode ? '#f1f5f9' : '#212121' }}>₹{product.price}</span>
          <span style={{ fontSize: '0.8rem', color: darkMode ? '#94a3b8' : '#878787', textDecoration: 'line-through' }}>₹{Math.floor(product.price * 1.2)}</span>
          <span style={{ fontSize: '0.8rem', color: '#388e3c', fontWeight: 'bold' }}>20% off</span>
        </div>

        <button 
          onClick={(e) => {
            e.preventDefault();
            addToCart(product);
          }}
          style={{ 
            marginTop: '8px', 
            backgroundColor: '#fb641b', 
            color: 'white', 
            border: 'none', 
            padding: '8px', 
            borderRadius: '4px', 
            fontWeight: 'bold', 
            fontSize: '0.8rem',
            width: '100%',
            cursor: 'pointer'
          }}
        >
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
};

export default ProductCard;

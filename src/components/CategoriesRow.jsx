import React from 'react';
import { 
  Sparkles, 
  Shirt, 
  Palette, 
  Smartphone, 
  ShoppingCart, 
  Sofa, 
  Home as HomeIcon,
  Gamepad2
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion as motionEffect } from 'framer-motion';
import { useTheme } from '../lib/ThemeContext';

const categories = [
  { name: 'For You', icon: Sparkles, color: '#2874f0' },
  { name: 'Clothes', icon: Shirt, color: '#ff4081' },
  { name: 'MakeUP', icon: Palette, color: '#9c27b0' },
  { name: 'Electronics', icon: Smartphone, color: '#4caf50' },
  { name: 'Toys', icon: Gamepad2, color: '#e91e63' },
  { name: 'Groceries', icon: ShoppingCart, color: '#ff9800' },
  { name: 'Furnitures', icon: Sofa, color: '#795548' },
  { name: 'Home decors', icon: HomeIcon, color: '#607d8b' },
];

const CategoriesRow = () => {
  const { darkMode } = useTheme();

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const item = {
    hidden: { y: 20, opacity: 0 },
    show: { y: 0, opacity: 1 }
  };

  return (
    <div style={{ backgroundColor: darkMode ? '#1a1a1a' : '#ffffff', padding: '16px 0', borderBottom: `1px solid ${darkMode ? '#2d2d2d' : '#f0f0f0'}`, overflowX: 'auto', transition: '0.3s' }}>
      <motionEffect.div 
        variants={container}
        initial="hidden"
        animate="show"
        className="container" 
        style={{ display: 'flex', justifyContent: 'space-between', gap: '32px' }}
      >
        {categories.map((cat, i) => (
          <Link 
            to={`/category/${cat.name.toLowerCase()}`} 
            key={i} 
            style={{ textDecoration: 'none' }}
          >
            <motionEffect.div 
              variants={item}
              whileHover={{ scale: 1.1, y: -5 }}
              style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px', cursor: 'pointer', minWidth: '80px' }}
            >
              <div style={{ padding: '12px', borderRadius: '16px', backgroundColor: `${cat.color}15` }}>
                <cat.icon style={{ color: cat.color, width: '28px', height: '28px' }} />
              </div>
              <span style={{ fontSize: '0.85rem', fontWeight: '600', color: darkMode ? '#f1f5f9' : '#333' }}>{cat.name}</span>
            </motionEffect.div>
          </Link>
        ))}
      </motionEffect.div>
    </div>
  );
};

export default CategoriesRow;

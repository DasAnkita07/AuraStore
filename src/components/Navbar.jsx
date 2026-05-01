import React, { useState } from 'react';
import { ShoppingBag, Search, User, ChevronDown, Sparkles, Camera, LogOut, Settings, Sun, Moon, X } from 'lucide-react';
import { useProducts } from '../lib/ProductContext';
import { useAuth } from '../lib/AuthContext';
import { useTheme } from '../lib/ThemeContext';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../assets/ASlogo.png';

const Navbar = () => {
  const { cart } = useProducts();
  const { user, logout } = useAuth();
  const { darkMode, toggleTheme } = useTheme();
  const cartItemsCount = cart.reduce((acc, item) => acc + item.quantity, 0);
  const [showDropdown, setShowDropdown] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [isLogoZoomed, setIsLogoZoomed] = useState(false);

  const navBg = darkMode ? '#121212' : '#ffffff';
  const navBorder = darkMode ? '#1e293b' : '#e0e0e0';
  const textColor = darkMode ? '#f1f5f9' : '#333';
  const iconColor = darkMode ? '#f1f5f9' : '#001f3f';

  return (
    <>
      <nav style={{ backgroundColor: navBg, borderBottom: `1px solid ${navBorder}`, position: 'sticky', top: 0, zIndex: 1000, width: '100%', transition: '0.3s' }}>
        <div className="container" style={{ display: 'flex', alignItems: 'center', height: '100px', gap: '24px', paddingLeft: '0' }}>
          
          <div 
            onClick={() => setIsLogoZoomed(true)}
            style={{ display: 'flex', alignItems: 'center', cursor: 'pointer' }}
          >
            <div style={{ 
              width: '100px', 
              height: '100px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center',
              transition: '0.3s'
            }}>
              <img 
                src={logo} 
                alt="AuraStore Logo" 
                style={{ 
                  width: '100%', 
                  height: '100%', 
                  objectFit: 'contain'
                }} 
              />
            </div>
            
            <Link to="/" style={{ display: 'flex', flexDirection: 'column', textDecoration: 'none' }} onClick={(e) => e.stopPropagation()}>
              <span style={{ fontSize: '2rem', fontWeight: '800', color: '#304a7d', fontFamily: "'Outfit', sans-serif", letterSpacing: '-2px', lineHeight: '1', textTransform: 'capitalize', transition: '0.3s' }}>
                AuraStore
              </span>
              <div style={{ display: 'flex', alignItems: 'center', gap: '6px', marginTop: '4px' }}>
                <Sparkles style={{ width: '12px', height: '12px', color: '#ffc107' }} />
                <span style={{ fontSize: '0.75rem', color: '#4169e1', fontWeight: '600', fontStyle: 'italic', letterSpacing: '0.5px', fontFamily: "'Plus Jakarta Sans', sans-serif", transition: '0.3s' }}>
                  AI powered shopping experience
                </span>
              </div>
            </Link>
          </div>

        {/* Search Bar */}
        <div style={{ flex: 1, position: 'relative' }}>
          <input 
            type="text" 
            placeholder="Search for Products, Brands and More"
            style={{ width: '100%', padding: '12px 48px', backgroundColor: darkMode ? '#1e293b' : '#f0f5ff', border: `1px solid ${darkMode ? '#334155' : '#d1d9e6'}`, borderRadius: '8px', outline: 'none', fontSize: '0.9rem', color: textColor, transition: '0.3s' }}
          />
          <Search style={{ position: 'absolute', left: '16px', top: '50%', transform: 'translateY(-50%)', width: '20px', color: darkMode ? '#94a3b8' : '#717478' }} />
        </div>

        {/* Right Actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          
          {user ? (
            <div 
              style={{ position: 'relative' }}
              onMouseOver={() => setShowDropdown(true)}
              onMouseLeave={() => setShowDropdown(false)}
            >
              <div style={{ 
                padding: '10px 24px', 
                border: `1px solid ${darkMode ? '#334155' : '#e0e0e0'}`, 
                borderRadius: '50px', 
                display: 'flex', 
                alignItems: 'center', 
                gap: '8px',
                backgroundColor: darkMode ? '#1e293b' : '#f0f5ff',
                color: textColor,
                fontWeight: 'bold',
                cursor: 'pointer',
                transition: '0.3s'
              }}>
                 <User style={{ width: '18px' }} />
                 <span>{user.name}</span>
                 <ChevronDown style={{ width: '14px', transform: showDropdown ? 'rotate(180deg)' : 'none', transition: '0.3s' }} />
              </div>

              {/* Logout Dropdown */}
              {showDropdown && (
                <div style={{ 
                  position: 'absolute', 
                  top: '100%', 
                  right: 0, 
                  width: '200px', 
                  backgroundColor: darkMode ? '#1e293b' : 'white', 
                  boxShadow: '0 10px 30px rgba(0,0,0,0.2)', 
                  borderRadius: '12px', 
                  marginTop: '12px',
                  padding: '8px',
                  border: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`,
                  zIndex: 1100
                }}>
                  <button 
                    onClick={logout}
                    style={{ width: '100%', padding: '12px', display: 'flex', alignItems: 'center', gap: '12px', border: 'none', background: 'none', cursor: 'pointer', borderRadius: '8px', color: '#f44336', fontWeight: 'bold', transition: '0.2s' }}
                    onMouseOver={(e) => e.currentTarget.style.backgroundColor = darkMode ? '#334155' : '#fff5f5'}
                    onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'transparent'}
                  >
                    <LogOut style={{ width: '18px' }} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <Link to="/auth" style={{ textDecoration: 'none' }}>
              <div style={{ padding: '10px 24px', border: `1px solid ${darkMode ? '#334155' : '#e0e0e0'}`, borderRadius: '50px', display: 'flex', alignItems: 'center', gap: '8px', backgroundColor: darkMode ? '#1e293b' : '#fff', color: textColor, fontWeight: '600', transition: '0.3s' }}>
                 <User style={{ width: '18px' }} />
                 <span>Login</span>
                 <ChevronDown style={{ width: '14px' }} />
              </div>
            </Link>
          )}

          <button style={{ backgroundColor: darkMode ? '#f1f5f9' : '#001f3f', color: darkMode ? '#001f3f' : 'white', padding: '12px 24px', borderRadius: '8px', fontWeight: '900', fontSize: '0.85rem', border: 'none', cursor: 'pointer', boxShadow: darkMode ? '0 4px 15px rgba(255,255,255,0.1)' : '0 4px 10px rgba(0, 31, 63, 0.2)', transition: '0.3s' }}>
            Become a Seller
          </button>

          <Link to="/cart" style={{ position: 'relative', background: 'none', border: 'none', cursor: 'pointer', color: iconColor, padding: '8px', display: 'flex', alignItems: 'center', transition: '0.3s' }}>
             <ShoppingBag style={{ width: '28px', height: '28px', strokeWidth: '2.5px' }} />
             {cartItemsCount > 0 && (
               <span style={{ position: 'absolute', top: '0px', right: '0px', backgroundColor: '#fb641b', color: 'white', fontSize: '10px', fontWeight: 'bold', width: '20px', height: '20px', display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: '50%', boxShadow: '0 2px 5px rgba(0,0,0,0.2)' }}>
                 {cartItemsCount}
               </span>
             )}
          </Link>

          <Link to="/ai-tryon" style={{ background: darkMode ? '#1e293b' : '#f0f5ff', border: `1px solid ${darkMode ? '#334155' : '#d1d9e6'}`, cursor: 'pointer', color: iconColor, padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s ease' }} onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#001f3f'; e.currentTarget.style.color = '#ffffff'; }} onMouseOut={(e) => { e.currentTarget.style.backgroundColor = darkMode ? '#1e293b' : '#f0f5ff'; e.currentTarget.style.color = iconColor; }}>
             <Camera style={{ width: '24px', height: '24px' }} />
          </Link>

          {/* Direct Theme Toggle */}
          <button 
            onClick={toggleTheme}
            style={{ 
              background: darkMode ? '#1e293b' : '#f0f5ff', 
              border: `1px solid ${darkMode ? '#334155' : '#d1d9e6'}`, 
              cursor: 'pointer', 
              color: iconColor, 
              padding: '10px', 
              borderRadius: '12px', 
              display: 'flex', 
              alignItems: 'center', 
              justifyContent: 'center', 
              transition: 'all 0.3s ease' 
            }}
            onMouseOver={(e) => { e.currentTarget.style.backgroundColor = '#001f3f'; e.currentTarget.style.color = '#ffffff'; }}
            onMouseOut={(e) => { e.currentTarget.style.backgroundColor = darkMode ? '#1e293b' : '#f0f5ff'; e.currentTarget.style.color = iconColor; }}
          >
            {darkMode ? <Sun style={{ width: '24px', height: '24px' }} /> : <Moon style={{ width: '24px', height: '24px' }} />}
          </button>

          {/* Settings Dropdown (Minimal) */}
          <div 
            style={{ position: 'relative' }}
            onMouseOver={() => setShowSettings(true)}
            onMouseLeave={() => setShowSettings(false)}
          >
            <div style={{ background: darkMode ? '#1e293b' : '#f1f5f9', border: `1px solid ${darkMode ? '#334155' : '#e2e8f0'}`, cursor: 'pointer', color: darkMode ? '#94a3b8' : '#475569', padding: '10px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.3s ease' }}>
               <Settings style={{ width: '24px', height: '24px', transform: showSettings ? 'rotate(90deg)' : 'none', transition: '0.4s' }} />
            </div>

            {/* Settings Dropdown */}
            {showSettings && (
              <div style={{ position: 'absolute', top: '100%', right: 0, width: '200px', backgroundColor: darkMode ? '#1e293b' : 'white', boxShadow: '0 10px 30px rgba(0,0,0,0.1)', borderRadius: '16px', marginTop: '12px', padding: '12px', border: `1px solid ${darkMode ? '#334155' : '#f1f5f9'}`, zIndex: 1100 }}>
                <h4 style={{ fontSize: '0.8rem', color: '#94a3b8', textTransform: 'uppercase', letterSpacing: '1px', marginBottom: '8px', paddingLeft: '8px' }}>Options</h4>
                <div style={{ padding: '8px', color: textColor, fontSize: '0.9rem', fontWeight: '500' }}>More coming soon...</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>

    {/* Logo Zoom Modal */}
    <AnimatePresence>
      {isLogoZoomed && (
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setIsLogoZoomed(false)}
          style={{ 
            position: 'fixed', 
            top: 0, 
            left: 0, 
            width: '100vw', 
            height: '100vh', 
            backgroundColor: 'rgba(0, 31, 63, 0.9)', 
            backdropFilter: 'blur(10px)',
            zIndex: 2000,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            cursor: 'zoom-out'
          }}
        >
          <motion.div
            initial={{ scale: 0.5, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            style={{ position: 'relative', width: '80%', maxWidth: '600px' }}
          >
            <img 
              src={logo} 
              alt="Enlarged Logo" 
              style={{ width: '100%', height: 'auto', display: 'block' }} 
            />
            <button 
              onClick={() => setIsLogoZoomed(false)}
              style={{ 
                position: 'absolute', 
                top: '-50px', 
                right: '-50px', 
                background: 'white', 
                color: '#001f3f', 
                border: 'none', 
                width: '44px', 
                height: '44px', 
                borderRadius: '50%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                cursor: 'pointer',
                boxShadow: '0 10px 20px rgba(0,0,0,0.2)'
              }}
            >
              <X style={{ width: '24px' }} />
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  </>
  );
};

export default Navbar;

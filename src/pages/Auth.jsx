import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../lib/AuthContext';

const Auth = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleAuth = (e) => {
    if (e) e.preventDefault();
    const userData = {
      email,
      name: name || email.split('@')[0], // Use name if provided, otherwise part of email
      id: Date.now()
    };
    login(userData);
    navigate('/');
  };

  return (
    <div style={{ 
      backgroundColor: '#F0F2F5', 
      minHeight: '100vh', 
      display: 'flex', 
      alignItems: 'center', 
      justifyContent: 'center',
      fontFamily: 'Arial, sans-serif',
      color: '#202124'
    }}>
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        style={{ 
          backgroundColor: '#ffffff', 
          padding: '48px 40px 36px', 
          borderRadius: '8px', 
          boxShadow: '0 2px 4px rgba(0,0,0,0.1), 0 8px 16px rgba(0,0,0,0.1)', 
          width: '100%', 
          maxWidth: '450px',
          border: '1px solid #dadce0'
        }}
      >
        {/* App Branding */}
        <div style={{ textAlign: 'center', marginBottom: '32px' }}>
          <div style={{ 
            fontSize: '32px', 
            fontWeight: 'bold', 
            letterSpacing: '-1.5px', 
            marginBottom: '12px',
            display: 'flex',
            justifyContent: 'center',
            fontFamily: "'Outfit', sans-serif"
          }}>
            <span style={{ color: '#8B5CF6' }}>Aura</span>
            <span style={{ color: '#EC4899' }}>Store</span>
          </div>
          <h1 style={{ fontSize: '24px', fontWeight: '400', color: '#202124', marginBottom: '8px' }}>
            {isLogin ? 'Sign in' : 'Create account'}
          </h1>
          <p style={{ fontSize: '16px', color: '#202124', fontWeight: '400' }}>
            {isLogin ? 'Use your AuraStore Account' : 'Join the future of shopping'}
          </p>
        </div>

        <form onSubmit={handleAuth} style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            {!isLogin && (
              <input 
                type="text" 
                placeholder="Full Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                style={{ 
                  width: '100%', 
                  padding: '13px 15px', 
                  fontSize: '16px',
                  border: '1px solid #dadce0', 
                  borderRadius: '4px',
                  outline: 'none',
                  color: '#202124'
                }}
                required
              />
            )}
            <input 
              type="email" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email or phone"
              style={{ 
                width: '100%', 
                padding: '13px 15px', 
                fontSize: '16px',
                border: '1px solid #dadce0', 
                borderRadius: '4px',
                outline: 'none',
                color: '#202124'
              }}
              required
            />
            <input 
              type="password" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              style={{ 
                width: '100%', 
                padding: '13px 15px', 
                fontSize: '16px',
                border: '1px solid #dadce0', 
                borderRadius: '4px',
                outline: 'none',
                color: '#202124'
              }}
              required
            />
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '16px', marginTop: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#70757a', fontSize: '14px' }}>
              <div style={{ flex: 1, height: '1px', backgroundColor: '#dadce0' }}></div>
              <span>or</span>
              <div style={{ flex: 1, height: '1px', backgroundColor: '#dadce0' }}></div>
            </div>

            <button 
              type="button"
              onClick={() => handleAuth()}
              style={{ 
                width: '100%', 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center', 
                gap: '12px', 
                padding: '10px', 
                border: '1px solid #dadce0', 
                borderRadius: '4px', 
                backgroundColor: '#ffffff', 
                color: '#3c4043', 
                fontSize: '14px', 
                fontWeight: '500', 
                cursor: 'pointer',
                transition: 'background-color 0.2s'
              }}
              onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f8f9fa'}
              onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
            >
              <svg width="18" height="18" viewBox="0 0 18 18">
                <path d="M17.64 9.2c0-.637-.057-1.251-.164-1.84H9v3.481h4.844c-.209 1.125-.843 2.078-1.796 2.717v2.258h2.908c1.702-1.567 2.684-3.874 2.684-6.615z" fill="#4285F4"></path>
                <path d="M9 18c2.43 0 4.467-.806 5.956-2.184l-2.908-2.259c-.806.54-1.837.86-3.048.86-2.344 0-4.328-1.584-5.036-3.711H.957v2.332A8.997 8.997 0 009 18z" fill="#34A853"></path>
                <path d="M3.964 10.706A5.41 5.41 0 013.682 9c0-.593.102-1.17.282-1.706V4.962H.957A8.996 8.996 0 000 9c0 1.452.348 2.827.957 4.038l3.007-2.332z" fill="#FBBC05"></path>
                <path d="M9 3.58c1.321 0 2.508.454 3.44 1.345l2.582-2.58C13.463.891 11.426 0 9 0 5.482 0 2.443 2.117.957 5.148l3.007 2.332C4.672 5.164 6.656 3.58 9 3.58z" fill="#EA4335"></path>
              </svg>
              Continue with Google
            </button>
          </div>

          <div style={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center', 
            marginTop: '32px' 
          }}>
            <button 
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              style={{ 
                backgroundColor: 'transparent',
                color: '#1a73e8', 
                fontSize: '14px', 
                fontWeight: '500',
                padding: '0',
                cursor: 'pointer'
              }}
            >
              {isLogin ? 'Create account' : 'Sign in instead'}
            </button>
            <button 
              type="submit"
              style={{ 
                backgroundColor: '#1a73e8', 
                color: '#ffffff', 
                padding: '8px 24px', 
                borderRadius: '4px', 
                fontSize: '14px',
                fontWeight: '500',
                boxShadow: '0 1px 3px 0 rgba(66,133,244,.3), 0 1px 2px 0 rgba(66,133,244,.15)',
                cursor: 'pointer'
              }}
            >
              Next
            </button>
          </div>
        </form>

        {/* Footer info */}
        <div style={{ 
          marginTop: '64px', 
          fontSize: '12px', 
          color: '#70757a', 
          display: 'flex', 
          justifyContent: 'space-between' 
        }}>
          <p>English (United States)</p>
          <div style={{ display: 'flex', gap: '16px' }}>
            <a href="#" style={{ color: '#70757a', textDecoration: 'none' }}>Help</a>
            <a href="#" style={{ color: '#70757a', textDecoration: 'none' }}>Privacy</a>
            <a href="#" style={{ color: '#70757a', textDecoration: 'none' }}>Terms</a>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Auth;

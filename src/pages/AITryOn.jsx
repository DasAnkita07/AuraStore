import React, { useState, useRef } from 'react';
import { Camera, Upload, Sparkles, RefreshCcw, CheckCircle2, Layout, User as UserIcon, Monitor } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProducts } from '../lib/ProductContext';

const AITryOn = () => {
  const { products } = useProducts();
  const [selectedImage, setSelectedImage] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [tryOnStep, setTryOnStep] = useState('upload'); // upload, analyze, result
  const [selectedProduct, setSelectedProduct] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setSelectedImage(reader.result);
        setTryOnStep('select');
      };
      reader.readAsDataURL(file);
    }
  };

  const startAnalysis = () => {
    if (!selectedProduct) return;
    setIsAnalyzing(true);
    setTryOnStep('analyze');
    
    // Simulate AI processing time
    setTimeout(() => {
      setIsAnalyzing(false);
      setTryOnStep('result');
    }, 3500);
  };

  return (
    <div style={{ backgroundColor: '#f1f3f6', minHeight: '100vh', padding: '40px 0' }}>
      <div className="container">
        
        <header style={{ textAlign: 'center', marginBottom: '48px' }}>
          <motion.div 
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '12px', backgroundColor: '#001f3f', color: 'white', padding: '12px 24px', borderRadius: '50px', marginBottom: '16px' }}
          >
            <Camera style={{ width: '24px' }} />
            <span style={{ fontWeight: 'bold', letterSpacing: '1px' }}>AURA VISION AI</span>
          </motion.div>
          <h1 style={{ fontSize: '3rem', fontWeight: '900', color: '#001f3f', marginBottom: '16px' }}>AI Virtual Try-On</h1>
          <p style={{ fontSize: '1.2rem', color: '#64748b', maxWidth: '700px', margin: '0 auto' }}>
            Upload your photo or a room image and let our AI seamlessly place products to see how they look in real life.
          </p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: tryOnStep === 'upload' ? '1fr' : '1fr 400px', gap: '32px', alignItems: 'start' }}>
          
          {/* Main Interaction Area */}
          <motion.div 
            layout
            style={{ backgroundColor: 'white', borderRadius: '24px', padding: '32px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', minHeight: '500px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', position: 'relative', overflow: 'hidden' }}
          >
            <AnimatePresence mode="wait">
              {tryOnStep === 'upload' && (
                <motion.div 
                  key="upload"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ textAlign: 'center', width: '100%' }}
                >
                  <div 
                    onClick={() => fileInputRef.current.click()}
                    style={{ 
                      border: '3px dashed #d1d9e6', 
                      borderRadius: '20px', 
                      padding: '80px 40px', 
                      cursor: 'pointer',
                      transition: 'all 0.3s ease',
                      backgroundColor: '#f8fafc'
                    }}
                    onMouseOver={(e) => e.currentTarget.style.borderColor = '#2874f0'}
                    onMouseOut={(e) => e.currentTarget.style.borderColor = '#d1d9e6'}
                  >
                    <Upload style={{ width: '64px', height: '64px', color: '#2874f0', marginBottom: '24px' }} />
                    <h2 style={{ fontSize: '1.8rem', fontWeight: 'bold', color: '#1e293b' }}>Upload your Photo</h2>
                    <p style={{ color: '#64748b', marginTop: '12px' }}>Drag and drop or click to browse (JPG, PNG)</p>
                    <input type="file" hidden ref={fileInputRef} onChange={handleImageUpload} accept="image/*" />
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: '32px', marginTop: '40px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                      <UserIcon style={{ width: '20px' }} /> <span>Person Portrait</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: '#64748b' }}>
                      <Layout style={{ width: '20px' }} /> <span>Room Interior</span>
                    </div>
                  </div>
                </motion.div>
              )}

              {tryOnStep === 'select' && (
                <motion.div 
                  key="select"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ width: '100%', height: '100%', display: 'flex', gap: '32px' }}
                >
                  <div style={{ flex: 1, backgroundColor: '#f1f3f6', borderRadius: '16px', overflow: 'hidden', position: 'relative' }}>
                    <img src={selectedImage} alt="Preview" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
                    <button 
                      onClick={() => setTryOnStep('upload')}
                      style={{ position: 'absolute', top: '16px', left: '16px', backgroundColor: 'rgba(0,0,0,0.5)', color: 'white', border: 'none', padding: '8px 16px', borderRadius: '8px', cursor: 'pointer' }}
                    >
                      <RefreshCcw style={{ width: '16px' }} /> Change Photo
                    </button>
                  </div>
                </motion.div>
              )}

              {tryOnStep === 'analyze' && (
                <motion.div 
                  key="analyze"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  style={{ textAlign: 'center', width: '100%' }}
                >
                   <div style={{ position: 'relative', width: '300px', height: '400px', margin: '0 auto', borderRadius: '16px', overflow: 'hidden' }}>
                      <img src={selectedImage} alt="Analyzing" style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5 }} />
                      {/* Scanning Line Animation */}
                      <motion.div 
                        animate={{ top: ['0%', '100%', '0%'] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
                        style={{ position: 'absolute', left: 0, width: '100%', height: '4px', backgroundColor: '#2874f0', boxShadow: '0 0 15px #2874f0', zIndex: 10 }}
                      />
                   </div>
                   <div style={{ marginTop: '32px' }}>
                      <Sparkles style={{ width: '48px', color: '#ffc107', animation: 'pulse 1s infinite' }} />
                      <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', marginTop: '16px' }}>AI is rendering {selectedProduct.name}...</h2>
                      <p style={{ color: '#64748b' }}>Optimizing textures and lighting for realistic placement</p>
                   </div>
                </motion.div>
              )}

              {tryOnStep === 'result' && (
                <motion.div 
                  key="result"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  style={{ width: '100%', textAlign: 'center' }}
                >
                  <div style={{ position: 'relative', width: '100%', maxWidth: '600px', margin: '0 auto', borderRadius: '24px', overflow: 'hidden', boxShadow: '0 20px 50px rgba(0,0,0,0.2)' }}>
                    <img src={selectedImage} alt="Result" style={{ width: '100%', height: 'auto' }} />
                    {/* Simulated Try-On Overlay */}
                    <motion.img 
                      initial={{ opacity: 0, y: 50 }}
                      animate={{ opacity: 0.9, y: 0 }}
                      src={selectedProduct.image} 
                      style={{ 
                        position: 'absolute', 
                        top: '30%', 
                        left: '50%', 
                        transform: 'translateX(-50%)', 
                        width: '40%', 
                        filter: 'drop-shadow(0 10px 20px rgba(0,0,0,0.5))' 
                      }} 
                    />
                    <div style={{ position: 'absolute', top: '24px', right: '24px', backgroundColor: '#388e3c', color: 'white', padding: '12px 24px', borderRadius: '50px', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px' }}>
                       <CheckCircle2 style={{ width: '20px' }} /> AI Perfect Fit
                    </div>
                  </div>
                  <div style={{ marginTop: '40px', display: 'flex', justifyContent: 'center', gap: '20px' }}>
                     <button 
                       onClick={() => setTryOnStep('select')}
                       style={{ backgroundColor: '#f1f3f6', color: '#1e293b', border: 'none', padding: '16px 32px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                     >
                       Try Another Product
                     </button>
                     <button 
                       style={{ backgroundColor: '#2874f0', color: 'white', border: 'none', padding: '16px 32px', borderRadius: '12px', fontWeight: 'bold', cursor: 'pointer' }}
                     >
                       Add to Cart & Checkout
                     </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Sidebar - Product Selection */}
          {(tryOnStep === 'select' || tryOnStep === 'analyze') && (
            <motion.div 
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              style={{ backgroundColor: 'white', borderRadius: '24px', padding: '24px', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', maxHeight: '700px', overflowY: 'auto' }}
            >
              <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '20px', borderBottom: '1px solid #f1f5f9', paddingBottom: '12px' }}>
                Select Item to Try On
              </h3>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
                {products.map(product => (
                  <div 
                    key={product.id}
                    onClick={() => setSelectedProduct(product)}
                    style={{ 
                      padding: '12px', 
                      borderRadius: '12px', 
                      border: `2px solid ${selectedProduct?.id === product.id ? '#2874f0' : '#f1f5f9'}`,
                      cursor: 'pointer',
                      textAlign: 'center',
                      transition: 'all 0.2s ease'
                    }}
                  >
                    <img src={product.image} alt={product.name} style={{ width: '100%', height: '60px', objectFit: 'contain', marginBottom: '8px' }} />
                    <p style={{ fontSize: '0.75rem', fontWeight: 'bold', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{product.name}</p>
                  </div>
                ))}
              </div>
              <button 
                onClick={startAnalysis}
                disabled={!selectedProduct || isAnalyzing}
                style={{ 
                  width: '100%', 
                  backgroundColor: !selectedProduct ? '#e2e8f0' : '#2874f0', 
                  color: 'white', 
                  border: 'none', 
                  padding: '16px', 
                  borderRadius: '12px', 
                  fontWeight: 'bold', 
                  marginTop: '24px',
                  cursor: selectedProduct ? 'pointer' : 'not-allowed'
                }}
              >
                {isAnalyzing ? 'Processing...' : 'Apply with AI'}
              </button>
            </motion.div>
          )}

        </div>
      </div>
    </div>
  );
};

export default AITryOn;

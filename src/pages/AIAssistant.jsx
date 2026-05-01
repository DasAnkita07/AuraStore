import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Sparkles, User, Bot, ShoppingCart, Loader2, Home } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useProducts } from '../lib/ProductContext';
import { getSmartRecommendations } from '../lib/gemini';

const AIAssistant = () => {
  const { products, addToCart } = useProducts();
  const [messages, setMessages] = useState([
    { id: 1, type: 'bot', text: 'Hi! I am Aura, your AI shopping assistant. What are you looking for today? I can help you find products based on your preferences!' }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [recommendations, setRecommendations] = useState([]);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;

    const userMessage = { id: Date.now(), type: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const recommendedIds = await getSmartRecommendations(input, products);
      
      const botResponse = { 
        id: Date.now() + 1, 
        type: 'bot', 
        text: recommendedIds.length > 0 
          ? `I've found some products that might interest you based on "${input}":` 
          : "I couldn't find exact matches for that, but here are some of our popular items you might like!"
      };

      setMessages(prev => [...prev, botResponse]);

      if (recommendedIds.length > 0) {
        const recommendedProducts = products.filter(p => recommendedIds.includes(p.id));
        setRecommendations(recommendedProducts);
      } else {
        setRecommendations(products.slice(0, 2));
      }
    } catch (error) {
      setMessages(prev => [...prev, { id: Date.now(), type: 'bot', text: "Sorry, I'm having a little trouble thinking right now. Could you try again?" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div style={{ backgroundColor: '#f1f3f6', minHeight: '100vh', padding: '60px 0', position: 'relative' }}>
      {/* Floating Home Button */}
      <Link 
        to="/" 
        style={{ 
          position: 'absolute', 
          top: '40px', 
          left: '40px', 
          backgroundColor: 'white', 
          color: '#001f3f', 
          padding: '12px', 
          borderRadius: '12px', 
          boxShadow: '0 4px 15px rgba(0,0,0,0.05)', 
          display: 'flex', 
          alignItems: 'center', 
          justifyContent: 'center',
          transition: 'all 0.3s ease',
          textDecoration: 'none',
          zIndex: 100
        }}
        onMouseOver={(e) => {
          e.currentTarget.style.backgroundColor = '#001f3f';
          e.currentTarget.style.color = '#ffffff';
          e.currentTarget.style.transform = 'scale(1.1)';
        }}
        onMouseOut={(e) => {
          e.currentTarget.style.backgroundColor = '#ffffff';
          e.currentTarget.style.color = '#001f3f';
          e.currentTarget.style.transform = 'scale(1)';
        }}
      >
        <Home style={{ width: '24px', height: '24px' }} />
      </Link>
      <div className="container" style={{ maxWidth: '900px' }}>
        
        {/* Centered AI Header */}
        <div style={{ textAlign: 'center', marginBottom: '40px' }}>
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '16px', marginBottom: '12px' }}
          >
            <div style={{ position: 'relative' }}>
               <Sparkles style={{ width: '40px', height: '40px', color: '#FFD700', filter: 'drop-shadow(0 0 12px rgba(255, 215, 0, 0.6))' }} />
               <motion.div 
                 animate={{ opacity: [0.4, 0.8, 0.4], scale: [1, 1.2, 1] }}
                 transition={{ duration: 2, repeat: Infinity }}
                 style={{ position: 'absolute', inset: 0, backgroundColor: '#FFD700', borderRadius: '50%', filter: 'blur(20px)', zIndex: -1 }}
               />
            </div>
            <h1 style={{ 
              fontSize: '3rem', 
              fontWeight: '900', 
              color: '#001f3f', 
              fontFamily: "'Outfit', sans-serif",
              letterSpacing: '-2px',
              margin: 0
            }}>
              Aura AI Assistant
            </h1>
          </motion.div>
          
          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            style={{ 
              fontSize: '1.2rem', 
              color: '#4169e1', 
              fontWeight: '700',
              textTransform: 'uppercase',
              letterSpacing: '3px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '10px'
            }}
          >
            <span style={{ width: '10px', height: '10px', backgroundColor: '#388e3c', borderRadius: '50%', display: 'inline-block', boxShadow: '0 0 8px #388e3c' }}></span>
            Always Online
          </motion.p>
        </div>

        <div style={{ backgroundColor: 'white', borderRadius: '32px', padding: '32px', boxShadow: '0 20px 50px rgba(0,0,0,0.08)', border: '1px solid #e2e8f0', display: 'flex', flexDirection: 'column', height: '750px', overflow: 'hidden' }}>
          
          {/* Chat Area */}
          <div className="flex-1 overflow-y-auto p-2 space-y-6" style={{ flex: 1, overflowY: 'auto', marginBottom: '24px' }}>
            <AnimatePresence>
              {messages.map((msg) => (
                <motion.div
                  key={msg.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={{ display: 'flex', justifyContent: msg.type === 'user' ? 'flex-end' : 'flex-start', marginBottom: '20px' }}
                >
                  <div style={{ display: 'flex', gap: '12px', maxWidth: '80%', flexDirection: msg.type === 'user' ? 'row-reverse' : 'row' }}>
                    <div style={{ width: '40px', height: '40px', borderRadius: '12px', display: 'flex', alignItems: 'center', justifyCenter: 'center', flexShrink: 0, backgroundColor: msg.type === 'user' ? '#001f3f' : '#f1f5f9', color: msg.type === 'user' ? 'white' : '#001f3f' }}>
                      {msg.type === 'user' ? <User style={{ width: '20px', margin: 'auto' }} /> : <Bot style={{ width: '20px', margin: 'auto' }} />}
                    </div>
                    <div style={{ padding: '16px 24px', borderRadius: msg.type === 'user' ? '20px 20px 4px 20px' : '20px 20px 20px 4px', backgroundColor: msg.type === 'user' ? '#2874f0' : '#f1f5f9', color: msg.type === 'user' ? 'white' : '#1e293b', boxShadow: msg.type === 'user' ? '0 4px 15px rgba(40, 116, 240, 0.2)' : 'none' }}>
                      <p style={{ fontSize: '1rem', fontWeight: '500', lineHeight: '1.5' }}>{msg.text}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>

            {isTyping && (
              <div style={{ display: 'flex', justifyContent: 'flex-start' }}>
                 <div style={{ backgroundColor: '#f1f5f9', padding: '16px 24px', borderRadius: '20px 20px 20px 4px', display: 'flex', alignItems: 'center', gap: '12px' }}>
                    <Loader2 style={{ width: '18px', animation: 'spin 1s linear infinite' }} />
                    <span style={{ fontSize: '0.9rem', fontWeight: '600', color: '#64748b' }}>Aura is thinking...</span>
                 </div>
              </div>
            )}

            {/* Recommendations Row */}
            {recommendations.length > 0 && !isTyping && (
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px', paddingTop: '16px' }}>
                {recommendations.map(p => (
                  <motion.div 
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    key={p.id} 
                    style={{ backgroundColor: 'white', border: '1px solid #e2e8f0', padding: '16px', borderRadius: '16px', display: 'flex', gap: '16px', alignItems: 'center', boxShadow: '0 4px 12px rgba(0,0,0,0.03)' }}
                  >
                    <img src={p.image} style={{ width: '64px', height: '64px', borderRadius: '12px', objectFit: 'cover' }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <h4 style={{ fontWeight: 'bold', fontSize: '0.9rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{p.name}</h4>
                      <p style={{ color: '#2874f0', fontWeight: '900', fontSize: '1rem' }}>₹{p.price}</p>
                    </div>
                    <button 
                      onClick={() => addToCart(p)}
                      style={{ backgroundColor: '#2874f0', border: 'none', padding: '10px', borderRadius: '10px', cursor: 'pointer' }}
                    >
                      <ShoppingCart style={{ width: '18px', color: 'white' }} />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input Area */}
          <div style={{ padding: '24px', borderTop: '1px solid #f1f5f9' }}>
            <div style={{ position: 'relative' }}>
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                placeholder="Ask Aura anything..."
                style={{ width: '100%', backgroundColor: '#f8fafc', border: '1px solid #e2e8f0', borderRadius: '16px', padding: '16px 64px 16px 24px', outline: 'none', fontSize: '1rem', fontWeight: '500' }}
              />
              <button 
                onClick={handleSend}
                disabled={isTyping}
                style={{ position: 'absolute', right: '8px', top: '50%', transform: 'translateY(-50%)', backgroundColor: '#001f3f', color: 'white', border: 'none', padding: '12px', borderRadius: '12px', cursor: 'pointer', display: 'flex', opacity: isTyping ? 0.5 : 1 }}
              >
                <Send style={{ width: '20px' }} />
              </button>
            </div>
            <p style={{ fontSize: '0.7rem', textAlign: 'center', color: '#94a3b8', marginTop: '16px', textTransform: 'uppercase', letterSpacing: '2px', fontWeight: 'bold' }}>
              Powered by Google Gemini AI
            </p>
          </div>

        </div>
      </div>
      
      <style>{`
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
};

export default AIAssistant;

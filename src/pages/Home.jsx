import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useProducts } from '../lib/ProductContext';
import ProductCard from '../components/ProductCard';
import CategoriesRow from '../components/CategoriesRow';
import { ChevronRight, Sparkles, ChevronLeft } from 'lucide-react';
import { useTheme } from '../lib/ThemeContext';

const BannerCarousel = ({ banners }) => {
  const { darkMode } = useTheme();
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [banners.length]);

  return (
    <div style={{ position: 'relative', height: '400px', borderRadius: '12px', overflow: 'hidden', boxShadow: '0 4px 25px rgba(0,0,0,0.1)' }}>
      <AnimatePresence mode="wait">
        <motion.div
          key={index}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ 
            position: 'absolute', 
            inset: 0, 
            display: 'flex',
            alignItems: 'center',
            color: 'white'
          }}
        >
          {/* Background with Image and Overlay */}
          <div style={{ position: 'absolute', inset: 0, zIndex: 0 }}>
             <img src={banners[index].image} alt={banners[index].title} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
             <div style={{ position: 'absolute', inset: 0, background: `linear-gradient(to right, ${banners[index].color}, transparent 70%)` }} />
          </div>

          {/* Content */}
          <div style={{ position: 'relative', zIndex: 1, padding: '0 80px', flex: 1 }}>
            <motion.span 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.3 }}
              style={{ backgroundColor: 'white', color: banners[index].color, padding: '6px 16px', borderRadius: '4px', fontSize: '0.85rem', fontWeight: '900', letterSpacing: '1px' }}
            >
              SPECIAL OFFER
            </motion.span>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              style={{ fontSize: '3.5rem', fontWeight: '900', margin: '24px 0 12px', lineHeight: '1.1' }}
            >
              {banners[index].title}
            </motion.h2>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              style={{ fontSize: '1.4rem', opacity: 0.9, marginBottom: '32px', maxWidth: '500px' }}
            >
              {banners[index].sub}
            </motion.p>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.6 }}
            >
               <button style={{ backgroundColor: 'white', color: banners[index].color, border: 'none', padding: '16px 40px', borderRadius: '8px', fontWeight: '900', fontSize: '1.1rem', cursor: 'pointer', boxShadow: '0 4px 15px rgba(0,0,0,0.2)' }}>
                  {banners[index].price}
               </button>
            </motion.div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Navigation Controls */}
      <button 
        onClick={() => setIndex((prev) => (prev - 1 + banners.length) % banners.length)}
        style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '12px', borderRadius: '50%', cursor: 'pointer', zIndex: 10, backdropFilter: 'blur(5px)' }}
      >
        <ChevronLeft style={{ width: '24px' }} />
      </button>
      <button 
        onClick={() => setIndex((prev) => (prev + 1) % banners.length)}
        style={{ position: 'absolute', right: '20px', top: '50%', transform: 'translateY(-50%)', background: 'rgba(255,255,255,0.2)', border: 'none', color: 'white', padding: '12px', borderRadius: '50%', cursor: 'pointer', zIndex: 10, backdropFilter: 'blur(5px)' }}
      >
        <ChevronRight style={{ width: '24px' }} />
      </button>

      {/* Indicators */}
      <div style={{ position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)', display: 'flex', gap: '10px', zIndex: 10 }}>
        {banners.map((_, i) => (
          <div 
            key={i}
            onClick={() => setIndex(i)}
            style={{ 
              width: index === i ? '40px' : '12px', 
              height: '12px', 
              borderRadius: '6px', 
              backgroundColor: 'white', 
              opacity: index === i ? 1 : 0.4,
              cursor: 'pointer',
              transition: 'all 0.3s ease'
            }}
          />
        ))}
      </div>
    </div>
  );
};

const Home = () => {
  const { products, loading } = useProducts();
  const { darkMode } = useTheme();

  const banners = [
    { title: 'Big Bachat Days', sub: 'The biggest sale of the season is here. Grab Kurta sets and more.', price: 'From ₹129', image: 'https://images.unsplash.com/photo-1583394838336-acd977736f90?auto=format&fit=crop&q=80&w=1200', color: '#ff6161' },
    { title: 'ExpertBook Series', sub: 'High performance laptops for professionals. Plus FREE Membership.', price: 'Pre-order now', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=1200', color: '#2874f0' },
    { title: 'Summer Collection', sub: 'Stay cool with our new arrivals. Fresh styles for everyone.', price: 'Shop 50% Off', image: 'https://images.unsplash.com/photo-1523381235312-d123594b29f0?auto=format&fit=crop&q=80&w=1200', color: '#388e3c' },
  ];

  const subBanners = [
     { title: 'Bold look. Tough build.', sub: 'Up to 85% Off', image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=600' },
     { title: 'The Laptop from Google', sub: 'From ₹16,999*', image: 'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&q=80&w=600' },
     { title: 'The ultimate de-tan solution', sub: 'Shop now', image: 'https://images.unsplash.com/photo-1556228578-0d85b1a4d571?auto=format&fit=crop&q=80&w=600' },
  ];

  const cardBg = darkMode ? '#1e293b' : '#ffffff';
  const sectionBg = darkMode ? '#121212' : '#ffffff';
  const textColor = darkMode ? '#f1f5f9' : '#1e293b';
  const pageBg = darkMode ? '#0a0a0a' : '#f1f3f6';

  return (
    <div style={{ backgroundColor: pageBg, minHeight: '100vh', paddingBottom: '40px', transition: '0.3s' }}>
      <CategoriesRow />

      <div className="container" style={{ marginTop: '24px', display: 'flex', flexDirection: 'column', gap: '32px' }}>
        
        {/* Full-Width Auto-Scrolling Hero Carousel */}
        <BannerCarousel banners={banners} />

        {/* Sub Banners Grid */}
        <motion.section 
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}
        >
           {subBanners.map((banner, i) => (
             <motion.div 
               key={i} 
               whileHover={{ y: -5, boxShadow: darkMode ? '0 10px 20px rgba(0,0,0,0.4)' : '0 10px 20px rgba(0,0,0,0.1)' }}
               style={{ backgroundColor: cardBg, borderRadius: '12px', overflow: 'hidden', display: 'flex', height: '180px', boxShadow: '0 2px 8px rgba(0,0,0,0.03)', transition: '0.3s', border: darkMode ? '1px solid #1e293b' : 'none' }}
             >
                <div style={{ padding: '24px', flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                   <h3 style={{ fontSize: '1.2rem', fontWeight: 'bold', color: textColor, marginBottom: '8px' }}>{banner.title}</h3>
                   <p style={{ color: '#388e3c', fontWeight: '900', fontSize: '1rem' }}>{banner.sub}</p>
                </div>
                <div style={{ width: '45%' }}>
                   <img src={banner.image} style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                </div>
             </motion.div>
           ))}
        </motion.section>

        {/* Product Grid - Flipkart Style */}
        <motion.section 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          style={{ backgroundColor: sectionBg, padding: '32px', borderRadius: '12px', boxShadow: '0 2px 10px rgba(0,0,0,0.03)', transition: '0.3s', border: darkMode ? '1px solid #1e293b' : 'none' }}
        >
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '32px' }}>
             <h2 style={{ fontSize: '1.8rem', fontWeight: '900', color: textColor }}>Best of AuraStore</h2>
             <button style={{ backgroundColor: '#2874f0', color: 'white', border: 'none', padding: '10px 24px', borderRadius: '6px', fontWeight: 'bold' }}>
               View All
             </button>
          </div>

          {loading ? (
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
              {[1, 2, 3, 4].map(i => (
                <div key={i} style={{ height: '350px', backgroundColor: darkMode ? '#1e293b' : '#f9f9f9', borderRadius: '12px' }} />
              ))}
            </div>
          ) : (
            <motion.div 
              initial="hidden"
              whileInView="show"
              viewport={{ once: true }}
              variants={{
                hidden: { opacity: 0 },
                show: {
                  opacity: 1,
                  transition: { staggerChildren: 0.1 }
                }
              }}
              style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}
            >
              {products.map(product => (
                <motion.div key={product.id} variants={{ hidden: { opacity: 0, scale: 0.9 }, show: { opacity: 1, scale: 1 } }}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </motion.section>

        {/* AI Call to Action - Modernized */}
        <section style={{ 
          backgroundColor: '#001f3f', 
          borderRadius: '12px', 
          padding: '60px', 
          textAlign: 'center', 
          color: 'white',
          position: 'relative',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0, 31, 63, 0.2)'
        }}>
           <div style={{ position: 'relative', zIndex: 1 }}>
              <Sparkles style={{ width: '56px', height: '56px', margin: '0 auto 24px', color: '#ffc107' }} />
              <h2 style={{ fontSize: '2.8rem', fontWeight: '900', marginBottom: '16px' }}>Looking for something specific?</h2>
              <p style={{ fontSize: '1.3rem', opacity: 0.9, marginBottom: '40px', maxWidth: '700px', margin: '0 auto 40px' }}>Ask Aura, our AI shopping assistant, to find the perfect product for you.</p>
              <button 
                onClick={() => window.location.href = '/ai-assistant'}
                style={{ backgroundColor: 'white', color: '#001f3f', border: 'none', padding: '18px 48px', borderRadius: '8px', fontWeight: '900', fontSize: '1.2rem', cursor: 'pointer', transition: 'all 0.3s ease' }}
                onMouseOver={(e) => e.currentTarget.style.transform = 'scale(1.05)'}
                onMouseOut={(e) => e.currentTarget.style.transform = 'scale(1)'}
              >
                Start AI Chat
              </button>
           </div>
           <div style={{ position: 'absolute', top: '-50px', right: '-50px', width: '250px', height: '250px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
           <div style={{ position: 'absolute', bottom: '-50px', left: '-50px', width: '250px', height: '250px', backgroundColor: 'rgba(255,255,255,0.05)', borderRadius: '50%' }} />
        </section>

      </div>
    </div>
  );
};

export default Home;

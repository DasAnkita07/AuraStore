import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { ProductProvider } from './lib/ProductContext';
import { AuthProvider } from './lib/AuthContext';
import { ThemeProvider } from './lib/ThemeContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import AIAssistant from './pages/AIAssistant';
import Auth from './pages/Auth';
import ProductDetails from './pages/ProductDetails';
import CartPage from './pages/CartPage';
import AITryOn from './pages/AITryOn';
import CategoryPage from './pages/CategoryPage';

const Layout = ({ children }) => {
  const location = useLocation();
  const isAuthPage = location.pathname === '/auth';
  const isCategoryPage = location.pathname.startsWith('/category/');
  const isAIPage = location.pathname === '/ai-assistant';
  const hideNavFooter = isAuthPage || isCategoryPage || isAIPage;

  return (
    <div className="min-h-screen flex flex-col" style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      {!hideNavFooter && <Navbar />}
      
      <main className="flex-grow" style={{ flexGrow: 1 }}>
        {children}
      </main>

      {!hideNavFooter && <Footer />}
    </div>
  );
};

function App() {
  return (
    <ThemeProvider>
      <AuthProvider>
        <ProductProvider>
          <Router>
            <Layout>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/ai-assistant" element={<AIAssistant />} />
                <Route path="/auth" element={<Auth />} />
                <Route path="/product/:id" element={<ProductDetails />} />
                <Route path="/cart" element={<CartPage />} />
                <Route path="/ai-tryon" element={<AITryOn />} />
                <Route path="/category/:categoryName" element={<CategoryPage />} />
              </Routes>
            </Layout>
          </Router>
        </ProductProvider>
      </AuthProvider>
    </ThemeProvider>
  );
}

export default App;

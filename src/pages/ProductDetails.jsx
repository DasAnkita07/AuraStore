import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ShoppingCart, ArrowLeft, Star, ShieldCheck, Zap, RotateCcw } from 'lucide-react';
import { useProducts } from '../lib/ProductContext';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { products, addToCart } = useProducts();
  const [product, setProduct] = useState(null);

  useEffect(() => {
    const foundProduct = products.find(p => p.id.toString() === id);
    if (foundProduct) {
      setProduct(foundProduct);
    }
  }, [id, products]);

  if (!product) return (
    <div className="h-screen flex items-center justify-center">
      <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-primary"></div>
    </div>
  );

  return (
    <div className="container py-12 md:py-24">
      <button 
        onClick={() => navigate(-1)}
        className="flex items-center gap-2 text-muted-foreground hover:text-primary mb-12 transition-colors font-medium"
      >
        <ArrowLeft className="w-5 h-5" /> Back to Shop
      </button>

      <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-start">
        {/* Product Images */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-6"
        >
          <div className="aspect-square rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl">
            <img 
              src={product.image} 
              alt={product.name} 
              className="w-full h-full object-cover"
            />
          </div>
          <div className="grid grid-cols-3 gap-4">
             {[1, 2, 3].map(i => (
                <div key={i} className="aspect-square rounded-2xl overflow-hidden border border-white/5 opacity-50 hover:opacity-100 transition-opacity cursor-pointer">
                  <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
                </div>
             ))}
          </div>
        </motion.div>

        {/* Product Info */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          className="space-y-10"
        >
          <div className="space-y-4">
            <span className="bg-primary/20 text-primary text-xs font-bold px-4 py-2 rounded-full uppercase tracking-widest">
              {product.category}
            </span>
            <h1 className="text-5xl md:text-6xl font-bold font-heading">{product.name}</h1>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-1 text-accent">
                {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-5 h-5 fill-accent" />)}
                <span className="ml-2 text-foreground font-bold">4.9</span>
              </div>
              <span className="text-muted-foreground text-sm font-medium">128+ Reviews</span>
              <span className="text-green-400 text-sm font-bold flex items-center gap-1">
                 <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" /> In Stock
              </span>
            </div>
          </div>

          <div className="space-y-2">
            <p className="text-muted-foreground text-xl leading-relaxed">
              {product.description || "The ultimate fusion of technology and design. Crafted for those who refuse to compromise on quality and performance."}
            </p>
          </div>

          <div className="space-y-6">
            <div className="flex items-end gap-4">
               <span className="text-5xl font-black text-white">${product.price}</span>
               <span className="text-xl text-muted-foreground line-through font-medium">${(product.price * 1.2).toFixed(2)}</span>
               <span className="bg-green-500/10 text-green-500 text-sm font-bold px-2 py-1 rounded-lg">Save 20%</span>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button 
                onClick={() => addToCart(product)}
                className="flex-1 bg-primary hover:bg-primary/90 text-white py-5 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 shadow-2xl shadow-primary/20 transition-all active:scale-95"
              >
                <ShoppingCart className="w-6 h-6" /> Add to Cart
              </button>
              <button className="flex-1 bg-white/5 hover:bg-white/10 border border-white/10 text-white py-5 rounded-[2rem] font-bold text-lg transition-all">
                Add to Wishlist
              </button>
            </div>
          </div>

          {/* Features */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-8 border-t border-white/10">
            <div className="flex items-center gap-3">
              <div className="bg-white/5 p-3 rounded-2xl text-primary"><Zap className="w-6 h-6" /></div>
              <div>
                <p className="font-bold text-sm">Fast Shipping</p>
                <p className="text-xs text-muted-foreground">Within 24 hours</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/5 p-3 rounded-2xl text-primary"><ShieldCheck className="w-6 h-6" /></div>
              <div>
                <p className="font-bold text-sm">2 Year Warranty</p>
                <p className="text-xs text-muted-foreground">Full coverage</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="bg-white/5 p-3 rounded-2xl text-primary"><RotateCcw className="w-6 h-6" /></div>
              <div>
                <p className="font-bold text-sm">Easy Returns</p>
                <p className="text-xs text-muted-foreground">30-day window</p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Suggested Products (AI Placeholder) */}
      <section className="mt-32 space-y-12">
        <h2 className="text-4xl font-bold font-heading">You May Also Like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {products.filter(p => p.id.toString() !== id).slice(0, 4).map(p => (
            <div key={p.id} onClick={() => navigate(`/product/${p.id}`)} className="cursor-pointer">
              <div className="aspect-square rounded-3xl overflow-hidden border border-white/10 mb-4">
                <img src={p.image} className="w-full h-full object-cover hover:scale-110 transition-transform duration-500" />
              </div>
              <h3 className="font-bold">{p.name}</h3>
              <p className="text-primary font-bold">${p.price}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default ProductDetails;

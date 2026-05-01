import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../lib/ProductContext';
import ProductCard from '../components/ProductCard';
import CategoriesRow from '../components/CategoriesRow';
import { Filter, ChevronDown, LayoutGrid, List, Home as HomeIcon } from 'lucide-react';
import { motion } from 'framer-motion';

const CategoryPage = () => {
  const { categoryName } = useParams();
  const { products, loading } = useProducts();
  const [filteredProducts, setFilteredProducts] = useState([]);

  useEffect(() => {
    if (products) {
      // Basic filtering logic - in a real app this would be more robust
      const filtered = products.filter(p => 
        p.category?.toLowerCase() === categoryName.toLowerCase() ||
        p.name?.toLowerCase().includes(categoryName.toLowerCase())
      );
      setFilteredProducts(filtered);
    }
  }, [categoryName, products]);

  return (
    <div style={{ backgroundColor: '#f1f3f6', minHeight: '100vh' }}>
      {/* Re-use Categories Row under header */}
      <CategoriesRow />

      <div className="container" style={{ paddingTop: '24px', paddingBottom: '40px' }}>
        
        {/* Breadcrumbs */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '24px' }}>
          <Link to="/" style={{ 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            backgroundColor: 'white',
            padding: '8px',
            borderRadius: '8px',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
            color: '#2874f0',
            transition: 'all 0.3s ease'
          }}
          onMouseOver={(e) => e.currentTarget.style.backgroundColor = '#f0f5ff'}
          onMouseOut={(e) => e.currentTarget.style.backgroundColor = '#ffffff'}
          >
            <HomeIcon style={{ width: '18px', height: '18px' }} />
          </Link> 
          <span style={{ color: '#878787' }}>›</span> 
          <span style={{ color: '#212121', fontWeight: 'bold', fontSize: '1.2rem', textTransform: 'capitalize' }}>{categoryName}</span>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '280px 1fr', gap: '16px' }}>
          
          {/* Sidebar Filters */}
          <aside style={{ backgroundColor: 'white', padding: '16px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', height: 'fit-content' }}>
            <h2 style={{ fontSize: '1.1rem', fontWeight: 'bold', borderBottom: '1px solid #f0f0f0', paddingBottom: '12px', marginBottom: '16px' }}>Filters</h2>
            
            <div style={{ marginBottom: '24px' }}>
               <h3 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
                 PRICE <ChevronDown style={{ width: '16px' }} />
               </h3>
               <input type="range" style={{ width: '100%' }} />
               <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '8px', fontSize: '0.8rem' }}>
                  <span>Min</span>
                  <span>Max</span>
               </div>
            </div>

            <div style={{ marginBottom: '24px' }}>
               <h3 style={{ fontSize: '0.9rem', fontWeight: '600', marginBottom: '12px', display: 'flex', justifyContent: 'space-between' }}>
                 BRAND <ChevronDown style={{ width: '16px' }} />
               </h3>
               {['AuraStore', 'Premium', 'TechMaster'].map(brand => (
                 <label key={brand} style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '8px', fontSize: '0.85rem', cursor: 'pointer' }}>
                   <input type="checkbox" /> {brand}
                 </label>
               ))}
            </div>
          </aside>

          {/* Product Listing */}
          <main>
            <div style={{ backgroundColor: 'white', padding: '16px', borderRadius: '4px', boxShadow: '0 2px 4px rgba(0,0,0,0.05)', marginBottom: '16px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
               <div>
                 <h1 style={{ fontSize: '1.2rem', fontWeight: 'bold', textTransform: 'capitalize' }}>
                   {categoryName} <span style={{ color: '#878787', fontSize: '0.9rem', fontWeight: 'normal', marginLeft: '8px' }}>(Showing {filteredProducts.length} products)</span>
                 </h1>
               </div>
               <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.9rem', fontWeight: '500' }}>Sort By:</span>
                  <select style={{ padding: '4px 8px', borderRadius: '4px', border: '1px solid #e0e0e0', outline: 'none' }}>
                    <option>Relevance</option>
                    <option>Price: Low to High</option>
                    <option>Price: High to Low</option>
                    <option>Newest First</option>
                  </select>
               </div>
            </div>

            {loading ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
                {[1, 2, 3, 4, 5, 6].map(i => (
                  <div key={i} style={{ height: '300px', backgroundColor: 'white', borderRadius: '4px' }} />
                ))}
              </div>
            ) : filteredProducts.length > 0 ? (
              <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: '16px' }}>
                {filteredProducts.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div style={{ textAlign: 'center', padding: '80px', backgroundColor: 'white', borderRadius: '4px' }}>
                <LayoutGrid style={{ width: '64px', height: '64px', color: '#cbd5e1', marginBottom: '16px' }} />
                <h3>No products found in this category</h3>
                <p style={{ color: '#878787' }}>Try checking other categories or searching for specific items.</p>
              </div>
            )}
          </main>

        </div>
      </div>
    </div>
  );
};

export default CategoryPage;

import React, { useState } from 'react';
import { products, Product } from '../data/products';
import ProductCard from '../components/ProductCard';

const Home = () => {
  const [category, setCategory] = useState<string>('All');
  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))];

  const filteredProducts = category === 'All' 
    ? products 
    : products.filter(p => p.category === category);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="bg-indigo-600 rounded-3xl p-8 md:p-16 mb-12 text-white relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight">
            Everything a <span className="text-indigo-200">Student</span> Needs, All in One Place.
          </h1>
          <p className="text-indigo-100 text-lg mb-8">
            From textbook essentials to the latest gadgets. Get the best gear to excel in your studies.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-3 bg-white text-indigo-600 rounded-full font-bold hover:bg-indigo-50 transition-colors">
              Shop Now
            </button>
            <button className="px-8 py-3 bg-indigo-500 text-white rounded-full font-bold hover:bg-indigo-400 transition-colors border border-indigo-400">
              View Deals
            </button>
          </div>
        </div>
        {/* Decorative circles */}
        <div className="absolute -right-20 -top-20 w-80 h-80 bg-indigo-500 rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-20 right-20 w-60 h-60 bg-indigo-400 rounded-full blur-3xl opacity-30"></div>
      </div>

      {/* Category Filter */}
      <div className="flex items-center gap-3 mb-10 overflow-x-auto pb-4 no-scrollbar">
        {categories.map(cat => (
          <button 
            key={cat}
            onClick={() => setCategory(cat)}
            className={`px-6 py-2 rounded-full text-sm font-medium transition-all whitespace-nowrap ${
              category === cat 
              ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' 
              : 'bg-white text-slate-600 border border-slate-200 hover:border-indigo-300'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Product Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map(product => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
      
      {filteredProducts.length === 0 && (
        <div className="text-center py-20">
          <p className="text-slate-500 text-lg">No products found in this category.</p>
        </div>
      )}
    </div>
  );
};

export default Home;

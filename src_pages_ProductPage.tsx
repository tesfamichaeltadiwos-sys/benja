import React from 'react';
import { useParams } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { Star, ShoppingCart, ArrowLeft, ShieldCheck, Truck, RotateCcw } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductPage = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === Number(id));

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h2 className="text-2xl font-bold text-slate-900">Product not found</h2>
        <Link to="/" className="text-indigo-600 hover:underline mt-4 block">Back to Store</Link>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <Link to="/" className="flex items-center gap-2 text-slate-500 hover:text-indigo-600 transition-colors mb-8 group">
        <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />
        <span className="text-sm">Back to Catalog</span>
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 bg-white p-6 md:p-10 rounded-3xl border border-slate-200 shadow-sm">
        <div className="relative aspect-square rounded-2xl overflow-hidden bg-slate-100">
          <img 
            src={product.image} 
            alt={product.name} 
            className="w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col">
          <div className="mb-2">
            <span className="px-3 py-1 bg-indigo-100 text-indigo-600 text-xs font-bold rounded-full uppercase tracking-wider">
              {product.category}
            </span>
          </div>
          
          <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 mb-4">
            {product.name}
          </h1>
          
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center gap-1 text-yellow-400">
              <Star className="h-5 w-5 fill-current" />
              <span className="text-lg font-bold text-slate-900">{product.rating}</span>
            </div>
            <span className="text-slate-400 text-sm">({product.reviews} verified reviews)</span>
          </div>
          
          <div className="text-3xl font-extrabold text-slate-900 mb-6">
            ${product.price}
          </div>
          
          <p className="text-slate-600 text-lg mb-8 leading-relaxed">
            {product.description}
          </p>
          
          <button 
            onClick={() => addToCart(product)}
            className="w-full py-4 bg-indigo-600 text-white rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all flex items-center justify-center gap-3 shadow-lg shadow-indigo-200"
          >
            <ShoppingCart className="h-6 w-6" />
            Add to Cart
          </button>
          
          <div className="grid grid-cols-3 gap-4 mt-10 pt-10 border-t border-slate-100">
            <div className="flex flex-col items-center text-center gap-2">
              <div className="p-3 bg-slate-50 rounded-xl text-slate-600">
                <Truck className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium text-slate-500">Fast Delivery</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="p-3 bg-slate-50 rounded-xl text-slate-600">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium text-slate-500">Secure Payment</span>
            </div>
            <div className="flex flex-col items-center text-center gap-2">
              <div className="p-3 bg-slate-50 rounded-xl text-slate-600">
                <RotateCcw className="h-6 w-6" />
              </div>
              <span className="text-xs font-medium text-slate-500">Easy Returns</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductPage;

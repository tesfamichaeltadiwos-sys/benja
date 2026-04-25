import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { CheckCircle2, CreditCard, Lock, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Checkout = () => {
  const { cart, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [isProcessing, setIsProcessing] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);

  const handlePayment = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setIsCompleted(true);
      clearCart();
    }, 2000);
  };

  if (isCompleted) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center">
        <div className="bg-green-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6 text-green-600">
          <CheckCircle2 className="h-10 w-10" />
        </div>
        <h2 className="text-3xl font-extrabold text-slate-900 mb-4">Order Placed Successfully!</h2>
        <p className="text-slate-500 mb-8">Thank you for your purchase. Your study gear is on its way to you.</p>
        <button 
          onClick={() => navigate('/')} 
          className="px-8 py-3 bg-indigo-600 text-white rounded-full font-bold hover:bg-indigo-700 transition-all"
        >
          Back to Store
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-extrabold text-slate-900 mb-10 text-center">Checkout</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-8">
          <form onSubmit={handlePayment} className="space-y-6">
            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <User className="h-5 w-5 text-indigo-600" />
                Shipping Information
              </h3>
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="First Name" className="p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500" />
                <input required type="text" placeholder="Last Name" className="p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500" />
              </div>
              <input required type="email" placeholder="Email Address" className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500" />
              <input required type="text" placeholder="Shipping Address" className="w-full p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500" />
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold text-slate-900 flex items-center gap-2">
                <CreditCard className="h-5 w-5 text-indigo-600" />
                Payment Details
              </h3>
              <div className="relative">
                <input required type="text" placeholder="Card Number" className="w-full p-3 pl-10 rounded-xl border border-slate-200 outline-none focus:border-indigo-500" />
                <Lock className="absolute left-3 top-3 h-5 w-5 text-slate-400" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <input required type="text" placeholder="MM/YY" className="p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500" />
                <input required type="text" placeholder="CVC" className="p-3 rounded-xl border border-slate-200 outline-none focus:border-indigo-500" />
              </div>
            </div>

            <button 
              disabled={isProcessing}
              className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-3 ${
                isProcessing 
                ? 'bg-slate-300 text-slate-500 cursor-not-allowed' 
                : 'bg-indigo-600 text-white hover:bg-indigo-700 shadow-lg shadow-indigo-200'
              }`}
            >
              {isProcessing ? 'Processing Payment...' : `Pay $${(cartTotal * 1.1).toFixed(2)}`}
            </button>
          </form>
        </div>

        <div className="bg-slate-50 p-8 rounded-3xl border border-slate-200 h-fit">
          <h3 className="text-xl font-bold text-slate-900 mb-6">Order Summary</h3>
          <div className="space-y-4 mb-6">
            {cart.map(item => (
              <div key={item.id} className="flex justify-between text-sm">
                <span className="text-slate-600">{item.name} x{item.quantity}</span>
                <span className="font-bold text-slate-900">${(item.price * item.quantity).toFixed(2)}</span>
              </div>
            ))}
            <div className="pt-4 border-t border-slate-200 flex justify-between font-extrabold text-slate-900 text-lg">
              <span>Total</span>
              <span>${(cartTotal * 1.1).toFixed(2)}</span>
            </div>
          </div>
          <p className="text-xs text-slate-400 text-center">
            By clicking Pay, you agree to our terms of service and privacy policy.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Checkout;

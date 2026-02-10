
import React, { useState } from 'react';
import { Search, ShoppingCart, Plus, Minus, Trash2, CheckCircle2, User as UserIcon } from 'lucide-react';
import { Product, Customer } from '../types';

interface SalesProps {
  products: Product[];
  customers: Customer[];
  onCompleteSale: (cart: CartItem[], customerId?: string) => void;
}

interface CartItem {
  product: Product;
  quantity: number;
}

const Sales: React.FC<SalesProps> = ({ products, customers, onCompleteSale }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [selectedCustomerId, setSelectedCustomerId] = useState<string>('');
  const [showSuccess, setShowSuccess] = useState(false);

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    p.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const addToCart = (product: Product) => {
    if (product.stock <= 0) return;
    const existing = cart.find(item => item.product.id === product.id);
    if (existing) {
      if (existing.quantity >= product.stock) return;
      setCart(cart.map(item => 
        item.product.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      ));
    } else {
      setCart([...cart, { product, quantity: 1 }]);
    }
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(cart.map(item => {
      if (item.product.id === productId) {
        const newQty = item.quantity + delta;
        if (newQty <= 0) return item;
        if (newQty > item.product.stock) return item;
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(Boolean) as CartItem[]);
  };

  const subtotal = cart.reduce((sum, item) => sum + (item.product.price * item.quantity), 0);

  const handleCheckout = () => {
    if (cart.length === 0) return;
    onCompleteSale(cart, selectedCustomerId || undefined);
    setCart([]);
    setSelectedCustomerId('');
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="flex flex-col lg:flex-row h-full gap-6">
      <div className="flex-1 flex flex-col min-w-0 space-y-4">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
          <input
            type="text"
            placeholder="পণ্য বা ক্যাটাগরি দিয়ে সার্চ করুন..."
            className="w-full pl-10 pr-4 py-3 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 outline-none shadow-sm"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex-1 overflow-y-auto grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 pb-4">
          {filteredProducts.map(p => (
            <button
              key={p.id}
              onClick={() => addToCart(p)}
              disabled={p.stock <= 0}
              className={`flex flex-col text-left bg-white border border-slate-200 rounded-xl p-4 hover:border-blue-500 hover:shadow-md transition-all active:scale-95 group relative ${p.stock <= 0 ? 'opacity-50' : ''}`}
            >
              <div className="mb-1 text-[10px] font-bold text-blue-600 uppercase">{p.category}</div>
              <div className="font-bold text-slate-900 mb-2 leading-tight h-10 overflow-hidden">{p.name}</div>
              <div className="mt-auto flex items-center justify-between">
                <div className="text-lg font-black text-slate-900">৳{p.price.toLocaleString('bn-BD')}</div>
                <div className="text-[10px] font-bold bg-slate-100 px-1.5 py-0.5 rounded">স্টক: {p.stock}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="w-full lg:w-96 flex flex-col bg-white border border-slate-200 rounded-2xl shadow-lg shrink-0 overflow-hidden">
        <div className="p-4 border-b bg-slate-50 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <ShoppingCart size={20} className="text-blue-600" />
            <h2 className="font-bold text-slate-900">শপিং কার্ট</h2>
          </div>
          <span className="bg-blue-600 text-white text-xs font-bold px-2 py-1 rounded-full">{cart.length}</span>
        </div>

        <div className="p-4 border-b">
           <div className="relative">
            <UserIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <select 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg text-sm appearance-none outline-none"
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value)}
            >
              <option value="">সাধারণ ক্রেতা (Walk-in)</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
           </div>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {cart.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-slate-400 opacity-50 space-y-2">
              <ShoppingCart size={48} />
              <p className="text-sm font-medium">কার্ট খালি</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.product.id} className="flex items-center space-x-3 text-sm">
                <div className="flex-1 min-w-0">
                  <p className="font-bold text-slate-900 truncate">{item.product.name}</p>
                  <p className="text-xs text-slate-500">৳{item.product.price} x {item.quantity}</p>
                </div>
                <div className="flex items-center space-x-2">
                  <button onClick={() => updateQuantity(item.product.id, -1)} className="p-1 hover:bg-slate-100 rounded text-slate-400"><Minus size={14} /></button>
                  <span className="font-bold w-4 text-center">{item.quantity}</span>
                  <button onClick={() => addToCart(item.product)} className="p-1 hover:bg-slate-100 rounded text-slate-400"><Plus size={14} /></button>
                </div>
                <div className="font-bold text-slate-900">৳{(item.product.price * item.quantity).toLocaleString('bn-BD')}</div>
              </div>
            ))
          )}
        </div>

        <div className="p-6 bg-slate-50 border-t space-y-3">
          <div className="flex justify-between text-slate-600 text-sm">
            <span>উপ-মোট (Subtotal)</span>
            <span>৳{subtotal.toLocaleString('bn-BD')}</span>
          </div>
          <div className="flex justify-between text-slate-600 text-sm">
            <span>ভ্যাট (৫%)</span>
            <span>৳{(subtotal * 0.05).toLocaleString('bn-BD')}</span>
          </div>
          <div className="flex justify-between text-xl font-black text-slate-900 pt-2 border-t border-slate-200">
            <span>মোট বিল</span>
            <span className="text-blue-600">৳{(subtotal * 1.05).toLocaleString('bn-BD')}</span>
          </div>
          <button
            onClick={handleCheckout}
            disabled={cart.length === 0}
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 shadow-lg disabled:opacity-50"
          >
            পেমেন্ট সম্পন্ন করুন
          </button>
        </div>
      </div>

      {showSuccess && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 bg-green-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center space-x-3 z-50 animate-in fade-in slide-in-from-top-10">
          <CheckCircle2 size={24} />
          <div>
            <p className="font-bold">বিক্রয় সফল হয়েছে!</p>
            <p className="text-xs opacity-90">স্টক আপডেট করা হয়েছে।</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;

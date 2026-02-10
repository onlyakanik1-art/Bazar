
import React, { useState } from 'react';
import { Store, Mail, Lock } from 'lucide-react';

interface AuthProps {
  onLogin: (email: string, businessName: string) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [businessName, setBusinessName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onLogin(email, businessName || 'আমার দোকান');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
      <div className="w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
        <div className="p-10 text-center bg-gradient-to-br from-blue-600 to-indigo-700 text-white">
          <div className="inline-flex items-center justify-center p-4 bg-white/20 rounded-2xl mb-4 backdrop-blur-md">
            <Store size={40} />
          </div>
          <h1 className="text-4xl font-black tracking-tight">একে বাজার</h1>
          <p className="text-blue-100 mt-2 font-medium">
            {isLogin ? 'আপনার ব্যবসায় স্বাগতম' : 'আপনার ব্যবসা ডিজিটাল করুন আজই'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {!isLogin && (
            <div className="space-y-1">
              <label className="text-sm font-bold text-slate-700">ব্যবসার নাম</label>
              <div className="relative">
                <Store size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text" required placeholder="উদা: আমাদের সুপার শপ"
                  className="w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                  value={businessName} onChange={(e) => setBusinessName(e.target.value)}
                />
              </div>
            </div>
          )}

          <div className="space-y-1">
            <label className="text-sm font-bold text-slate-700">ইমেইল অ্যাড্রেস</label>
            <div className="relative">
              <Mail size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="email" required placeholder="email@example.com"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                value={email} onChange={(e) => setEmail(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-1">
            <label className="text-sm font-bold text-slate-700">পাসওয়ার্ড</label>
            <div className="relative">
              <Lock size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="password" required placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border rounded-xl focus:ring-2 focus:ring-blue-500 transition-all outline-none"
                value={password} onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full py-4 bg-blue-600 text-white font-bold rounded-2xl hover:bg-blue-700 shadow-lg shadow-blue-200 transition-all active:scale-95"
          >
            {isLogin ? 'লগইন করুন' : 'অ্যাকাউন্ট তৈরি করুন'}
          </button>

          <div className="text-center pt-2">
            <button
              type="button"
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm font-bold text-blue-600 hover:underline"
            >
              {isLogin ? "নতুন অ্যাকাউন্ট দরকার? সাইন-আপ করুন" : 'ইতিমধ্যে অ্যাকাউন্ট আছে? লগইন করুন'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Auth;

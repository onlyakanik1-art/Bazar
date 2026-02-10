
import React, { useState } from 'react';
import { DollarSign, Package, Users, ShoppingBag, Sparkles } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { getBusinessInsights } from '../services/geminiService';
import { Product, Customer, Sale } from '../types';

interface DashboardProps {
  products: Product[];
  sales: Sale[];
  customers: Customer[];
}

const Dashboard: React.FC<DashboardProps> = ({ products, sales, customers }) => {
  const [aiInsights, setAiInsights] = useState<any>(null);
  const [isLoadingAi, setIsLoadingAi] = useState(false);

  const totalSalesVal = sales.reduce((acc, s) => acc + s.total, 0);
  
  const metrics = [
    { title: 'মোট বিক্রি', value: `৳${totalSalesVal.toLocaleString('bn-BD')}`, icon: <DollarSign size={24} />, color: 'bg-green-600' },
    { title: 'মোট অর্ডার', value: sales.length.toLocaleString('bn-BD'), icon: <ShoppingBag size={24} />, color: 'bg-blue-600' },
    { title: 'চলতি স্টক', value: `${products.length.toLocaleString('bn-BD')} টি পণ্য`, icon: <Package size={24} />, color: 'bg-orange-600' },
    { title: 'মোট ক্রেতা', value: customers.length.toLocaleString('bn-BD'), icon: <Users size={24} />, color: 'bg-purple-600' },
  ];

  const fetchInsights = async () => {
    setIsLoadingAi(true);
    const businessData = {
      recentSalesAmounts: sales.slice(0, 10).map(s => s.total),
      inventoryStatus: products.slice(0, 10).map(p => ({ name: p.name, stock: p.stock })),
      lowStockItems: products.filter(p => p.stock < 5).map(p => p.name),
      customerLoyalty: customers.filter(c => c.totalSpent > 5000).length
    };
    const insights = await getBusinessInsights(businessData);
    setAiInsights(insights);
    setIsLoadingAi(false);
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((m, idx) => (
          <StatsCard key={idx} {...m} colorClass={m.color} />
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b border-slate-100 flex justify-between items-center">
            <h2 className="text-lg font-bold text-slate-900">সাম্প্রতিক লেনদেন</h2>
            <button className="text-sm font-bold text-blue-600 hover:underline">সবগুলো দেখুন</button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
                <tr>
                  <th className="px-6 py-4">অর্ডার আইডি</th>
                  <th className="px-6 py-4">তারিখ</th>
                  <th className="px-6 py-4">ক্রেতা</th>
                  <th className="px-6 py-4">টাকা</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {sales.length === 0 ? (
                  <tr>
                    <td colSpan={4} className="px-6 py-10 text-center text-slate-400 italic">কোনো লেনদেন পাওয়া যায়নি</td>
                  </tr>
                ) : (
                  sales.slice(0, 5).map((sale) => (
                    <tr key={sale.id} className="hover:bg-slate-50 transition-colors">
                      <td className="px-6 py-4 text-sm font-bold text-slate-900">#{sale.id.toUpperCase()}</td>
                      <td className="px-6 py-4 text-sm text-slate-500">{new Date(sale.date).toLocaleDateString('bn-BD')}</td>
                      <td className="px-6 py-4 text-sm text-slate-600">
                        {customers.find(c => c.id === sale.customerId)?.name || 'অজ্ঞাত ক্রেতা'}
                      </td>
                      <td className="px-6 py-4 text-sm font-black text-slate-900">৳{sale.total.toLocaleString('bn-BD')}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-gradient-to-br from-indigo-700 to-blue-900 rounded-xl p-6 text-white shadow-xl h-fit">
          <div className="flex items-center space-x-2 mb-4">
            <Sparkles size={24} className="text-yellow-400 animate-pulse" />
            <h2 className="text-xl font-bold">এআই (AI) পরামর্শ</h2>
          </div>
          
          {!aiInsights ? (
            <div className="space-y-4">
              <p className="text-blue-100 text-sm leading-relaxed">
                আপনার ব্যবসার তথ্য বিশ্লেষণ করে ভবিষ্যৎ পরিকল্পনা করতে সাহায্য করবে আমাদের এই কৃত্রিম বুদ্ধিমত্তা।
              </p>
              <button 
                onClick={fetchInsights}
                disabled={isLoadingAi}
                className="w-full bg-white text-indigo-900 font-bold py-3 rounded-lg hover:bg-blue-50 transition-all shadow-md disabled:opacity-50"
              >
                {isLoadingAi ? 'বিশ্লেষণ করা হচ্ছে...' : 'পরামর্শ জেনারেট করুন'}
              </button>
            </div>
          ) : (
            <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2">
              <div>
                <p className="text-xs font-bold text-blue-200 uppercase mb-1">সংক্ষিপ্ত সারসংক্ষেপ</p>
                <p className="text-sm leading-relaxed">{aiInsights.summary}</p>
              </div>
              
              <div className="space-y-2">
                <p className="text-xs font-bold text-blue-200 uppercase mb-1">গুরুত্বপূর্ণ পদক্ষেপ</p>
                <ul className="space-y-2">
                  {aiInsights.insights.map((insight: string, i: number) => (
                    <li key={i} className="flex items-start space-x-2 text-sm bg-white/10 p-2 rounded">
                      <span className="text-yellow-400 font-bold">•</span>
                      <span>{insight}</span>
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="mt-6 pt-4 border-t border-white/20">
                <p className="text-xs font-bold text-yellow-400 mb-1">চূড়ান্ত সুপারিশ</p>
                <p className="text-sm font-semibold">{aiInsights.recommendation}</p>
              </div>
              
              <button 
                onClick={() => setAiInsights(null)}
                className="w-full mt-2 text-xs font-bold text-blue-300 hover:text-white"
              >
                আবার চেষ্টা করুন
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;


import React, { useState } from 'react';
import { Plus, Search, Wallet, Receipt, CreditCard, Trash2, Calendar, X } from 'lucide-react';
import StatsCard from '../components/StatsCard';
import { Expense } from '../types';

interface ExpensesProps {
  expenses: Expense[];
  onAddExpense: (expense: Omit<Expense, 'id' | 'userId'>) => void;
  onDeleteExpense: (id: string) => void;
}

const Expenses: React.FC<ExpensesProps> = ({ expenses, onAddExpense, onDeleteExpense }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({ description: '', amount: 0, category: 'অন্যান্য', date: new Date().toISOString().split('T')[0] });

  const totalExpenses = expenses.reduce((acc, curr) => acc + curr.amount, 0);

  const filteredExpenses = expenses.filter(e => 
    e.description.toLowerCase().includes(searchTerm.toLowerCase()) || 
    e.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onAddExpense(formData);
    setFormData({ description: '', amount: 0, category: 'অন্যান্য', date: new Date().toISOString().split('T')[0] });
    setIsModalOpen(false);
  };

  const getCategoryColor = (cat: string) => {
    switch (cat) {
      case 'ভাড়া': return 'bg-purple-100 text-purple-700';
      case 'ইউটিলিটি': return 'bg-blue-100 text-blue-700';
      case 'বেতন': return 'bg-green-100 text-green-700';
      case 'মালামাল কেনা': return 'bg-orange-100 text-orange-700';
      default: return 'bg-slate-100 text-slate-700';
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatsCard 
          title="মোট মাসিক খরচ" 
          value={`৳${totalExpenses.toLocaleString('bn-BD')}`} 
          icon={<Wallet size={24} />} 
          colorClass="bg-red-600"
        />
        <StatsCard 
          title="সর্বোচ্চ খরচ ক্যাটাগরি" 
          value={expenses.length > 0 ? expenses.sort((a,b) => b.amount - a.amount)[0].category : 'নেই'} 
          icon={<CreditCard size={24} />} 
          colorClass="bg-orange-500"
        />
        <StatsCard 
          title="গড় দৈনিক খরচ" 
          value={`৳${(totalExpenses / 30).toLocaleString('bn-BD', { maximumFractionDigits: 0 })}`} 
          icon={<Receipt size={24} />} 
          colorClass="bg-slate-700"
        />
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
          <input
            type="text"
            placeholder="খরচ সার্চ করুন..."
            className="w-full pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="flex items-center space-x-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-bold shadow-md"
        >
          <Plus size={18} />
          <span>নতুন খরচ যোগ করুন</span>
        </button>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50 text-slate-500 text-xs font-bold uppercase tracking-wider">
              <tr>
                <th className="px-6 py-4">তারিখ</th>
                <th className="px-6 py-4">বিবরণ</th>
                <th className="px-6 py-4">ক্যাটাগরি</th>
                <th className="px-6 py-4">পরিমাণ</th>
                <th className="px-6 py-4 text-right">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredExpenses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-10 text-center text-slate-400 italic font-medium">কোনো খরচের হিসাব পাওয়া যায়নি</td>
                </tr>
              ) : (
                filteredExpenses.map((exp) => (
                  <tr key={exp.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="px-6 py-4 text-sm text-slate-600 font-medium">
                      <div className="flex items-center space-x-2">
                        <Calendar size={14} className="text-slate-400" />
                        <span>{new Date(exp.date).toLocaleDateString('bn-BD')}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm font-bold text-slate-900">{exp.description}</td>
                    <td className="px-6 py-4">
                      <span className={`px-2.5 py-1 text-[10px] font-bold rounded-full ${getCategoryColor(exp.category)}`}>
                        {exp.category}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-sm font-black text-slate-900">৳{exp.amount.toLocaleString('bn-BD')}</td>
                    <td className="px-6 py-4 text-right">
                      <button onClick={() => onDeleteExpense(exp.id)} className="p-2 text-slate-300 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all opacity-0 group-hover:opacity-100">
                        <Trash2 size={16} />
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <form onSubmit={handleSubmit} className="bg-white rounded-2xl w-full max-w-md shadow-2xl overflow-hidden animate-in zoom-in duration-200">
            <div className="p-6 border-b bg-slate-50 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">খরচের হিসাব লিখুন</h3>
              <button type="button" onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-slate-600">
                <X size={24} />
              </button>
            </div>
            <div className="p-6 space-y-4">
              <div>
                <label className="text-sm font-bold text-slate-700 mb-1 block">বিবরণ</label>
                <input required type="text" className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" value={formData.description} onChange={e => setFormData({ ...formData, description: e.target.value })} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-bold text-slate-700 mb-1 block">পরিমাণ (৳)</label>
                  <input required type="number" step="0.01" className="w-full px-4 py-2 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" value={formData.amount} onChange={e => setFormData({ ...formData, amount: parseFloat(e.target.value) })} />
                </div>
                <div>
                  <label className="text-sm font-bold text-slate-700 mb-1 block">ক্যাটাগরি</label>
                  <select className="w-full px-4 py-2 border border-slate-200 rounded-lg bg-white outline-none focus:ring-2 focus:ring-blue-500" value={formData.category} onChange={e => setFormData({ ...formData, category: e.target.value })}>
                    <option>ইউটিলিটি</option>
                    <option>বেতন</option>
                    <option>ভাড়া</option>
                    <option>মালামাল কেনা</option>
                    <option>মার্কেটিং</option>
                    <option>অন্যান্য</option>
                  </select>
                </div>
              </div>
              <button type="submit" className="w-full py-3 bg-red-600 text-white font-bold rounded-xl shadow-lg hover:bg-red-700 transition-colors">
                খরচ সেভ করুন
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
};

export default Expenses;

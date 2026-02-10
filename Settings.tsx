
import React, { useState } from 'react';
import { Building2, User, Bell, Shield, Save, CheckCircle2 } from 'lucide-react';
import { User as UserType } from '../types';

interface SettingsProps {
  user: UserType;
  onUpdateBusinessName: (name: string) => void;
}

const Settings: React.FC<SettingsProps> = ({ user, onUpdateBusinessName }) => {
  const [activeTab, setActiveTab] = useState<'business' | 'account' | 'notifications' | 'security'>('business');
  const [isSaved, setIsSaved] = useState(false);
  const [businessName, setBusinessName] = useState(user.businessName);

  const handleSave = () => {
    onUpdateBusinessName(businessName);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 3000);
  };

  const tabs = [
    { id: 'business', label: 'ব্যবসার প্রোফাইল', icon: <Building2 size={18} /> },
    { id: 'account', label: 'ইউজার অ্যাকাউন্ট', icon: <User size={18} /> },
    { id: 'notifications', label: 'নোটিফিকেশন', icon: <Bell size={18} /> },
    { id: 'security', label: 'নিরাপত্তা', icon: <Shield size={18} /> },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-300">
      <div className="flex flex-col md:flex-row gap-6">
        <div className="w-full md:w-64 space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-xl transition-all font-bold ${
                activeTab === tab.id 
                  ? 'bg-blue-600 text-white shadow-lg' 
                  : 'text-slate-600 hover:bg-white hover:shadow-sm'
              }`}
            >
              {tab.icon}
              <span className="text-sm">{tab.label}</span>
            </button>
          ))}
        </div>

        <div className="flex-1 bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="p-6 border-b bg-slate-50/50 flex justify-between items-center">
            <h2 className="text-xl font-bold text-slate-900">
              {tabs.find(t => t.id === activeTab)?.label}
            </h2>
            <button 
              onClick={handleSave}
              className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-bold text-sm shadow-md"
            >
              <Save size={16} />
              <span>পরিবর্তন সেভ করুন</span>
            </button>
          </div>

          <div className="p-6">
            {activeTab === 'business' && (
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">ব্যবসার নাম</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500" 
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">ব্যবসার ধরণ</label>
                  <select className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500">
                    <option>মুদি ও রিটেইল</option>
                    <option>রেস্টুরেন্ট / ক্যাফে</option>
                    <option>ইলেকট্রনিক্স</option>
                    <option>অন্যান্য</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-bold text-slate-700">ব্যবসার ঠিকানা</label>
                  <textarea rows={3} defaultValue="ঢাকা, বাংলাদেশ" className="w-full px-4 py-2 bg-slate-50 border border-slate-200 rounded-lg outline-none focus:ring-2 focus:ring-blue-500 resize-none" />
                </div>
              </div>
            )}

            {activeTab === 'account' && (
              <div className="text-center py-10">
                <div className="w-20 h-20 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center font-bold text-2xl mx-auto mb-4 border-4 border-white shadow-sm">
                  {user.email[0].toUpperCase()}
                </div>
                <h3 className="font-bold text-slate-900">{user.email}</h3>
                <p className="text-sm text-slate-500">অ্যাডমিন ইউজার</p>
              </div>
            )}

            {activeTab === 'notifications' && (
               <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 bg-slate-50 rounded-xl">
                    <div>
                      <h4 className="font-bold text-slate-900 text-sm">স্টক কম থাকলে এলার্ট</h4>
                      <p className="text-[10px] text-slate-500">মালামাল ফুরিয়ে গেলে আমাকে জানান</p>
                    </div>
                    <input type="checkbox" defaultChecked className="w-5 h-5 accent-blue-600" />
                  </div>
               </div>
            )}

            {activeTab === 'security' && (
              <div className="space-y-4">
                <p className="text-sm text-slate-500 italic">পাসওয়ার্ড পরিবর্তনের সুবিধা শীঘ্রই আসছে...</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {isSaved && (
        <div className="fixed bottom-6 right-6 flex items-center space-x-3 bg-green-600 text-white px-6 py-4 rounded-2xl shadow-2xl animate-in slide-in-from-right-10 z-50">
          <CheckCircle2 size={24} />
          <div>
            <p className="font-bold">সফলভাবে সেভ হয়েছে!</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default Settings;

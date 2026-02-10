
import React from 'react';

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: {
    value: number;
    isPositive: boolean;
  };
  colorClass?: string;
}

const StatsCard: React.FC<StatsCardProps> = ({ title, value, icon, trend, colorClass = 'bg-blue-600' }) => {
  return (
    <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500 mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-slate-900">{value}</h3>
          {trend && (
            <p className={`text-xs mt-1 flex items-center ${trend.isPositive ? 'text-green-600' : 'text-red-600'}`}>
              <span className="font-semibold">{trend.isPositive ? '+' : ''}{trend.value}%</span>
              <span className="ml-1 text-slate-400">vs last month</span>
            </p>
          )}
        </div>
        <div className={`${colorClass} p-3 rounded-lg text-white`}>
          {icon}
        </div>
      </div>
    </div>
  );
};

export default StatsCard;

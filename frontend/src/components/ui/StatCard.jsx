import React from 'react';
import GlassCard from './GlassCard';

const StatCard = ({ title, value, icon, trend, trendValue, color = 'primary' }) => {
  const colorMap = {
    primary: 'text-primary bg-primary/10',
    success: 'text-success bg-success/10',
    warning: 'text-warning bg-warning/10',
    danger: 'text-danger bg-danger/10',
    accent: 'text-accent bg-accent/10'
  };

  return (
    <GlassCard hover className="flex flex-col">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-400 text-sm font-medium mb-1">{title}</p>
          <h3 className="text-2xl font-bold text-white">{value}</h3>
        </div>
        <div className={`p-3 rounded-lg ${colorMap[color]}`}>
          {icon}
        </div>
      </div>
      
      {trend && (
        <div className="mt-auto pt-4 flex items-center text-sm border-t border-[rgba(255,255,255,0.05)]">
          <span className={`font-medium ${trend === 'up' ? 'text-success' : 'text-danger'} flex items-center mr-2`}>
            {trend === 'up' ? '↑' : '↓'} {Math.abs(trendValue)}%
          </span>
          <span className="text-gray-500">vs last month</span>
        </div>
      )}
    </GlassCard>
  );
};

export default StatCard;

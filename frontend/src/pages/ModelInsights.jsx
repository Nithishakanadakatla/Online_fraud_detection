import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer, Cell
} from 'recharts';
import { Database, Brain, Target, AlertTriangle } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import GlassCard from '../components/ui/GlassCard';
import StatCard from '../components/ui/StatCard';

const featureImportance = [
  { name: 'amount', value: 0.35, color: '#2563EB' },
  { name: 'oldbalanceOrg', value: 0.28, color: '#06B6D4' },
  { name: 'newbalanceOrig', value: 0.15, color: '#10B981' },
  { name: 'type_TRANSFER', value: 0.10, color: '#F59E0B' },
  { name: 'oldbalanceDest', value: 0.05, color: '#8B5CF6' },
  { name: 'newbalanceDest', value: 0.04, color: '#EC4899' },
  { name: 'type_CASH_OUT', value: 0.02, color: '#EF4444' },
  { name: 'step', value: 0.01, color: '#64748b' },
];

const ModelInsights = () => {
  return (
    <PageTransition>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Model Insights</h1>
        <p className="text-gray-400">Understand the underlying machine learning architecture and dataset.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard 
          title="Algorithm" 
          value="Random Forest" 
          icon={<Brain size={24} />} 
          color="primary"
        />
        <StatCard 
          title="Total Records" 
          value="6.3M" 
          icon={<Database size={24} />} 
          color="accent"
        />
        <StatCard 
          title="Precision" 
          value="0.99" 
          icon={<Target size={24} />} 
          color="success"
        />
        <StatCard 
          title="Recall" 
          value="0.98" 
          icon={<AlertTriangle size={24} />} 
          color="warning"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Feature Importance */}
        <GlassCard>
          <h3 className="text-lg font-semibold text-white mb-6">Feature Importance</h3>
          <div className="h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={featureImportance} layout="vertical" margin={{ top: 5, right: 30, left: 40, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" horizontal={false} />
                <XAxis type="number" stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis dataKey="name" type="category" stroke="#e2e8f0" tick={{ fill: '#e2e8f0' }} axisLine={false} tickLine={false} />
                <RechartsTooltip 
                  contentStyle={{ backgroundColor: '#0F172A', borderColor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: '8px' }}
                  itemStyle={{ color: '#fff' }}
                />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {featureImportance.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        {/* Confusion Matrix & Dataset Info */}
        <div className="space-y-6">
          <GlassCard>
            <h3 className="text-lg font-semibold text-white mb-6">Confusion Matrix</h3>
            <div className="grid grid-cols-3 gap-2 text-center text-sm">
              <div></div>
              <div className="text-gray-400 font-medium pb-2">Predicted Legit</div>
              <div className="text-gray-400 font-medium pb-2">Predicted Fraud</div>
              
              <div className="text-gray-400 font-medium flex items-center justify-end pr-2">Actual Legit</div>
              <div className="bg-success/20 border border-success/30 rounded-lg p-4 flex flex-col justify-center">
                <span className="text-2xl font-bold text-success">1,250,420</span>
                <span className="text-xs text-success/80 mt-1">True Negative</span>
              </div>
              <div className="bg-danger/10 border border-danger/20 rounded-lg p-4 flex flex-col justify-center">
                <span className="text-2xl font-bold text-danger">35</span>
                <span className="text-xs text-danger/80 mt-1">False Positive</span>
              </div>
              
              <div className="text-gray-400 font-medium flex items-center justify-end pr-2">Actual Fraud</div>
              <div className="bg-warning/10 border border-warning/20 rounded-lg p-4 flex flex-col justify-center">
                <span className="text-2xl font-bold text-warning">142</span>
                <span className="text-xs text-warning/80 mt-1">False Negative</span>
              </div>
              <div className="bg-danger/20 border border-danger/30 rounded-lg p-4 flex flex-col justify-center">
                <span className="text-2xl font-bold text-danger">7,200</span>
                <span className="text-xs text-danger/80 mt-1">True Positive</span>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-semibold text-white mb-4">Dataset Specifications</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-gray-400">Total Features</span>
                <span className="text-white font-medium">10</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-gray-400">Target Variable</span>
                <span className="text-white font-medium">isFraud (0 or 1)</span>
              </div>
              <div className="flex justify-between items-center border-b border-white/5 pb-2">
                <span className="text-gray-400">Class Imbalance</span>
                <span className="text-white font-medium">0.13% Fraud</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-gray-400">Last Trained</span>
                <span className="text-white font-medium">24 Hours Ago</span>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </PageTransition>
  );
};

export default ModelInsights;

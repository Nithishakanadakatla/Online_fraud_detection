import React from 'react';
import { 
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip, ResponsiveContainer,
  AreaChart, Area
} from 'recharts';
import { Filter, Download, SlidersHorizontal } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import GlassCard from '../components/ui/GlassCard';

const volumeData = [
  { name: 'Mon', count: 12400 },
  { name: 'Tue', count: 14320 },
  { name: 'Wed', count: 11000 },
  { name: 'Thu', count: 15400 },
  { name: 'Fri', count: 18900 },
  { name: 'Sat', count: 9800 },
  { name: 'Sun', count: 8400 },
];

const riskDistData = [
  { name: '0-10', users: 4000 },
  { name: '11-20', users: 3000 },
  { name: '21-30', users: 2000 },
  { name: '31-40', users: 1500 },
  { name: '41-50', users: 1000 },
  { name: '51-60', users: 800 },
  { name: '61-70', users: 500 },
  { name: '71-80', users: 300 },
  { name: '81-90', users: 200 },
  { name: '91-100', users: 100 },
];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-[#0F172A] border border-[rgba(255,255,255,0.1)] p-3 rounded-lg shadow-xl">
        <p className="text-white font-medium mb-2">{label}</p>
        {payload.map((entry, index) => (
          <p key={index} style={{ color: entry.color }} className="text-sm">
            {entry.name}: {entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const Analytics = () => {
  return (
    <PageTransition>
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6 gap-4">
        <div>
          <h1 className="text-2xl font-bold text-white mb-2">Advanced Analytics</h1>
          <p className="text-gray-400">Deep dive into transaction patterns and model performance.</p>
        </div>
        
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-lg text-white text-sm transition-colors">
            <Filter size={16} /> Filter
          </button>
          <button className="flex items-center gap-2 bg-primary/20 hover:bg-primary/30 border border-primary/30 text-primary px-4 py-2 rounded-lg text-sm transition-colors">
            <Download size={16} /> Export Data
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <GlassCard>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Transaction Volume</h3>
            <div className="p-1.5 rounded bg-white/5 text-gray-400">
              <SlidersHorizontal size={16} />
            </div>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={volumeData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorCount" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#2563EB" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#2563EB" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Area type="monotone" dataKey="count" name="Volume" stroke="#2563EB" strokeWidth={2} fillOpacity={1} fill="url(#colorCount)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>

        <GlassCard>
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-semibold text-white">Risk Score Distribution</h3>
            <select className="bg-white/5 border border-white/10 rounded px-2 py-1 text-sm text-gray-300 focus:outline-none">
              <option>Last 7 Days</option>
              <option>Last 30 Days</option>
            </select>
          </div>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={riskDistData} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b', fontSize: 12 }} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
                <RechartsTooltip content={<CustomTooltip />} />
                <Bar dataKey="users" name="Transactions" fill="#06B6D4" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      <GlassCard>
        <h3 className="text-lg font-semibold text-white mb-6">Historical Predictions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-[rgba(255,255,255,0.05)] bg-white/5">
                <th className="p-4 font-medium rounded-tl-lg">Transaction ID</th>
                <th className="p-4 font-medium">Timestamp</th>
                <th className="p-4 font-medium">Amount</th>
                <th className="p-4 font-medium">Model Confidence</th>
                <th className="p-4 font-medium">Prediction</th>
                <th className="p-4 font-medium rounded-tr-lg">Actual</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'TX-45920', date: '2023-10-24 14:32:11', amount: '$4,500.00', conf: 98.2, pred: 'Fraud', actual: 'Fraud' },
                { id: 'TX-45921', date: '2023-10-24 14:33:05', amount: '$150.00', conf: 99.9, pred: 'Legit', actual: 'Legit' },
                { id: 'TX-45922', date: '2023-10-24 14:35:42', amount: '$8,200.00', conf: 75.4, pred: 'Fraud', actual: 'Legit' },
                { id: 'TX-45923', date: '2023-10-24 14:38:19', amount: '$45.00', conf: 99.8, pred: 'Legit', actual: 'Legit' },
                { id: 'TX-45924', date: '2023-10-24 14:41:55', amount: '$12,450.00', conf: 92.1, pred: 'Fraud', actual: 'Fraud' },
              ].map((tx, idx) => (
                <tr key={idx} className="border-b border-[rgba(255,255,255,0.05)] last:border-0 hover:bg-white/5 transition-colors">
                  <td className="p-4 text-white font-medium">{tx.id}</td>
                  <td className="p-4 text-gray-400">{tx.date}</td>
                  <td className="p-4 text-white">{tx.amount}</td>
                  <td className="p-4 text-gray-300">{tx.conf}%</td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${tx.pred === 'Fraud' ? 'bg-danger/20 text-danger' : 'bg-success/20 text-success'}`}>
                      {tx.pred}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={`px-2 py-1 rounded text-xs font-medium ${tx.actual === 'Fraud' ? 'bg-danger/20 text-danger' : 'bg-success/20 text-success'}`}>
                      {tx.actual}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>
    </PageTransition>
  );
};

export default Analytics;

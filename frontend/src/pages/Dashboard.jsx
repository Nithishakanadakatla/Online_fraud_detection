import React from 'react';
import { 
  Activity, 
  CreditCard, 
  ShieldAlert, 
  Target
} from 'lucide-react';
import { 
  PieChart, 
  Pie, 
  Cell, 
  ResponsiveContainer, 
  LineChart, 
  Line, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip 
} from 'recharts';
import PageTransition from '../components/ui/PageTransition';
import StatCard from '../components/ui/StatCard';
import GlassCard from '../components/ui/GlassCard';

const pieData = [
  { name: 'Legitimate', value: 98.5, color: '#10B981' },
  { name: 'Fraud', value: 1.5, color: '#EF4444' }
];

const lineData = [
  { name: 'Jan', fraud: 40, legitimate: 2400 },
  { name: 'Feb', fraud: 30, legitimate: 1398 },
  { name: 'Mar', fraud: 45, legitimate: 9800 },
  { name: 'Apr', fraud: 50, legitimate: 3908 },
  { name: 'May', fraud: 65, legitimate: 4800 },
  { name: 'Jun', fraud: 55, legitimate: 3800 },
  { name: 'Jul', fraud: 70, legitimate: 4300 },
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

const Dashboard = () => {
  return (
    <PageTransition>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Dashboard Overview</h1>
        <p className="text-gray-400">Monitor transaction risk and system health in real-time.</p>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
        <StatCard 
          title="Total Transactions" 
          value="1.2M" 
          icon={<CreditCard size={24} />} 
          trend="up" 
          trendValue={12.5} 
          color="primary"
        />
        <StatCard 
          title="Fraud Transactions" 
          value="1,842" 
          icon={<ShieldAlert size={24} />} 
          trend="down" 
          trendValue={4.2} 
          color="danger"
        />
        <StatCard 
          title="Model Accuracy" 
          value="99.97%" 
          icon={<Target size={24} />} 
          trend="up" 
          trendValue={0.1} 
          color="success"
        />
        <StatCard 
          title="System Health" 
          value="Online" 
          icon={<Activity size={24} />} 
          color="accent"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Fraud vs Legitimate */}
        <GlassCard className="lg:col-span-1 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-6">Risk Distribution</h3>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={70}
                  outerRadius={90}
                  paddingAngle={5}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip content={<CustomTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="flex justify-center gap-6 mt-4">
            {pieData.map((item, index) => (
              <div key={index} className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                <span className="text-sm text-gray-400">{item.name} ({item.value}%)</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Monthly Trend */}
        <GlassCard className="lg:col-span-2 flex flex-col">
          <h3 className="text-lg font-semibold text-white mb-6">Monthly Fraud Trend</h3>
          <div className="flex-1 min-h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={lineData} margin={{ top: 5, right: 20, bottom: 5, left: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
                <YAxis stroke="#64748b" tick={{ fill: '#64748b' }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="fraud" name="Fraudulent" stroke="#EF4444" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="legitimate" name="Legitimate" stroke="#10B981" strokeWidth={3} dot={false} activeDot={{ r: 6 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </GlassCard>
      </div>

      {/* Recent Activity */}
      <GlassCard>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-white">Recent High-Risk Activity</h3>
          <button className="text-sm text-primary hover:text-white transition-colors">View All</button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-[rgba(255,255,255,0.05)]">
                <th className="pb-3 font-medium">Transaction ID</th>
                <th className="pb-3 font-medium">Date & Time</th>
                <th className="pb-3 font-medium">Amount</th>
                <th className="pb-3 font-medium">Type</th>
                <th className="pb-3 font-medium">Risk Score</th>
                <th className="pb-3 font-medium">Status</th>
              </tr>
            </thead>
            <tbody>
              {[
                { id: 'TX-98231', date: 'Oct 24, 14:32', amount: '$4,500.00', type: 'TRANSFER', score: 92, status: 'Blocked' },
                { id: 'TX-98230', date: 'Oct 24, 14:15', amount: '$12,450.00', type: 'CASH_OUT', score: 88, status: 'Review' },
                { id: 'TX-98227', date: 'Oct 24, 13:45', amount: '$850.00', type: 'PAYMENT', score: 75, status: 'Review' },
                { id: 'TX-98212', date: 'Oct 24, 12:10', amount: '$2,300.00', type: 'TRANSFER', score: 95, status: 'Blocked' },
              ].map((tx, idx) => (
                <tr key={idx} className="border-b border-[rgba(255,255,255,0.05)] last:border-0 hover:bg-white/5 transition-colors">
                  <td className="py-4 text-white font-medium">{tx.id}</td>
                  <td className="py-4 text-gray-400">{tx.date}</td>
                  <td className="py-4 text-white">{tx.amount}</td>
                  <td className="py-4 text-gray-400">{tx.type}</td>
                  <td className="py-4">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-gray-700 rounded-full overflow-hidden">
                        <div className={`h-full rounded-full ${tx.score > 90 ? 'bg-danger' : 'bg-warning'}`} style={{ width: `${tx.score}%` }}></div>
                      </div>
                      <span className={tx.score > 90 ? 'text-danger' : 'text-warning'}>{tx.score}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <span className={`px-2.5 py-1 rounded-full text-xs font-medium ${tx.status === 'Blocked' ? 'bg-danger/10 text-danger' : 'bg-warning/10 text-warning'}`}>
                      {tx.status}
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

export default Dashboard;

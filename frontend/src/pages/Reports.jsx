import React from 'react';
import { FileText, Download, Calendar, ArrowUpRight } from 'lucide-react';
import PageTransition from '../components/ui/PageTransition';
import GlassCard from '../components/ui/GlassCard';

const Reports = () => {
  return (
    <PageTransition>
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-white mb-2">Reports & Exports</h1>
        <p className="text-gray-400">Generate and download comprehensive fraud analysis reports.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <GlassCard hover className="flex flex-col items-center text-center group">
          <div className="w-12 h-12 bg-primary/20 text-primary rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <FileText size={24} />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Monthly Summary</h3>
          <p className="text-sm text-gray-400 mb-6">Complete overview of transaction volume and fraud rates for the current month.</p>
          <button className="mt-auto w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg transition-colors">
            <Download size={16} /> Export PDF
          </button>
        </GlassCard>

        <GlassCard hover className="flex flex-col items-center text-center group border-primary/30 relative">
          <div className="absolute -top-3 bg-gradient-to-r from-primary to-accent text-white text-xs font-bold px-3 py-1 rounded-full">
            Most Popular
          </div>
          <div className="w-12 h-12 bg-accent/20 text-accent rounded-full flex items-center justify-center mb-4 mt-2 group-hover:scale-110 transition-transform">
            <ArrowUpRight size={24} />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Fraud Analysis</h3>
          <p className="text-sm text-gray-400 mb-6">Detailed breakdown of flagged transactions and model confidence scores.</p>
          <button className="mt-auto w-full flex items-center justify-center gap-2 bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white py-2 rounded-lg transition-colors shadow-lg">
            <Download size={16} /> Generate CSV
          </button>
        </GlassCard>

        <GlassCard hover className="flex flex-col items-center text-center group">
          <div className="w-12 h-12 bg-success/20 text-success rounded-full flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
            <Calendar size={24} />
          </div>
          <h3 className="text-lg font-semibold text-white mb-2">Performance Metrics</h3>
          <p className="text-sm text-gray-400 mb-6">Model accuracy, precision, and recall metrics over the selected time period.</p>
          <button className="mt-auto w-full flex items-center justify-center gap-2 bg-white/5 hover:bg-white/10 text-white py-2 rounded-lg transition-colors">
            <Download size={16} /> Export PDF
          </button>
        </GlassCard>
      </div>

      <GlassCard>
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-semibold text-white">Recent Generated Reports</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="text-gray-400 border-b border-[rgba(255,255,255,0.05)] bg-white/5">
                <th className="p-4 font-medium rounded-tl-lg">Report Name</th>
                <th className="p-4 font-medium">Date Generated</th>
                <th className="p-4 font-medium">Type</th>
                <th className="p-4 font-medium">Size</th>
                <th className="p-4 font-medium rounded-tr-lg">Action</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: 'October_Fraud_Summary', date: 'Oct 31, 2023', type: 'PDF', size: '2.4 MB' },
                { name: 'Q3_Model_Performance', date: 'Sep 30, 2023', type: 'PDF', size: '3.1 MB' },
                { name: 'High_Risk_Transactions_Sep', date: 'Sep 30, 2023', type: 'CSV', size: '14.5 MB' },
                { name: 'August_Fraud_Summary', date: 'Aug 31, 2023', type: 'PDF', size: '2.2 MB' },
              ].map((report, idx) => (
                <tr key={idx} className="border-b border-[rgba(255,255,255,0.05)] last:border-0 hover:bg-white/5 transition-colors">
                  <td className="p-4 text-white font-medium flex items-center gap-3">
                    <FileText size={16} className={report.type === 'PDF' ? 'text-danger' : 'text-success'} />
                    {report.name}
                  </td>
                  <td className="p-4 text-gray-400">{report.date}</td>
                  <td className="p-4 text-gray-400">
                    <span className="bg-white/5 px-2 py-1 rounded text-xs">{report.type}</span>
                  </td>
                  <td className="p-4 text-gray-400">{report.size}</td>
                  <td className="p-4">
                    <button className="text-primary hover:text-white transition-colors">
                      Download
                    </button>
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

export default Reports;

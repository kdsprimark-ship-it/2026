
import React from 'react';
import { 
  FileText, 
  TrendingUp, 
  Clock, 
  AlertCircle,
  Package,
  ArrowUpRight,
  ArrowDownRight,
  Receipt
} from 'lucide-react';
import { IndiantEntry, BillInfo } from '../types';
import { formatCurrency } from '../utils';

interface Props {
  indiantEntries: IndiantEntry[];
  bills: BillInfo[];
}

const Dashboard: React.FC<Props> = ({ indiantEntries, bills }) => {
  const now = new Date();
  
  const getStats = (dateFilter?: (d: Date) => boolean) => {
    const filtered = dateFilter 
      ? indiantEntries.filter(e => dateFilter(new Date(e.date)))
      : indiantEntries;
    const billFiltered = dateFilter 
      ? bills.filter(b => dateFilter(new Date(b.date)))
      : bills;

    return {
      totalDoc: filtered.reduce((acc, curr) => acc + curr.doc, 0),
      totalIndiant: filtered.reduce((acc, curr) => acc + curr.totalAmount, 0),
      received: billFiltered.reduce((acc, curr) => acc + curr.paidBill, 0),
      due: billFiltered.reduce((acc, curr) => acc + curr.dueBill, 0),
    };
  };

  const todayStats = getStats(d => d.toDateString() === now.toDateString());
  const monthStats = getStats(d => d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear());
  const lifetimeStats = getStats();

  const sections = [
    { title: "Today's Overview", stats: todayStats, color: 'text-blue-600', bg: 'bg-blue-50' },
    { title: "Current Month Overview", stats: monthStats, color: 'text-emerald-600', bg: 'bg-emerald-50' },
    { title: "Lifetime Overview", stats: lifetimeStats, color: 'text-indigo-600', bg: 'bg-indigo-50' },
  ];

  return (
    <div className="space-y-8">
      {sections.map((section, idx) => (
        <div key={idx} className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-slate-800">{section.title}</h3>
            <span className="text-xs font-medium text-slate-400 uppercase tracking-wider">Updates every minute</span>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* DOC Card */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow group">
              <div className="flex items-start justify-between">
                <div className={`p-3 rounded-2xl ${section.bg} ${section.color}`}>
                  <FileText size={24} />
                </div>
                <div className="flex items-center text-xs font-semibold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
                  <ArrowUpRight size={14} className="mr-1" />
                  +12%
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-slate-500">Total DOC</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{section.stats.totalDoc}</p>
              </div>
            </div>

            {/* INDIANT Card */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="p-3 rounded-2xl bg-orange-50 text-orange-600">
                  <TrendingUp size={24} />
                </div>
                <div className="flex items-center text-xs font-semibold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
                  <ArrowUpRight size={14} className="mr-1" />
                  +8.4%
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-slate-500">Total Indiant</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(section.stats.totalIndiant)}</p>
              </div>
            </div>

            {/* RECEIVE Card */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="p-3 rounded-2xl bg-emerald-50 text-emerald-600">
                  <Package size={24} />
                </div>
                <div className="flex items-center text-xs font-semibold text-emerald-500 bg-emerald-50 px-2 py-1 rounded-lg">
                  <ArrowUpRight size={14} className="mr-1" />
                  +15%
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-slate-500">Total Received</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(section.stats.received)}</p>
              </div>
            </div>

            {/* DUE Card */}
            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between">
                <div className="p-3 rounded-2xl bg-rose-50 text-rose-600">
                  <AlertCircle size={24} />
                </div>
                <div className="flex items-center text-xs font-semibold text-rose-500 bg-rose-50 px-2 py-1 rounded-lg">
                  <ArrowDownRight size={14} className="mr-1" />
                  -2.1%
                </div>
              </div>
              <div className="mt-4">
                <p className="text-sm font-medium text-slate-500">Total Due</p>
                <p className="text-2xl font-bold text-slate-900 mt-1">{formatCurrency(section.stats.due)}</p>
              </div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Dashboard;

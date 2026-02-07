
import React, { useState } from 'react';
import { Plus, DollarSign, List, Calendar } from 'lucide-react';
import { CashEntry } from '../types';
import { formatCurrency } from '../utils';

interface Props {
  entries: CashEntry[];
  setEntries: React.Dispatch<React.SetStateAction<CashEntry[]>>;
}

const AccountInfoView: React.FC<Props> = ({ entries, setEntries }) => {
  const [formData, setFormData] = useState<Partial<CashEntry>>({
    date: new Date().toISOString().split('T')[0],
    purpose: '',
    amount: 0,
    remarks: ''
  });

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.purpose || !formData.amount) return;
    const newEntry: CashEntry = {
      id: Date.now().toString(),
      date: formData.date || '',
      purpose: formData.purpose || '',
      amount: formData.amount || 0,
      remarks: formData.remarks || ''
    };
    setEntries(prev => [newEntry, ...prev]);
    setFormData({ ...formData, purpose: '', amount: 0, remarks: '' });
  };

  const totalCash = entries.reduce((acc, curr) => acc + curr.amount, 0);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
      <div className="lg:col-span-1 space-y-6">
        <div className="bg-gradient-to-br from-blue-600 to-indigo-700 p-8 rounded-[2rem] text-white shadow-xl shadow-blue-100">
          <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Total Cash In</p>
          <h2 className="text-4xl font-black mt-2">{formatCurrency(totalCash)}</h2>
          <div className="mt-6 flex items-center text-xs opacity-75">
            <Calendar size={14} className="mr-1" />
            Updated Today
          </div>
        </div>

        <form onSubmit={addEntry} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4">
          <h3 className="font-bold text-slate-800 mb-2">New Cash Entry</h3>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Date</label>
            <input 
              type="date"
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
              className="w-full px-4 py-2 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Purpose</label>
            <input 
              placeholder="e.g. Sales, Advance"
              value={formData.purpose}
              onChange={e => setFormData({...formData, purpose: e.target.value})}
              className="w-full px-4 py-2 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Amount</label>
            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 font-bold">৳</span>
              <input 
                type="number"
                value={formData.amount}
                onChange={e => setFormData({...formData, amount: Number(e.target.value)})}
                className="w-full pl-8 pr-4 py-2 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-100"
              />
            </div>
          </div>
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Remarks</label>
            <textarea 
              rows={2}
              value={formData.remarks}
              onChange={e => setFormData({...formData, remarks: e.target.value})}
              className="w-full px-4 py-2 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-blue-100 resize-none"
            />
          </div>
          <button 
            type="submit"
            className="w-full py-3 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center"
          >
            <Plus size={18} className="mr-2" />
            Add Entry
          </button>
        </form>
      </div>

      <div className="lg:col-span-3">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 h-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800 flex items-center">
              <List size={20} className="mr-2 text-indigo-500" />
              Cash In Entries
            </h3>
            <button className="text-sm font-semibold text-blue-600 hover:underline">Download Excel</button>
          </div>

          <div className="space-y-3">
            {entries.map(entry => (
              <div key={entry.id} className="group p-4 bg-slate-50 hover:bg-white border border-transparent hover:border-slate-100 rounded-2xl transition-all flex items-center justify-between">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-xl bg-white border border-slate-100 flex items-center justify-center text-blue-600 font-bold">
                    <DollarSign size={20} />
                  </div>
                  <div>
                    <p className="font-bold text-slate-800">{entry.purpose}</p>
                    <p className="text-xs text-slate-500">{entry.date} • {entry.remarks || 'No remarks'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-slate-900">{formatCurrency(entry.amount)}</p>
                  <p className="text-[10px] uppercase font-bold text-emerald-500 bg-emerald-50 px-2 py-0.5 rounded-md inline-block">Credit</p>
                </div>
              </div>
            ))}
            {entries.length === 0 && (
              <div className="py-32 text-center opacity-40 italic">
                No accounting records found.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountInfoView;

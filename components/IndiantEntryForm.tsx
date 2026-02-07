
import React, { useState, useEffect } from 'react';
import { Save, RefreshCw, Trash2, Search } from 'lucide-react';
import { IndiantEntry, BusinessSettings } from '../types';
import { calculateIndiantRate, formatCurrency } from '../utils';

interface Props {
  entries: IndiantEntry[];
  setEntries: React.Dispatch<React.SetStateAction<IndiantEntry[]>>;
  businessSettings: BusinessSettings;
}

const IndiantEntryForm: React.FC<Props> = ({ entries, setEntries, businessSettings }) => {
  const [formData, setFormData] = useState<Partial<IndiantEntry>>({
    date: new Date().toISOString().split('T')[0],
    invoiceNo: '',
    shipperName: businessSettings.shippers[0],
    buyerName: businessSettings.buyers[0],
    depotName: businessSettings.depots[0],
    doc: 0,
    ctn: 0,
    ton: 0,
    truckUnload: 0,
    con: '',
    others: 0,
  });

  const [total, setTotal] = useState(0);

  useEffect(() => {
    const calculated = calculateIndiantRate(
      formData.buyerName || '',
      formData.shipperName || '',
      formData.doc || 0,
      formData.ctn || 0,
      formData.ton || 0,
      formData.truckUnload || 0,
      formData.others || 0
    );
    setTotal(calculated);
  }, [formData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: IndiantEntry = {
      ...formData as IndiantEntry,
      id: Date.now().toString(),
      totalAmount: total
    };
    setEntries(prev => [newEntry, ...prev]);
    alert('Entry Saved Successfully!');
  };

  const deleteEntry = (id: string) => {
    if (confirm('Are you sure you want to delete this entry?')) {
      setEntries(prev => prev.filter(e => e.id !== id));
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Entry Form */}
      <div className="lg:col-span-1">
        <form onSubmit={handleSubmit} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 space-y-4">
          <h3 className="text-lg font-bold text-slate-800 mb-4 flex items-center">
            <RefreshCw size={20} className="mr-2 text-blue-500" />
            New Indiant Entry
          </h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Date</label>
              <input 
                type="date" 
                value={formData.date}
                onChange={e => setFormData({...formData, date: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Invoice No</label>
              <input 
                placeholder="INV-XXXX"
                value={formData.invoiceNo}
                onChange={e => setFormData({...formData, invoiceNo: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl focus:ring-2 focus:ring-blue-100 outline-none"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Shipper Name</label>
              <select 
                value={formData.shipperName}
                onChange={e => setFormData({...formData, shipperName: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none"
              >
                {businessSettings.shippers.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Buyer Name</label>
              <select 
                value={formData.buyerName}
                onChange={e => setFormData({...formData, buyerName: e.target.value})}
                className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none"
              >
                {businessSettings.buyers.map(b => <option key={b} value={b}>{b}</option>)}
              </select>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">DOC</label>
                <input 
                  type="number"
                  value={formData.doc}
                  onChange={e => setFormData({...formData, doc: Number(e.target.value)})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">CTN</label>
                <input 
                  type="number"
                  value={formData.ctn}
                  onChange={e => setFormData({...formData, ctn: Number(e.target.value)})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">TON</label>
                <input 
                  type="number"
                  value={formData.ton}
                  onChange={e => setFormData({...formData, ton: Number(e.target.value)})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Unload</label>
                <input 
                  type="number"
                  value={formData.truckUnload}
                  onChange={e => setFormData({...formData, truckUnload: Number(e.target.value)})}
                  className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none"
                />
              </div>
            </div>

            <div className="pt-4 border-t border-slate-100">
              <div className="flex items-center justify-between text-slate-500 mb-2">
                <span className="text-sm font-medium">Estimated Total</span>
                <span className="text-lg font-bold text-slate-900">{formatCurrency(total)}</span>
              </div>
              <button 
                type="submit"
                className="w-full py-4 bg-blue-600 text-white rounded-2xl font-bold shadow-lg shadow-blue-200 hover:bg-blue-700 active:scale-95 transition-all flex items-center justify-center"
              >
                <Save size={20} className="mr-2" />
                Save Entry
              </button>
            </div>
          </div>
        </form>
      </div>

      {/* List View */}
      <div className="lg:col-span-2 space-y-4">
        <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 h-full">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-800">Recent Entries</h3>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                placeholder="Search Invoice..." 
                className="pl-10 pr-4 py-2 bg-slate-50 border border-slate-100 rounded-xl text-sm outline-none"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-50 text-slate-400 text-xs font-semibold uppercase">
                  <th className="pb-3 px-2">Date</th>
                  <th className="pb-3 px-2">Invoice</th>
                  <th className="pb-3 px-2">Shipper/Buyer</th>
                  <th className="pb-3 px-2">Docs</th>
                  <th className="pb-3 px-2">Total</th>
                  <th className="pb-3 px-2">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {entries.map(e => (
                  <tr key={e.id} className="hover:bg-slate-50 transition-colors group">
                    <td className="py-4 px-2 text-sm text-slate-600">{e.date}</td>
                    <td className="py-4 px-2 font-medium text-slate-900">{e.invoiceNo}</td>
                    <td className="py-4 px-2">
                      <p className="text-sm text-slate-700">{e.shipperName}</p>
                      <p className="text-xs text-slate-400">{e.buyerName}</p>
                    </td>
                    <td className="py-4 px-2 text-sm text-slate-600">{e.doc}</td>
                    <td className="py-4 px-2 font-bold text-emerald-600">{formatCurrency(e.totalAmount)}</td>
                    <td className="py-4 px-2">
                      <button 
                        onClick={() => deleteEntry(e.id)}
                        className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {entries.length === 0 && (
              <div className="py-20 text-center">
                <p className="text-slate-400 italic">No entries found. Start by adding one!</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default IndiantEntryForm;

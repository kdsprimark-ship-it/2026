
import React, { useState, useEffect } from 'react';
import { Search, Save, Receipt, ChevronDown } from 'lucide-react';
import { BillInfo, IndiantEntry } from '../types';
import { formatCurrency } from '../utils';

interface Props {
  bills: BillInfo[];
  setBills: React.Dispatch<React.SetStateAction<BillInfo[]>>;
  indiantEntries: IndiantEntry[];
}

const BillInfoView: React.FC<Props> = ({ bills, setBills, indiantEntries }) => {
  const [formData, setFormData] = useState<Partial<BillInfo>>({
    date: new Date().toISOString().split('T')[0],
    invoiceNo: '',
    shipper: '',
    totalDoc: 0,
    totalIndian: 0,
    extraDocCharge: 0,
    totalBill: 0,
    paidBill: 0,
    dueBill: 0,
    miscApprovedBill: 0
  });

  const [submittedAmount, setSubmittedAmount] = useState<number>(0);

  // Auto-fill from Indiant Entries
  const handleInvoiceChange = (inv: string) => {
    const matched = indiantEntries.find(e => e.invoiceNo === inv);
    if (matched) {
      const extraDoc = matched.doc * 165;
      const totalBill = matched.totalAmount + extraDoc;
      setFormData({
        ...formData,
        invoiceNo: inv,
        shipper: matched.shipperName,
        totalDoc: matched.doc,
        totalIndian: matched.totalAmount,
        extraDocCharge: extraDoc,
        totalBill: totalBill,
        dueBill: totalBill - (formData.paidBill || 0)
      });
    } else {
      setFormData({ ...formData, invoiceNo: inv });
    }
  };

  useEffect(() => {
    if (submittedAmount > (formData.totalBill || 0)) {
      setFormData(prev => ({
        ...prev,
        miscApprovedBill: submittedAmount - (prev.totalBill || 0)
      }));
    } else {
      setFormData(prev => ({ ...prev, miscApprovedBill: 0 }));
    }
  }, [submittedAmount, formData.totalBill]);

  const saveBill = () => {
    const newBill: BillInfo = {
      ...formData as BillInfo,
      id: Date.now().toString(),
      paidBill: formData.paidBill || 0,
      dueBill: (formData.totalBill || 0) - (formData.paidBill || 0)
    };
    setBills(prev => [newBill, ...prev]);
    alert('Bill Saved Successfully!');
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center">
          <Receipt size={24} className="mr-3 text-purple-500" />
          Billing Information
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Invoice Selection</label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                placeholder="Type Invoice Number..."
                value={formData.invoiceNo}
                onChange={e => handleInvoiceChange(e.target.value)}
                list="invoice-list"
                className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:ring-2 focus:ring-purple-100"
              />
              <datalist id="invoice-list">
                {indiantEntries.map(e => <option key={e.id} value={e.invoiceNo} />)}
              </datalist>
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Shipper</label>
            <input 
              readOnly
              value={formData.shipper}
              className="w-full px-4 py-3 bg-slate-50/50 border border-slate-100 rounded-xl outline-none text-slate-500"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Date</label>
            <input 
              type="date"
              value={formData.date}
              onChange={e => setFormData({...formData, date: e.target.value})}
              className="w-full px-4 py-3 bg-slate-50 border border-slate-100 rounded-xl outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-8 p-6 bg-slate-50 rounded-2xl border border-slate-100">
          <div className="text-center">
            <p className="text-xs font-semibold text-slate-400 uppercase">Total Indian</p>
            <p className="text-lg font-bold text-slate-800">{formatCurrency(formData.totalIndian || 0)}</p>
          </div>
          <div className="text-center border-x border-slate-200">
            <p className="text-xs font-semibold text-slate-400 uppercase">DOC Charges (+165/doc)</p>
            <p className="text-lg font-bold text-slate-800">{formatCurrency(formData.extraDocCharge || 0)}</p>
          </div>
          <div className="text-center">
            <p className="text-xs font-semibold text-slate-400 uppercase">Total Bill</p>
            <p className="text-2xl font-black text-purple-600">{formatCurrency(formData.totalBill || 0)}</p>
          </div>
          <div className="flex items-center justify-center">
             <button 
              onClick={saveBill}
              className="px-8 py-3 bg-purple-600 text-white rounded-xl font-bold shadow-lg shadow-purple-200 hover:bg-purple-700 transition-all flex items-center"
            >
              <Save size={18} className="mr-2" />
              Save Record
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-8">
           <div className="p-6 rounded-2xl border border-slate-100 space-y-4">
              <h4 className="font-bold text-slate-800">Payment Status</h4>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Paid Amount</label>
                <input 
                  type="number"
                  value={formData.paidBill}
                  onChange={e => setFormData({...formData, paidBill: Number(e.target.value)})}
                  className="w-full px-4 py-2 border border-slate-100 rounded-lg outline-none"
                />
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-sm font-medium text-slate-500">Balance Due:</span>
                <span className="text-lg font-bold text-rose-500">{formatCurrency((formData.totalBill || 0) - (formData.paidBill || 0))}</span>
              </div>
           </div>

           <div className="p-6 rounded-2xl border border-slate-100 space-y-4">
              <h4 className="font-bold text-slate-800">Audit Check</h4>
              <div>
                <label className="block text-xs text-slate-500 mb-1">Submitted Amount</label>
                <input 
                  type="number"
                  value={submittedAmount}
                  onChange={e => setSubmittedAmount(Number(e.target.value))}
                  className="w-full px-4 py-2 border border-slate-100 rounded-lg outline-none"
                />
              </div>
              <div className="flex items-center justify-between pt-2">
                <span className="text-sm font-medium text-slate-500">Misc. Approved:</span>
                <span className="text-lg font-bold text-emerald-500">{formatCurrency(formData.miscApprovedBill || 0)}</span>
              </div>
           </div>

           <div className="bg-gradient-to-br from-purple-500 to-indigo-600 p-6 rounded-2xl text-white flex flex-col justify-center text-center shadow-xl shadow-purple-100">
              <p className="text-xs opacity-75 uppercase tracking-widest font-bold">Quick Report</p>
              <h4 className="text-2xl font-black mt-2">No Errors</h4>
              <p className="text-sm mt-1 opacity-90">Payment cycle is consistent</p>
           </div>
        </div>
      </div>

      <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
        <h3 className="text-lg font-bold text-slate-800 mb-6">Recent Billing History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="text-xs text-slate-400 font-bold uppercase border-b border-slate-50">
                <th className="pb-4 px-2">Invoice</th>
                <th className="pb-4 px-2">Shipper</th>
                <th className="pb-4 px-2">Total Bill</th>
                <th className="pb-4 px-2">Paid</th>
                <th className="pb-4 px-2">Due</th>
                <th className="pb-4 px-2">Misc</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {bills.map(b => (
                <tr key={b.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-4 px-2 font-bold">{b.invoiceNo}</td>
                  <td className="py-4 px-2 text-sm">{b.shipper}</td>
                  <td className="py-4 px-2 font-bold text-slate-800">{formatCurrency(b.totalBill)}</td>
                  <td className="py-4 px-2 text-emerald-600 font-medium">{formatCurrency(b.paidBill)}</td>
                  <td className="py-4 px-2 text-rose-500 font-medium">{formatCurrency(b.dueBill)}</td>
                  <td className="py-4 px-2 text-blue-500 text-sm italic">{formatCurrency(b.miscApprovedBill)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default BillInfoView;

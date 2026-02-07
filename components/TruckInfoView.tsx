
import React, { useState } from 'react';
import { Truck, Search, Download, Printer, Plus, Clock, MapPin, Phone } from 'lucide-react';
import { TruckInfo, BusinessSettings } from '../types';

interface Props {
  entries: TruckInfo[];
  setEntries: React.Dispatch<React.SetStateAction<TruckInfo[]>>;
  businessSettings: BusinessSettings;
}

const TruckInfoView: React.FC<Props> = ({ entries, setEntries, businessSettings }) => {
  const [formData, setFormData] = useState<Partial<TruckInfo>>({
    date: new Date().toISOString().split('T')[0],
    truckNumber: '',
    driverMobile: '',
    depot: businessSettings.depots[0],
    inTime: '',
    outTime: ''
  });

  const addEntry = (e: React.FormEvent) => {
    e.preventDefault();
    const newEntry: TruckInfo = {
      ...formData as TruckInfo,
      id: Date.now().toString()
    };
    setEntries(prev => [newEntry, ...prev]);
    setFormData({ ...formData, truckNumber: '', driverMobile: '', inTime: '', outTime: '' });
  };

  return (
    <div className="space-y-8">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
           <div className="flex items-center space-x-3">
             <div className="p-3 rounded-2xl bg-slate-900 text-white">
               <Truck size={24} />
             </div>
             <h3 className="text-2xl font-bold text-slate-800">Truck Information</h3>
           </div>
           
           <div className="flex items-center space-x-3">
             <button className="flex items-center px-4 py-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 font-bold transition-all border border-slate-100">
               <Download size={18} className="mr-2" /> Download
             </button>
             <button onClick={() => window.print()} className="flex items-center px-4 py-2 bg-slate-50 text-slate-600 rounded-xl hover:bg-slate-100 font-bold transition-all border border-slate-100">
               <Printer size={18} className="mr-2" /> Print List
             </button>
           </div>
        </div>

        <form onSubmit={addEntry} className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4 items-end bg-slate-50/50 p-6 rounded-3xl border border-slate-50">
           <div>
             <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Date</label>
             <input type="date" value={formData.date} onChange={e => setFormData({...formData, date: e.target.value})} className="w-full px-3 py-2 bg-white rounded-xl outline-none border border-slate-100 focus:ring-2 focus:ring-slate-100" />
           </div>
           <div>
             <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Truck No</label>
             <input placeholder="D-METRO-11..." value={formData.truckNumber} onChange={e => setFormData({...formData, truckNumber: e.target.value})} className="w-full px-3 py-2 bg-white rounded-xl outline-none border border-slate-100" />
           </div>
           <div>
             <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Driver Mobile</label>
             <input placeholder="01XXX-XXXXXX" value={formData.driverMobile} onChange={e => setFormData({...formData, driverMobile: e.target.value})} className="w-full px-3 py-2 bg-white rounded-xl outline-none border border-slate-100" />
           </div>
           <div>
             <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Depot</label>
             <select value={formData.depot} onChange={e => setFormData({...formData, depot: e.target.value})} className="w-full px-3 py-2 bg-white rounded-xl outline-none border border-slate-100">
               {businessSettings.depots.map(d => <option key={d} value={d}>{d}</option>)}
             </select>
           </div>
           <div className="grid grid-cols-2 gap-2">
             <div>
               <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">In</label>
               <input type="time" value={formData.inTime} onChange={e => setFormData({...formData, inTime: e.target.value})} className="w-full px-2 py-2 bg-white rounded-xl outline-none border border-slate-100" />
             </div>
             <div>
               <label className="block text-[10px] font-black text-slate-400 uppercase mb-2">Out</label>
               <input type="time" value={formData.outTime} onChange={e => setFormData({...formData, outTime: e.target.value})} className="w-full px-2 py-2 bg-white rounded-xl outline-none border border-slate-100" />
             </div>
           </div>
           <button type="submit" className="w-full py-2 bg-slate-900 text-white rounded-xl font-bold hover:bg-black transition-all flex items-center justify-center">
             <Plus size={18} className="mr-1" /> Entry
           </button>
        </form>

        <div className="mt-8 overflow-hidden rounded-2xl border border-slate-50">
          <table className="w-full text-left">
            <thead className="bg-slate-50">
              <tr className="text-[10px] text-slate-400 font-black uppercase">
                <th className="py-4 px-6">Log Date</th>
                <th className="py-4 px-6">Truck & Contact</th>
                <th className="py-4 px-6">Location</th>
                <th className="py-4 px-6">Entry/Exit</th>
                <th className="py-4 px-6">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {entries.map(entry => (
                <tr key={entry.id} className="hover:bg-slate-50 transition-colors">
                  <td className="py-5 px-6 font-medium text-slate-500 text-sm">{entry.date}</td>
                  <td className="py-5 px-6">
                    <div className="flex flex-col">
                      <span className="font-bold text-slate-800 flex items-center">
                        <Truck size={14} className="mr-2 text-slate-400" /> {entry.truckNumber}
                      </span>
                      <span className="text-xs text-slate-400 flex items-center mt-1">
                        <Phone size={12} className="mr-2" /> {entry.driverMobile}
                      </span>
                    </div>
                  </td>
                  <td className="py-5 px-6">
                    <span className="text-sm font-semibold flex items-center">
                      <MapPin size={14} className="mr-2 text-rose-500" /> {entry.depot}
                    </span>
                  </td>
                  <td className="py-5 px-6">
                    <div className="flex items-center space-x-4 text-xs font-bold">
                       <div className="flex items-center text-emerald-600 bg-emerald-50 px-2 py-1 rounded-md">
                         <Clock size={12} className="mr-1" /> {entry.inTime || '--:--'}
                       </div>
                       <div className="flex items-center text-slate-500 bg-slate-100 px-2 py-1 rounded-md">
                         <Clock size={12} className="mr-1" /> {entry.outTime || '--:--'}
                       </div>
                    </div>
                  </td>
                  <td className="py-5 px-6">
                    <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-full ${entry.outTime ? 'bg-slate-100 text-slate-400' : 'bg-emerald-100 text-emerald-600 animate-pulse'}`}>
                      {entry.outTime ? 'Completed' : 'On Site'}
                    </span>
                  </td>
                </tr>
              ))}
              {entries.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-20 text-center italic text-slate-400">No transport logs found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default TruckInfoView;

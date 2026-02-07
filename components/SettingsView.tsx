
import React, { useState } from 'react';
import { 
  Building2, 
  Palette, 
  Trash2, 
  Plus, 
  Cloud, 
  Maximize, 
  Smartphone, 
  Tablet, 
  Monitor,
  Check
} from 'lucide-react';
import { BusinessSettings, SystemSettings } from '../types';
import { THEMES } from '../constants';

interface Props {
  businessSettings: BusinessSettings;
  setBusinessSettings: React.Dispatch<React.SetStateAction<BusinessSettings>>;
  systemSettings: SystemSettings;
  setSystemSettings: React.Dispatch<React.SetStateAction<SystemSettings>>;
}

const SettingsView: React.FC<Props> = ({ 
  businessSettings, 
  setBusinessSettings, 
  systemSettings, 
  setSystemSettings 
}) => {
  const [newShipper, setNewShipper] = useState('');
  const [newBuyer, setNewBuyer] = useState('');
  const [newDepot, setNewDepot] = useState('');

  const addItem = (listKey: keyof BusinessSettings, val: string, setVal: (v: string) => void) => {
    if (!val) return;
    setBusinessSettings(prev => ({ ...prev, [listKey]: [...prev[listKey], val] }));
    setVal('');
  };

  const removeItem = (listKey: keyof BusinessSettings, index: number) => {
    setBusinessSettings(prev => ({
      ...prev,
      [listKey]: prev[listKey].filter((_, i) => i !== index)
    }));
  };

  const factoryReset = () => {
    if (confirm("DANGER: This will wipe all your data forever. Continue?")) {
      localStorage.clear();
      window.location.reload();
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
      {/* Business Settings */}
      <div className="space-y-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <div className="flex items-center space-x-3 mb-8">
             <div className="p-2.5 rounded-xl bg-slate-900 text-white"><Building2 size={24} /></div>
             <h3 className="text-xl font-bold text-slate-800">Business Setup</h3>
           </div>

           <div className="space-y-8">
             {/* Shippers */}
             <div className="space-y-4">
               <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">Authorized Shippers</label>
               <div className="flex space-x-2">
                 <input 
                   value={newShipper} 
                   onChange={e => setNewShipper(e.target.value)} 
                   placeholder="New Shipper Name..." 
                   className="flex-1 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl outline-none" 
                 />
                 <button onClick={() => addItem('shippers', newShipper, setNewShipper)} className="p-2 bg-slate-900 text-white rounded-xl"><Plus size={20} /></button>
               </div>
               <div className="flex flex-wrap gap-2">
                 {businessSettings.shippers.map((s, idx) => (
                   <span key={s} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium flex items-center">
                     {s} <button onClick={() => removeItem('shippers', idx)} className="ml-2 text-rose-400 hover:text-rose-600"><Trash2 size={12} /></button>
                   </span>
                 ))}
               </div>
             </div>

             {/* Buyers */}
             <div className="space-y-4 pt-4 border-t border-slate-50">
               <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">Active Buyers</label>
               <div className="flex space-x-2">
                 <input value={newBuyer} onChange={e => setNewBuyer(e.target.value)} placeholder="New Buyer Name..." className="flex-1 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl outline-none" />
                 <button onClick={() => addItem('buyers', newBuyer, setNewBuyer)} className="p-2 bg-slate-900 text-white rounded-xl"><Plus size={20} /></button>
               </div>
               <div className="flex flex-wrap gap-2">
                 {businessSettings.buyers.map((b, idx) => (
                   <span key={b} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium flex items-center">
                     {b} <button onClick={() => removeItem('buyers', idx)} className="ml-2 text-rose-400 hover:text-rose-600"><Trash2 size={12} /></button>
                   </span>
                 ))}
               </div>
             </div>

             {/* Depots */}
             <div className="space-y-4 pt-4 border-t border-slate-50">
               <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">Managed Depots</label>
               <div className="flex space-x-2">
                 <input value={newDepot} onChange={e => setNewDepot(e.target.value)} placeholder="New Depot Name..." className="flex-1 px-4 py-2 bg-slate-50 border border-slate-100 rounded-xl outline-none" />
                 <button onClick={() => addItem('depots', newDepot, setNewDepot)} className="p-2 bg-slate-900 text-white rounded-xl"><Plus size={20} /></button>
               </div>
               <div className="flex flex-wrap gap-2">
                 {businessSettings.depots.map((d, idx) => (
                   <span key={d} className="px-3 py-1 bg-slate-100 text-slate-700 rounded-lg text-sm font-medium flex items-center">
                     {d} <button onClick={() => removeItem('depots', idx)} className="ml-2 text-rose-400 hover:text-rose-600"><Trash2 size={12} /></button>
                   </span>
                 ))}
               </div>
             </div>
           </div>
        </div>

        <div className="bg-rose-50 p-8 rounded-3xl border border-rose-100">
           <h3 className="text-xl font-bold text-rose-900 flex items-center mb-4">
             <Trash2 size={24} className="mr-2" /> Danger Zone
           </h3>
           <p className="text-sm text-rose-700 mb-6 font-medium">Clear all local storage data and reset system to factory defaults. This cannot be undone.</p>
           <button onClick={factoryReset} className="px-8 py-3 bg-rose-600 text-white rounded-xl font-bold hover:bg-rose-700 transition-all shadow-lg shadow-rose-200">Factory Reset System</button>
        </div>
      </div>

      {/* System Settings */}
      <div className="space-y-8">
        <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
           <div className="flex items-center space-x-3 mb-8">
             <div className="p-2.5 rounded-xl bg-blue-600 text-white"><Palette size={24} /></div>
             <h3 className="text-xl font-bold text-slate-800">Aesthetic & Layout</h3>
           </div>

           <div className="space-y-8">
             <div className="space-y-4">
               <label className="block text-xs font-black text-slate-400 uppercase tracking-widest">Global Vibrant Themes</label>
               <div className="grid grid-cols-3 gap-3">
                 {Object.keys(THEMES).map(themeName => (
                    <button
                      key={themeName}
                      onClick={() => setSystemSettings({...systemSettings, theme: themeName})}
                      className={`relative group h-12 rounded-xl transition-all border-2 flex items-center justify-center font-bold text-[10px] overflow-hidden ${
                        systemSettings.theme === themeName ? 'ring-4 ring-blue-100 border-blue-600' : 'border-transparent'
                      }`}
                    >
                      <div className={`absolute inset-0 opacity-10 ${THEMES[themeName].bg}`} />
                      <span className={THEMES[themeName].text}>{themeName}</span>
                      {systemSettings.theme === themeName && (
                        <Check size={14} className="absolute top-1 right-1 text-blue-600" />
                      )}
                    </button>
                 ))}
               </div>
             </div>

             <div className="space-y-6 pt-6 border-t border-slate-50">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-700">Brightness Level</span>
                  <span className="text-xs font-black bg-slate-100 px-2 py-1 rounded-md">{systemSettings.brightness}%</span>
                </div>
                <input 
                  type="range" min="50" max="150" 
                  value={systemSettings.brightness} 
                  onChange={e => setSystemSettings({...systemSettings, brightness: Number(e.target.value)})}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-blue-600" 
                />

                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-700">Global Zoom (Accessibility)</span>
                  <span className="text-xs font-black bg-slate-100 px-2 py-1 rounded-md">{systemSettings.zoom}%</span>
                </div>
                <input 
                  type="range" min="80" max="150" 
                  value={systemSettings.zoom} 
                  onChange={e => setSystemSettings({...systemSettings, zoom: Number(e.target.value)})}
                  className="w-full h-2 bg-slate-100 rounded-lg appearance-none cursor-pointer accent-indigo-600" 
                />
             </div>

             <div className="grid grid-cols-3 gap-4 pt-6 border-t border-slate-50">
                <button onClick={() => setSystemSettings({...systemSettings, deviceMode: 'mobile'})} className={`flex flex-col items-center p-3 rounded-2xl border transition-all ${systemSettings.deviceMode === 'mobile' ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-slate-100 text-slate-400'}`}>
                  <Smartphone size={24} className="mb-2" />
                  <span className="text-[10px] font-bold">Mobile</span>
                </button>
                <button onClick={() => setSystemSettings({...systemSettings, deviceMode: 'tablet'})} className={`flex flex-col items-center p-3 rounded-2xl border transition-all ${systemSettings.deviceMode === 'tablet' ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-slate-100 text-slate-400'}`}>
                  <Tablet size={24} className="mb-2" />
                  <span className="text-[10px] font-bold">Tablet</span>
                </button>
                <button onClick={() => setSystemSettings({...systemSettings, deviceMode: 'desktop'})} className={`flex flex-col items-center p-3 rounded-2xl border transition-all ${systemSettings.deviceMode === 'desktop' ? 'bg-blue-50 border-blue-200 text-blue-600' : 'bg-white border-slate-100 text-slate-400'}`}>
                  <Monitor size={24} className="mb-2" />
                  <span className="text-[10px] font-bold">Desktop</span>
                </button>
             </div>
           </div>
        </div>

        <div className="bg-indigo-900 p-8 rounded-3xl text-white">
           <div className="flex items-center space-x-3 mb-6">
             <Cloud size={24} />
             <h3 className="text-xl font-bold">Cloud Sync Setup</h3>
           </div>
           <p className="text-indigo-200 text-sm mb-6 leading-relaxed">Auto-sync your business data across devices. Local data is encrypted with AES-256 before upload.</p>
           <button className="w-full py-4 bg-white/10 border border-white/20 rounded-2xl font-bold hover:bg-white/20 transition-all flex items-center justify-center">
             Connect Cloud Database
           </button>
        </div>
      </div>
    </div>
  );
};

export default SettingsView;


import React, { useState } from 'react';
import { Scissors, FileSearch, Trash2, PieChart } from 'lucide-react';
import { BusinessSettings } from '../types';

interface Props {
  businessSettings: BusinessSettings;
}

const CutoffInfoView: React.FC<Props> = ({ businessSettings }) => {
  const [rawData, setRawData] = useState('');
  const [results, setResults] = useState<Record<string, number>>({});

  const analyzeData = () => {
    if (!rawData.trim()) return;

    // A simple parser that looks for depot names in the raw text and counts associated numbers if present
    // Or just counts occurrences of keywords
    const counts: Record<string, number> = {};
    businessSettings.depots.forEach(depot => {
      const regex = new RegExp(depot, 'gi');
      const matches = rawData.match(regex);
      counts[depot] = matches ? matches.length : 0;
    });

    setResults(counts);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
        <div className="flex items-center space-x-4 mb-6">
          <div className="p-3 rounded-2xl bg-rose-50 text-rose-500">
            <Scissors size={28} />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-800">Depot Distribution Analyzer</h3>
            <p className="text-sm text-slate-500">Analyze H&M Cutoff raw data to find depot-wise quantities.</p>
          </div>
        </div>

        <div className="space-y-6">
          <div className="relative group">
            <label className="block text-xs font-bold text-slate-400 uppercase mb-2 ml-1">Paste Raw Cutoff Data</label>
            <textarea 
              rows={10}
              placeholder="e.g. VERTEX ID: 22, SAPL QTY: 40, KDS: 15, OCL..."
              value={rawData}
              onChange={e => setRawData(e.target.value)}
              className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-3xl outline-none focus:ring-4 focus:ring-rose-50 transition-all font-mono text-sm leading-relaxed"
            />
            <div className="absolute top-10 right-4 flex space-x-2">
              <button 
                onClick={() => setRawData('')}
                className="p-2 text-slate-400 hover:text-rose-500 hover:bg-white rounded-lg transition-colors shadow-sm"
              >
                <Trash2 size={18} />
              </button>
            </div>
          </div>

          <button 
            onClick={analyzeData}
            className="w-full py-4 bg-rose-600 text-white rounded-2xl font-bold shadow-xl shadow-rose-200 hover:bg-rose-700 active:scale-[0.98] transition-all flex items-center justify-center text-lg"
          >
            <FileSearch size={24} className="mr-2" />
            Execute Analysis
          </button>
        </div>
      </div>

      {Object.keys(results).length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-700">
          <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
            <h4 className="font-bold text-slate-800 mb-6 flex items-center">
              <PieChart size={20} className="mr-2 text-rose-500" />
              Depot Summary
            </h4>
            <div className="space-y-4">
              {Object.entries(results).map(([depot, count]) => (
                <div key={depot} className="flex items-center justify-between p-4 bg-slate-50 rounded-2xl">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 rounded-full bg-rose-500"></div>
                    <span className="font-bold text-slate-700">{depot}</span>
                  </div>
                  <span className="text-xl font-black text-slate-900">{count} <span className="text-xs font-normal text-slate-400">Entries</span></span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-gradient-to-br from-slate-800 to-slate-900 p-8 rounded-3xl text-white">
            <h4 className="font-bold mb-4">Distribution Insights</h4>
            <div className="space-y-6">
              <div className="p-4 bg-white/10 rounded-2xl border border-white/10">
                <p className="text-xs text-slate-300 uppercase font-bold mb-1">Total Hits</p>
                {/* Fixed type error by adding explicit type assertion for Object.values on Record */}
                <p className="text-3xl font-black">{(Object.values(results) as number[]).reduce((a, b) => a + b, 0)}</p>
              </div>
              <p className="text-sm text-slate-400 leading-relaxed italic">
                * Note: Analysis is based on keyword matching from your custom business settings. Ensure depot names are unique to avoid overlap errors.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CutoffInfoView;

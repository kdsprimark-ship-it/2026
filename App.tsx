
import React, { useState, useEffect, useCallback } from 'react';
import { 
  Menu, 
  X, 
  Printer, 
  LogOut,
  Bell,
  Search,
  User as UserIcon,
  ChevronRight,
  Clock
} from 'lucide-react';
import { 
  AppView, 
  IndiantEntry, 
  BillInfo as BillType, 
  CashEntry, 
  TruckInfo as TruckType, 
  User, 
  BusinessSettings, 
  SystemSettings 
} from './types';
import { MENU_ITEMS, INITIAL_BUSINESS_SETTINGS, INITIAL_SYSTEM_SETTINGS, THEMES } from './constants';
import { storage } from './utils';

// Component Imports
import Dashboard from './components/Dashboard';
import IndiantEntryForm from './components/IndiantEntryForm';
import BillInfoView from './components/BillInfoView';
import AccountInfoView from './components/AccountInfoView';
import CutoffInfoView from './components/CutoffInfoView';
import TruckInfoView from './components/TruckInfoView';
import UserManagementView from './components/UserManagementView';
import SettingsView from './components/SettingsView';

const App: React.FC = () => {
  // State
  const [currentView, setCurrentView] = useState<AppView>('DASHBOARD');
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [currentTime, setCurrentTime] = useState(new Date());

  // Data persistence state
  const [indiantEntries, setIndiantEntries] = useState<IndiantEntry[]>(() => storage.get('indiant_entries', []));
  const [bills, setBills] = useState<BillType[]>(() => storage.get('bills', []));
  const [cashEntries, setCashEntries] = useState<CashEntry[]>(() => storage.get('cash_entries', []));
  const [truckEntries, setTruckEntries] = useState<TruckType[]>(() => storage.get('truck_entries', []));
  const [users, setUsers] = useState<User[]>(() => storage.get('users', [
    { id: '1', username: 'Admin', email: 'admin@inventory.com', role: 'Super Admin', allowedMenus: MENU_ITEMS.map(i => i.id) }
  ]));
  const [businessSettings, setBusinessSettings] = useState<BusinessSettings>(() => storage.get('business_settings', INITIAL_BUSINESS_SETTINGS));
  const [systemSettings, setSystemSettings] = useState<SystemSettings>(() => storage.get('system_settings', INITIAL_SYSTEM_SETTINGS));

  // Sync with storage
  useEffect(() => {
    storage.set('indiant_entries', indiantEntries);
    storage.set('bills', bills);
    storage.set('cash_entries', cashEntries);
    storage.set('truck_entries', truckEntries);
    storage.set('users', users);
    storage.set('business_settings', businessSettings);
    storage.set('system_settings', systemSettings);
  }, [indiantEntries, bills, cashEntries, truckEntries, users, businessSettings, systemSettings]);

  // Digital Clock
  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const activeTheme = THEMES[systemSettings.theme] || THEMES['Ocean Breeze'];

  const renderView = () => {
    switch(currentView) {
      case 'DASHBOARD': return <Dashboard indiantEntries={indiantEntries} bills={bills} />;
      case 'INDIANT_ENTRY': return <IndiantEntryForm entries={indiantEntries} setEntries={setIndiantEntries} businessSettings={businessSettings} />;
      case 'BILL_INFO': return <BillInfoView bills={bills} setBills={setBills} indiantEntries={indiantEntries} />;
      case 'ACC_INFO': return <AccountInfoView entries={cashEntries} setEntries={setCashEntries} />;
      case 'CUTOFF_INFO': return <CutoffInfoView businessSettings={businessSettings} />;
      case 'TRUCK_INFO': return <TruckInfoView entries={truckEntries} setEntries={setTruckEntries} businessSettings={businessSettings} />;
      case 'USER_MGMT': return <UserManagementView users={users} setUsers={setUsers} />;
      case 'SETTINGS': return (
        <SettingsView 
          businessSettings={businessSettings} 
          setBusinessSettings={setBusinessSettings} 
          systemSettings={systemSettings} 
          setSystemSettings={setSystemSettings} 
        />
      );
      default: return <Dashboard indiantEntries={indiantEntries} bills={bills} />;
    }
  };

  return (
    <div 
      className={`min-h-screen flex transition-all duration-300 ${activeTheme.bg}`} 
      style={{ 
        fontSize: `${systemSettings.zoom}%`, 
        filter: `brightness(${systemSettings.brightness}%)`,
        fontFamily: systemSettings.fontFamily,
        backgroundColor: systemSettings.bgColor,
        color: systemSettings.textColor
      }}
    >
      {/* Sidebar */}
      <aside 
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-white shadow-2xl transition-transform duration-300 transform ${isSidebarOpen ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0 lg:static`}
      >
        <div className="flex flex-col h-full">
          <div className="p-6 flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className={`p-2 rounded-xl text-white ${activeTheme.accent}`}>
                <Menu size={24} />
              </div>
              <h1 className="text-xl font-bold tracking-tight">InventoryPro</h1>
            </div>
            <button onClick={() => setIsSidebarOpen(false)} className="lg:hidden p-2 text-slate-400 hover:text-slate-600">
              <X size={20} />
            </button>
          </div>

          <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto custom-scrollbar">
            {MENU_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentView(item.id);
                  if (window.innerWidth < 1024) setIsSidebarOpen(false);
                }}
                className={`w-full flex items-center space-x-3 px-4 py-3.5 rounded-xl transition-all duration-200 group ${
                  currentView === item.id 
                  ? `${activeTheme.accent} text-white shadow-lg shadow-blue-200` 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`}
              >
                <span className={`transition-colors ${currentView === item.id ? 'text-white' : 'text-slate-400 group-hover:text-slate-600'}`}>
                  {item.icon}
                </span>
                <span className="font-medium">{item.label}</span>
                {currentView === item.id && <ChevronRight size={16} className="ml-auto" />}
              </button>
            ))}
          </nav>

          <div className="p-4 border-t border-slate-100">
            <div className="p-4 bg-slate-50 rounded-2xl flex items-center space-x-3">
              <img 
                src={systemSettings.profileImageUrl} 
                alt="User" 
                className="w-10 h-10 rounded-full object-cover ring-2 ring-white" 
              />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-semibold truncate">{systemSettings.adminName}</p>
                <p className="text-xs text-slate-500 truncate">{systemSettings.roleTitle}</p>
              </div>
              <button className="p-2 text-slate-400 hover:text-rose-500 hover:bg-rose-50 rounded-lg transition-colors">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        {/* Top Header */}
        <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 sticky top-0 z-40 px-4 md:px-8 py-4 flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setIsSidebarOpen(true)}
              className="lg:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            >
              <Menu size={24} />
            </button>
            <div className="hidden sm:block">
              <h2 className="text-lg font-semibold text-slate-800">
                {MENU_ITEMS.find(m => m.id === currentView)?.label || 'Dashboard'}
              </h2>
            </div>
          </div>

          <div className="flex items-center space-x-3 md:space-x-6">
            {/* Digital Clock */}
            <div className="flex items-center space-x-2 bg-slate-100 px-4 py-2 rounded-xl text-slate-700 font-mono text-sm sm:text-base">
              <Clock size={16} className="text-slate-400" />
              <span>{currentTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}</span>
            </div>

            <div className="flex items-center space-x-2">
              <button onClick={() => window.print()} className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors">
                <Printer size={20} />
              </button>
              <button className="p-2.5 text-slate-500 hover:bg-slate-100 rounded-xl transition-colors relative">
                <Bell size={20} />
                <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border-2 border-white"></span>
              </button>
            </div>
          </div>
        </header>

        {/* View Container */}
        <div className="flex-1 overflow-y-auto custom-scrollbar p-4 md:p-8">
          <div className="max-w-7xl mx-auto animate-in fade-in slide-in-from-bottom-4 duration-500">
            {renderView()}
          </div>
        </div>
      </main>
    </div>
  );
};

export default App;


import React from 'react';
import { 
  LayoutDashboard, 
  FileEdit, 
  Receipt, 
  Wallet, 
  Scissors, 
  Truck, 
  Users, 
  Settings,
  Clock,
  Printer,
  ChevronRight,
  Plus,
  Search,
  Download,
  Trash2,
  Moon,
  Sun
} from 'lucide-react';
import { AppView, BusinessSettings, SystemSettings } from './types';

export const MENU_ITEMS = [
  { id: 'DASHBOARD' as AppView, label: 'Dashboard', icon: <LayoutDashboard size={20} /> },
  { id: 'INDIANT_ENTRY' as AppView, label: 'Indiant Entry', icon: <FileEdit size={20} /> },
  { id: 'BILL_INFO' as AppView, label: 'Bill Information', icon: <Receipt size={20} /> },
  { id: 'ACC_INFO' as AppView, label: 'Acc Information', icon: <Wallet size={20} /> },
  { id: 'CUTOFF_INFO' as AppView, label: 'H&M Cutoff Info', icon: <Scissors size={20} /> },
  { id: 'TRUCK_INFO' as AppView, label: 'Truck Info', icon: <Truck size={20} /> },
  { id: 'USER_MGMT' as AppView, label: 'User Management', icon: <Users size={20} /> },
  { id: 'SETTINGS' as AppView, label: 'Settings', icon: <Settings size={20} /> },
];

export const THEMES: Record<string, { bg: string; accent: string; text: string }> = {
  'Ocean Breeze': { bg: 'bg-cyan-50', accent: 'bg-cyan-600', text: 'text-cyan-900' },
  'Sunset Glow': { bg: 'bg-orange-50', accent: 'bg-orange-600', text: 'text-orange-900' },
  'Purple Dream': { bg: 'bg-purple-50', accent: 'bg-purple-600', text: 'text-purple-900' },
  'Green Fields': { bg: 'bg-emerald-50', accent: 'bg-emerald-600', text: 'text-emerald-900' },
  'Red Passion': { bg: 'bg-rose-50', accent: 'bg-rose-600', text: 'text-rose-900' },
  'Royal Gold': { bg: 'bg-amber-50', accent: 'bg-amber-600', text: 'text-amber-900' },
  'Sky': { bg: 'bg-sky-50', accent: 'bg-sky-600', text: 'text-sky-900' },
  'Violet': { bg: 'bg-violet-50', accent: 'bg-violet-600', text: 'text-violet-900' },
  'Forest': { bg: 'bg-green-50', accent: 'bg-green-600', text: 'text-green-900' },
  'Aqua': { bg: 'bg-teal-50', accent: 'bg-teal-600', text: 'text-teal-900' },
  'Sunrise': { bg: 'bg-yellow-50', accent: 'bg-yellow-600', text: 'text-yellow-900' },
};

export const INITIAL_BUSINESS_SETTINGS: BusinessSettings = {
  shippers: ['CONFERENCE KNITWEAR LTD', 'DRESSMEN LTD', 'APEX SPINNING'],
  buyers: ['H&M', 'H&M SEA AIR', 'PRIMARK', 'MATALON', 'ZARA', 'WALMART'],
  depots: ['OCL', 'SAPL', 'KDS', 'VERTEX', 'ESSEL'],
};

export const INITIAL_SYSTEM_SETTINGS: SystemSettings = {
  adminName: 'Admin',
  roleTitle: 'Administrator',
  profileImageUrl: 'https://picsum.photos/200',
  theme: 'Ocean Breeze',
  brightness: 100,
  zoom: 100,
  deviceMode: 'desktop',
  fontFamily: 'Poppins',
  bgColor: '#f8fafc',
  textColor: '#0f172a',
};

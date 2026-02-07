
export type AppView = 'DASHBOARD' | 'INDIANT_ENTRY' | 'BILL_INFO' | 'ACC_INFO' | 'CUTOFF_INFO' | 'TRUCK_INFO' | 'USER_MGMT' | 'SETTINGS';

export interface IndiantEntry {
  id: string;
  date: string;
  invoiceNo: string;
  shipperName: string;
  buyerName: string;
  depotName: string;
  doc: number;
  ctn: number;
  ton: number;
  truckUnload: number;
  con: string;
  others: number;
  totalAmount: number;
}

export interface BillInfo {
  id: string;
  date: string;
  invoiceNo: string;
  shipper: string;
  totalDoc: number;
  totalIndian: number;
  extraDocCharge: number; // 165 per doc
  totalBill: number;
  paidBill: number;
  dueBill: number;
  miscApprovedBill: number;
}

export interface CashEntry {
  id: string;
  date: string;
  purpose: string;
  amount: number;
  remarks: string;
}

export interface TruckInfo {
  id: string;
  date: string;
  truckNumber: string;
  driverMobile: string;
  depot: string;
  inTime: string;
  outTime: string;
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: string;
  allowedMenus: AppView[];
}

export interface BusinessSettings {
  shippers: string[];
  buyers: string[];
  depots: string[];
}

export interface SystemSettings {
  adminName: string;
  roleTitle: string;
  profileImageUrl: string;
  theme: string;
  brightness: number;
  zoom: number;
  deviceMode: 'mobile' | 'tablet' | 'desktop';
  fontFamily: string;
  bgColor: string;
  textColor: string;
}


export const calculateIndiantRate = (
  buyerName: string, 
  shipperName: string,
  doc: number, 
  ctn: number, 
  ton: number, 
  truckUnload: number,
  others: number
): number => {
  let docRate = 485;
  if (buyerName === 'H&M') docRate = 220;
  else if (buyerName === 'H&M SEA AIR') docRate = 270;

  const ctnRate = 3;
  const tonRate = 249;

  let truckUnloadRate = 150;
  if (buyerName === 'PRIMARK') truckUnloadRate = 300;
  if (shipperName === 'CONFERENCE KNITWEAR LTD' && buyerName === 'MATALON') truckUnloadRate = 300;

  return (doc * docRate) + (ctn * ctnRate) + (ton * tonRate) + (truckUnload * truckUnloadRate) + others;
};

export const formatCurrency = (val: number) => {
  return new Intl.NumberFormat('en-BD', {
    style: 'currency',
    currency: 'BDT',
    minimumFractionDigits: 0
  }).format(val);
};

export const storage = {
  get: <T,>(key: string, defaultValue: T): T => {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  },
  set: (key: string, value: any) => {
    localStorage.setItem(key, JSON.stringify(value));
  }
};

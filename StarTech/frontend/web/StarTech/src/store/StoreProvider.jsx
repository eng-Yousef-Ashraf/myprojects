// Fake backend kept in localStorage. Each action below maps to a future API call.
import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { seed } from './seed';
import { readSetting, saveSetting } from '../utils/storage';

const StoreContext = createContext(null);
export const useStore = () => useContext(StoreContext);

function load() {
  try {
    return JSON.parse(readSetting('startech-data')) || seed;
  } catch {
    return seed;
  }
}

const patch = (list, key, value, changes) => list.map((x) => (x[key] === value ? { ...x, ...changes } : x));

export default function StoreProvider({ children }) {
  const [data, setData] = useState(load);
  useEffect(() => saveSetting('startech-data', JSON.stringify(data)), [data]);

  const actions = useMemo(() => ({
    addDevice: (device) => setData((d) => ({
      ...d,
      devices: [{ ...device, id: Date.now(), status: 'pending', reason: '', date: new Date().toISOString().slice(0, 10) }, ...d.devices],
    })),
    updateDevice: (id, changes) => setData((d) => ({ ...d, devices: patch(d.devices, 'id', id, changes) })),
    setOrderStatus: (id, status) => setData((d) => ({ ...d, orders: patch(d.orders, 'id', id, { status }) })),
    addDiscount: (discount) => setData((d) => ({ ...d, discounts: [{ active: true, ...discount, id: Date.now() }, ...d.discounts] })),
    toggleDiscount: (id, active) => setData((d) => ({ ...d, discounts: patch(d.discounts, 'id', id, { active }) })),
    toggleSeller: (name, active) => setData((d) => ({ ...d, sellers: patch(d.sellers, 'name', name, { active }) })),
    setCommission: (commission) => setData((d) => ({ ...d, commission })),
  }), []);

  return <StoreContext.Provider value={{ ...data, ...actions }}>{children}</StoreContext.Provider>;
}

export function splitSale(total, commission) {
  const fee = Math.round((total * commission) / 100);
  return { fee, net: total - fee };
}

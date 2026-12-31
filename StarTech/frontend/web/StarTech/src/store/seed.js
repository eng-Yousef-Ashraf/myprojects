// Sample data. Replace with API calls when your backend is ready.
export const CURRENT_SELLER = 'Nile Mobile Store';

const specs = [
  ['Display', '6.3" OLED · 120Hz'],
  ['Chipset', 'Apple A19'],
  ['RAM / Storage', '8GB / 256GB'],
  ['Camera', '48MP + 48MP'],
];

const device = (id, name, seller, condition, price, stock, status, date) => ({
  id, name, seller, condition, price, stock, status, date, specs, reason: '',
  description: `${name}, tested and ready to ship. Original box and cable included.`,
});

export const catalog = ['Apple iPhone 17', 'Samsung Galaxy S25', 'Google Pixel 9', 'Xiaomi Redmi Note 14', 'Poco X7 Pro']
  .map((name) => ({ name, specs }));

export const seed = {
  commission: 10,
  devices: [
    device(1, 'Apple iPhone 17', CURRENT_SELLER, 'new', 25000, 5, 'pending', '2026-12-30'),
    device(2, 'Samsung Galaxy A55 5G', CURRENT_SELLER, 'new', 19499, 12, 'approved', '2026-12-20'),
    device(3, 'iPhone 13', CURRENT_SELLER, 'refurbished', 24900, 8, 'rejected', '2026-12-27'),
    device(4, 'Google Pixel 7a', 'Cairo Tech Hub', 'used', 17800, 3, 'pending', '2026-12-29'),
    device(5, 'Xiaomi Redmi Note 13 Pro', 'Delta Phones', 'new', 14999, 9, 'pending', '2026-12-30'),
    device(6, 'Poco X6 Pro', 'Delta Phones', 'new', 16499, 6, 'approved', '2026-12-15'),
  ].map((d) => (d.status === 'rejected' ? { ...d, reason: 'Photos do not show the device condition.' } : d)),
  orders: [
    { id: 'SR-10482', seller: CURRENT_SELLER, device: 'Samsung Galaxy A55 5G', customer: 'Ahmed Mostafa', city: 'Cairo', total: 19499, status: 'pending', date: '2026-12-30' },
    { id: 'SR-10481', seller: 'Cairo Tech Hub', device: 'Google Pixel 7a', customer: 'Salma Rashed', city: 'Giza', total: 17800, status: 'shipped', date: '2026-12-29' },
    { id: 'SR-10480', seller: CURRENT_SELLER, device: 'iPhone 13', customer: 'Omar Khaled', city: 'Alexandria', total: 24900, status: 'delivered', date: '2026-12-27' },
  ],
  discounts: [
    { id: 1, seller: CURRENT_SELLER, name: 'New year sale', percent: 15, from: '2026-12-28', to: '2027-01-10' },
  ],
  sellers: [
    { name: CURRENT_SELLER, email: 'sales@nilemobile.com', joined: '2026-03-04', active: true },
    { name: 'Delta Phones', email: 'hello@deltaphones.com', joined: '2026-05-11', active: true },
    { name: 'Cairo Tech Hub', email: 'team@cairotech.com', joined: '2026-06-02', active: true },
    { name: 'Phone Corner', email: 'info@phonecorner.com', joined: '2026-10-19', active: false },
  ],
};

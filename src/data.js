export const provinces = [
  { id: 1, name: 'Kepulauan Riau' },
  { id: 2, name: 'DKI Jakarta' },
  { id: 3, name: 'Bali' },
];

export const regencies = [
  { id: 1, name: 'Kota Batam', province_id: 1 },
  { id: 2, name: 'Kota Tanjung Pinang', province_id: 1 },
  { id: 3, name: 'Jakarta Selatan', province_id: 2 },
  { id: 4, name: 'Jakarta Barat', province_id: 2 },
  { id: 5, name: 'Kota Denpasar', province_id: 3 },
  { id: 6, name: 'Badung', province_id: 3 },
];

export const districts = [
  { id: 1, name: 'Batam Kota', regency_id: 1 },
  { id: 2, name: 'Sekupang', regency_id: 1 },
  { id: 3, name: 'Cilandak', regency_id: 3 },
  { id: 4, name: 'Kebayoran Baru', regency_id: 3 },
  { id: 5, name: 'Kuta', regency_id: 6 },
  { id: 6, name: 'Mengwi', regency_id: 6 },
];

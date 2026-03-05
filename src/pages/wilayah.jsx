import { useLoaderData, useSearchParams, useNavigate } from 'react-router-dom';

import { provinces, regencies, districts } from '../data/wilayah';

export const loader = () => {
  return { provinces, regencies, districts };
};

export default function Wilayah() {
  const { provinces, regencies, districts } = useLoaderData();
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();

  const provinceId = searchParams.get('province');
  const regencyId = searchParams.get('regency');
  const districtId = searchParams.get('district');

  // FILTERING
  const filteredRegencies = provinceId
    ? regencies.filter((r) => r.province_id === Number(provinceId))
    : [];

  const filteredDistricts = regencyId
    ? districts.filter((d) => d.regency_id === Number(regencyId))
    : [];

  // SELECTED DATA
  const selectedProvince = provinces.find((p) => p.id === Number(provinceId));

  const selectedRegency = regencies.find((r) => r.id === Number(regencyId));

  const selectedDistrict = districts.find((d) => d.id === Number(districtId));

  const handleChange = (key, value) => {
    const params = new URLSearchParams(searchParams);

    if (value) {
      params.set(key, value);
    } else {
      params.delete(key);
    }

    if (key === 'province') {
      params.delete('regency');
      params.delete('district');
    }

    if (key === 'regency') {
      params.delete('district');
    }

    navigate(`?${params.toString()}`);
  };

  const handleReset = () => {
    navigate('/');
  };

  return (
    <div className='flex min-h-screen'>
      {/* Sidebar */}
      <aside className='w-80 p-6 border-r bg-white space-y-6'>
        <h2 className='text-lg font-semibold'>Filter Wilayah</h2>

        <div>
          <label className='block mb-1'>Provinsi</label>
          <select
            name='province'
            value={provinceId || ''}
            onChange={(e) => handleChange('province', e.target.value)}
            className='w-full border rounded-lg p-2'
          >
            <option value=''>Pilih Provinsi</option>
            {provinces.map((p) => (
              <option key={p.id} value={p.id}>
                {p.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className='block mb-1'>Kota/Kabupaten</label>
          <select
            name='regency'
            value={regencyId || ''}
            disabled={!provinceId}
            onChange={(e) => handleChange('regency', e.target.value)}
            className='w-full border rounded-lg p-2'
          >
            <option value=''>Pilih Kota/Kabupaten</option>
            {filteredRegencies.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className='block mb-1'>Kecamatan</label>
          <select
            name='district'
            value={districtId || ''}
            disabled={!regencyId}
            onChange={(e) => handleChange('district', e.target.value)}
            className='w-full border rounded-lg p-2'
          >
            <option value=''>Pilih Kecamatan</option>
            {filteredDistricts.map((d) => (
              <option key={d.id} value={d.id}>
                {d.name}
              </option>
            ))}
          </select>
        </div>

        <button
          onClick={handleReset}
          className='w-full bg-red-500 text-white py-2 rounded-lg'
        >
          Reset
        </button>
      </aside>

      {/* Content */}
      <div className='flex-1 p-10'>
        <div className='breadcrumb mb-8 text-sm text-gray-500'>
          Indonesia
          {selectedProvince && ` > ${selectedProvince.name}`}
          {selectedRegency && ` > ${selectedRegency.name}`}
          {selectedDistrict && ` > ${selectedDistrict.name}`}
        </div>

        <main className='space-y-10 text-center'>
          <div>
            <p className='text-xs tracking-widest text-gray-400'>PROVINSI</p>
            <h1 className='text-5xl font-bold'>
              {selectedProvince?.name || '-'}
            </h1>
          </div>

          <div>
            <p className='text-xs tracking-widest text-gray-400'>
              KOTA / KABUPATEN
            </p>
            <h2 className='text-4xl font-bold'>
              {selectedRegency?.name || '-'}
            </h2>
          </div>

          <div>
            <p className='text-xs tracking-widest text-gray-400'>KECAMATAN</p>
            <h3 className='text-3xl font-bold'>
              {selectedDistrict?.name || '-'}
            </h3>
          </div>
        </main>
      </div>
    </div>
  );
}

import { useLoaderData, useSearchParams, useNavigate } from 'react-router-dom';

export default function App() {
  const { provinces, regencies, districts } = useLoaderData();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const provinceId = searchParams.get('province');
  const regencyId = searchParams.get('regency');
  const districtId = searchParams.get('district');

  const filteredRegencies = regencies.filter(
    (r) => r.province_id === Number(provinceId)
  );

  const filteredDistricts = districts.filter(
    (d) => d.regency_id === Number(regencyId)
  );

  const handleChange = (key, value) => {
    const newParams = new URLSearchParams(searchParams);
    if (value) {
      newParams.set(key, value);
    } else {
      newParams.delete(key);
    }

    if (key === 'province') {
      newParams.delete('regency');
      newParams.delete('district');
    }

    if (key === 'regency') {
      newParams.delete('district');
    }

    setSearchParams(newParams);
  };

  const handleReset = () => {
    navigate('/');
  };

  const provinceName = provinces.find((p) => p.id === Number(provinceId))?.name;
  const regencyName = regencies.find((r) => r.id === Number(regencyId))?.name;
  const districtName = districts.find((d) => d.id === Number(districtId))?.name;

  return (
    <div className='p-8 max-w-xl mx-auto'>
      <h1 className='text-2xl font-bold mb-6'>Filter Wilayah</h1>

      <div className='space-y-4'>
        <select
          name='province'
          value={provinceId || ''}
          onChange={(e) => handleChange('province', e.target.value)}
          className='w-full border p-2 rounded'
        >
          <option value=''>Pilih Provinsi</option>
          {provinces.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>

        <select
          name='regency'
          value={regencyId || ''}
          onChange={(e) => handleChange('regency', e.target.value)}
          disabled={!provinceId}
          className='w-full border p-2 rounded'
        >
          <option value=''>Pilih Kota/Kabupaten</option>
          {filteredRegencies.map((r) => (
            <option key={r.id} value={r.id}>
              {r.name}
            </option>
          ))}
        </select>

        <select
          name='district'
          value={districtId || ''}
          onChange={(e) => handleChange('district', e.target.value)}
          disabled={!regencyId}
          className='w-full border p-2 rounded'
        >
          <option value=''>Pilih Kecamatan</option>
          {filteredDistricts.map((d) => (
            <option key={d.id} value={d.id}>
              {d.name}
            </option>
          ))}
        </select>

        <button
          onClick={handleReset}
          className='bg-red-500 text-white px-4 py-2 rounded'
        >
          Reset
        </button>
      </div>

      {/* Breadcrumb */}
      <div className='breadcrumb mt-6 text-sm text-gray-600'>
        {provinceName && <span>{provinceName}</span>}
        {regencyName && <span> / {regencyName}</span>}
        {districtName && <span> / {districtName}</span>}
      </div>

      {/* Main Content */}
      <main className='mt-4 p-4 border rounded'>
        <h2 className='font-semibold mb-2'>Wilayah Terpilih:</h2>
        <p>
          {provinceName || '-'} {regencyName && ` / ${regencyName}`}{' '}
          {districtName && ` / ${districtName}`}
        </p>
      </main>
    </div>
  );
}

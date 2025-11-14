import React, { useState } from 'react';
import { GuestFormData } from '../types';

interface GuestFormProps {
  onAddEntry: (entry: GuestFormData) => void;
  isSubmitting: boolean;
}

const getCurrentDateTimeLocal = () => {
  const now = new Date();
  // Adjust for timezone offset to display local time correctly in the input
  now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
  return now.toISOString().slice(0, 16);
};

const GuestForm: React.FC<GuestFormProps> = ({ onAddEntry, isSubmitting }) => {
  const [dateTime, setDateTime] = useState(getCurrentDateTimeLocal());
  const [name, setName] = useState('');
  const [origin, setOrigin] = useState('');
  const [destination, setDestination] = useState('');
  const [purpose, setPurpose] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!dateTime || !name || !origin || !purpose || !destination) {
      setError('Semua kolom wajib diisi.');
      return;
    }
    setError('');
    onAddEntry({ dateTime, name, origin, destination, purpose });
    
    // Reset form fields
    setDateTime(getCurrentDateTimeLocal());
    setName('');
    setOrigin('');
    setDestination('');
    setPurpose('');
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200 sticky top-8">
      <h2 className="text-2xl font-bold mb-6 text-gray-700 text-center">Formulir Kunjungan</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="datetime" className="block text-sm font-medium text-gray-600 mb-1">
            Tanggal dan Jam
          </label>
          <input
            id="datetime"
            type="datetime-local"
            value={dateTime}
            onChange={(e) => setDateTime(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            disabled={isSubmitting}
          />
        </div>
        <div>
          <label htmlFor="name" className="block text-sm font-medium text-gray-600 mb-1">
            Nama Lengkap
          </label>
          <input
            id="name"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            placeholder="Contoh: Budi Santoso"
            disabled={isSubmitting}
          />
        </div>
        <div>
          <label htmlFor="origin" className="block text-sm font-medium text-gray-600 mb-1">
            Asal / Instansi
          </label>
          <input
            id="origin"
            type="text"
            value={origin}
            onChange={(e) => setOrigin(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            placeholder="Contoh: Orang Tua Murid / Dinas Pendidikan"
            disabled={isSubmitting}
          />
        </div>
        <div>
          <label htmlFor="destination" className="block text-sm font-medium text-gray-600 mb-1">
            Tujuan
          </label>
          <select
            id="destination"
            value={destination}
            onChange={(e) => setDestination(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150 bg-white"
            disabled={isSubmitting}
          >
            <option value="" disabled>Pilih Tujuan</option>
            <option value="Kepala Sekolah">Kepala Sekolah</option>
            <option value="Guru">Guru</option>
            <option value="Tata Usaha">Tata Usaha</option>
            <option value="Lainnya">Lainnya</option>
          </select>
        </div>
        <div>
          <label htmlFor="purpose" className="block text-sm font-medium text-gray-600 mb-1">
            Keperluan
          </label>
          <textarea
            id="purpose"
            value={purpose}
            onChange={(e) => setPurpose(e.target.value)}
            rows={3}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            placeholder="Jelaskan tujuan kunjungan Anda"
            disabled={isSubmitting}
          ></textarea>
        </div>
        {error && <p className="text-red-500 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full flex justify-center items-center px-6 py-3 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition-transform transform hover:scale-105 disabled:bg-blue-300 disabled:cursor-not-allowed"
        >
          {isSubmitting ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Memproses...
            </>
          ) : (
            'Kirim'
          )}
        </button>
      </form>
    </div>
  );
};

export default GuestForm;
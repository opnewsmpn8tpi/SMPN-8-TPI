import React, { useState } from 'react';

interface SearchFormProps {
  onSearch: (query: string, date: string) => void;
  onClear: () => void;
}

const SearchForm: React.FC<SearchFormProps> = ({ onSearch, onClear }) => {
  const [query, setQuery] = useState('');
  const [date, setDate] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query, date);
  };

  const handleClearClick = () => {
    setQuery('');
    setDate('');
    onClear();
  };

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-gray-700 text-center">Cari Tamu</h2>
      <form onSubmit={handleSearchSubmit} className="space-y-4">
        <div>
          <label htmlFor="search-query" className="block text-sm font-medium text-gray-600 mb-1">
            Nama / Kata Kunci
          </label>
          <input
            id="search-query"
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
            placeholder="Cari nama, instansi, atau keperluan..."
          />
        </div>
        <div>
          <label htmlFor="search-date" className="block text-sm font-medium text-gray-600 mb-1">
            Tanggal Kunjungan
          </label>
          <input
            id="search-date"
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg shadow-sm focus:ring-blue-500 focus:border-blue-500 transition duration-150"
          />
        </div>
        <div className="flex space-x-2 pt-2">
          <button
            type="submit"
            className="flex-1 justify-center items-center px-6 py-2.5 border border-transparent text-base font-medium rounded-lg shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 transition"
          >
            Cari
          </button>
          <button
            type="button"
            onClick={handleClearClick}
            className="flex-1 justify-center items-center px-6 py-2.5 border border-gray-300 text-base font-medium rounded-lg shadow-sm text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition"
          >
            Bersihkan
          </button>
        </div>
      </form>
    </div>
  );
};

export default SearchForm;
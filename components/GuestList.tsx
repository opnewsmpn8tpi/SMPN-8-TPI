import React from 'react';
import { GuestEntry } from '../types';

interface GuestListProps {
  entries: GuestEntry[];
  isSearchResult: boolean;
}

const GuestList: React.FC<GuestListProps> = ({ entries, isSearchResult }) => {
  const title = isSearchResult ? 'Hasil Pencarian' : 'Daftar Tamu';
  const emptyMessage = isSearchResult 
    ? 'Tidak ada tamu yang cocok dengan kriteria pencarian.' 
    : 'Belum ada tamu yang mengisi.';

  return (
    <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-200">
      <h2 className="text-2xl font-bold mb-6 text-gray-700 text-center">{title}</h2>
      {entries.length === 0 ? (
        <p className="text-center text-gray-500 py-8">{emptyMessage}</p>
      ) : (
        <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
          {entries.map((entry) => (
            <div key={entry.id} className="bg-gray-50 border border-gray-200 p-4 rounded-lg shadow-sm transition-all hover:shadow-md hover:border-blue-300">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-bold text-lg text-blue-800">{entry.name}</h3>
                  <p className="text-sm text-gray-500 font-medium">{entry.origin}</p>
                   <p className="text-xs text-indigo-600 font-semibold bg-indigo-100 px-2 py-0.5 rounded-full inline-block mt-2">
                    Tujuan: {entry.destination}
                  </p>
                </div>
                <p className="text-xs text-gray-400 text-right whitespace-nowrap">{entry.timestamp}</p>
              </div>
              <p className="mt-3 text-gray-700">{entry.purpose}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default GuestList;
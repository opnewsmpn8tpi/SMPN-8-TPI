import React, { useState, useCallback } from 'react';
import { GuestEntry, GuestFormData } from './types';
import Header from './components/Header';
import GuestForm from './components/GuestForm';
import GuestList from './components/GuestList';
import WelcomeModal from './components/WelcomeModal';
import SearchForm from './components/SearchForm';
import { generateWelcomeMessage } from './services/geminiService';

const App: React.FC = () => {
  const initialDate1 = new Date();
  const initialDate2 = new Date(Date.now() - 3600000);

  const [entries, setEntries] = useState<GuestEntry[]>([
    {
      id: '1',
      name: 'John Doe',
      origin: 'Dinas Pendidikan',
      destination: 'Kepala Sekolah',
      purpose: 'Kunjungan kerja rutin.',
      timestamp: initialDate1.toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' }),
      dateObject: initialDate1,
    },
    {
      id: '2',
      name: 'Jane Smith',
      origin: 'Orang Tua Murid',
      destination: 'Guru',
      purpose: 'Mengambil rapor anak.',
      timestamp: initialDate2.toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' }),
      dateObject: initialDate2,
    },
  ]);
  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [welcomeMessage, setWelcomeMessage] = useState<string | null>(null);
  const [searchResults, setSearchResults] = useState<GuestEntry[] | null>(null);

  const handleAddEntry = useCallback(async (newEntryData: GuestFormData) => {
    setIsGenerating(true);
    const entryDate = newEntryData.dateTime ? new Date(newEntryData.dateTime) : new Date();
    
    const newEntry: GuestEntry = {
      name: newEntryData.name,
      origin: newEntryData.origin,
      destination: newEntryData.destination,
      purpose: newEntryData.purpose,
      id: entryDate.toISOString(),
      timestamp: entryDate.toLocaleString('id-ID', { dateStyle: 'full', timeStyle: 'short' }),
      dateObject: entryDate,
    };

    setEntries(prevEntries => [newEntry, ...prevEntries]);
    setSearchResults(null); // Clear search results to show the full list
    
    try {
      const message = await generateWelcomeMessage(newEntry.name, newEntry.purpose);
      setWelcomeMessage(message);
    } catch (error) {
      console.error("Failed to generate welcome message:", error);
      // Fallback message
      setWelcomeMessage(`Selamat datang, ${newEntry.name}! Terima kasih atas kunjungan Anda.`);
    } finally {
      setIsGenerating(false);
    }
  }, []);
  
  const closeModal = () => {
    setWelcomeMessage(null);
  };

  const handleSearch = useCallback((query: string, date: string) => {
    const lowercasedQuery = query.toLowerCase();
    
    const results = entries.filter(entry => {
      const matchesQuery = lowercasedQuery === '' ||
        entry.name.toLowerCase().includes(lowercasedQuery) ||
        entry.origin.toLowerCase().includes(lowercasedQuery) ||
        entry.purpose.toLowerCase().includes(lowercasedQuery) ||
        entry.destination.toLowerCase().includes(lowercasedQuery);

      const matchesDate = date === '' ||
        entry.dateObject.toISOString().split('T')[0] === date;

      return matchesQuery && matchesDate;
    });

    setSearchResults(results);
  }, [entries]);

  const handleClearSearch = useCallback(() => {
    setSearchResults(null);
  }, []);

  const displayedEntries = searchResults !== null ? searchResults : entries;

  return (
    <div className="min-h-screen bg-gray-50 font-sans text-gray-800">
      <div className="relative isolate min-h-screen">
        <div className="absolute inset-x-0 -top-40 -z-10 transform-gpu overflow-hidden blur-3xl sm:-top-80" aria-hidden="true">
          <div className="relative left-[calc(50%-11rem)] aspect-[1155/678] w-[36.125rem] -translate-x-1/2 rotate-[30deg] bg-gradient-to-tr from-[#80ff89] to-[#0077ff] opacity-20 sm:left-[calc(50%-30rem)] sm:w-[72.1875rem]"></div>
        </div>
        
        <main className="container mx-auto p-4 md:p-8">
          <Header />
          <div className="mt-8 grid grid-cols-1 lg:grid-cols-3 gap-8 items-start">
            <div className="lg:col-span-1 space-y-8">
              <GuestForm onAddEntry={handleAddEntry} isSubmitting={isGenerating} />
              <SearchForm onSearch={handleSearch} onClear={handleClearSearch} />
            </div>
            <div className="lg:col-span-2">
              <GuestList entries={displayedEntries} isSearchResult={searchResults !== null} />
            </div>
          </div>
        </main>
        
        <footer className="text-center py-6 text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} SMP Negeri 8 Tanjungpinang. All rights reserved.</p>
        </footer>
        
        {welcomeMessage && <WelcomeModal message={welcomeMessage} onClose={closeModal} />}

      </div>
    </div>
  );
};

export default App;
import { useState, useEffect } from 'react';
import { api } from '../../api/axios';

// We define the props so the parent can pass a function down
interface ExamSearchProps {
  onSearchResults: (exams: any[] | null) => void;
}

export default function ExamSearch({ onSearchResults }: ExamSearchProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    // If the search is empty, tell the parent to show the default dashboard exams (null)
    if (searchTerm.trim() === '') {
      onSearchResults(null);
      return;
    }

    const delayDebounceFn = setTimeout(async () => {
      setLoading(true);
      try {
        const { data } = await api.get(`/exams?page=1&limit=10&search=${searchTerm}`);
        // Pass the searched exams back to the parent!
        onSearchResults(data.data); 
      } catch (error) {
        console.error("Search failed", error);
      } finally {
        setLoading(false);
      }
    }, 300);

    return () => clearTimeout(delayDebounceFn);
  }, [searchTerm]);

  return (
    <div className="mb-6 relative">
      <div className="relative">
        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
          {/* A nice search icon */}
          <svg className="h-5 w-5 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input
          type="text"
          placeholder="Search for an exam by title or topic..."
          className="w-full pl-10 pr-4 py-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
      </div>
      {loading && <div className="absolute -bottom-6 left-2 text-xs text-indigo-500 font-medium animate-pulse">Searching exams...</div>}
    </div>
  );
}
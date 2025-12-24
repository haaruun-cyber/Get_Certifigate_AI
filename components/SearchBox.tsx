
import React, { useState } from 'react';
import { Search, Loader2, AlertCircle } from 'lucide-react';

interface SearchBoxProps {
  onSearch: (id: string) => void;
  isLoading: boolean;
  error?: string;
}

const SearchBox: React.FC<SearchBoxProps> = ({ onSearch, isLoading, error }) => {
  const [certId, setCertId] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (certId.trim()) {
      onSearch(certId.trim());
    }
  };

  return (
    <div className="w-full max-w-2xl">
      <form onSubmit={handleSubmit} className="relative group">
        <div className="relative">
          <input
            type="text"
            value={certId}
            onChange={(e) => setCertId(e.target.value)}
            placeholder="Enter Certificate ID (e.g., CERT-2024-001)"
            className={`w-full h-16 pl-14 pr-32 bg-white border-2 rounded-2xl text-lg transition-all focus:outline-none focus:ring-4 ${
              error 
              ? 'border-red-300 focus:border-red-500 focus:ring-red-100' 
              : 'border-gray-200 focus:border-blue-500 focus:ring-blue-100 group-hover:border-blue-300'
            }`}
          />
          <Search className={`absolute left-5 top-1/2 -translate-y-1/2 w-6 h-6 transition-colors ${
            error ? 'text-red-400' : 'text-gray-400 group-focus-within:text-blue-500'
          }`} />
          
          <button
            type="submit"
            disabled={isLoading || !certId.trim()}
            className="absolute right-3 top-1/2 -translate-y-1/2 px-6 h-10 bg-blue-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-200 hover:bg-blue-700 disabled:bg-gray-300 disabled:shadow-none transition-all flex items-center gap-2"
          >
            {isLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Search'}
          </button>
        </div>
      </form>
      
      {error && (
        <div className="mt-4 flex items-center gap-2 text-red-600 bg-red-50 p-3 rounded-lg border border-red-100 animate-in fade-in slide-in-from-top-2 duration-300">
          <AlertCircle className="w-5 h-5 flex-shrink-0" />
          <p className="text-sm font-medium">{error}</p>
        </div>
      )}
      
      <p className="mt-6 text-gray-500 text-sm text-center">
        Certificates are issued uniquely to each graduate. Ensure you use the exact ID provided.
      </p>
    </div>
  );
};

export default SearchBox;

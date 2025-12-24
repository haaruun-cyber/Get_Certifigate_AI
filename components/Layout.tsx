
import React from 'react';
import { Award, ShieldCheck, Settings } from 'lucide-react';
import { AppState } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeState: AppState;
  onNavigate: (state: AppState) => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeState, onNavigate }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <div 
            className="flex items-center gap-2 cursor-pointer" 
            onClick={() => onNavigate(AppState.HOME)}
          >
            <div className="bg-blue-600 p-2 rounded-lg">
              <Award className="text-white w-6 h-6" />
            </div>
            <span className="text-xl font-bold tracking-tight text-gray-900">Certi<span className="text-blue-600">Trust</span></span>
          </div>

          <nav className="flex items-center gap-4">
            <button 
              onClick={() => onNavigate(AppState.HOME)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeState === AppState.HOME 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <ShieldCheck className="w-4 h-4" />
              Verify
            </button>
            <button 
              onClick={() => onNavigate(AppState.ADMIN)}
              className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                activeState === AppState.ADMIN 
                ? 'bg-blue-50 text-blue-700' 
                : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <Settings className="w-4 h-4" />
              Admin
            </button>
          </nav>
        </div>
      </header>

      <main className="flex-grow">
        {children}
      </main>

      <footer className="bg-gray-900 text-gray-400 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="flex justify-center items-center gap-2 mb-4">
            <Award className="w-6 h-6" />
            <span className="text-xl font-bold text-white">CertiTrust</span>
          </div>
          <p className="max-w-md mx-auto mb-8 text-sm leading-relaxed">
            The global standard for secure, verifiable, and permanent educational credentials.
          </p>
          <div className="border-t border-gray-800 pt-8 text-xs">
            &copy; {new Date().getFullYear()} CertiTrust Systems Inc. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;

// Lucide React Icons
import { LucideIcon } from 'lucide-react';

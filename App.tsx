
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import SearchBox from './components/SearchBox';
import CertificateView from './components/CertificateView';
import AdminPanel from './components/AdminPanel';
import { AppState, Certificate } from './types';
import { certificateService } from './services/certificateService';
import { Award, ShieldCheck, FileText, Globe } from 'lucide-react';

const App: React.FC = () => {
  const [activeState, setActiveState] = useState<AppState>(AppState.HOME);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | undefined>(undefined);
  const [foundCertificate, setFoundCertificate] = useState<Certificate | null>(null);

  useEffect(() => {
    certificateService.initialize();
  }, []);

  const handleSearch = (id: string) => {
    setIsLoading(true);
    setError(undefined);
    
    // Simulate API delay
    setTimeout(() => {
      const cert = certificateService.getCertificateById(id);
      setIsLoading(false);
      
      if (cert) {
        setFoundCertificate(cert);
        setActiveState(AppState.RESULTS);
      } else {
        setError('Verification failed: This ID does not exist in our registry.');
      }
    }, 1200);
  };

  const resetSearch = () => {
    setFoundCertificate(null);
    setError(undefined);
    setActiveState(AppState.HOME);
  };

  const navigate = (state: AppState) => {
    setActiveState(state);
    if (state === AppState.HOME) {
      setFoundCertificate(null);
      setError(undefined);
    }
  };

  return (
    <Layout activeState={activeState} onNavigate={navigate}>
      {activeState === AppState.HOME && (
        <div className="flex flex-col items-center pt-20 pb-24 px-4 overflow-hidden relative">
          {/* Hero Background Glow */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-4xl h-96 bg-blue-100/30 blur-[100px] -z-10 rounded-full"></div>

          <div className="text-center mb-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 text-blue-700 text-xs font-bold uppercase tracking-wider mb-6">
              <Globe className="w-3 h-3" />
              Global Credential Registry
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-6 tracking-tight leading-[1.1]">
              Verify your <span className="text-blue-600">Achievements.</span>
            </h1>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Instantly validate credentials and download official certificates using your unique identification code.
            </p>
          </div>

          <SearchBox 
            onSearch={handleSearch} 
            isLoading={isLoading} 
            error={error} 
          />

          {/* Feature Grid */}
          <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl w-full">
            <div className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 flex items-center justify-center text-blue-600 mb-6 group-hover:scale-110 transition-transform">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Secure Verification</h3>
              <p className="text-gray-500 leading-relaxed">
                Direct lookup against our encrypted records ensures zero fraud and 100% authenticity.
              </p>
            </div>
            
            <div className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 flex items-center justify-center text-indigo-600 mb-6 group-hover:scale-110 transition-transform">
                <FileText className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Instant Downloads</h3>
              <p className="text-gray-500 leading-relaxed">
                Get high-quality PDF exports of your credentials optimized for printing and LinkedIn sharing.
              </p>
            </div>

            <div className="p-8 rounded-3xl bg-white border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
              <div className="w-12 h-12 rounded-2xl bg-purple-50 flex items-center justify-center text-purple-600 mb-6 group-hover:scale-110 transition-transform">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold mb-3">Permanent Access</h3>
              <p className="text-gray-500 leading-relaxed">
                Your credentials live forever on our platform. No more losing physical paper copies.
              </p>
            </div>
          </div>
        </div>
      )}

      {activeState === AppState.RESULTS && foundCertificate && (
        <CertificateView 
          certificate={foundCertificate} 
          onReset={resetSearch} 
        />
      )}

      {activeState === AppState.ADMIN && (
        <AdminPanel />
      )}
    </Layout>
  );
};

export default App;

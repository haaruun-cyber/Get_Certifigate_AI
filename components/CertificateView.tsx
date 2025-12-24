
import React, { useEffect, useState, useRef } from 'react';
import { Download, CheckCircle2, Info, Sparkles, Loader2, Award } from 'lucide-react';
import { Certificate } from '../types';
import { geminiService } from '../services/geminiService';
import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';

interface CertificateViewProps {
  certificate: Certificate;
  onReset: () => void;
}

const CertificateView: React.FC<CertificateViewProps> = ({ certificate, onReset }) => {
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [isGeneratingAi, setIsGeneratingAi] = useState(false);
  const [isDownloading, setIsDownloading] = useState(false);
  const certRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fetchAiInsight = async () => {
      setIsGeneratingAi(true);
      const insight = await geminiService.analyzeCertificate(certificate);
      setAiInsight(insight);
      setIsGeneratingAi(false);
    };
    fetchAiInsight();
  }, [certificate]);

  const handleDownload = async () => {
    if (!certRef.current) return;
    setIsDownloading(true);

    try {
      const canvas = await html2canvas(certRef.current, {
        scale: 3, // Higher scale for better PDF quality
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff'
      });
      
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'px',
        format: [canvas.width / 3, canvas.height / 3]
      });

      pdf.addImage(imgData, 'PNG', 0, 0, canvas.width / 3, canvas.height / 3);
      pdf.save(`Certificate_${certificate.id}.pdf`);
    } catch (err) {
      console.error('PDF Generation failed', err);
    } finally {
      setIsDownloading(false);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-12 animate-in fade-in zoom-in-95 duration-500">
      <div className="flex flex-col lg:flex-row gap-10 items-start">
        {/* Certificate Card */}
        <div className="flex-grow w-full overflow-hidden">
          <div 
            ref={certRef}
            className="bg-white p-6 md:p-12 relative overflow-hidden shadow-sm"
            style={{ 
              width: '100%',
              aspectRatio: '1.414 / 1', // Landscape A4 aspect ratio
              minHeight: '600px',
              border: '24px solid transparent',
              borderImageSource: 'linear-gradient(45deg, #1e3a8a, #d4af37, #1e3a8a)',
              borderImageSlice: 1
            }}
          >
            {/* Subtle Textured Background Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: 'radial-gradient(#000 1px, transparent 1px)', backgroundSize: '20px 20px' }}></div>
            
            {/* Elegant Inner Frame */}
            <div className="absolute inset-4 border border-gray-200 pointer-events-none"></div>
            <div className="absolute inset-6 border-[0.5px] border-amber-600/30 pointer-events-none"></div>

            {/* Corner Embellishments */}
            <div className="absolute top-8 left-8 w-12 h-12 border-t-2 border-l-2 border-amber-600 opacity-40"></div>
            <div className="absolute top-8 right-8 w-12 h-12 border-t-2 border-r-2 border-amber-600 opacity-40"></div>
            <div className="absolute bottom-8 left-8 w-12 h-12 border-b-2 border-l-2 border-amber-600 opacity-40"></div>
            <div className="absolute bottom-8 right-8 w-12 h-12 border-b-2 border-r-2 border-amber-600 opacity-40"></div>

            {/* Content */}
            <div className="relative z-10 flex flex-col h-full justify-between items-center text-center">
              
              {/* Header Section */}
              <div className="w-full flex justify-between items-start mb-4">
                <div className="text-left">
                  <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Registry No.</p>
                  <p className="text-sm font-mono font-bold text-blue-900">{certificate.id}</p>
                </div>
                <div className="flex flex-col items-center">
                  <div className="w-14 h-14 bg-blue-950 rounded-full flex items-center justify-center shadow-lg border-2 border-amber-500/50 mb-3">
                    <Award className="text-amber-500 w-8 h-8" strokeWidth={1.5} />
                  </div>
                  <h3 className="uppercase tracking-[0.3em] text-blue-950 font-bold text-xs">Official Certification</h3>
                </div>
                <div className="text-right">
                   <p className="text-[10px] font-bold text-gray-400 tracking-widest uppercase">Verified At</p>
                   <p className="text-sm font-semibold text-blue-900">certitrust.io</p>
                </div>
              </div>

              {/* Main Body */}
              <div className="my-auto space-y-6">
                <h1 className="font-display italic text-4xl md:text-5xl text-blue-950 font-bold">Certificate of Excellence</h1>
                <div className="w-48 h-[1.5px] bg-gradient-to-r from-transparent via-amber-600 to-transparent mx-auto opacity-50"></div>
                
                <div className="py-4">
                  <p className="text-sm text-gray-500 font-medium tracking-wide uppercase mb-6">This recognition is proudly presented to</p>
                  <h2 className="font-serif text-5xl md:text-6xl text-gray-900 mb-8 border-b border-gray-100 pb-4 inline-block px-12">{certificate.fullName}</h2>
                  <p className="text-gray-600 leading-relaxed max-w-2xl mx-auto px-4 italic text-lg">
                    for demonstrating outstanding proficiency and successfully completing the curriculum for the specialized program of
                  </p>
                  <h3 className="text-2xl md:text-3xl text-blue-900 font-bold mt-6 tracking-tight uppercase">{certificate.courseName}</h3>
                  {certificate.grade && (
                    <div className="mt-4 flex items-center justify-center gap-2">
                       <div className="h-[1px] w-8 bg-gray-200"></div>
                       <span className="text-amber-700 font-bold tracking-widest uppercase text-sm">Graded as {certificate.grade}</span>
                       <div className="h-[1px] w-8 bg-gray-200"></div>
                    </div>
                  )}
                </div>
              </div>

              {/* Footer / Signatures */}
              <div className="w-full flex flex-row justify-between items-end mt-8 pb-4">
                <div className="text-left w-1/3">
                  <div className="mb-2 h-12 flex items-end">
                    <div className="text-blue-900/10 text-4xl font-display font-black select-none pointer-events-none">CT VALIDATED</div>
                  </div>
                  <div className="border-t border-gray-300 pt-2">
                    <p className="text-[10px] uppercase text-gray-400 font-bold tracking-tighter">Academic Institution</p>
                    <p className="text-xs text-gray-800 font-bold">{certificate.issuer}</p>
                    <p className="text-[10px] text-gray-500 mt-1 uppercase">Date: {certificate.issueDate}</p>
                  </div>
                </div>

                <div className="flex flex-col items-center w-1/3">
                   {/* Centered Seal */}
                   <div className="relative w-20 h-20 flex items-center justify-center">
                      <div className="absolute inset-0 rounded-full border-[1.5px] border-amber-600/30 border-dashed animate-[spin_20s_linear_infinite]"></div>
                      <div className="w-16 h-16 rounded-full border-2 border-amber-600/50 flex flex-col items-center justify-center p-1">
                         <div className="text-[8px] font-bold text-amber-700 text-center leading-tight">OFFICIAL<br/>SEAL</div>
                      </div>
                   </div>
                </div>

                <div className="text-right w-1/3">
                  <div className="mb-2 h-12 flex items-end justify-end overflow-hidden">
                    {/* Professional Signature Font Rendering */}
                    <p className="font-display italic text-3xl text-blue-950/80 transform -rotate-2">haaruun hassan nur</p>
                  </div>
                  <div className="border-t border-gray-300 pt-2">
                    <p className="text-[10px] uppercase text-gray-400 font-bold tracking-tighter">Academic Director</p>
                    <p className="text-xs text-gray-800 font-bold">haaruun hassan nur</p>
                    <p className="text-[10px] text-gray-500 mt-1 uppercase">Digitally Signed & Certified</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Panel */}
        <div className="w-full lg:w-80 flex flex-col gap-4 no-print">
          <div className="bg-white p-6 rounded-2xl shadow-xl border border-gray-100">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
              <CheckCircle2 className="text-green-500 w-5 h-5" />
              Status: Authenticated
            </h3>
            <p className="text-gray-600 text-sm mb-6 leading-relaxed">
              This digital credential has been verified against the official CertiTrust Global Registry.
            </p>
            
            <div className="space-y-3">
              <button 
                onClick={handleDownload}
                disabled={isDownloading}
                className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold flex items-center justify-center gap-2 hover:bg-blue-700 transition-all shadow-lg shadow-blue-200 disabled:bg-blue-300"
              >
                {isDownloading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Generating PDF...
                  </>
                ) : (
                  <>
                    <Download className="w-5 h-5" />
                    Download Official PDF
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="bg-gradient-to-br from-gray-900 to-blue-950 p-6 rounded-2xl shadow-2xl text-white overflow-hidden relative">
            <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl"></div>
            <h3 className="font-bold text-lg mb-2 flex items-center gap-2 relative z-10">
              <Sparkles className="text-amber-400 w-5 h-5" />
              AI Validation
            </h3>
            {isGeneratingAi ? (
              <div className="flex items-center gap-2 py-4 opacity-70 relative z-10">
                <Loader2 className="w-4 h-4 animate-spin text-amber-400" />
                <span className="text-sm">Gemini processing...</span>
              </div>
            ) : (
              <p className="text-blue-100 text-sm leading-relaxed italic relative z-10">
                "{aiInsight}"
              </p>
            )}
            <div className="mt-4 pt-4 border-t border-white/10 flex items-center gap-2 text-[10px] uppercase tracking-wider text-blue-300 relative z-10">
              <Info className="w-3 h-3" />
              Verified by Gemini AI Core
            </div>
          </div>

          <button 
            onClick={onReset}
            className="w-full py-3 text-gray-500 text-sm hover:text-blue-600 font-semibold transition-colors flex items-center justify-center gap-2 bg-gray-100/50 rounded-xl hover:bg-white border border-transparent hover:border-gray-200"
          >
            &larr; Verify another credential
          </button>
        </div>
      </div>
    </div>
  );
};

export default CertificateView;

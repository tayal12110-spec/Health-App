import React from 'react';
import { 
  ChevronLeft, 
  ChevronRight, 
  ChevronUp, 
  Headset
} from 'lucide-react';

interface KeyVitalsProps {
  onBack: () => void;
  onNavigateToVitalDetails: (vitalName: string) => void;
}

const KeyVitals: React.FC<KeyVitalsProps> = ({ onBack, onNavigateToVitalDetails }) => {
  const vitals = [
    "Temperature",
    "SpO2",
    "Heart Rate",
    "SpO2",
    "Heart Rate",
    "Blood Pressure",
    "Fasting Blood Glucose",
    "Breathing Rate"
  ];

  return (
    <div className="min-h-screen bg-white flex flex-col animate-in slide-in-from-right duration-300 pb-20">
      {/* Header */}
      <header className="bg-[#26ceac] px-4 py-4 flex items-center space-x-4 sticky top-0 z-10 shadow-sm">
        <button 
          onClick={onBack}
          className="p-1 hover:bg-[#1bbba6] rounded-full transition-colors text-white active:scale-90"
        >
          <ChevronLeft size={28} />
        </button>
        <h1 className="text-[22px] font-bold text-white tracking-tight">Key Vitals</h1>
      </header>

      <div className="px-6 py-6 space-y-8">
        {/* Intro Text */}
        <p className="text-[#8696a0] text-[15px] leading-relaxed font-medium">
          You can see a summary of your key vitals by connecting smart devices or fitness bands or adding parameters manually.
        </p>

        {/* Record Symptoms Button */}
        <button className="flex items-center space-x-6 w-full py-2 group">
          <div className="w-14 h-14 bg-[#ebf8ff] rounded-full flex items-center justify-center flex-shrink-0 group-active:scale-95 transition-transform">
             <div className="text-[#2b6cb0]">
                {/* Person coughing icon mock */}
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 2a5 5 0 0 0-5 5v3a5 5 0 0 0 10 0V7a5 5 0 0 0-5-5z"/>
                  <path d="M17 10h1a2 2 0 0 1 2 2v2a2 2 0 0 1-2 2h-1"/>
                  <path d="M7 10H6a2 2 0 0 0-2 2v2a2 2 0 0 0 2 2h1"/>
                  <path d="M12 18v2m-3-1v1m6-1v1"/>
                </svg>
             </div>
          </div>
          <span className="text-[17px] font-bold text-[#1a202c]">Record your symptoms</span>
        </button>

        {/* Divider */}
        <div className="w-full h-px bg-gray-100" />

        {/* Summary Section */}
        <section className="space-y-6">
          <div className="space-y-1">
            <h2 className="text-[22px] font-black text-[#1a202c]">Summary</h2>
            <p className="text-[13px] font-bold text-[#1a202c]">Last update: Just Now</p>
          </div>

          <div className="space-y-4">
            {vitals.map((vital, index) => (
              <VitalCard 
                key={index} 
                label={vital} 
                onClick={() => onNavigateToVitalDetails(vital)}
              />
            ))}
          </div>

          <div className="flex justify-center pt-4">
             <button className="flex items-center space-x-2 px-6 py-2.5 rounded-full border border-gray-200 text-[#4a5568] font-bold text-sm bg-white shadow-sm active:bg-gray-50 transition-colors">
                <span>Show Less</span>
                <ChevronUp size={18} className="text-[#2b6cb0]" />
             </button>
          </div>
        </section>

        {/* Divider */}
        <div className="w-full h-px bg-gray-100" />

        {/* Know More Section */}
        <section className="flex items-center justify-between">
           <h3 className="text-[20px] font-black text-[#1a202c]">Know More</h3>
           <div className="flex items-center space-x-6 text-gray-300">
             <button className="hover:text-gray-400"><ChevronLeft size={28} /></button>
             <button className="hover:text-gray-400"><ChevronRight size={28} /></button>
           </div>
        </section>
      </div>

      {/* Floating Support Button */}
      <div className="fixed bottom-6 right-6 z-20">
        <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100 active:scale-95 transition-transform text-[#2d3748]">
          <Headset size={28} />
        </button>
      </div>
    </div>
  );
};

const VitalCard: React.FC<{ label: string; onClick: () => void }> = ({ label, onClick }) => (
  <button 
    onClick={onClick}
    className="w-full bg-white rounded-lg border border-gray-100 shadow-sm flex items-center justify-between pr-4 overflow-hidden active:bg-gray-50 transition-colors"
  >
    <div className="flex items-center h-16">
      <div className="w-2.5 h-full bg-gray-400" />
      <span className="ml-5 font-bold text-[#1a202c] text-lg">{label}</span>
    </div>
    <ChevronRight size={20} className="text-gray-300" />
  </button>
);

export default KeyVitals;
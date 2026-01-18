
import React from 'react';
import { 
  ChevronLeft, 
  User, 
  Contact, 
  Activity, 
  Stethoscope, 
  Dumbbell, 
  Accessibility, 
  FilePlus, 
  FileText, 
  HelpCircle,
  Headset,
  BookOpen
} from 'lucide-react';

interface HealthPatriProps {
  onBack: () => void;
  onNavigateToKeyVitals: () => void;
  onNavigateToConditions: () => void;
}

const HealthPatri: React.FC<HealthPatriProps> = ({ onBack, onNavigateToKeyVitals, onNavigateToConditions }) => {
  return (
    <div className="min-h-screen bg-[#f7f9fa] flex flex-col animate-in slide-in-from-right duration-300 pb-12">
      {/* Header - Matching Screenshot Color */}
      <header className="bg-[#26ceac] px-4 py-4 flex items-center space-x-4 sticky top-0 z-10 shadow-sm">
        <button 
          onClick={onBack}
          className="p-1 hover:bg-[#1bbba6] rounded-full transition-colors text-white active:scale-90"
        >
          <ChevronLeft size={28} />
        </button>
        <h1 className="text-[22px] font-bold text-white tracking-tight">Health Patri</h1>
      </header>

      <div className="px-5 py-6 space-y-8">
        {/* Profile Card */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 flex flex-col space-y-8">
          <div className="flex items-center space-x-5">
            <div className="w-[72px] h-[72px] rounded-full border border-gray-200 flex items-center justify-center text-[#2b6cb0] bg-white shadow-sm ring-[6px] ring-gray-50">
              <User size={42} strokeWidth={1.2} />
            </div>
            <h2 className="text-2xl font-bold text-[#1a202c] tracking-tight">Vikrant gupta</h2>
          </div>
          
          <div className="flex items-center justify-between pt-6 border-t border-gray-50">
            <div className="flex items-center space-x-4 text-[#4a5568]">
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100">
                <Accessibility size={22} className="text-gray-400" />
              </div>
              <span className="font-bold text-lg">M/53</span>
            </div>
            
            <div className="flex items-center space-x-4 text-[#4a5568]">
              <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center border border-gray-100">
                <Contact size={22} className="text-gray-400" />
              </div>
              <span className="font-bold text-lg uppercase tracking-tight">FCFP-9787</span>
            </div>
          </div>
        </div>

        {/* Divider line as seen in screenshot */}
        <div className="w-full h-px bg-gray-200 opacity-50" />

        {/* Category Grid Section */}
        <div className="grid grid-cols-2 gap-4">
          <CategoryCard icon={Activity} label="Key Vitals" onClick={onNavigateToKeyVitals} />
          <CategoryCard icon={Stethoscope} label="Conditions" onClick={onNavigateToConditions} />
          <CategoryCard icon={Dumbbell} label="Lifestyle" onClick={() => {}} />
          <CategoryCard icon={Accessibility} label="Physical Health" onClick={() => {}} />
        </div>

        {/* Divider line as seen in screenshot */}
        <div className="w-full h-px bg-gray-200 opacity-50" />

        {/* Blue Info Cards Section */}
        <div className="space-y-4">
          <InfoCard 
            icon={FileText} 
            label="Expiring Parameters" 
            bgColor="bg-[#ebf8ff]" 
            iconColor="text-[#2b6cb0]" 
          />
          <InfoCard 
            icon={FilePlus} 
            label="Shared Health Patri" 
            bgColor="bg-[#ebf8ff]" 
            iconColor="text-[#2b6cb0]" 
          />
          <InfoCard 
            icon={HelpCircle} 
            label="FAQs" 
            bgColor="bg-[#ebf8ff]" 
            iconColor="text-[#2b6cb0]" 
          />
        </div>
      </div>

      {/* Floating Support Button */}
      <div className="fixed bottom-6 right-6">
        <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100 active:scale-95 transition-transform text-[#2d3748]">
          <Headset size={28} />
        </button>
      </div>
    </div>
  );
};

const CategoryCard = ({ icon: Icon, label, onClick }: { icon: any; label: string; onClick: () => void }) => (
  <button 
    onClick={onClick}
    className="bg-white rounded-xl p-5 border border-gray-200 flex items-center space-x-4 shadow-sm active:bg-gray-50 transition-colors text-left group"
  >
    <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center text-[#2b6cb0] group-hover:scale-105 transition-transform">
      <Icon size={24} strokeWidth={1.5} />
    </div>
    <span className="font-bold text-[#2d3748] text-[15px] leading-tight flex-1">{label}</span>
  </button>
);

const InfoCard = ({ icon: Icon, label, bgColor, iconColor }: { icon: any; label: string; bgColor: string; iconColor: string }) => (
  <button className={`${bgColor} rounded-xl p-5 flex flex-col space-y-4 shadow-sm active:opacity-80 transition-opacity text-left w-full max-w-[240px]`}>
    <div className={iconColor}>
      <Icon size={32} strokeWidth={1.5} />
    </div>
    <span className="font-bold text-[#4a5568] text-lg leading-tight">{label}</span>
  </button>
);

export default HealthPatri;

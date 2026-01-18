import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Plus, 
  Headset,
  Stethoscope,
  ChevronRight,
  ChevronUp,
  Pencil,
  Info
} from 'lucide-react';
import { CONDITIONS_LIST } from '../constants';

interface ConditionsProps {
  onBack: () => void;
  onNavigateToAddCondition: () => void;
  onNavigateToPostPrandialGlucose: () => void;
  conditions: string[];
}

const Conditions: React.FC<ConditionsProps> = ({ 
  onBack, 
  onNavigateToAddCondition, 
  onNavigateToPostPrandialGlucose,
  conditions 
}) => {
  const [selectedConditionId, setSelectedConditionId] = useState<string | null>(null);
  const [allParametersEnabled, setAllParametersEnabled] = useState(true);

  const activeConditions = CONDITIONS_LIST.filter(c => conditions.includes(c.id));

  // Detailed Summary View for Diabetes (Type 2)
  if (selectedConditionId === 'diabetes-2') {
    return (
      <div className="min-h-screen bg-white flex flex-col animate-in slide-in-from-right duration-300 relative font-sans">
        {/* Header */}
        <header className="bg-[#26ceac] px-4 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
          <div className="flex items-center space-x-4">
            <button 
              onClick={() => setSelectedConditionId(null)}
              className="p-1 hover:bg-[#1bbba6] rounded-full transition-colors text-white active:scale-90"
            >
              <ChevronLeft size={28} />
            </button>
            <h1 className="text-[22px] font-bold text-white tracking-tight">Conditions</h1>
          </div>
          <button className="text-white p-1">
            <Pencil size={22} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto pb-24">
          <div className="p-5">
            <p className="text-[#8696a0] text-[15px] leading-relaxed font-medium mb-8">
              You can see a summary of your Conditions here by connecting with your smart devices or updating the parameters and/or reports manually.
            </p>

            <div className="w-full h-px bg-gray-100 mb-8" />

            <div className="space-y-1 mb-8">
              <h2 className="text-[22px] font-black text-[#1a202c]">Summary</h2>
              <p className="text-[13px] font-bold text-[#1a202c]">Last update: Just Now</p>
            </div>

            {/* Expanded Condition Card */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden mb-12">
              <div className="flex items-center justify-between pr-4 h-16 border-b border-gray-50">
                <div className="flex items-center h-full">
                  <div className="w-1.5 h-full bg-gray-400" />
                  <span className="ml-5 font-bold text-[#2b6cb0] text-[17px]">Diabetes (Type 2)</span>
                </div>
                <ChevronUp size={22} className="text-[#2b6cb0]" />
              </div>

              <div className="p-4 space-y-4">
                <div className="flex items-center justify-between py-2 border-b border-gray-50 pb-4">
                  <span className="text-[15px] font-bold text-gray-500">All Parameters</span>
                  <button 
                    onClick={() => setAllParametersEnabled(!allParametersEnabled)}
                    className={`w-11 h-6 rounded-full transition-colors relative ${allParametersEnabled ? 'bg-blue-300' : 'bg-gray-200'}`}
                  >
                    <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${allParametersEnabled ? 'right-1' : 'left-1'}`} />
                  </button>
                </div>

                <div className="divide-y divide-gray-100">
                  {[
                    { name: 'Post Prandial Glucose', action: onNavigateToPostPrandialGlucose },
                    { name: 'Fasting Blood Glucose' },
                    { name: 'Fasting Blood Glucose' },
                    { name: 'HbA1C' },
                    { name: 'Random Blood Glucose' }
                  ].map((param, idx) => (
                    <div 
                      key={idx} 
                      onClick={() => param.action && param.action()}
                      className="flex items-center justify-between h-14 group cursor-pointer active:bg-gray-50"
                    >
                      <div className="flex items-center h-full">
                        <div className="w-1 h-8 bg-gray-300 rounded-sm" />
                        <span className="ml-4 font-bold text-[#1a202c] text-[15px]">{param.name}</span>
                      </div>
                      <ChevronRight size={18} className="text-gray-300" />
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="w-full h-px bg-gray-100 mb-8" />

            {/* Know More Section */}
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-[20px] font-black text-[#1a202c]">Know More</h3>
              <div className="flex items-center space-x-6 text-gray-300">
                <button className="hover:text-gray-400"><ChevronLeft size={28} /></button>
                <button className="hover:text-gray-400"><ChevronRight size={28} /></button>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Support Button */}
        <div className="fixed bottom-6 right-6 z-20">
          <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100 active:scale-95 transition-transform text-[#2d3748] hover:bg-gray-50">
            <div className="relative">
              <Headset size={28} />
              <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-white rounded-full flex items-center justify-center border border-gray-200 text-[10px] font-bold">?</div>
            </div>
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white flex flex-col animate-in slide-in-from-right duration-300 relative font-sans">
      {/* Header */}
      <header className="bg-[#26ceac] px-4 py-4 flex items-center space-x-4 sticky top-0 z-10 shadow-sm">
        <button 
          onClick={onBack}
          className="p-1 hover:bg-[#1bbba6] rounded-full transition-colors text-white active:scale-90"
        >
          <ChevronLeft size={28} />
        </button>
        <h1 className="text-[22px] font-bold text-white tracking-tight">Conditions</h1>
      </header>

      <div className="p-6 flex flex-col flex-1">
        {activeConditions.length === 0 ? (
          /* Empty State Illustration */
          <div className="flex flex-col items-center">
            <p className="text-[#8696a0] text-center text-[15px] leading-relaxed font-medium mb-12 px-2">
              Check the progress of your conditions here, go ahead and add all that apply to you
            </p>

            <div className="relative w-full flex flex-col items-center justify-center mb-10 pt-4">
              <div className="w-full max-w-[320px] aspect-square relative flex items-center justify-center">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent to-gray-50/50 rounded-full scale-125 -z-10 blur-3xl opacity-50" />
                <svg viewBox="0 0 400 300" className="w-full h-full drop-shadow-sm">
                  <ellipse cx="200" cy="260" rx="140" ry="15" fill="#f0f2f5" />
                  <rect x="150" y="80" width="100" height="150" rx="4" fill="#0056b3" />
                  <rect x="165" y="100" width="55" height="10" rx="2" fill="white" opacity="0.8" />
                  <circle cx="230" cy="105" r="5" fill="white" />
                  <rect x="165" y="130" width="55" height="10" rx="2" fill="white" opacity="0.8" />
                  <circle cx="230" cy="135" r="5" fill="white" />
                  <rect x="165" y="160" width="55" height="10" rx="2" fill="white" opacity="0.8" />
                  <circle cx="230" cy="165" r="5" fill="white" />
                  <rect x="165" y="190" width="55" height="10" rx="2" fill="white" opacity="0.8" />
                  <circle cx="230" cy="195" r="5" fill="white" />
                  <rect x="240" y="50" width="30" height="30" rx="4" fill="#ffcc00" />
                  <path d="M248 65 L253 70 L262 60" stroke="white" strokeWidth="3" fill="none" strokeLinecap="round" strokeLinejoin="round" />
                  <circle cx="138" cy="95" r="8" fill="#ffcc33" />
                  <path d="M125 110 L155 110 L155 160 L125 160 Z" fill="#ffffff" stroke="#e2e8f0" strokeWidth="1" />
                  <rect x="145" y="120" width="15" height="20" rx="2" fill="#ffcc00" />
                  <path d="M155 135 L200 175" stroke="#fecaca" strokeWidth="10" strokeLinecap="round" />
                  <path d="M125 135 L115 170" stroke="#fecaca" strokeWidth="10" strokeLinecap="round" />
                  <rect x="125" y="160" width="12" height="35" fill="#1a365d" />
                  <rect x="143" y="160" width="12" height="35" fill="#1a365d" />
                  <rect x="125" y="195" width="12" height="5" rx="2" fill="white" />
                  <rect x="143" y="195" width="12" height="5" rx="2" fill="white" />
                  <rect x="240" y="210" width="30" height="20" fill="#e2e8f0" />
                  <rect x="250" y="190" width="30" height="20" fill="#cbd5e0" />
                </svg>
              </div>
            </div>

            <button 
              onClick={onNavigateToAddCondition}
              className="bg-[#38bdf8] hover:bg-[#0ea5e9] text-white px-10 py-4 rounded-xl flex items-center space-x-3 shadow-lg shadow-blue-100 transition-all active:scale-95 mb-10"
            >
              <Plus size={24} strokeWidth={3} />
              <span className="text-[17px] font-black uppercase tracking-tight">Add Condition</span>
            </button>
          </div>
        ) : (
          /* Active Conditions List */
          <div className="space-y-6 animate-in fade-in duration-500">
            <div className="flex justify-between items-center mb-2">
              <h2 className="text-xl font-bold text-gray-900">Your Conditions</h2>
              <button 
                onClick={onNavigateToAddCondition}
                className="text-[#38bdf8] font-bold text-sm flex items-center"
              >
                <Plus size={16} className="mr-1" />
                Add More
              </button>
            </div>
            
            <div className="space-y-4">
              {activeConditions.map((condition) => (
                <div 
                  key={condition.id}
                  onClick={() => setSelectedConditionId(condition.id)}
                  className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm flex items-center justify-between hover:bg-gray-50 transition-colors cursor-pointer group"
                >
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center text-teal-600">
                      <Stethoscope size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-gray-900 leading-tight">{condition.title}</h3>
                      <p className="text-xs text-[#8696a0] mt-0.5">Updated: Just Now</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-gray-300 group-hover:text-teal-400 transition-colors" />
                </div>
              ))}
            </div>

            <div className="mt-8 p-6 bg-[#ebf8ff] rounded-2xl flex items-start space-x-4">
               <div className="w-10 h-10 bg-[#38bdf8] rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <Stethoscope size={20} />
               </div>
               <div>
                  <h4 className="font-bold text-[#1a365d] mb-1">Health Tip</h4>
                  <p className="text-sm text-[#2b6cb0] leading-relaxed">
                    Consistent tracking of your symptoms helps your doctor provide a more accurate diagnosis and treatment plan.
                  </p>
               </div>
            </div>
          </div>
        )}
      </div>

      {/* Floating Support Button */}
      <div className="fixed bottom-6 right-6 z-20">
        <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100 active:scale-95 transition-transform text-[#2d3748] hover:bg-gray-50">
          <Headset size={28} />
        </button>
      </div>
    </div>
  );
};

export default Conditions;
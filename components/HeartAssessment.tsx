import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronLeft, Info, RotateCcw, Pencil, Heart, X, Undo2, 
  ChevronRight, Plus, Brain, Droplets, Share2, Copy, 
  FileText, Smartphone, MessageSquare, Check, Users, 
  Search, MoreHorizontal, UserPlus, Megaphone, CheckCircle2, Send 
} from 'lucide-react';

enum Step {
  INTRO,
  DETAILS,
  SBP_QUESTION,
  MEDICATION_QUESTION,
  SMOKING_QUESTION,
  DIABETES_QUESTION,
  CHOLESTEROL_QUESTION,
  HDL_QUESTION,
  FAMILY_HISTORY_QUESTION,
  LOCATION_QUESTION,
  RESULT,
  WHATSAPP_CONTACTS
}

interface HeartAssessmentProps {
  onBack: () => void;
}

const RulerPicker: React.FC<{ 
  initialValue: number; 
  unit: string;
  min: number;
  max: number;
  onClose: () => void; 
  onConfirm: (val: number) => void;
  subLabelRenderer?: (val: number) => string;
}> = ({ initialValue, unit, min, max, onClose, onConfirm, subLabelRenderer }) => {
  const [currentValue, setCurrentValue] = useState(initialValue);
  const scrollRef = useRef<HTMLDivElement>(null);
  const tickWidth = 10;

  useEffect(() => {
    if (scrollRef.current) {
      const scrollPos = (currentValue - min) * tickWidth;
      scrollRef.current.scrollLeft = scrollPos;
    }
  }, []);

  const handleScroll = () => {
    if (scrollRef.current) {
      const scrollLeft = scrollRef.current.scrollLeft;
      const newValue = Math.round(scrollLeft / tickWidth) + min;
      if (newValue !== currentValue && newValue >= min && newValue <= max) {
        setCurrentValue(newValue);
      }
    }
  };

  const renderRuler = () => {
    const ticks = [];
    for (let i = min; i <= max; i++) {
      const isMajor = i % 10 === 0;
      const isMid = i % 5 === 0 && !isMajor;
      ticks.push(
        <div key={i} className="flex flex-col items-center flex-shrink-0" style={{ width: tickWidth }}>
          <div className={`bg-gray-300 ${isMajor ? 'h-16 w-0.5' : isMid ? 'h-10 w-0.5' : 'h-6 w-0.5'}`} />
          {isMajor && <span className="text-[10px] text-gray-400 font-bold mt-2 select-none">{i}</span>}
        </div>
      );
    }
    return ticks;
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-end animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md mx-auto rounded-t-[3rem] p-8 pb-10 animate-in slide-in-from-bottom duration-300 shadow-2xl">
        <div className="w-12 h-1 bg-gray-100 rounded-full mx-auto mb-12"></div>
        <div className="text-center mb-10">
          <div className="flex items-baseline justify-center space-x-2">
            <span className="text-6xl font-black text-gray-900">{currentValue}</span>
            <span className="text-2xl font-bold text-gray-500">{unit}</span>
          </div>
          {subLabelRenderer && (
            <p className="text-lg font-bold text-gray-400 mt-2">{subLabelRenderer(currentValue)}</p>
          )}
        </div>
        
        <div className="relative mb-12">
          <div className="absolute left-1/2 -top-10 -translate-x-1/2 z-10 flex flex-col items-center">
            <div className="w-1 h-20 bg-[#086385] rounded-full" />
            <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[12px] border-t-[#086385] -mt-1 transform rotate-180" />
          </div>
          
          <div 
            ref={scrollRef} 
            onScroll={handleScroll} 
            className="flex overflow-x-auto hide-scrollbar snap-x cursor-grab active:cursor-grabbing pb-4" 
            style={{ paddingLeft: '50%', paddingRight: '50%' }}
          >
            <div className="flex items-start h-24">{renderRuler()}</div>
          </div>
        </div>

        <div className="flex space-x-4">
          <button 
            onClick={onClose} 
            className="flex-1 py-4 border-2 border-[#1bbba6] text-[#1bbba6] font-bold rounded-full text-lg hover:bg-teal-50 transition-colors"
          >
            Cancel
          </button>
          <button 
            onClick={() => onConfirm(currentValue)} 
            className="flex-1 py-4 bg-[#1bbba6] text-white font-bold rounded-full text-lg shadow-xl shadow-teal-100 hover:bg-[#159a89] transition-all"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

const HeartAssessment: React.FC<HeartAssessmentProps> = ({ onBack }) => {
  const [step, setStep] = useState<Step>(Step.INTRO);
  const [selectedHeight, setSelectedHeight] = useState<number | null>(null);
  const [selectedWeight, setSelectedWeight] = useState<number | null>(null);
  const [isHeightPickerOpen, setIsHeightPickerOpen] = useState(false);
  const [isWeightPickerOpen, setIsWeightPickerOpen] = useState(false);
  const [sbpValue, setSbpValue] = useState<string>('');
  const [medicationAnswer, setMedicationAnswer] = useState<string | null>(null);
  const [smokingAnswer, setSmokingAnswer] = useState<string | null>(null);
  const [diabetesAnswer, setDiabetesAnswer] = useState<string | null>(null);
  const [cholesterolValue, setCholesterolValue] = useState<string>('');
  const [hdlValue, setHdlValue] = useState<string>('50');
  const [familyHistoryAnswer, setFamilyHistoryAnswer] = useState<string | null>('No');
  const [locationAnswer, setLocationAnswer] = useState<string | null>(null);
  
  // Share Sheet State
  const [showShareSheet, setShowShareSheet] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState(false);
  const [shareToast, setShareToast] = useState<string | null>(null);
  const [selectedContacts, setSelectedContacts] = useState<string[]>([]);

  const cmToFeetInches = (cm: number) => {
    const totalInches = cm / 2.54;
    const feet = Math.floor(totalInches / 12);
    const inches = Math.round(totalInches % 12);
    return `${feet}'${inches}" Feet`;
  };

  const handleCopy = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCopyFeedback(true);
    setTimeout(() => setCopyFeedback(false), 2000);
  };

  const handleShareOptionClick = (label: string) => {
    if (label === 'WhatsApp' || label === 'WhatsApp Business') {
      setShowShareSheet(false);
      setStep(Step.WHATSAPP_CONTACTS);
      return;
    }
    
    setShareToast(`Sharing via ${label}...`);
    setTimeout(() => {
      setShareToast(null);
      setShowShareSheet(false);
    }, 1500);
  };

  const toggleContact = (id: string) => {
    setSelectedContacts(prev => 
      prev.includes(id) ? prev.filter(c => c !== id) : [...prev, id]
    );
  };

  const renderIntro = () => (
    <div className="flex flex-col min-h-screen bg-white animate-in fade-in duration-300">
      <div className="p-6">
        <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-100 rounded-full transition-colors mb-6">
          <ChevronLeft size={28} className="text-gray-900" />
        </button>
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Heart Diseases</h1>
        <p className="text-gray-800 font-medium mb-8">Are you at risk of developing heart diseases in the next 10 years?</p>
        <div className="rounded-[2rem] overflow-hidden mb-10 shadow-sm border border-gray-50">
          <img src="https://images.unsplash.com/photo-1628348068343-c6a848d2b6dd?auto=format&fit=crop&q=80&w=1000" alt="Heart Health" className="w-full h-64 object-cover" />
        </div>
        <div className="space-y-6 pr-2">
          <div className="flex space-x-3"><span className="text-sm text-gray-500 font-medium">1.</span><p className="text-sm text-gray-500">Age group 30 to 75 years, no prior CVD diagnosis.</p></div>
          <div className="flex space-x-3"><span className="text-sm text-gray-500 font-medium">2.</span><p className="text-sm text-gray-500">CVD risk score for next 10 years.</p></div>
        </div>
      </div>
      <div className="mt-auto p-6 bg-white sticky bottom-0 border-t border-gray-50">
        <button className="w-full py-4 bg-[#26ceac] text-white font-bold rounded-full text-lg shadow-xl shadow-teal-100" onClick={() => setStep(Step.DETAILS)}>Start Assessment</button>
      </div>
    </div>
  );

  const renderDetails = () => (
    <div className="flex flex-col min-h-screen bg-[#f3fbf9] animate-in slide-in-from-right duration-300">
      <div className="p-6">
        <button onClick={() => setStep(Step.INTRO)} className="p-2 -ml-2 hover:bg-white rounded-full transition-colors mb-4">
          <ChevronLeft size={28} className="text-gray-900" />
        </button>
        <p className="text-gray-800 font-medium mb-2 pr-10">Heart Health Assessment Details</p>
      </div>
      <div className="bg-white rounded-t-[3rem] p-8 shadow-2xl flex-1 space-y-8">
        <div>
          <h2 className="text-[28px] font-black mb-2 text-gray-900 leading-tight">Personal Details</h2>
          <p className="text-sm text-gray-400 font-medium">All fields are mandatory</p>
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-3">
            <label className="text-[15px] font-semibold text-gray-700 ml-1">Weight</label>
            <button onClick={() => setIsWeightPickerOpen(true)} className="w-full h-14 bg-white border border-gray-200 rounded-2xl px-4 text-left">
              <span className={`text-lg font-bold ${selectedWeight ? 'text-gray-900' : 'text-gray-300'}`}>{selectedWeight ? `${selectedWeight} kg` : '--'}</span>
            </button>
          </div>
          <div className="space-y-3">
            <label className="text-[15px] font-semibold text-gray-700 ml-1">Height</label>
            <button onClick={() => setIsHeightPickerOpen(true)} className="w-full h-14 bg-white border border-gray-200 rounded-2xl px-4 text-left">
              <span className={`text-lg font-bold ${selectedHeight ? 'text-gray-900' : 'text-gray-300'}`}>{selectedHeight ? `${selectedHeight} cm` : '--'}</span>
            </button>
          </div>
        </div>
        <button 
          className={`w-full py-4 font-bold rounded-full text-lg shadow-xl transition-all ${selectedWeight && selectedHeight ? 'bg-[#1bbba6] text-white' : 'bg-[#c8f2e9] text-[#1bbba6]'}`}
          disabled={!selectedWeight || !selectedHeight}
          onClick={() => setStep(Step.SBP_QUESTION)}
        >
          Continue
        </button>
      </div>
      {isHeightPickerOpen && <RulerPicker initialValue={selectedHeight || 153} unit="cm" min={100} max={250} onClose={() => setIsHeightPickerOpen(false)} onConfirm={(val) => { setSelectedHeight(val); setIsHeightPickerOpen(false); }} subLabelRenderer={cmToFeetInches} />}
      {isWeightPickerOpen && <RulerPicker initialValue={selectedWeight || 70} unit="kg" min={30} max={200} onClose={() => setIsWeightPickerOpen(false)} onConfirm={(val) => { setSelectedWeight(val); setIsWeightPickerOpen(false); }} />}
    </div>
  );

  const Header = ({ onBackClick }: { onBackClick: () => void }) => (
    <header className="px-6 py-6 flex items-center justify-between sticky top-0 bg-white z-20">
      <button onClick={onBackClick} className="p-1 hover:bg-gray-100 rounded-full">
        <ChevronLeft size={24} className="text-gray-900" />
      </button>
      <h2 className="text-sm font-bold text-gray-800">Heart Diseases</h2>
      <div className="flex items-center space-x-4">
        <Info size={22} className="text-gray-400" />
        <Undo2 size={22} className="text-gray-400" />
      </div>
    </header>
  );

  const renderSBPQuestion = () => (
    <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300">
      <Header onBackClick={() => setStep(Step.DETAILS)} />
      <div className="px-8 flex-1">
        <h1 className="text-[28px] font-black leading-tight text-gray-900 mb-6">What is your Systolic Blood Pressure?</h1>
        <p className="text-[15px] font-semibold text-[#ef4444] mb-8">Systolic Blood Pressure (SBP) - It is the top number in a Blood Pressure (BP) reading. For Example, if your BP is 130/70, then the top number 130 is your SBP.</p>
        <div className="relative border-b-2 border-gray-900 py-2">
          <input 
            type="number" value={sbpValue} onChange={(e) => setSbpValue(e.target.value)} placeholder="Enter SBP"
            className="w-full bg-white text-2xl font-bold outline-none"
            autoFocus
          />
        </div>
      </div>
      <div className="p-6 border-t border-gray-50 bg-white sticky bottom-0">
        <button onClick={() => setStep(Step.MEDICATION_QUESTION)} disabled={!sbpValue} className="w-full py-4 bg-[#1bbba6] text-white font-bold rounded-full text-lg shadow-xl shadow-teal-50">Continue</button>
      </div>
    </div>
  );

  const renderMedicationQuestion = () => (
    <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300">
      <Header onBackClick={() => setStep(Step.SBP_QUESTION)} />
      <div className="px-8 flex-1">
        <div className="space-y-4 mb-10 opacity-30">
          <h3 className="text-[26px] font-bold text-gray-400">What is your Systolic Blood Pressure?</h3>
          <div className="w-full py-4 border border-gray-200 rounded-full text-center font-bold text-gray-300">{sbpValue || '120'}</div>
        </div>
        <h2 className="text-[28px] font-black text-gray-900 mb-8">Are you taking any medication for high blood pressure or hypertension?</h2>
        <div className="space-y-4">
          <button onClick={() => { setMedicationAnswer('Yes'); setStep(Step.SMOKING_QUESTION); }} className="w-full py-5 border border-gray-200 rounded-full font-bold text-gray-700 text-xl hover:bg-teal-50 hover:border-teal-400 transition-all">Yes</button>
          <button onClick={() => { setMedicationAnswer('No'); setStep(Step.SMOKING_QUESTION); }} className="w-full py-5 border border-gray-200 rounded-full font-bold text-gray-700 text-xl hover:bg-teal-50 hover:border-teal-400 transition-all">No</button>
        </div>
      </div>
    </div>
  );

  const renderSmokingQuestion = () => (
    <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300">
      <Header onBackClick={() => setStep(Step.MEDICATION_QUESTION)} />
      <div className="px-8 flex-1">
        <div className="space-y-10 mb-10 opacity-30">
          <div className="space-y-3">
            <h3 className="text-[26px] font-bold text-gray-400 leading-tight">pressure or hypertension?</h3>
            <div className="w-full py-5 border border-gray-100 rounded-full text-center font-bold text-gray-200 bg-white shadow-sm mt-4">{medicationAnswer || 'No'}</div>
          </div>
        </div>
        <h2 className="text-[34px] font-black text-gray-900 mb-10">Do you smoke?</h2>
        <div className="space-y-5">
          <button onClick={() => { setSmokingAnswer('Yes'); setStep(Step.DIABETES_QUESTION); }} className="w-full py-5 border border-gray-200 rounded-full font-bold text-gray-800 text-[22px] hover:bg-teal-50 hover:border-teal-400 transition-all">Yes</button>
          <button onClick={() => { setSmokingAnswer('No'); setStep(Step.DIABETES_QUESTION); }} className="w-full py-5 border border-gray-200 rounded-full font-bold text-gray-800 text-[22px] hover:bg-teal-50 hover:border-teal-400 transition-all">No</button>
        </div>
      </div>
    </div>
  );

  const renderDiabetesQuestion = () => (
    <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300">
      <Header onBackClick={() => setStep(Step.SMOKING_QUESTION)} />
      <div className="px-8 flex-1">
        <div className="space-y-10 mb-10 opacity-30">
          <div className="space-y-3">
            <h3 className="text-[26px] font-bold text-gray-400 leading-tight">Do you smoke?</h3>
            <div className="w-full py-5 border border-gray-100 rounded-full text-center font-bold text-gray-200 bg-white shadow-sm mt-4">{smokingAnswer || 'No'}</div>
          </div>
        </div>
        <h2 className="text-[34px] font-black text-gray-900 mb-10">Do you have diabetes?</h2>
        <div className="space-y-5">
          <button onClick={() => { setDiabetesAnswer('Yes'); setStep(Step.CHOLESTEROL_QUESTION); }} className="w-full py-5 border border-gray-200 rounded-full font-bold text-gray-800 text-[22px] hover:bg-teal-50 hover:border-teal-400 transition-all">Yes</button>
          <button onClick={() => { setDiabetesAnswer('No'); setStep(Step.CHOLESTEROL_QUESTION); }} className="w-full py-5 border border-gray-200 rounded-full font-bold text-gray-800 text-[22px] hover:bg-teal-50 hover:border-teal-400 transition-all">No</button>
        </div>
      </div>
    </div>
  );

  const renderCholesterolQuestion = () => {
    const isValid = cholesterolValue !== '' && Number(cholesterolValue) >= 50 && Number(cholesterolValue) <= 500;
    return (
      <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300">
        <Header onBackClick={() => setStep(Step.DIABETES_QUESTION)} />
        <div className="px-8 flex-1 overflow-y-auto hide-scrollbar pb-32">
          <div className="space-y-12 mb-12 opacity-30">
            <div className="space-y-3">
              <h3 className="text-[32px] font-bold text-gray-300 leading-tight">Do you have diabetes?</h3>
              <div className="w-full py-5 border border-gray-100 rounded-full text-center font-bold text-gray-200 bg-white shadow-sm">{diabetesAnswer || 'No'}</div>
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-[34px] font-black leading-tight text-gray-900 tracking-tight">
              What is your recent total cholesterol value, in mg/dl? (Value should not be older than 1 year)
            </h2>
            <div className="relative border-b-2 border-gray-900 py-4">
              <input 
                type="number" 
                value={cholesterolValue} 
                onChange={(e) => setCholesterolValue(e.target.value)}
                className="w-full bg-transparent text-3xl font-bold outline-none"
                autoFocus
              />
            </div>
            <p className="text-[13px] font-semibold text-[#ef4444]">
              Total cholesterol should be in the range of 50 - 500.
            </p>
          </div>
        </div>
        <div className="p-6 flex space-x-4 bg-white sticky bottom-0 border-t border-gray-100">
          <button onClick={() => setStep(Step.HDL_QUESTION)} className="flex-1 py-4 border-2 border-gray-200 text-teal-600 font-bold rounded-full text-xl">Skip</button>
          <button onClick={() => setStep(Step.HDL_QUESTION)} disabled={!isValid} className={`flex-1 py-4 font-bold rounded-full text-xl ${isValid ? 'bg-[#c8f2e9] text-[#1bbba6]' : 'bg-gray-100 text-gray-300 cursor-not-allowed'}`}>Continue</button>
        </div>
      </div>
    );
  };

  const renderHDLQuestion = () => {
    const isValid = hdlValue !== '' && Number(hdlValue) >= 20 && Number(hdlValue) <= 150;
    return (
      <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300">
        <Header onBackClick={() => setStep(Step.CHOLESTEROL_QUESTION)} />
        <div className="px-8 flex-1 overflow-y-auto hide-scrollbar pb-32">
          <div className="space-y-12 mb-12 opacity-30">
            <div className="space-y-3">
              <h3 className="text-[32px] font-bold text-gray-300 leading-tight">What is your recent total cholesterol value, in mg/dl?</h3>
              <div className="w-full py-5 border border-gray-100 rounded-full text-center font-bold text-gray-200 bg-white shadow-sm">{cholesterolValue || '100'}</div>
            </div>
          </div>
          <div className="space-y-8">
            <h2 className="text-[34px] font-black leading-tight text-gray-900 tracking-tight">
              What is your recent HDL value, in mg/dl? (Value should not be older than 1 year)
            </h2>
            <p className="text-[14px] font-semibold text-[#ef4444] -mt-4">HDL - High Density Lipoprotein</p>
            <div className="relative border-b-2 border-gray-900 py-4">
              <input 
                type="number" value={hdlValue} onChange={(e) => setHdlValue(e.target.value)}
                className="w-full bg-transparent text-3xl font-bold outline-none"
                autoFocus
              />
            </div>
            <p className="text-[13px] font-semibold text-[#ef4444]">HDL should be in the range of 20 - 150.</p>
          </div>
        </div>
        <div className="p-6 flex space-x-4 bg-white sticky bottom-0 border-t border-gray-100">
          <button onClick={() => setStep(Step.FAMILY_HISTORY_QUESTION)} className="flex-1 py-4 border-2 border-gray-200 text-teal-600 font-bold rounded-full text-xl">Skip</button>
          <button onClick={() => setStep(Step.FAMILY_HISTORY_QUESTION)} disabled={!isValid} className={`flex-1 py-4 font-bold rounded-full text-xl ${isValid ? 'bg-[#c8f2e9] text-[#1bbba6]' : 'bg-gray-100 text-gray-300 cursor-not-allowed'}`}>Continue</button>
        </div>
      </div>
    );
  };

  const renderFamilyHistoryQuestion = () => (
    <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300">
      <Header onBackClick={() => setStep(Step.HDL_QUESTION)} />
      <div className="px-8 flex-1 overflow-y-auto hide-scrollbar pb-32">
        <div className="space-y-8 mb-10 opacity-30 select-none">
          <div className="space-y-3 relative">
            <h3 className="text-[28px] font-bold text-gray-400 leading-tight pr-8">what is your recent HDL value, in mg/dl? (Value should not be older than 1 year)</h3>
            <p className="text-[13px] font-semibold text-red-300">HDL - High Density Lipoprotein</p>
            <div className="w-full py-4 border border-gray-200 rounded-full text-center font-bold text-gray-300">{hdlValue || '50'}</div>
          </div>
        </div>
        <div className="space-y-6">
          <h2 className="text-[34px] font-black leading-tight text-gray-900 tracking-tight">
            Do you have a family history of heart attack or angina?
          </h2>
          <p className="text-[15px] font-semibold text-[#ef4444] leading-tight">
            Angina - A type of chest pain caused by reduced blood flow to the heart
          </p>
          <div className="space-y-5 pt-4">
            <button 
              onClick={() => { setFamilyHistoryAnswer('Yes'); setStep(Step.LOCATION_QUESTION); }}
              className="w-full py-5 border border-gray-200 rounded-full font-bold text-gray-800 text-2xl hover:bg-teal-50 hover:border-teal-400 transition-all"
            >
              Yes
            </button>
            <button 
              onClick={() => { setFamilyHistoryAnswer('No'); setStep(Step.LOCATION_QUESTION); }}
              className="w-full py-5 border border-gray-200 rounded-full font-bold text-gray-800 text-2xl hover:bg-teal-50 hover:border-teal-400 transition-all"
            >
              No
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderLocationQuestion = () => (
    <div className="flex flex-col min-h-screen bg-white animate-in slide-in-from-right duration-300">
      <Header onBackClick={() => setStep(Step.FAMILY_HISTORY_QUESTION)} />
      <div className="px-8 flex-1 overflow-y-auto hide-scrollbar pb-32">
        <div className="space-y-8 mb-10 opacity-30 select-none">
          <div className="space-y-3 relative">
            <h3 className="text-[28px] font-bold text-gray-400 leading-tight pr-8">what is your recent HDL value, in mg/dl? (Value should not be older than 1 year)</h3>
            <p className="text-[13px] font-semibold text-red-300">HDL - High Density Lipoprotein</p>
            <div className="w-full py-4 border border-gray-200 rounded-full text-center font-bold text-gray-300">{hdlValue || '50'}</div>
          </div>
          <div className="space-y-3 relative">
            <div className="flex justify-between items-center pr-2">
              <h3 className="text-[28px] font-bold text-gray-400 leading-tight pr-8">Do you have a family history of heart attack or angina?</h3>
              <Pencil size={20} className="text-gray-400" />
            </div>
            <p className="text-[13px] font-semibold text-red-300 leading-tight">Angina - A type of chest pain caused by reduced blood flow to the heart</p>
            <div className="w-full py-4 border border-gray-200 rounded-full text-center font-bold text-gray-300">{familyHistoryAnswer || 'No'}</div>
          </div>
        </div>

        <div className="space-y-8 pt-4">
          <h2 className="text-[34px] font-black leading-tight text-gray-900 tracking-tight">
            What is your residing location?
          </h2>
          <div className="space-y-5">
            <button 
              onClick={() => { setLocationAnswer('Rural'); setStep(Step.RESULT); }}
              className="w-full py-5 border border-gray-200 rounded-full font-bold text-gray-800 text-2xl hover:bg-teal-50 hover:border-teal-400 transition-all shadow-sm"
            >
              Rural
            </button>
            <button 
              onClick={() => { setLocationAnswer('Urban'); setStep(Step.RESULT); }}
              className="w-full py-5 border border-gray-200 rounded-full font-bold text-gray-800 text-2xl hover:bg-teal-50 hover:border-teal-400 transition-all shadow-sm"
            >
              Urban
            </button>
          </div>
        </div>
      </div>
    </div>
  );

  const renderResult = () => (
    <div className="flex flex-col min-h-screen bg-white animate-in zoom-in duration-500 overflow-x-hidden">
      <div className="p-6 text-center space-y-1">
        <h2 className="text-[20px] font-bold text-[#086385] tracking-tight">Heart Diseases(CVD) Potential Risk</h2>
        <p className="text-gray-500 font-medium">based on the input you provided</p>
      </div>

      <div className="flex flex-col items-center py-6">
        <div className="relative w-36 h-36 mb-6">
          <div className="absolute inset-0 bg-[#26ceac] rounded-full flex items-center justify-center">
            <div className="flex flex-col items-center justify-center space-y-3">
              <div className="flex space-x-6">
                <div className="w-5 h-5 bg-[#081b17] rounded-full"></div>
                <div className="w-5 h-5 bg-[#081b17] rounded-full"></div>
              </div>
              <div className="w-20 h-10 border-b-[6px] border-[#081b17] rounded-full"></div>
            </div>
          </div>
        </div>
        
        <h1 className="text-[48px] font-black text-[#26ceac] tracking-tight leading-none mb-6">Low Risk</h1>
        
        <button className="text-[#1bbba6] font-bold flex items-center text-[16px] mb-10 group">
          Important Notes <ChevronRight size={20} className="ml-1 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>

      <div className="bg-white rounded-t-[3rem] shadow-[0_-10px_40px_-15px_rgba(0,0,0,0.1)] flex-1 px-6 pt-10 pb-32">
        <div className="flex items-center mb-6 relative ml-4">
          <div className="absolute -left-12 text-gray-200">
            <Plus size={54} strokeWidth={3} />
          </div>
          <h3 className="text-[34px] font-black text-gray-900 tracking-tight">Useful Tips</h3>
        </div>
        
        <div className="relative rounded-[2.5rem] overflow-hidden shadow-2xl aspect-[4/5] bg-gray-100 mb-12">
          <img 
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800" 
            alt="Heart health" 
            className="w-full h-full object-cover" 
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent p-8 flex flex-col justify-end">
            <div className="mb-4">
              <span className="bg-[#c8f2e9] text-[#1bbba6] text-[13px] font-bold px-4 py-2 rounded-lg uppercase tracking-wider">Congratulations</span>
            </div>
            <h4 className="text-white text-[24px] font-bold leading-tight mb-3">Your risk of developing Heart related diseases is LOW</h4>
            <p className="text-gray-200 text-sm leading-relaxed font-medium">
              Please maintain a healthy lifestyle and repeat the assessment after 6 months
            </p>
          </div>
        </div>

        <section className="mb-12">
          <h3 className="text-[26px] font-black text-center px-4 leading-tight mb-8">Would you like to take another assessment?</h3>
          <div className="flex justify-around items-start">
             <ResultMiniAssessment 
               icon={<Brain size={32} className="text-[#26ceac]" />} 
               label="Migraine or TTH" 
             />
             <ResultMiniAssessment 
               icon={<div className="w-8 h-8 border-[3px] border-[#26ceac] rounded-full flex items-center justify-center"><div className="w-4 h-4 bg-[#26ceac] rounded-full"></div></div>} 
               label="Emotional Health" 
             />
             <ResultMiniAssessment 
               icon={<Droplets size={32} className="text-[#26ceac]" />} 
               label="Diabetes" 
             />
          </div>
        </section>

        <div className="bg-white border border-gray-100 rounded-[2rem] p-6 shadow-sm flex items-center justify-between relative overflow-hidden mb-12">
           <div className="space-y-2 max-w-[60%] relative z-10">
             <h4 className="font-bold text-[20px] leading-tight text-gray-900">Share this assessment</h4>
             <p className="text-sm text-gray-500 leading-relaxed">Help your loved ones get a head-start on the their Health</p>
             <button onClick={() => setShowShareSheet(true)} className="bg-[#1bbba6] text-white px-8 py-3 rounded-2xl text-[15px] font-bold flex items-center mt-4 shadow-lg shadow-teal-100 hover:scale-105 transition-transform">Share</button>
           </div>
           <div className="relative">
             <img src="https://cdni.iconscout.com/illustration/premium/thumb/man-and-woman-checking-health-report-on-mobile-illustration-download-in-svg-png-gif-file-formats--medical-smartphone-monitoring-healthcare-pack-medical-illustrations-5211027.png" className="w-32 relative z-10" alt="Share" />
           </div>
        </div>

        <div className="pt-8 opacity-60">
           <img src="https://cdni.iconscout.com/illustration/premium/thumb/family-doing-exercise-illustration-download-in-svg-png-gif-file-formats--workout-home-quarantine-healthcare-pack-medical-illustrations-5211021.png" className="w-full" alt="Active Lifestyle" />
        </div>
      </div>

      <div className="p-6 flex space-x-4 bg-white/95 backdrop-blur-sm border-t border-gray-100 fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30">
        <button onClick={onBack} className="flex-1 py-4 border-2 border-gray-200 text-[#1bbba6] font-bold rounded-full text-xl hover:bg-gray-50 transition-colors">Close</button>
        <button onClick={() => setStep(Step.DETAILS)} className="flex-1 py-4 bg-[#1bbba6] text-white font-bold rounded-full text-xl shadow-xl shadow-teal-100 hover:bg-[#159a89] transition-all">Reassess</button>
      </div>

      {showShareSheet && renderShareSheet()}
      {shareToast && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black font-bold px-8 py-4 rounded-2xl shadow-2xl animate-in zoom-in-75 duration-200 z-[110] border-2 border-[#1bbba6]">
          {shareToast}
        </div>
      )}
    </div>
  );

  const renderShareSheet = () => (
    <div className="fixed inset-0 z-[100] animate-in fade-in duration-300">
      <div className="absolute inset-0 bg-black/40" onClick={() => setShowShareSheet(false)} />
      <div 
        className="absolute bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-[#1c1c1e] rounded-t-3xl p-4 pt-2 shadow-2xl animate-in slide-in-from-bottom duration-300"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-12 h-1 bg-gray-700/50 rounded-full mx-auto mb-4" />
        <h3 className="text-white text-lg font-bold mb-4 ml-2">Sharing text</h3>
        
        <div className="bg-[#2c2c2e] rounded-2xl p-4 flex items-center space-x-4 mb-8">
          <div className="bg-gray-700/50 p-2.5 rounded-lg text-white"><FileText size={24} /></div>
          <p className="flex-1 text-gray-300 text-sm leading-snug line-clamp-2">
            Did you know? Knowing your health risk factors helps you take control...
          </p>
          <button 
            onClick={handleCopy} 
            className="text-gray-400 hover:text-white transition-colors p-2 rounded-lg hover:bg-white/5 active:scale-90 relative"
          >
             {copyFeedback ? <Check size={20} className="text-green-500" /> : <Copy size={20} />}
             {copyFeedback && <span className="absolute -top-10 left-1/2 -translate-x-1/2 bg-black text-white text-[10px] px-2 py-1 rounded whitespace-nowrap">Copied!</span>}
          </button>
        </div>
        
        <div className="flex overflow-x-auto space-x-6 pb-6 mb-4 hide-scrollbar px-2">
          <ShareContact onClick={() => handleShareOptionClick('WhatsApp')} name="seema SEEMA" img="https://i.pravatar.cc/150?u=seema" appIcon={<WhatsAppIcon className="w-5 h-5" />} />
          <ShareContact onClick={() => handleShareOptionClick('WhatsApp')} name="Charu Gupta" img="https://i.pravatar.cc/150?u=charu" appIcon={<WhatsAppIcon className="w-5 h-5" />} />
          <ShareContact onClick={() => handleShareOptionClick('WhatsApp')} name="Karan Gupta" initials="KG" color="bg-teal-800" appIcon={<WhatsAppIcon className="w-5 h-5" />} />
          <ShareContact onClick={() => handleShareOptionClick('Gmail')} name="abhishek gupta" initials="a" color="bg-purple-800" appIcon={<GmailIcon className="w-5 h-5" />} />
          <ShareContact onClick={() => handleShareOptionClick('Gmail')} name="Sanjay be..." img="https://i.pravatar.cc/150?u=sanjay" appIcon={<GmailIcon className="w-5 h-5" />} />
        </div>

        <div className="flex overflow-x-auto space-x-6 pb-4 hide-scrollbar px-2 mb-4">
          <ShareApp onClick={() => handleShareOptionClick('Quick Share')} label="Quick Share" icon={<div className="bg-blue-600 p-3 rounded-full text-white"><Smartphone size={24} /></div>} />
          <ShareApp onClick={() => handleShareOptionClick('Recall')} label="Recall" icon={<div className="bg-orange-400 p-3 rounded-full text-white"><RotateCcw size={24} /></div>} />
          <ShareApp onClick={() => handleShareOptionClick('Evernote')} label="Evernote" icon={<div className="bg-[#00a82d] p-3 rounded-full text-white font-black text-xl flex items-center justify-center w-12 h-12">E</div>} />
          <ShareApp onClick={() => handleShareOptionClick('WhatsApp')} label="WhatsApp Business" icon={<div className="bg-green-500 p-3 rounded-full text-white"><MessageSquare size={24} /></div>} />
          <ShareApp onClick={() => handleShareOptionClick('NotebookLM')} label="NotebookLM" icon={<div className="bg-white p-3 rounded-full text-black"><Brain size={24} /></div>} />
        </div>
        <div className="h-6" />
      </div>
    </div>
  );

  const renderWhatsAppContacts = () => (
    <div className="flex flex-col min-h-screen bg-[#0b141a] text-white overflow-hidden relative">
      <header className="bg-[#0b141a] px-4 py-3 flex items-center justify-between sticky top-0 z-[60] border-b border-gray-800/20 shadow-sm">
        <div className="flex items-center space-x-4">
          <button onClick={() => { setSelectedContacts([]); setStep(Step.RESULT); }} className="p-1 hover:bg-gray-800 rounded-full transition-colors active:scale-90">
            <ChevronLeft size={24} className="text-white" />
          </button>
          <div className="flex flex-col">
            <h2 className="text-lg font-medium leading-tight">
              {selectedContacts.length > 0 ? `${selectedContacts.length} selected` : 'Send to...'}
            </h2>
          </div>
        </div>
        <div className="flex items-center space-x-6">
          <UserPlus size={22} className="text-white/80" />
          <Search size={22} className="text-white/80" />
        </div>
      </header>

      <div className="flex-1 overflow-y-auto pb-40 hide-scrollbar">
        <div className={`py-1 ${selectedContacts.length > 0 ? 'opacity-50 pointer-events-none' : ''}`}>
          <WhatsAppListItem 
            icon={<div className="bg-[#00a884] p-2.5 rounded-full"><Users size={20} className="text-[#0b141a]" strokeWidth={2.5} /></div>} 
            title="My status" 
            subtitle="My contacts" 
            rightIcon={<MoreHorizontal size={20} className="text-gray-500" />}
          />
          <WhatsAppListItem 
            icon={<div className="bg-gray-100 p-2.5 rounded-full"><Megaphone size={20} className="text-[#0b141a]" strokeWidth={2.5} /></div>} 
            title="New business broadcast" 
          />
        </div>

        <section className="mt-2">
          <h3 className="px-4 py-2 text-[13px] font-medium text-[#8696a0]">Frequently contacted</h3>
          <WhatsAppListItem id="charu" avatar="https://i.pravatar.cc/150?u=charu" title="Charu Gupta" selected={selectedContacts.includes('charu')} onSelect={() => toggleContact('charu')} />
          <WhatsAppListItem id="seema" avatar="https://i.pravatar.cc/150?u=seema" title="seema SEEMA" selected={selectedContacts.includes('seema')} onSelect={() => toggleContact('seema')} />
        </section>

        <section className="mt-2">
          <h3 className="px-4 py-2 text-[13px] font-medium text-[#8696a0]">Recent chats</h3>
          <WhatsAppListItem id="nkgupta" avatar="https://i.pravatar.cc/150?u=nkgupta" title="N K Gupta" subtitle="Busy" selected={selectedContacts.includes('nkgupta')} onSelect={() => toggleContact('nkgupta')} />
          <WhatsAppListItem id="karan" initials="KG" color="bg-[#005c4b]" title="Karan Gupta" subtitle="Available" selected={selectedContacts.includes('karan')} onSelect={() => toggleContact('karan')} />
          <WhatsAppListItem id="abhishek" initials="A" color="bg-gray-700" title="Abhishek Gupta" selected={selectedContacts.includes('abhishek')} onSelect={() => toggleContact('abhishek')} />
        </section>
      </div>

      {selectedContacts.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom duration-300 pointer-events-none p-2">
           <div className="bg-[#1c2a33] p-4 rounded-2xl shadow-2xl relative pointer-events-auto border border-white/5 max-w-md mx-auto">
              <button onClick={() => setSelectedContacts([])} className="absolute top-2 right-2 text-[#8696a0] p-1.5 hover:bg-white/5 rounded-full transition-colors">
                <X size={20} />
              </button>
              
              <div className="flex items-start space-x-3 mb-4 pr-6">
                 <div className="w-14 h-14 bg-[#11d8b5] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Heart size={32} className="text-[#0b141a] fill-[#0b141a]" strokeWidth={2.5} />
                 </div>
                 <div className="flex-1 min-w-0 pt-0.5">
                    <h4 className="font-bold text-[15px] leading-tight truncate">HealthHub</h4>
                    <p className="text-[12px] text-[#8696a0] truncate">Your health companion</p>
                 </div>
              </div>

              <div className="flex items-center justify-between pt-1 border-t border-white/10">
                 <div className="flex flex-col min-w-0 flex-1 pr-4">
                    <span className="text-[13px] text-[#e9edef] font-semibold truncate">
                       {selectedContacts.length === 1 
                         ? "Charu Gupta" 
                         : `${selectedContacts.length} contacts selected`}
                    </span>
                    <span className="text-[11px] text-[#8696a0]">Tap arrow to send message</span>
                 </div>
                 <button 
                  onClick={() => { setStep(Step.RESULT); setSelectedContacts([]); }}
                  className="bg-[#00a884] p-3.5 rounded-full text-[#0b141a] shadow-xl hover:bg-[#00c096] active:scale-90 transition-all group"
                 >
                    <Send size={24} className="fill-[#0b141a] group-hover:translate-x-0.5 transition-transform" strokeWidth={2.5} />
                 </button>
              </div>
           </div>
        </div>
      )}
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case Step.INTRO: return renderIntro();
      case Step.DETAILS: return renderDetails();
      case Step.SBP_QUESTION: return renderSBPQuestion();
      case Step.MEDICATION_QUESTION: return renderMedicationQuestion();
      case Step.SMOKING_QUESTION: return renderSmokingQuestion();
      case Step.DIABETES_QUESTION: return renderDiabetesQuestion();
      case Step.CHOLESTEROL_QUESTION: return renderCholesterolQuestion();
      case Step.HDL_QUESTION: return renderHDLQuestion();
      case Step.FAMILY_HISTORY_QUESTION: return renderFamilyHistoryQuestion();
      case Step.LOCATION_QUESTION: return renderLocationQuestion();
      case Step.RESULT: return renderResult();
      case Step.WHATSAPP_CONTACTS: return renderWhatsAppContacts();
      default: return renderIntro();
    }
  };

  return <div className="max-w-md mx-auto">{renderStep()}</div>;
};

const ResultMiniAssessment = ({ icon, label }: { icon: React.ReactNode; label: string }) => (
  <button className="flex flex-col items-center space-y-4 w-28 group">
    <div className="group-hover:scale-110 transition-transform duration-300">
      {icon}
    </div>
    <span className="text-[13px] font-bold text-gray-800 text-center leading-tight">{label}</span>
  </button>
);

const WhatsAppListItem = ({ id, avatar, initials, color, icon, title, subtitle, rightIcon, business, verified, selected, onSelect }: any) => (
  <button 
    onClick={() => onSelect?.(id)}
    className={`w-full px-4 py-3 flex items-center space-x-4 transition-all text-left relative outline-none ${selected ? 'bg-[#202c33]' : 'hover:bg-white/5 active:bg-white/10'}`}
  >
    <div className="flex-shrink-0 relative">
      {avatar && <img src={avatar} className="w-12 h-12 rounded-full object-cover border border-white/5" alt={title} />}
      {initials && <div className={`w-12 h-12 rounded-full ${color} flex items-center justify-center text-white font-bold text-lg border border-white/5`}>{initials}</div>}
      {icon && icon}
      {selected && (
        <div className="absolute -bottom-1 -right-1 bg-[#00a884] rounded-full p-0.5 border-2 border-[#202c33] animate-in zoom-in duration-200">
          <Check size={12} className="text-[#0b141a]" strokeWidth={4} />
        </div>
      )}
    </div>
    <div className="flex-1 border-b border-gray-800/20 pb-3 -mb-3 min-w-0">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-1.5 min-w-0">
          <span className={`font-medium text-[16px] truncate text-[#e9edef]`}>{title}</span>
          {verified && <CheckCircle2 size={16} className="text-blue-500 fill-blue-500 text-white flex-shrink-0" />}
        </div>
        {rightIcon && <div className="flex-shrink-0">{rightIcon}</div>}
      </div>
      {subtitle && (
        <div className="flex flex-col mt-0.5">
          <span className="text-[13px] text-[#8696a0] truncate leading-tight">{subtitle}</span>
          {business && <span className="text-[9px] text-[#8696a0] font-black uppercase tracking-wider mt-1 opacity-80">BUSINESS ACCOUNT</span>}
        </div>
      )}
    </div>
  </button>
);

const ShareContact = ({ name, img, initials, color, appIcon, onClick }: any) => (
  <button 
    onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); }} 
    className="flex flex-col items-center space-y-2 flex-shrink-0 w-16 group outline-none active:scale-90 transition-transform"
  >
    <div className="relative">
      {img ? (
        <img src={img} className="w-16 h-16 rounded-full object-cover border border-gray-700 group-hover:opacity-80 transition-opacity" alt={name} />
      ) : (
        <div className={`w-16 h-16 rounded-full flex items-center justify-center text-xl font-bold text-white ${color || 'bg-gray-700'}`}>{initials}</div>
      )}
      <div className="absolute -bottom-1 -right-1 bg-[#1c1c1e] p-0.5 rounded-full ring-2 ring-[#1c1c1e]">{appIcon}</div>
    </div>
    <span className="text-[11px] text-gray-400 text-center leading-tight line-clamp-2 w-full">{name}</span>
  </button>
);

const ShareApp = ({ label, icon, onClick }: any) => (
  <button 
    onClick={(e) => { e.preventDefault(); e.stopPropagation(); onClick(); }} 
    className="flex flex-col items-center space-y-2 flex-shrink-0 w-20 group outline-none active:scale-90 transition-transform"
  >
    <div className="transform group-hover:scale-105 transition-transform">{icon}</div>
    <span className="text-[10px] text-gray-400 text-center leading-tight w-full">{label}</span>
  </button>
);

const WhatsAppIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#25D366">
    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
  </svg>
);

const GmailIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 24 24" className={className} fill="#EA4335">
    <path d="M24 5.457v13.909c0 .904-.732 1.636-1.636 1.636h-3.819V11.73L12 16.64l-6.545-4.91v9.273H1.636A1.636 1.636 0 010 19.366V5.457c0-2.023 2.309-3.178 3.927-1.964L12 9.573l8.073-6.08c1.618-1.214 3.927-.059 3.927 1.964z" />
  </svg>
);

export default HeartAssessment;
import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, Info, RotateCcw, ChevronDown, ChevronRight, X, Pencil, Brain, Heart, Share2, Activity, Copy, FileText, Smartphone, MessageSquare, Check, Users, Search, MoreHorizontal, UserPlus, Megaphone, CheckCircle2, Send, CheckCircle } from 'lucide-react';

enum Step {
  INTRO,
  DETAILS,
  QUESTION_WAIST,
  QUESTION_ACTIVITY,
  QUESTION_FAMILY,
  QUESTION_HDL,
  RESULT,
  NOTES,
  WHATSAPP_CONTACTS
}

interface DiabetesAssessmentProps {
  onBack: () => void;
  onStartHeart?: () => void;
  onStartEmotional?: () => void;
  onStartMigraine?: () => void;
}

const RulerPicker: React.FC<{ 
  initialValue: number; 
  unit: string;
  min: number;
  max: number;
  label?: string;
  onClose: () => void; 
  onConfirm: (val: number) => void;
  subLabelRenderer?: (val: number) => string;
}> = ({ initialValue, unit, min, max, label, onClose, onConfirm, subLabelRenderer }) => {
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
          {isMajor && <span className="text-[10px] text-gray-400 font-bold mt-2">{i}</span>}
        </div>
      );
    }
    return ticks;
  };

  return (
    <div className="fixed inset-0 bg-black/60 z-[60] flex items-end animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md mx-auto rounded-t-[3rem] p-8 pb-10 animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1 bg-gray-100 rounded-full mx-auto mb-12"></div>
        <div className="text-center mb-10">
          {label && <p className="text-gray-300 font-bold mb-4 uppercase tracking-widest text-sm">{label}</p>}
          <div className="flex items-baseline justify-center space-x-2">
            <span className="text-6xl font-black text-gray-900">{currentValue}</span>
            <span className="text-xl font-bold text-gray-500">{unit}</span>
          </div>
          {subLabelRenderer && <p className="text-lg font-bold text-gray-400 mt-2">{subLabelRenderer(currentValue)}</p>}
        </div>
        <div className="relative mb-12">
          <div className="absolute left-1/2 -top-8 -translate-x-1/2 z-10 flex flex-col items-center">
            <div className="w-1 h-20 bg-teal-700 rounded-full" />
            <div className="w-0 h-0 border-l-[8px] border-l-transparent border-r-[8px] border-r-transparent border-t-[10px] border-t-teal-700 -mt-1" />
          </div>
          <div ref={scrollRef} onScroll={handleScroll} className="flex overflow-x-auto hide-scrollbar snap-x cursor-grab active:cursor-grabbing" style={{ paddingLeft: '50%', paddingRight: '50%' }}>
            <div className="flex items-start">{renderRuler()}</div>
          </div>
        </div>
        <div className="flex space-x-4">
          <button onClick={onClose} className="flex-1 py-4 border-2 border-gray-100 text-teal-500 font-bold rounded-full text-lg hover:bg-gray-50 transition-colors">Cancel</button>
          <button onClick={() => onConfirm(currentValue)} className="flex-1 py-4 bg-teal-400 text-white font-bold rounded-full text-lg shadow-xl shadow-teal-100 hover:bg-teal-500 transition-all">Continue</button>
        </div>
      </div>
    </div>
  );
};

const DiabetesAssessment: React.FC<DiabetesAssessmentProps> = ({ 
  onBack, 
  onStartHeart, 
  onStartEmotional, 
  onStartMigraine 
}) => {
  const [step, setStep] = useState<Step>(Step.INTRO);
  const [hdlValue, setHdlValue] = useState('110');
  const [selectedHeight, setSelectedHeight] = useState<number>(153);
  const [selectedWeight, setSelectedWeight] = useState<number>(72);
  const [waistSelection, setWaistSelection] = useState<string>('2. 35.5 Inches - 39.0 Inches');
  const [activitySelection, setActivitySelection] = useState<string>('1. Regular exercise AND strenuous work');
  const [familySelection, setFamilySelection] = useState<string>('1. No family history of diabetes');
  const [isHeightPickerOpen, setIsHeightPickerOpen] = useState(false);
  const [isWeightPickerOpen, setIsWeightPickerOpen] = useState(false);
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
    <div className="flex flex-col min-h-screen bg-white">
      <div className="p-6">
        <button onClick={onBack} className="p-2 mb-6 hover:bg-gray-100 rounded-full transition-colors"><ChevronLeft size={28} /></button>
        <h1 className="text-4xl font-bold mb-2 text-gray-900">Diabetes</h1>
        <p className="text-gray-800 font-medium mb-8">Are you at risk of developing Type 2 Diabetes</p>
        <div className="rounded-[2.5rem] overflow-hidden mb-8 shadow-sm">
          <img src="https://images.unsplash.com/photo-1579154235828-40198282c917?auto=format&fit=crop&q=80&w=800" alt="Diabetes check" className="w-full h-64 object-cover" />
        </div>
        <ul className="space-y-4 text-sm text-gray-500 leading-relaxed mb-10">
          <li>1. Self-health check should be used for awareness purpose only</li>
          <li>2. It is intended for those without known diabetes</li>
          <li>3. This assessment is valid for users above the age of 20 years</li>
          <li>4. The content or information published in this application should not be used for the diagnosis or treatment of any health condition or disease.</li>
          <li>5. This diabetes risk score is based on simplified risk factors...</li>
        </ul>
      </div>
      <div className="mt-auto p-6 bg-white sticky bottom-0 border-t border-gray-50">
        <button onClick={() => setStep(Step.DETAILS)} className="w-full py-4 bg-teal-400 text-white font-bold rounded-full text-lg shadow-xl shadow-teal-100 hover:bg-teal-500 transition-all">Start Assessment</button>
      </div>
    </div>
  );

  const renderDetails = () => (
    <div className="flex flex-col min-h-screen bg-teal-50/30">
      <div className="p-6">
        <button onClick={() => setStep(Step.INTRO)} className="p-2 mb-4 hover:bg-white rounded-full transition-colors"><ChevronLeft size={28} /></button>
        <h1 className="text-4xl font-bold mb-2">Diabetes</h1>
        <p className="text-gray-800 font-medium mb-4">Are you at risk of developing Type 2 Diabetes</p>
        <div className="space-y-2 text-xs text-gray-500 mb-6">
          <p>1. Self-health check should be used for awareness purpose only</p>
          <div className="flex items-center space-x-1">
            <p>2. It is intended for those without known diabetes</p>
            <button className="text-teal-600 font-bold flex items-center">read more <ChevronRight size={14} /></button>
          </div>
        </div>
        <div className="flex space-x-2 mb-10 overflow-x-auto hide-scrollbar">
          <span className="px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-xs font-bold whitespace-nowrap">For Age 20 and above</span>
          <span className="px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-xs font-bold whitespace-nowrap">6 Questions</span>
          <span className="px-3 py-1.5 bg-white border border-gray-100 rounded-lg text-xs font-bold whitespace-nowrap">1 min</span>
        </div>
      </div>
      <div className="bg-white rounded-t-[3rem] p-8 shadow-2xl flex-1 space-y-8">
        <div>
          <h2 className="text-3xl font-bold mb-2 leading-tight">Let's get started with your personal details</h2>
          <p className="text-sm text-gray-400">All fields are mandatory</p>
        </div>
        <div className="border border-gray-100 rounded-3xl p-6 flex items-center justify-between shadow-sm">
          <div className="flex items-center space-x-4">
            <div className="w-14 h-14 bg-teal-50 rounded-full flex items-center justify-center text-teal-600 font-bold text-xl border-2 border-white shadow-sm">VG</div>
            <div>
              <p className="font-bold text-lg">Vikrant gupta</p>
              <p className="text-sm text-gray-400">53 Yrs, male</p>
            </div>
          </div>
          <ChevronDown className="text-teal-400" />
        </div>
        <div className="grid grid-cols-2 gap-6">
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 ml-1">Weight</label>
            <button onClick={() => setIsWeightPickerOpen(true)} className="w-full border-b-2 border-gray-100 py-3 text-left outline-none text-lg font-medium">{selectedWeight ? `${selectedWeight} kg` : 'Select'}</button>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-600 ml-1">Height</label>
            <button onClick={() => setIsHeightPickerOpen(true)} className="w-full border-b-2 border-gray-100 py-3 text-left outline-none text-lg font-medium">{selectedHeight ? `${selectedHeight} cm` : 'Select'}</button>
          </div>
        </div>
        <p className="text-[10px] text-gray-400 leading-relaxed text-center px-4">By tapping Save & Continue button you confirm your understanding and Acceptance of this <span className="text-teal-500 underline cursor-pointer">disclaimer</span></p>
        <button onClick={() => setStep(Step.QUESTION_WAIST)} className="w-full py-4 bg-teal-400 text-white font-bold rounded-full text-lg shadow-lg shadow-teal-50 hover:bg-teal-500 transition-all active:scale-95">Start Assessment</button>
      </div>
      {isHeightPickerOpen && <RulerPicker initialValue={selectedHeight} unit="cm" min={100} max={250} label="Height" onClose={() => setIsHeightPickerOpen(false)} onConfirm={(val) => { setSelectedHeight(val); setIsHeightPickerOpen(false); }} subLabelRenderer={cmToFeetInches} />}
      {isWeightPickerOpen && <RulerPicker initialValue={selectedWeight} unit="kg" min={20} max={250} label="Weight" onClose={() => setIsWeightPickerOpen(false)} onConfirm={(val) => { setSelectedWeight(val); setIsWeightPickerOpen(false); }} />}
    </div>
  );

  const renderWaistQuestion = () => (
    <div className="flex flex-col min-h-screen bg-white p-6">
      <header className="flex justify-between items-center mb-8">
        <button onClick={() => setStep(Step.DETAILS)} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><ChevronLeft size={24} /></button>
        <span className="font-bold text-gray-800 text-sm">Diabetes</span>
        <div className="flex space-x-4">
          <Info size={20} className="text-gray-400 cursor-pointer" />
          <RotateCcw size={20} className="text-gray-400 cursor-pointer" />
        </div>
      </header>
      <div className="flex justify-center mb-12">
        <div className="relative w-full max-w-xs">
           <img src="https://cdni.iconscout.com/illustration/premium/thumb/diabetes-check-up-illustration-download-in-svg-png-gif-file-formats--blood-test-doctor-patient-healthcare-pack-medical-illustrations-4545041.png" alt="Health" className="w-full" />
        </div>
      </div>
      <div className="space-y-8">
        <h2 className="text-3xl font-bold leading-tight">What is your waist circumference?</h2>
        <div className="space-y-4">
          <OptionButton text="1. Less than 35.5 Inches" onClick={() => { setWaistSelection("1. Less than 35.5 Inches"); setStep(Step.QUESTION_ACTIVITY); }} />
          <OptionButton text="2. 35.5 Inches - 39.0 Inches" onClick={() => { setWaistSelection("2. 35.5 Inches - 39.0 Inches"); setStep(Step.QUESTION_ACTIVITY); }} />
          <OptionButton text="3. More than 39.0 Inches" onClick={() => { setWaistSelection("3. More than 39.0 Inches"); setStep(Step.QUESTION_ACTIVITY); }} />
        </div>
        <button className="flex items-center text-teal-600 font-bold mx-auto hover:opacity-70 transition-opacity mt-4">Measurement Guide <ChevronRight size={18} className="ml-1" /></button>
      </div>
    </div>
  );

  const renderActivityQuestion = () => (
    <div className="flex flex-col min-h-screen bg-white p-6">
      <header className="flex justify-between items-center mb-8">
        <button onClick={() => setStep(Step.QUESTION_WAIST)} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><ChevronLeft size={24} /></button>
        <span className="font-bold text-gray-800 text-sm">Diabetes</span>
        <div className="flex space-x-4">
          <Info size={20} className="text-gray-400 cursor-pointer" />
          <RotateCcw size={20} className="text-gray-400 cursor-pointer" />
        </div>
      </header>
      <div className="space-y-12">
        <div className="space-y-4 opacity-40">
          <SummaryItem question="What is your waist circumference?" answer={waistSelection} onEdit={() => setStep(Step.QUESTION_WAIST)} />
        </div>
        <div className="space-y-8">
          <h2 className="text-3xl font-bold leading-tight">What is your physical activity level?</h2>
          <div className="space-y-4">
            <OptionButton text="1. Regular exercise AND strenuous work" onClick={() => { setActivitySelection("1. Regular exercise AND strenuous work"); setStep(Step.QUESTION_FAMILY); }} />
            <OptionButton text="2. Regular exercise OR strenuous work" onClick={() => { setActivitySelection("2. Regular exercise OR strenuous work"); setStep(Step.QUESTION_FAMILY); }} />
            <OptionButton text="3. No exercise AND sedentary work" onClick={() => { setActivitySelection("3. No exercise AND sedentary work"); setStep(Step.QUESTION_FAMILY); }} />
          </div>
        </div>
      </div>
    </div>
  );

  const renderFamilyQuestion = () => (
    <div className="flex flex-col min-h-screen bg-white p-6">
      <header className="flex justify-between items-center mb-8">
        <button onClick={() => setStep(Step.QUESTION_ACTIVITY)} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><ChevronLeft size={24} /></button>
        <span className="font-bold text-gray-800 text-sm">Diabetes</span>
        <div className="flex space-x-4">
          <Info size={20} className="text-gray-400 cursor-pointer" />
          <RotateCcw size={20} className="text-gray-400 cursor-pointer" />
        </div>
      </header>
      <div className="space-y-8">
        <div className="space-y-6 opacity-40">
          <SummaryItem question="What is your waist circumference?" answer={waistSelection} onEdit={() => setStep(Step.QUESTION_WAIST)} />
          <SummaryItem question="What is your physical activity level?" answer={activitySelection} onEdit={() => setStep(Step.QUESTION_ACTIVITY)} />
        </div>
        <div className="space-y-8">
          <h2 className="text-3xl font-bold leading-tight">Do you have a family history of diabetes?</h2>
          <div className="space-y-4">
            <OptionButton text="1. No family history of diabetes" onClick={() => { setFamilySelection("1. No family history of diabetes"); setStep(Step.QUESTION_HDL); }} />
            <OptionButton text="2. Either parent has or had diabetes" onClick={() => { setFamilySelection("2. Either parent has or had diabetes"); setStep(Step.QUESTION_HDL); }} />
            <OptionButton text="3. Both parents have or had diabetes" onClick={() => { setFamilySelection("3. Both parents have or had diabetes"); setStep(Step.QUESTION_HDL); }} />
          </div>
        </div>
      </div>
    </div>
  );

  const renderHdlQuestion = () => (
    <div className="flex flex-col min-h-screen bg-white p-6 overflow-hidden">
      <header className="flex justify-between items-center mb-6">
        <button onClick={() => setStep(Step.QUESTION_FAMILY)} className="p-2 hover:bg-gray-50 rounded-full transition-colors"><ChevronLeft size={24} /></button>
        <span className="font-bold text-gray-800 text-sm">Diabetes</span>
        <div className="flex space-x-4">
          <Info size={20} className="text-gray-400 cursor-pointer" />
          <RotateCcw size={20} className="text-gray-400 cursor-pointer" />
        </div>
      </header>

      <div className="space-y-6 flex-1 overflow-y-auto hide-scrollbar pb-32">
        <div className="space-y-6 opacity-30 select-none">
          <SummaryItem question="What is your physical activity level?" answer={activitySelection} onEdit={() => setStep(Step.QUESTION_ACTIVITY)} hidePencil />
          <SummaryItem question="Do you have a family history of diabetes?" answer={familySelection} onEdit={() => setStep(Step.QUESTION_FAMILY)} />
        </div>

        <div className="space-y-6 pt-2">
          <h2 className="text-[26px] font-black leading-tight text-gray-900">
            What is your recent HDL value, in mg/dl? (Value should not be older than 1 year)
          </h2>
          <p className="text-[12px] font-bold text-red-600">HDL - High Density Lipoprotein</p>
          
          <div className="relative border-b-2 border-gray-900 pb-2 flex items-center mt-4">
            <input 
              type="text" 
              value={hdlValue} 
              onChange={(e) => setHdlValue(e.target.value)}
              className="w-full text-2xl font-bold outline-none bg-transparent"
              placeholder="110"
              autoFocus
            />
            {hdlValue && (
              <button onClick={() => setHdlValue('')} className="bg-gray-400/80 text-white rounded-full p-1 ml-4 flex-shrink-0">
                <X size={16} />
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-auto flex space-x-4 p-6 bg-white fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-10">
        <button 
          onClick={() => setStep(Step.RESULT)}
          className="flex-1 py-4 border-2 border-gray-200 text-teal-600 font-bold rounded-full text-lg hover:bg-gray-50 transition-colors"
        >
          Skip
        </button>
        <button 
          onClick={() => setStep(Step.RESULT)}
          className="flex-1 py-4 bg-teal-400 text-white font-bold rounded-full text-lg shadow-xl shadow-teal-100 hover:bg-teal-500 transition-all active:scale-95"
        >
          Continue
        </button>
      </div>
    </div>
  );

  const renderResult = () => (
    <div className="flex flex-col min-h-screen bg-white">
      <div className="p-6 text-center space-y-1">
        <h2 className="text-[18px] font-bold text-teal-900">Type 2 Diabetes Potential</h2>
        <p className="text-gray-500 text-sm">based on the input you provided</p>
      </div>

      <div className="flex flex-col items-center py-6">
        <div className="w-32 h-32 bg-[#ffcc33] rounded-full flex flex-col items-center justify-center space-y-3 shadow-sm mb-6">
           <div className="flex space-x-6">
              <div className="w-4 h-4 bg-black rounded-full"></div>
              <div className="w-4 h-4 bg-black rounded-full"></div>
           </div>
           <div className="w-16 h-2.5 bg-black rounded-full"></div>
        </div>
        <h1 className="text-4xl font-black text-[#ffcc33] mb-4">Moderate</h1>
        
        <button onClick={() => setStep(Step.NOTES)} className="text-teal-600 font-bold flex items-center text-sm mb-10 hover:opacity-70 transition-opacity">
          Important Notes <ChevronRight size={16} className="ml-0.5" />
        </button>

        <div className="text-center text-[11px] text-gray-400 leading-tight">
          <p className="font-bold text-gray-500 mb-1">Adapted From</p>
          <p>H. A. van der Meer et al., MSKSP, 2017</p>
          <p>ICHD-3 Guidelines</p>
        </div>
      </div>

      <div className="bg-white rounded-t-[2.5rem] shadow-[0_-8px_40px_-15px_rgba(0,0,0,0.1)] px-6 pt-10 pb-32 space-y-12">
        <section>
          <h3 className="text-2xl font-bold mb-6">Useful Tips</h3>
          <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-[4/5] bg-gray-100 group">
            <img 
              src="https://images.unsplash.com/photo-1599058917233-35f91d1c4e76?auto=format&fit=crop&q=80&w=800" 
              alt="Exercise" 
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent p-6 flex flex-col justify-end items-start space-y-4">
              <span className="bg-[#80e5d4] text-teal-900 text-[10px] font-bold px-3 py-1 rounded-md uppercase tracking-wider">Physical Activities</span>
              <h4 className="text-white text-xl font-bold leading-snug max-w-[80%]">30 mins of physical activity 5 days a week</h4>
              <button className="bg-[#1bbba6] hover:bg-[#159a89] text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg transition-colors">Read Tips</button>
            </div>
          </div>
          <div className="flex justify-center space-x-2 mt-6">
            <div className="w-6 h-1.5 bg-teal-400 rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
            <div className="w-1.5 h-1.5 bg-gray-200 rounded-full"></div>
          </div>
        </section>

        <section className="space-y-8">
          <h3 className="text-2xl font-bold text-center px-4 leading-tight">Would you like to take another assessment?</h3>
          <div className="flex justify-around items-start">
             <ResultMiniAssessment 
               icon={<Brain size={24} />} 
               label="Migraine or TTH" 
               color="text-teal-400" 
               onClick={onStartMigraine}
             />
             <ResultMiniAssessment 
               icon={<div className="w-6 h-6 border-2 border-current rounded-full flex items-center justify-center"><div className="w-3 h-3 bg-current rounded-full"></div></div>} 
               label="Emotional Health" 
               color="text-teal-400" 
               onClick={onStartEmotional}
             />
             <ResultMiniAssessment 
               icon={<Heart size={24} />} 
               label="Heart Diseases" 
               color="text-teal-600" 
               onClick={onStartHeart}
             />
          </div>
        </section>

        <div className="bg-white border border-gray-100 rounded-3xl p-6 shadow-sm flex items-center justify-between relative overflow-hidden">
           <div className="space-y-2 max-w-[55%] relative z-10">
             <h4 className="font-bold text-lg leading-tight">Share this assessment</h4>
             <p className="text-xs text-gray-500 leading-relaxed">Help your loved ones get a head-start on the their Health</p>
             <button onClick={() => setShowShareSheet(true)} className="bg-[#1bbba6] text-white px-7 py-2.5 rounded-2xl text-sm font-bold flex items-center mt-4 shadow-lg shadow-teal-100 hover:scale-105 transition-transform">Share</button>
           </div>
           <div className="relative">
             <img src="https://cdni.iconscout.com/illustration/premium/thumb/man-and-woman-checking-health-report-on-mobile-illustration-download-in-svg-png-gif-file-formats--medical-smartphone-monitoring-healthcare-pack-medical-illustrations-5211027.png" className="w-28 relative z-10" alt="Share" />
           </div>
        </div>

        <div className="pt-8 opacity-40 select-none pointer-events-none">
           <img src="https://cdni.iconscout.com/illustration/premium/thumb/family-doing-exercise-illustration-download-in-svg-png-gif-file-formats--workout-home-quarantine-healthcare-pack-medical-illustrations-5211021.png" className="w-full" alt="Active Lifestyle" />
        </div>
      </div>

      <div className="mt-auto flex space-x-4 p-6 bg-white/90 backdrop-blur-md border-t border-gray-100 fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md z-30">
        <button onClick={onBack} className="flex-1 py-4 border-2 border-gray-100 text-teal-800 font-bold rounded-full text-lg hover:bg-gray-50 transition-colors">Close</button>
        <button onClick={() => setStep(Step.DETAILS)} className="flex-1 py-4 bg-[#1bbba6] text-white font-bold rounded-full text-lg shadow-xl shadow-teal-100 hover:bg-[#159a89] transition-all active:scale-95">Reassess</button>
      </div>
      {showShareSheet && renderShareSheet()}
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
          <ShareApp onClick={() => handleShareOptionClick('NotebookLM')} label="NotebookLM" icon={<div className="bg-white p-3 rounded-full text-black"><Brain size={24} /></div>} />
          <ShareApp onClick={() => handleShareOptionClick('WhatsApp')} label="WhatsApp Business" icon={<div className="bg-green-500 p-3 rounded-full text-white"><MessageSquare size={24} /></div>} />
          <ShareApp onClick={() => handleShareOptionClick('Evernote')} label="Evernote" icon={<div className="bg-[#00a82d] p-3 rounded-full text-white font-black text-xl flex items-center justify-center w-12 h-12">E</div>} />
        </div>
        <div className="h-6" />

        {shareToast && (
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white text-black font-bold px-8 py-4 rounded-2xl shadow-2xl animate-in zoom-in-75 duration-200 z-[110] border-2 border-teal-400">
            {shareToast}
          </div>
        )}
      </div>
    </div>
  );

  const renderWhatsAppContacts = () => (
    <div className="flex flex-col min-h-screen bg-[#0b141a] text-white overflow-hidden relative">
      {/* WhatsApp Header */}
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

      {/* Main List */}
      <div className="flex-1 overflow-y-auto pb-40 hide-scrollbar">
        {/* Top Options */}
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

        {/* Frequently contacted */}
        <section className="mt-2">
          <h3 className="px-4 py-2 text-[13px] font-medium text-[#8696a0]">Frequently contacted</h3>
          <WhatsAppListItem id="charu" avatar="https://i.pravatar.cc/150?u=charu" title="Charu Gupta" selected={selectedContacts.includes('charu')} onSelect={() => toggleContact('charu')} />
          <WhatsAppListItem id="seema" avatar="https://i.pravatar.cc/150?u=seema" title="seema SEEMA" selected={selectedContacts.includes('seema')} onSelect={() => toggleContact('seema')} />
          <WhatsAppListItem id="nkgupta" avatar="https://i.pravatar.cc/150?u=nkgupta" title="N K Gupta" subtitle="Busy" selected={selectedContacts.includes('nkgupta')} onSelect={() => toggleContact('nkgupta')} />
        </section>

        {/* Recent chats */}
        <section className="mt-2">
          <h3 className="px-4 py-2 text-[13px] font-medium text-[#8696a0]">Recent chats</h3>
          <WhatsAppListItem id="growthschool" avatar="https://i.pravatar.cc/150?u=growth" title="GrowthSchool Team" subtitle="~GrowthSchool Team" business selected={selectedContacts.includes('growthschool')} onSelect={() => toggleContact('growthschool')} />
          <WhatsAppListItem id="habuild" avatar="https://i.pravatar.cc/150?u=hab" title="HABUILD Support Team" subtitle="~HABUILD Support Team" business verified selected={selectedContacts.includes('habuild')} onSelect={() => toggleContact('habuild')} />
          <WhatsAppListItem id="99acres" avatar="https://i.pravatar.cc/150?u=99" title="99acres" subtitle="~99acres" business verified selected={selectedContacts.includes('99acres')} onSelect={() => toggleContact('99acres')} />
          <WhatsAppListItem id="karan" initials="KG" color="bg-[#005c4b]" title="Karan Gupta" subtitle="Available" selected={selectedContacts.includes('karan')} onSelect={() => toggleContact('karan')} />
          <WhatsAppListItem id="group_thana" avatar="https://i.pravatar.cc/150?u=group1" title="Thana bhawan group" subtitle="Charu, Gopal, nitika, Renu, Suchi, Tauji, +91 9..." selected={selectedContacts.includes('group_thana')} onSelect={() => toggleContact('group_thana')} />
          <WhatsAppListItem id="abhishek" initials="A" color="bg-gray-700" title="Abhishek Gupta" selected={selectedContacts.includes('abhishek')} onSelect={() => toggleContact('abhishek')} />
          <WhatsAppListItem id="dr_pankaj" avatar="https://i.pravatar.cc/150?u=dr" title="Dr Dr Pankaj Panwar" subtitle="At work" selected={selectedContacts.includes('dr_pankaj')} onSelect={() => toggleContact('dr_pankaj')} />
          <WhatsAppListItem id="colony" avatar="https://i.pravatar.cc/150?u=colony" title="Sukhdev Vihar Our Colony" subtitle="Dr. Abha Jyoti Parashar Doctor, Madhukar, +..." selected={selectedContacts.includes('colony')} onSelect={() => toggleContact('colony')} />
          <WhatsAppListItem id="marketing" avatar="https://i.pravatar.cc/150?u=marketing" title="Digital Marketing Masters [Delhi NCR]" subtitle="+91 78884 57850, +91 82408 13875, +91 85..." selected={selectedContacts.includes('marketing')} onSelect={() => toggleContact('marketing')} />
          <WhatsAppListItem id="dealer" avatar="https://i.pravatar.cc/150?u=dealer" title="Krishna Gupta Xbira Dealer" selected={selectedContacts.includes('dealer')} onSelect={() => toggleContact('dealer')} />
          <WhatsAppListItem id="carinfo" avatar="https://i.pravatar.cc/150?u=car" title="CarInfo" subtitle="~CarInfo" business selected={selectedContacts.includes('carinfo')} onSelect={() => toggleContact('carinfo')} />
          <WhatsAppListItem id="driver" avatar="https://i.pravatar.cc/150?u=driver" title="Ram Kumar Sarma Sarma Sarma Driver" subtitle="Sharma आरोग्यवृक्ष" selected={selectedContacts.includes('driver')} onSelect={() => toggleContact('driver')} />
          <WhatsAppListItem id="cred" avatar="https://i.pravatar.cc/150?u=cred" title="CRED" subtitle="~CRED" business verified selected={selectedContacts.includes('cred')} onSelect={() => toggleContact('cred')} />
          <WhatsAppListItem id="eureka" avatar="https://i.pravatar.cc/150?u=eureka" title="Eureka Forbes" subtitle="~Eureka Forbes" business verified selected={selectedContacts.includes('eureka')} onSelect={() => toggleContact('eureka')} />
          <WhatsAppListItem id="packing" avatar="https://i.pravatar.cc/150?u=machine" title="Samrat T Packing Machine" subtitle="Available" selected={selectedContacts.includes('packing')} onSelect={() => toggleContact('packing')} />
          <WhatsAppListItem id="justdial" avatar="https://i.pravatar.cc/150?u=just" title="Justdial" subtitle="~Justdial" business verified selected={selectedContacts.includes('justdial')} onSelect={() => toggleContact('justdial')} />
          <WhatsAppListItem id="hdfc" avatar="https://i.pravatar.cc/150?u=hdfc" title="HDFC Bank Ltd" subtitle="~HDFC Bank Ltd" business verified selected={selectedContacts.includes('hdfc')} onSelect={() => toggleContact('hdfc')} />
          <WhatsAppListItem id="nitika" avatar="https://i.pravatar.cc/150?u=nitika" title="nitika bansal" selected={selectedContacts.includes('nitika')} onSelect={() => toggleContact('nitika')} />
          <WhatsAppListItem id="packing_group" initials="P" color="bg-orange-800" title="Packaging machines" subtitle="N, Samrat, You" selected={selectedContacts.includes('packing_group')} onSelect={() => toggleContact('packing_group')} />
        </section>
      </div>

      {/* Floating Preview Card Overlay */}
      {selectedContacts.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-50 animate-in slide-in-from-bottom duration-300 pointer-events-none p-2">
           <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent -top-32 pointer-events-none" />
           
           <div className="bg-[#1c2a33] p-4 rounded-2xl shadow-2xl relative pointer-events-auto border border-white/5 max-w-md mx-auto">
              <button onClick={() => setSelectedContacts([])} className="absolute top-2 right-2 text-[#8696a0] p-1.5 hover:bg-white/5 rounded-full transition-colors">
                <X size={20} />
              </button>
              
              <div className="flex items-start space-x-3 mb-4 pr-6">
                 <div className="w-14 h-14 bg-[#11d8b5] rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg">
                    <Heart size={32} className="text-[#0b141a] fill-[#0b141a]" strokeWidth={2.5} />
                 </div>
                 <div className="flex-1 min-w-0 pt-0.5">
                    <h4 className="font-bold text-[15px] leading-tight truncate">JioHealthHub</h4>
                    <p className="text-[12px] text-[#8696a0] truncate">Your health companion</p>
                    <p className="text-[11px] text-blue-400 mt-0.5 font-medium">wa.jiohh.com</p>
                 </div>
              </div>

              <div className="bg-[#0b141a]/40 p-3 rounded-xl border border-white/5 mb-4">
                <p className="text-[13px] text-[#e9edef] leading-relaxed italic">
                  "Did you know? Knowing your health risk factors helps you take control and prevent future issues. Take this quick assessment and stay ahead of your health game"
                </p>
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

  const renderNotes = () => (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-end animate-in fade-in duration-300">
      <div className="bg-white w-full max-w-md mx-auto rounded-t-[3rem] p-8 pb-12 animate-in slide-in-from-bottom duration-300">
        <div className="w-12 h-1 bg-gray-200 rounded-full mx-auto mb-8"></div>
        <h2 className="text-3xl font-bold mb-10 leading-tight">Important Notes</h2>
        <ol className="space-y-8 text-lg text-gray-600 leading-relaxed">
          <li className="flex space-x-4"><span className="font-bold">1.</span><span>This risk calculator is to be used by users above 20 years...</span></li>
          <li className="flex space-x-4"><span className="font-bold">2.</span><span>The scoring system is based on Indian population cohort study...</span></li>
        </ol>
        <button onClick={() => setStep(Step.RESULT)} className="mt-12 w-full py-4 bg-teal-50 text-teal-600 font-bold rounded-full text-lg hover:bg-teal-100 transition-colors">Close</button>
      </div>
    </div>
  );

  const renderStep = () => {
    switch (step) {
      case Step.INTRO: return renderIntro();
      case Step.DETAILS: return renderDetails();
      case Step.QUESTION_WAIST: return renderWaistQuestion();
      case Step.QUESTION_ACTIVITY: return renderActivityQuestion();
      case Step.QUESTION_FAMILY: return renderFamilyQuestion();
      case Step.QUESTION_HDL: return renderHdlQuestion();
      case Step.RESULT: return renderResult();
      case Step.NOTES: return <>{renderResult()}{renderNotes()}</>;
      case Step.WHATSAPP_CONTACTS: return renderWhatsAppContacts();
      default: return renderIntro();
    }
  };

  return <div className="animate-in slide-in-from-right duration-300">{renderStep()}</div>;
};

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
          <span className={`font-medium text-[16px] truncate ${selected ? 'text-[#e9edef]' : 'text-[#e9edef]'}`}>{title}</span>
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

const ResultMiniAssessment = ({ icon, label, color, onClick }: { icon: React.ReactNode; label: string; color: string; onClick?: () => void }) => (
  <button 
    onClick={onClick}
    className="flex flex-col items-center space-y-4 w-24 group cursor-pointer outline-none"
  >
    <div className={`${color} group-hover:scale-110 transition-transform`}>{icon}</div>
    <span className="text-[11px] font-bold text-gray-700 text-center leading-tight">{label}</span>
  </button>
);

const SummaryItem = ({ question, answer, onEdit, hidePencil }: { question: string; answer: string; onEdit: () => void; hidePencil?: boolean }) => (
  <div className="space-y-2">
    <div className="flex justify-between items-center">
      <h3 className="text-[20px] font-bold text-gray-400">{question}</h3>
      {!hidePencil && <button onClick={onEdit} className="p-1.5 text-gray-400 hover:text-teal-500 transition-colors"><Pencil size={18} /></button>}
    </div>
    <div className="w-full py-3 px-8 border border-gray-100 rounded-full text-left font-medium text-gray-300 shadow-sm">{answer}</div>
  </div>
);

const OptionButton = ({ text, onClick }: { text: string; onClick: () => void }) => (
  <button onClick={onClick} className="w-full py-5 px-8 border-2 border-gray-100 rounded-full text-left font-bold text-gray-700 hover:border-teal-400 hover:bg-teal-50/30 transition-all text-lg active:scale-[0.98] shadow-sm">{text}</button>
);

export default DiabetesAssessment;
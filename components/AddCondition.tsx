import React, { useState, useEffect } from 'react';
import { ChevronLeft, Check } from 'lucide-react';
import { CONDITIONS_LIST } from '../constants';

interface AddConditionProps {
  onBack: () => void;
  onUpdate: (selectedIds: string[]) => void;
  initialSelected?: string[];
}

const AddCondition: React.FC<AddConditionProps> = ({ onBack, onUpdate, initialSelected = [] }) => {
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set(initialSelected));

  const toggleCondition = (id: string) => {
    const next = new Set(selectedIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    setSelectedIds(next);
  };

  const handleUpdate = () => {
    onUpdate(Array.from(selectedIds));
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col animate-in slide-in-from-right duration-300 relative font-sans">
      {/* Header */}
      <header className="bg-[#26ceac] px-4 py-4 flex items-center space-x-4 sticky top-0 z-20 shadow-sm">
        <button 
          onClick={onBack}
          className="p-1 hover:bg-[#1bbba6] rounded-full transition-colors text-white active:scale-90"
        >
          <ChevronLeft size={28} />
        </button>
        <h1 className="text-[22px] font-bold text-white tracking-tight">Add a condition</h1>
      </header>

      {/* Conditions List */}
      <div className="flex-1 p-4 space-y-4 pb-24 overflow-y-auto">
        {CONDITIONS_LIST.map((item) => (
          <div 
            key={item.id}
            onClick={() => toggleCondition(item.id)}
            className="bg-white rounded-2xl p-5 border border-gray-100 shadow-sm relative transition-all active:scale-[0.98] cursor-pointer"
          >
            <div className="pr-12">
              <h2 className="text-[17px] font-bold text-gray-900 mb-3 leading-tight">{item.title}</h2>
              <p className="text-[13px] text-gray-500 leading-relaxed mb-4">
                {item.description}
              </p>
              <div className="space-y-1">
                {item.sources.map((source, idx) => (
                  <div key={idx} className="text-[12px] font-medium text-gray-400">
                    Source : <span className="text-blue-500 underline">{source.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Checkbox */}
            <div className="absolute top-1/2 right-5 -translate-y-1/2">
              <div className={`w-6 h-6 border-2 rounded transition-colors flex items-center justify-center ${
                selectedIds.has(item.id) 
                ? 'bg-[#38bdf8] border-[#38bdf8]' 
                : 'border-gray-200 bg-white'
              }`}>
                {selectedIds.has(item.id) && <Check size={16} className="text-white" strokeWidth={3} />}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Footer / Update Button */}
      <div className="sticky bottom-0 bg-white border-t border-gray-100 p-4 z-20">
        <button 
          onClick={handleUpdate}
          className="w-full py-4 bg-[#38bdf8] hover:bg-[#0ea5e9] text-white font-black rounded-xl text-lg shadow-lg shadow-blue-50 transition-all active:scale-95 uppercase tracking-wide"
        >
          Update
        </button>
      </div>
    </div>
  );
};

export default AddCondition;
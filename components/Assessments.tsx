import React from 'react';
import { ChevronLeft } from 'lucide-react';
import { ASSESSMENTS, getIcon } from '../constants';

interface AssessmentsProps {
  onBack: () => void;
  onStartDiabetes: () => void;
  onStartHeart: () => void;
}

const Assessments: React.FC<AssessmentsProps> = ({ onBack, onStartDiabetes, onStartHeart }) => {
  return (
    <div className="animate-in slide-in-from-right duration-300 min-h-screen bg-teal-50">
      {/* Header */}
      <div className="p-6">
        <button 
          onClick={onBack}
          className="bg-white/50 p-2 rounded-full mb-8 hover:bg-white transition-colors"
        >
          <ChevronLeft size={24} />
        </button>
        <h2 className="text-3xl font-bold mb-4">Self-health assessments</h2>
        <p className="text-gray-600 leading-relaxed text-sm mb-6">
          Here are simple ways to keep track of your overall well-being and spot any potential health issues early. 
          Check out these key self-assessments to add to your routine.
        </p>
      </div>

      {/* List container */}
      <div className="bg-white rounded-t-[3rem] p-6 space-y-6 shadow-2xl min-h-[60vh]">
        {ASSESSMENTS.map((item) => (
          <div key={item.id} className="bg-white border border-gray-100 rounded-3xl p-4 flex space-x-4 shadow-sm">
            <div className={`w-16 h-16 rounded-2xl ${item.color} flex items-center justify-center flex-shrink-0`}>
              {getIcon(item.icon, 32)}
            </div>
            <div className="flex-1">
              <h3 className="text-lg font-bold mb-1">{item.title}</h3>
              <p className="text-gray-500 text-xs mb-3 leading-relaxed">{item.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                <Badge text={item.ageRange} />
                <Badge text={`${item.questions} Questions`} />
                <Badge text={`${item.timeMinutes} min`} />
              </div>

              <button 
                onClick={() => {
                  if (item.id === 'diabetes') onStartDiabetes();
                  if (item.id === 'heart') onStartHeart();
                }}
                className="w-full py-2.5 bg-teal-400 text-white font-bold rounded-xl text-sm shadow-md shadow-teal-50 hover:bg-teal-500 transition-all"
              >
                Take Assessment
              </button>
            </div>
          </div>
        ))}

        {/* Footer in Assessments */}
        <div className="pt-10 pb-20 text-center opacity-10">
          <h4 className="text-4xl font-black text-gray-900 uppercase leading-tight select-none">
            Care<br />Before<br />Cure
          </h4>
        </div>
      </div>
    </div>
  );
};

const Badge = ({ text }: { text: string }) => (
  <span className="px-2 py-1 bg-gray-50 border border-gray-100 rounded text-[10px] font-medium text-gray-500 whitespace-nowrap">
    {text}
  </span>
);

export default Assessments;
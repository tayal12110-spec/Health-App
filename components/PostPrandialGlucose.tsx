
import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Info, 
  Plus, 
  ChevronDown, 
  Headset,
  BarChart3
} from 'lucide-react';
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";
import { VitalEntry } from '../types';

interface PostPrandialGlucoseProps {
  onBack: () => void;
  onAddEntry: () => void;
  authToken: string;
}

const MOCK_GLUCOSE = [
  { _id: '10', date: '2026-01-12', time: '02:00 PM', value: '140' },
  { _id: '11', date: '2026-01-10', time: '01:30 PM', value: '135' },
];

const PostPrandialGlucose: React.FC<PostPrandialGlucoseProps> = ({ onBack, onAddEntry, authToken }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('Day');
  const [selectedDate, setSelectedDate] = useState('01/12/2026');
  const [selectedSource, setSelectedSource] = useState('All');

  const isDemo = authToken === 'demo_mode';

  // Fetching entries directly from Convex for "Post Prandial Glucose" with userId
  const queryEntries = useQuery(api.vitals.list, !isDemo ? { type: 'Post Prandial Glucose', userId: authToken } : "skip");
  
  const entries = isDemo ? MOCK_GLUCOSE : (queryEntries || []);

  return (
    <div className="min-h-screen bg-white flex flex-col animate-in slide-in-from-right duration-300 relative font-sans">
      <header className="bg-[#26ceac] px-4 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center space-x-4">
          <button 
            onClick={onBack}
            className="p-1 hover:bg-[#1bbba6] rounded-full transition-colors text-white active:scale-90"
          >
            <ChevronLeft size={28} />
          </button>
          <div className="flex items-center space-x-2">
            <h1 className="text-[20px] font-bold text-white tracking-tight">Post prandial glucose</h1>
            <Info size={18} className="text-white opacity-80" />
          </div>
        </div>
        <button 
          onClick={onAddEntry}
          className="p-1 hover:bg-[#1bbba6] rounded-full transition-colors text-white active:scale-90"
        >
          <Plus size={32} />
        </button>
      </header>

      <div className="p-5 space-y-8 flex-1 flex flex-col overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[15px] font-bold text-[#1a202c] ml-1">Select Date</label>
            <div className="relative h-12 bg-white border border-gray-200 rounded-full px-5 flex items-center justify-between shadow-sm hover:bg-gray-50 transition-colors">
              <span className="text-[15px] font-medium text-gray-700 pointer-events-none">
                {selectedDate}
              </span>
              <ChevronDown size={18} className="text-gray-400 pointer-events-none" />
              <input 
                type="date"
                onChange={(e) => setSelectedDate(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer"
              />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[15px] font-bold text-[#1a202c] ml-1">Select Source</label>
            <div className="relative h-12 bg-white border border-gray-200 rounded-full px-5 flex items-center justify-between shadow-sm hover:bg-gray-50 transition-colors">
              <span className="text-[15px] font-bold text-[#1a202c] pointer-events-none">
                {selectedSource}
              </span>
              <ChevronDown size={18} className="text-gray-400 pointer-events-none" />
              <select 
                value={selectedSource}
                onChange={(e) => setSelectedSource(e.target.value)}
                className="absolute inset-0 opacity-0 cursor-pointer"
              >
                <option value="All">All</option>
                <option value="Manual">Manual</option>
              </select>
            </div>
          </div>
        </div>

        <div className="bg-[#f2f4f7] p-1.5 rounded-xl flex items-center shadow-inner">
          {['Day', 'Week', 'Month', 'Year'].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`flex-1 py-2 text-[15px] font-bold rounded-lg transition-all ${
                selectedPeriod === period 
                ? 'bg-white text-[#1a202c] shadow-md scale-[1.02]' 
                : 'text-gray-500 hover:text-gray-700'
              }`}
            >
              {period}
            </button>
          ))}
        </div>

        {entries.length > 0 ? (
          <div className="space-y-6 flex-1 animate-in fade-in duration-500">
            <div className="flex justify-between items-center">
              <h3 className="text-lg font-bold text-[#1a202c]">History</h3>
              <button className="flex items-center space-x-2 text-[#38bdf8] font-bold text-sm">
                <BarChart3 size={18} />
                <span>View Chart</span>
              </button>
            </div>
            <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm">
              <div className="grid grid-cols-3 bg-[#f2f4f7] px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">
                <span>Date</span>
                <span className="text-center">Time</span>
                <span className="text-right">Value</span>
              </div>
              <div className="divide-y divide-gray-50 bg-white">
                {entries.map((entry: any) => (
                  <div key={entry._id} className="grid grid-cols-3 px-4 py-4 items-center">
                    <span className="text-sm font-bold text-[#1a202c]">{entry.date}</span>
                    <span className="text-center text-sm text-gray-500">{entry.time}</span>
                    <span className="text-right text-sm font-black text-teal-600">{entry.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-center space-y-8 animate-in zoom-in duration-500 pb-12">
            <div className="space-y-4 px-4">
              <h2 className="text-[20px] font-black text-[#1a202c]">No Entry for Today!</h2>
              <p className="text-[14px] font-medium text-[#8696a0] leading-relaxed">
                Looks like you haven't added any entry for today. You can add entry for Post Prandial Glucose.
              </p>
            </div>

            <button 
              onClick={onAddEntry}
              className="w-full max-w-[280px] py-4 bg-[#38bdf8] hover:bg-[#0ea5e9] text-white font-black rounded-xl shadow-lg shadow-blue-50 transition-all active:scale-95 text-md"
            >
              Add New Entry
            </button>
          </div>
        )}
      </div>

      <div className="fixed bottom-6 right-6 z-20">
        <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100 active:scale-95 transition-transform text-[#2d3748] hover:bg-gray-50">
          <div className="relative">
            <Headset size={28} />
            <span className="absolute -bottom-1 -right-1 text-[10px] font-bold bg-white rounded-full w-4 h-4 flex items-center justify-center border border-gray-200">?</span>
          </div>
        </button>
      </div>
    </div>
  );
};

export default PostPrandialGlucose;

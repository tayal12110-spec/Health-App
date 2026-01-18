
import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Info, 
  Plus, 
  ChevronDown, 
  Headset,
  BarChart3,
  List,
  ChevronRight
} from 'lucide-react';
import { useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

interface VitalDetailsProps {
  vitalName: string;
  authToken: string;
  onBack: () => void;
  onNavigateToAddEntry: () => void;
}

const MOCK_ENTRIES = [
  { _id: '1', date: '12/01/2026', time: '08:30 AM', value: '98.6' },
  { _id: '2', date: '11/01/2026', time: '09:00 AM', value: '98.4' },
  { _id: '3', date: '10/01/2026', time: '08:45 AM', value: '99.1' },
];

const VitalDetails: React.FC<VitalDetailsProps> = ({ vitalName, authToken, onBack, onNavigateToAddEntry }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('Month');
  const [selectedDate, setSelectedDate] = useState('01/12/2026');
  const [selectedSource, setSelectedSource] = useState('All');
  const [viewType, setViewType] = useState<'chart' | 'list'>('chart');
  
  const isDemo = authToken === 'demo_mode';

  // Fetch entries with userId if not demo
  const queryEntries = useQuery(api.vitals.list, !isDemo ? { type: vitalName, userId: authToken } : "skip");
  
  const entries = isDemo ? MOCK_ENTRIES : (queryEntries || []);

  const formatDateForDisplay = (dateStr: string) => {
    if (dateStr.includes('/')) return dateStr;
    if (dateStr.includes('-')) {
      const [year, month, day] = dateStr.split('-');
      return `${day}/${month}/${year}`;
    }
    return dateStr;
  };

  const renderChart = () => {
    const isMonth = selectedPeriod === 'Month';
    const weekXAxis = [
      { d: '11', day: 'Sun' }, { d: '12', day: 'Mon' }, { d: '13', day: 'Tue' },
      { d: '14', day: 'Wed' }, { d: '15', day: 'Thu' }, { d: '16', day: 'Fri' }, { d: '17', day: 'Sat' }
    ];
    const monthXAxis = [
      { d: '4', day: 'Jan' }, { d: '11', day: 'Jan' }, { d: '18', day: 'Jan' }, { d: '25', day: 'Jan' }
    ];
    const currentXAxis = isMonth ? monthXAxis : weekXAxis;
    const latestValue = entries.length > 0 ? entries[0].value : '-';

    return (
      <div className="space-y-6 animate-in fade-in duration-500">
        <div className="bg-white rounded-2xl p-4 shadow-sm border border-gray-50 flex items-start justify-between">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-[#8696a0]">
              <BarChart3 size={18} className="text-[#26ceac] opacity-50" />
              <span className="text-[13px] font-medium">Your last {vitalName}</span>
            </div>
            <div className="text-[32px] font-bold text-[#1a202c]">{latestValue}</div>
            <div className="flex items-center space-x-2 text-[#8696a0]">
              <span className="text-[15px] font-bold">{isMonth ? 'Jan 2026' : '11 - 17 Jan 2026'}</span>
              <div className="flex items-center space-x-1">
                <ChevronLeft size={18} className="cursor-pointer hover:text-teal-500" />
                <ChevronRight size={18} className="cursor-pointer hover:text-teal-500" />
              </div>
            </div>
          </div>
          <div className="flex bg-[#f2f4f7] p-1 rounded-lg">
            <button onClick={() => setViewType('chart')} className={`p-2 rounded-md transition-all ${viewType === 'chart' ? 'bg-[#38bdf8] text-white shadow-sm' : 'text-gray-400'}`}>
              <BarChart3 size={24} />
            </button>
            <button onClick={() => setViewType('list')} className={`p-2 rounded-md transition-all ${viewType === 'list' ? 'bg-white text-gray-800 shadow-sm' : 'text-gray-400'}`}>
              <List size={24} />
            </button>
          </div>
        </div>
        <div className="relative pt-8 pb-14 px-2">
          <div className="flex flex-col space-y-[45px]">
            {[0.50, 0.40, 0.30, 0.20, 0.10, '0.00'].map((val, i) => (
              <div key={i} className="flex items-center">
                <span className="w-10 text-[13px] font-bold text-gray-600">{val}</span>
                <div className="flex-1 h-px border-t border-dashed border-gray-200" />
              </div>
            ))}
          </div>
          <div className={`absolute left-10 right-0 bottom-0 flex justify-between px-2 ${isMonth ? 'px-8' : ''}`}>
            {currentXAxis.map((item, i) => (
              <div key={i} className="flex flex-col items-center">
                <span className="text-[14px] font-bold text-gray-700 leading-tight">{item.d}</span>
                <span className="text-[14px] font-bold text-gray-700 leading-tight">{item.day}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-[#f7f9fa] flex flex-col animate-in slide-in-from-right duration-300">
      <header className="bg-[#26ceac] px-4 py-4 flex items-center justify-between sticky top-0 z-10 shadow-sm">
        <div className="flex items-center space-x-4">
          <button onClick={onBack} className="p-1 hover:bg-[#1bbba6] rounded-full transition-colors text-white active:scale-90"><ChevronLeft size={28} /></button>
          <div className="flex items-center space-x-2">
            <h1 className="text-[20px] font-bold text-white tracking-tight">{vitalName}</h1>
            <Info size={18} className="text-white opacity-80" />
          </div>
        </div>
        <button onClick={onNavigateToAddEntry} className="p-1 hover:bg-[#1bbba6] rounded-full transition-colors text-white active:scale-90"><Plus size={32} /></button>
      </header>
      <div className="p-5 space-y-6 flex-1 flex flex-col overflow-y-auto">
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-[15px] font-bold text-[#1a202c] ml-1">Select Date</label>
            <div className="relative h-12 bg-white border border-gray-200 rounded-full px-5 flex items-center justify-between shadow-sm">
              <span className="text-[15px] font-medium text-gray-700">{formatDateForDisplay(selectedDate)}</span>
              <ChevronDown size={18} className="text-gray-400" />
              <input type="date" onChange={(e) => setSelectedDate(e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[15px] font-bold text-[#1a202c] ml-1">Select Source</label>
            <div className="relative h-12 bg-white border border-gray-200 rounded-full px-5 flex items-center justify-between shadow-sm">
              <span className="text-[15px] font-bold text-[#1a202c]">{selectedSource}</span>
              <ChevronDown size={18} className="text-gray-400" />
              <select value={selectedSource} onChange={(e) => setSelectedSource(e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer">
                <option value="All">All</option>
                <option value="Manual">Manual</option>
              </select>
            </div>
          </div>
        </div>
        <div className="bg-[#f2f4f7] p-1.5 rounded-xl flex items-center shadow-inner">
          {['Day', 'Week', 'Month', 'Year'].map((period) => (
            <button key={period} onClick={() => setSelectedPeriod(period)} className={`flex-1 py-2 text-[15px] font-bold rounded-lg transition-all ${selectedPeriod === period ? 'bg-white text-[#1a202c] shadow-md scale-[1.02]' : 'text-gray-500'}`}>
              {period}
            </button>
          ))}
        </div>
        {(selectedPeriod === 'Week' || selectedPeriod === 'Month') && viewType === 'chart' ? renderChart() : (
          entries.length > 0 ? (
            <div className="space-y-6 flex-1 animate-in fade-in duration-500">
              <h3 className="text-lg font-bold text-[#1a202c]">History</h3>
              <div className="overflow-hidden rounded-xl border border-gray-100 shadow-sm">
                <div className="grid grid-cols-3 bg-[#f2f4f7] px-4 py-3 text-xs font-bold text-gray-500 uppercase tracking-wider">
                  <span>Date</span> <span className="text-center">Time</span> <span className="text-right">Value</span>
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
            <div className="flex-1 flex flex-col items-center justify-center text-center space-y-6 animate-in zoom-in duration-500">
              <h2 className="text-[20px] font-black text-[#1a202c]">No Entry for Today!</h2>
              <button onClick={onNavigateToAddEntry} className="w-full max-w-[280px] py-4 bg-[#38bdf8] text-white font-black rounded-xl shadow-lg">Add New Entry</button>
            </div>
          )
        )}
      </div>
      <div className="fixed bottom-6 right-6 z-20">
        <button className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-lg border border-gray-100"><Headset size={28} /></button>
      </div>
    </div>
  );
};

export default VitalDetails;

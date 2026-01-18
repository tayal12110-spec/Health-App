
import React, { useState } from 'react';
import { 
  ChevronLeft, 
  Calendar, 
  ChevronDown, 
  Plus,
  Headset,
  Trash2
} from 'lucide-react';
import { useMutation, useQuery } from "convex/react";
import { api } from "../convex/_generated/api";

interface AddManualEntryProps {
  vitalName: string;
  authToken: string;
  onBack: () => void;
}

const MOCK_ENTRIES = [
  { _id: '1', date: '12/01/2026', time: '08:30 AM', value: '98.6' },
  { _id: '2', date: '11/01/2026', time: '09:00 AM', value: '98.4' },
];

const AddManualEntry: React.FC<AddManualEntryProps> = ({ vitalName, authToken, onBack }) => {
  const [date, setDate] = useState('2026-01-12');
  const [time, setTime] = useState('18:25');
  const [value, setValue] = useState('');
  
  const isDemo = authToken === 'demo_mode';

  const addVital = useMutation(api.vitals.add);
  const deleteVital = useMutation(api.vitals.remove);
  
  const queryEntries = useQuery(api.vitals.list, !isDemo ? { type: vitalName, userId: authToken } : "skip");
  const entries = isDemo ? MOCK_ENTRIES : (queryEntries || []);

  const formatDateForDisplay = (dateStr: string) => {
    try {
      if (dateStr.includes('Jan') || dateStr.includes('Feb') || dateStr.includes('Mar')) return dateStr;
      const d = new Date(dateStr);
      if (isNaN(d.getTime())) return dateStr;
      return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' });
    } catch { return dateStr; }
  };

  const formatTimeForDisplay = (timeStr: string) => {
    if (timeStr.includes('AM') || timeStr.includes('PM')) return timeStr;
    const [hours, minutes] = timeStr.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const displayH = h % 12 || 12;
    return `${displayH}:${minutes} ${ampm}`;
  };

  const handleAddEntry = async () => {
    if (!value) return;
    if (isDemo) {
      alert("Simulated Entry: Saved locally (Demo Mode)");
      setValue('');
      return;
    }
    await addVital({
      type: vitalName,
      value,
      date: formatDateForDisplay(date),
      time: formatTimeForDisplay(time),
      userId: authToken
    });
    setValue('');
  };

  const handleDelete = async (id: string) => {
    if (isDemo) {
      alert("Simulated Deletion (Demo Mode)");
      return;
    }
    await deleteVital({ id: id as any });
  };

  return (
    <div className="min-h-screen bg-white flex flex-col animate-in slide-in-from-right duration-300 relative font-sans">
      <header className="bg-[#26ceac] px-4 py-4 flex items-center space-x-4 sticky top-0 z-10 shadow-sm">
        <button onClick={onBack} className="p-1 hover:bg-[#1bbba6] rounded-full transition-colors text-white active:scale-90"><ChevronLeft size={28} /></button>
        <h1 className="text-[22px] font-bold text-white tracking-tight">Add Manual Entry</h1>
      </header>
      <div className="p-6 space-y-8 flex-1 overflow-y-auto pb-32">
        <div className="grid grid-cols-2 gap-x-6 gap-y-6">
          <div className="space-y-2">
            <label className="text-[17px] font-bold text-[#1a202c]">Date</label>
            <div className="relative h-12 bg-white border border-gray-200 rounded-xl px-4 flex items-center justify-between shadow-sm">
              <span className="text-[15px] font-medium text-gray-700">{formatDateForDisplay(date)}</span>
              <Calendar size={18} className="text-gray-400" />
              <input type="date" value={date} onChange={(e) => setDate(e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-[17px] font-bold text-[#1a202c]">Time</label>
            <div className="relative h-12 bg-white border border-gray-200 rounded-xl px-4 flex items-center justify-between shadow-sm">
              <span className="text-[15px] font-medium text-gray-700">{formatTimeForDisplay(time)}</span>
              <ChevronDown size={18} className="text-gray-400" />
              <input type="time" value={time} onChange={(e) => setTime(e.target.value)} className="absolute inset-0 opacity-0 cursor-pointer" />
            </div>
          </div>
          <div className="col-span-2 space-y-2">
            <label className="text-[17px] font-bold text-[#1a202c]">Value</label>
            <div className="flex items-center space-x-4">
              <input type="number" value={value} onChange={(e) => setValue(e.target.value)} className="flex-1 h-12 bg-[#f8fafb] border border-gray-100 rounded-xl px-5 text-lg font-bold outline-none" />
              <button onClick={handleAddEntry} className="w-12 h-12 rounded-xl bg-[#bae6fd] text-[#0ea5e9] flex items-center justify-center shadow-md"><Plus size={24} strokeWidth={3} /></button>
            </div>
          </div>
        </div>
        <div className="mt-8 rounded-xl overflow-hidden border border-gray-100">
          <div className="grid grid-cols-[1fr,1fr,1fr,40px] bg-[#f8fafc] px-4 py-3 text-[14px] font-bold text-gray-400">
            <span>Date</span> <span className="text-center">Time</span> <span className="text-right pr-4">Value</span> <span></span>
          </div>
          <div className="divide-y divide-gray-50 bg-white">
            {entries.map((entry: any) => (
              <div key={entry._id} className="grid grid-cols-[1fr,1fr,1fr,40px] px-4 py-4 items-center">
                <span className="text-[14px] font-bold text-[#1a202c]">{entry.date}</span>
                <span className="text-center text-[14px] font-bold text-[#1a202c]">{entry.time}</span>
                <span className="text-right pr-4 text-[14px] font-bold text-[#1a202c]">{entry.value}</span>
                <button onClick={() => handleDelete(entry._id)} className="text-gray-300 hover:text-red-400 p-1"><Trash2 size={18} /></button>
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 p-4 z-40 flex space-x-4 max-w-md mx-auto">
        <button onClick={onBack} className="flex-1 py-4 bg-[#38bdf8] text-white font-black rounded-xl text-lg shadow-lg">Done</button>
      </div>
    </div>
  );
};

export default AddManualEntry;

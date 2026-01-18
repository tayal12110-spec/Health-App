
import React, { useState, useRef, useEffect } from 'react';
import { 
  ChevronLeft, 
  Bookmark, 
  Users, 
  Search, 
  MoreVertical, 
  Tag, 
  List, 
  ArrowDownUp,
  X,
  Plus,
  Camera,
  FileText,
  Image as ImageIcon,
  Upload,
  LayoutGrid,
  AlertCircle,
  RefreshCcw
} from 'lucide-react';
import { useQuery, useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

interface AllRecordsProps {
  onBack: () => void;
  authToken: string;
}

const filters = ['Recently Added', 'Lab Reports', 'Prescriptions', 'ECG', 'Consultations', 'Others'];

const MOCK_RECORDS = [
  { _id: '1', title: 'Blood_Test_Jan26.pdf', category: 'Lab Report', date: '12/01/2026', imageUrl: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=300', isBookmarked: true },
  { _id: '2', title: 'Prescription_Dr_Smith.jpg', category: 'Prescription', date: '10/01/2026', imageUrl: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=300', isBookmarked: false },
];

const AllRecords: React.FC<AllRecordsProps> = ({ onBack, authToken }) => {
  const [activeFilter, setActiveFilter] = useState('Recently Added');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showGallerySheet, setShowGallerySheet] = useState(false);
  const [isUploading, setIsUploading] = useState(false);

  const galleryInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const isDemo = authToken === 'demo_mode';
  
  const queryRecords = useQuery(api.records.list, !isDemo ? { userId: authToken } : "skip");
  const records = isDemo ? MOCK_RECORDS : queryRecords;

  const addRecord = useMutation(api.records.add);
  const toggleBookmark = useMutation(api.records.toggleBookmark);

  const compressImage = (base64Str: string): Promise<string> => {
    return new Promise((resolve) => {
      const img = new Image();
      img.src = base64Str;
      img.onload = () => {
        const canvas = document.createElement('canvas');
        const MAX_WIDTH = 800;
        const MAX_HEIGHT = 800;
        let width = img.width;
        let height = img.height;

        if (width > height) {
          if (width > MAX_WIDTH) {
            height *= MAX_WIDTH / width;
            width = MAX_WIDTH;
          }
        } else {
          if (height > MAX_HEIGHT) {
            width *= MAX_HEIGHT / height;
            height = MAX_HEIGHT;
          }
        }
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext('2d');
        ctx?.drawImage(img, 0, 0, width, height);
        resolve(canvas.toDataURL('image/jpeg', 0.7));
      };
    });
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (isDemo) {
      alert("Upload simulation only available in demo mode.");
      setIsMenuOpen(false);
      return;
    }
    const file = e.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    const reader = new FileReader();
    
    reader.onloadend = async () => {
      try {
        const rawBase64 = reader.result as string;
        const compressedBase64 = await compressImage(rawBase64);
        
        const now = new Date();
        const formattedDate = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
        
        await addRecord({
          title: file.name || `Record_${now.getTime()}`,
          category: "Lab Report",
          date: formattedDate,
          imageUrl: compressedBase64,
          userId: authToken
        });
        
        setIsMenuOpen(false);
        setShowGallerySheet(false);
        if (e.target) e.target.value = ''; 
      } catch (err) {
        console.error("Upload failed:", err);
        alert("Upload failed. Ensure your connection to Convex is active.");
      } finally {
        setIsUploading(false);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSampleUpload = async () => {
    if (isDemo) return;
    setIsUploading(true);
    const now = new Date();
    const formattedDate = `${now.getDate().toString().padStart(2, '0')}/${(now.getMonth() + 1).toString().padStart(2, '0')}/${now.getFullYear()}`;
    try {
      await addRecord({
        title: "Sample_Report.pdf",
        category: "Lab Report",
        date: formattedDate,
        imageUrl: "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=300",
        userId: authToken
      });
      setIsMenuOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setIsUploading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex flex-col animate-in slide-in-from-right duration-300 font-sans relative overflow-hidden">
      <input type="file" ref={galleryInputRef} className="hidden" accept="image/*" onChange={handleFileUpload} />
      <input type="file" ref={cameraInputRef} className="hidden" accept="image/*" capture="environment" onChange={handleFileUpload} />

      <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-white z-20">
        <div className="flex items-center space-x-5">
          <button onClick={onBack} className="p-1 hover:bg-gray-100 rounded-full transition-colors active:scale-90">
            <ChevronLeft size={28} className="text-gray-800" />
          </button>
          <h1 className="text-[22px] font-bold text-gray-900 tracking-tight">All Records</h1>
        </div>
        <div className="flex items-center space-x-6">
          <Bookmark size={24} className="text-[#005c4b]" fill="#005c4b" />
          <Users size={24} className="text-gray-700" />
          <Search size={24} className="text-gray-700" />
        </div>
      </header>

      <div className="px-5 py-3 overflow-x-auto hide-scrollbar flex space-x-3 bg-white z-10 border-b border-gray-50">
        {filters.map((filter) => (
          <button key={filter} onClick={() => setActiveFilter(filter)} className={`px-5 py-2 rounded-full text-[14px] font-bold transition-all border ${activeFilter === filter ? 'bg-[#005c4b] text-white border-[#005c4b]' : 'bg-white text-gray-500 border-gray-200'}`}>
            {filter}
          </button>
        ))}
      </div>

      <div className={`flex-1 p-5 grid grid-cols-2 gap-x-4 gap-y-6 overflow-y-auto pb-44 transition-opacity duration-300 ${showGallerySheet ? 'opacity-20 pointer-events-none' : ''}`}>
        {records === undefined ? (
          <div className="col-span-2 flex flex-col items-center justify-center py-20 space-y-4">
             <div className="w-12 h-12 border-4 border-[#26ceac] border-t-transparent rounded-full animate-spin"></div>
             <p className="text-sm font-bold text-gray-400">Fetching records...</p>
          </div>
        ) : records.length > 0 ? (
          records.map((record: any) => (
            <RecordCard 
              key={record._id} 
              title={record.title} 
              category={record.category} 
              date={record.date} 
              img={record.imageUrl} 
              isBookmarked={record.isBookmarked} 
              onToggleBookmark={() => !isDemo && toggleBookmark({ id: record._id })} 
            />
          ))
        ) : (
          <div className="col-span-2 flex flex-col items-center justify-center py-20 text-center opacity-40">
            <ImageIcon size={48} className="text-gray-300 mb-4" />
            <p className="text-lg font-bold text-gray-500">No records found</p>
            {!isDemo && <button onClick={handleSampleUpload} className="mt-4 text-teal-600 font-bold text-sm">Add sample record</button>}
          </div>
        )}
      </div>

      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-100 px-8 pt-6 pb-10 flex items-center justify-between z-[60] max-w-md mx-auto shadow-2xl">
        <button className="flex flex-col items-center space-y-2 text-[#4a5568]">
          <List size={32} strokeWidth={1.5} className="text-gray-600" />
          <span className="text-[13px] font-bold">List View</span>
        </button>
        <div className="relative flex flex-col items-center">
          <div className="absolute -top-16 left-1/2 -translate-x-1/2">
             <button onClick={() => setIsMenuOpen(!isMenuOpen)} className={`w-[78px] h-[78px] rounded-full flex items-center justify-center text-white shadow-xl border-8 border-white transition-all ring-1 ring-gray-100 ${isMenuOpen ? 'bg-[#00a8a8]' : 'bg-[#26ceac] active:scale-95'}`}>
                {isMenuOpen ? <X size={40} strokeWidth={3} /> : <Upload size={38} strokeWidth={2.5} />}
              </button>
          </div>
          <span className="mt-8 text-[13px] font-bold text-[#4a5568]">Upload Record</span>
        </div>
        <button className="flex flex-col items-center space-y-2 text-[#4a5568]">
          <ArrowDownUp size={32} strokeWidth={1.5} className="text-gray-600" />
          <span className="text-[13px] font-bold">Sort</span>
        </button>

        {isMenuOpen && (
          <div className="absolute bottom-[115px] left-0 right-0 px-10 pointer-events-none">
            <div className="flex justify-between items-end max-w-sm mx-auto">
              <button onClick={() => cameraInputRef.current?.click()} className="flex flex-col items-center space-y-3 pointer-events-auto active:scale-90 transition-transform animate-in slide-in-from-bottom-4 duration-300">
                <div className="w-18 h-18 bg-[#ebfbf8] rounded-full flex items-center justify-center text-[#26ceac] shadow-lg"><Camera size={34} strokeWidth={2.5} /></div>
                <span className="text-[15px] font-bold text-[#4a5568]">Camera</span>
              </button>
              <button className="flex flex-col items-center space-y-3 pointer-events-auto active:scale-90 transition-transform -translate-y-12 animate-in slide-in-from-bottom-8 duration-500">
                <div className="w-18 h-18 bg-[#ebfbf8] rounded-full flex items-center justify-center text-[#26ceac] shadow-lg"><FileText size={34} strokeWidth={2.5} /></div>
                <span className="text-[15px] font-bold text-[#4a5568]">PDF</span>
              </button>
              <button onClick={() => galleryInputRef.current?.click()} className="flex flex-col items-center space-y-3 pointer-events-auto active:scale-90 transition-transform animate-in slide-in-from-bottom-4 duration-300">
                <div className="w-18 h-18 bg-[#ebfbf8] rounded-full flex items-center justify-center text-[#26ceac] shadow-lg"><ImageIcon size={34} strokeWidth={2.5} /></div>
                <span className="text-[15px] font-bold text-[#4a5568]">Gallery</span>
              </button>
            </div>
          </div>
        )}
      </div>

      {isUploading && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/20 backdrop-blur-sm">
          <div className="bg-white p-10 rounded-[2.5rem] shadow-2xl flex flex-col items-center space-y-5 border border-gray-100">
            <div className="w-14 h-14 border-4 border-[#26ceac] border-t-transparent rounded-full animate-spin" />
            <p className="font-black text-xl text-gray-900 text-center">Optimizing & Uploading...</p>
          </div>
        </div>
      )}
    </div>
  );
};

const RecordCard = ({ title, category, date, img, isBookmarked, onToggleBookmark }: any) => (
  <div className="bg-white rounded-[2rem] p-4 border border-gray-100 shadow-sm flex flex-col relative animate-in zoom-in-95 duration-300">
    <div className="flex justify-between items-start mb-4">
      <div className="w-16 h-16 rounded-xl overflow-hidden border border-gray-50 bg-gray-50 flex items-center justify-center">
        {img ? <img src={img} alt="Preview" className="w-full h-full object-cover" /> : <FileText size={24} className="text-gray-300" />}
      </div>
      <div className="flex space-x-2">
        <button onClick={onToggleBookmark} className="p-1.5 hover:bg-gray-50 rounded-lg transition-colors">
          <Bookmark size={24} className={isBookmarked ? "text-[#005c4b] fill-[#005c4b]" : "text-gray-400"} />
        </button>
        <button className="p-1.5 text-gray-400"><MoreVertical size={24} /></button>
      </div>
    </div>
    <div className="flex-1 space-y-3">
      <h4 className="font-bold text-gray-900 text-[17px] leading-tight line-clamp-2 min-h-[44px]">{title}</h4>
      <button className="flex items-center space-x-1.5 text-[#00a8a8] font-bold text-[14px]">
        <Tag size={16} fill="#00a8a8" className="rotate-90" />
        <span>Add Tags</span>
      </button>
    </div>
    <div className="pt-4 mt-2 border-t border-gray-50 space-y-0.5">
      <p className="text-[#8b5cf6] text-[13px] font-bold">{category}</p>
      <span className="text-[12px] font-bold text-gray-300">{date}</span>
    </div>
  </div>
);

export default AllRecords;

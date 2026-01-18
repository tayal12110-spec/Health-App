
import React from 'react';
import { 
  Search, 
  ChevronDown, 
  Upload, 
  ListTodo, 
  Bookmark, 
  ShieldCheck, 
  MoreVertical, 
  Tag, 
  FlaskConical, 
  Activity, 
  Pill, 
  UserPlus, 
  Award, 
  ArrowRight,
  Headset
} from 'lucide-react';

interface RecordsProps {
  onNavigateToLabs: () => void;
}

const Records: React.FC<RecordsProps> = ({ onNavigateToLabs }) => {
  return (
    <div className="min-h-screen bg-white animate-in fade-in duration-500 pb-24 font-sans">
      {/* Header */}
      <header className="px-6 py-4 flex items-center justify-between sticky top-0 bg-[#f3fbf9] z-30">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-full bg-white border border-[#26ceac] flex items-center justify-center text-[#26ceac] font-bold text-sm shadow-sm">
            VG
          </div>
          <button className="flex items-center space-x-1 group">
            <span className="text-[17px] font-bold text-gray-800">Vikrant</span>
            <ChevronDown size={18} className="text-gray-400 group-hover:text-gray-600" />
          </button>
        </div>
        <button className="p-2 text-gray-800 hover:bg-gray-100 rounded-full transition-colors">
          <Search size={22} />
        </button>
      </header>

      {/* Main Action Buttons */}
      <div className="bg-[#f3fbf9] px-6 pb-8 flex justify-around items-center">
        <ActionCircle icon={Upload} label="Upload Report" />
        <ActionCircle icon={ListTodo} label="View All" onClick={onNavigateToLabs} />
        <ActionCircle icon={Bookmark} label="Bookmarked" />
      </div>

      {/* Security Banner */}
      <div className="px-6 -mt-4 mb-10">
        <div className="bg-white rounded-full border border-[#d1fae5] px-6 py-2.5 flex items-center space-x-3 shadow-sm shadow-[#d1fae5]/50">
          <div className="w-7 h-7 bg-[#26ceac] rounded-full flex items-center justify-center text-white">
            <ShieldCheck size={16} strokeWidth={2.5} />
          </div>
          <span className="text-[14px] font-medium text-gray-700">Your health data is 100% private & secure</span>
        </div>
      </div>

      {/* Recently Added Section */}
      <section className="mb-10">
        <div className="px-6 flex justify-between items-center mb-6">
          <h3 className="text-[22px] font-black text-gray-900 tracking-tight">Recently Added</h3>
          <button onClick={onNavigateToLabs} className="text-[#26ceac] text-[15px] font-bold hover:underline">View All</button>
        </div>
        
        <div className="flex overflow-x-auto space-x-5 px-6 pb-6 hide-scrollbar snap-x">
          <ReportCard 
            title="Darshna_Gurjar_Invoice.pdf" 
            category="Lab Report" 
            date="12/01/2026" 
            img="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=400"
          />
          <ReportCard 
            title="1768011599120.png" 
            category="Lab Report" 
            date="10/01/2026" 
            img="https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=400"
          />
        </div>
      </section>

      {/* Health Reports Categories */}
      <section className="mb-12">
        <div className="px-6 mb-6">
          <h3 className="text-[22px] font-black text-gray-900 tracking-tight">Health Reports</h3>
          <p className="text-[14px] font-medium text-gray-500 mt-0.5">Identify potential risks of developing a condition</p>
        </div>
        
        <div className="px-6">
          <div className="bg-white rounded-[2.5rem] border border-gray-100 p-8 shadow-xl shadow-gray-100/50">
            <div className="grid grid-cols-3 gap-y-10 gap-x-4">
              <ReportCategory icon={FlaskConical} label="Labs" color="text-[#26ceac]" onClick={onNavigateToLabs} />
              <ReportCategory icon={Activity} label="ECG Reports" color="text-[#26ceac]" />
              <ReportCategory icon={Pill} label="Prescriptions" color="text-[#26ceac]" />
              <ReportCategory icon={UserPlus} label="Consultations" color="text-[#26ceac]" />
              <ReportCategory icon={Award} label="Certificates" color="text-[#26ceac]" />
              <button onClick={onNavigateToLabs} className="flex flex-col items-center space-y-3 group">
                <div className="w-14 h-14 bg-[#26ceac] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#26ceac]/20 group-hover:scale-105 transition-transform">
                  <ArrowRight size={24} />
                </div>
                <span className="text-[13px] font-bold text-gray-800">View All</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <div className="px-6 mb-12">
        <div className="relative rounded-[2.5rem] overflow-hidden aspect-[4/5] shadow-2xl group">
          <img 
            src="https://images.unsplash.com/photo-1512428559083-a40ea9053fb9?auto=format&fit=crop&q=80&w=1000" 
            alt="Manage Health" 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />
          {/* Overlay mask to match UI */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent p-10 flex flex-col justify-end">
            <h4 className="text-white text-[28px] font-black leading-tight mb-6">
              MANAGE your HEALTH in 3 simple steps
            </h4>
            <div className="space-y-4 mb-8">
              <PromoStep number="1" text="Regularly check key health metrics" />
              <PromoStep number="2" text="Keep track of your condition" />
              <PromoStep number="3" text="Make well informed choices" />
            </div>
            <button className="w-full py-4 bg-[#7dd3fc] text-[#0369a1] font-black rounded-2xl shadow-xl transition-transform active:scale-95 text-lg">
              Learn more about HealthPatri
            </button>
          </div>
        </div>
      </div>

      {/* Large Decorative Footer Text */}
      <div className="text-center py-12 px-6">
        <h5 className="text-[64px] font-black text-[#f1f5f9] leading-none uppercase select-none pointer-events-none tracking-tighter">
          Live Well<br />Feel Well
        </h5>
      </div>

      {/* Floating Action Button */}
      <div className="fixed bottom-24 right-6 z-40">
        <button className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-2xl border border-gray-100 active:scale-90 transition-transform text-gray-800 group relative">
          <Headset size={30} />
          <div className="absolute bottom-4 right-4 bg-white rounded-full w-4 h-4 flex items-center justify-center border border-gray-200 text-[10px] font-bold">
            ?
          </div>
        </button>
      </div>
    </div>
  );
};

const ActionCircle = ({ icon: Icon, label, onClick }: { icon: any; label: string; onClick?: () => void }) => (
  <button onClick={onClick} className="flex flex-col items-center space-y-3 group">
    <div className="w-16 h-16 bg-[#26ceac] rounded-full flex items-center justify-center text-white shadow-lg shadow-[#26ceac]/30 group-hover:scale-105 transition-transform">
      <Icon size={30} strokeWidth={2.5} />
    </div>
    <span className="text-[13px] font-black text-gray-800 tracking-tight leading-tight max-w-[64px] text-center">
      {label}
    </span>
  </button>
);

const ReportCard = ({ title, category, date, img }: { title: string; category: string; date: string; img: string }) => (
  <div className="min-w-[210px] bg-white rounded-3xl p-4 shadow-xl shadow-gray-200/50 border border-gray-50 snap-center">
    <div className="relative mb-4 rounded-2xl overflow-hidden aspect-[4/3]">
      <img src={img} alt="Preview" className="w-full h-full object-cover" />
      <div className="absolute top-2 right-2 flex space-x-1">
        <button className="p-1.5 bg-white/20 backdrop-blur-md rounded-lg text-white">
          <Bookmark size={16} />
        </button>
        <button className="p-1.5 bg-white/20 backdrop-blur-md rounded-lg text-white">
          <MoreVertical size={16} />
        </button>
      </div>
    </div>
    <h4 className="font-bold text-gray-900 text-[15px] leading-tight mb-3 line-clamp-2">{title}</h4>
    <button className="flex items-center space-x-2 text-[#26ceac] font-bold text-xs mb-4">
      <Tag size={14} className="fill-[#26ceac]" />
      <span>Add Tags</span>
    </button>
    <div className="pt-3 border-t border-gray-50">
      <p className="text-[#a855f7] text-[12px] font-bold">{category}</p>
      <div className="flex justify-between items-center mt-0.5">
        <span className="text-[11px] font-medium text-gray-400">by User</span>
        <span className="text-[11px] font-bold text-gray-300">{date}</span>
      </div>
    </div>
  </div>
);

const ReportCategory = ({ icon: Icon, label, color, onClick }: { icon: any; label: string; color: string; onClick?: () => void }) => (
  <button onClick={onClick} className="flex flex-col items-center space-y-3 group">
    <div className={`w-14 h-14 bg-[#f0f9f6] rounded-full flex items-center justify-center ${color} group-hover:scale-105 transition-transform`}>
      <Icon size={26} strokeWidth={2} />
    </div>
    <span className="text-[13px] font-bold text-gray-800 text-center leading-tight">{label}</span>
  </button>
);

const PromoStep = ({ number, text }: { number: string; text: string }) => (
  <div className="flex items-center space-x-3">
    <span className="text-white text-[15px] font-bold">{number}.</span>
    <p className="text-white text-[15px] font-medium">{text}</p>
  </div>
);

export default Records;

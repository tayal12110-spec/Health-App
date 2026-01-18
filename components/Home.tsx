import React from 'react';
import { Bell, User, Plus, ChevronRight, MessageSquare, Mail, HelpCircle } from 'lucide-react';
import { HEALTH_BYTES, getIcon } from '../constants';

interface HomeProps {
  onNavigateToAssessments: () => void;
  onNavigateToRecords: () => void;
  onNavigateToHealthPatri: () => void;
}

const Home: React.FC<HomeProps> = ({ onNavigateToAssessments, onNavigateToRecords, onNavigateToHealthPatri }) => {
  return (
    <div className="animate-in fade-in duration-500">
      {/* Hero Header */}
      <div className="bg-gradient-to-br from-teal-500 via-teal-400 to-green-300 px-6 pt-6 pb-12 rounded-b-[3rem] relative shadow-lg">
        <header className="flex justify-between items-center mb-10 text-white">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-bold tracking-tight">HealthHub</h1>
          </div>
          <div className="flex items-center space-x-3">
            <button className="bg-white/20 p-2 rounded-full backdrop-blur-sm hover:bg-white/30 transition-colors">
              <Bell size={20} />
            </button>
            <div className="bg-white text-teal-600 font-bold px-3 py-1.5 rounded-full text-sm shadow-sm ring-2 ring-white/50">
              VG
            </div>
          </div>
        </header>

        <div className="flex justify-between items-start mb-12">
          <div className="space-y-1">
            <h2 className="text-4xl font-black text-white leading-tight">
              Care<br />before<br />Cure
            </h2>
          </div>
          <div className="relative">
             {/* Large Plus Icon Overlay */}
             <div className="text-white opacity-90">
                <Plus size={120} strokeWidth={4} />
             </div>
          </div>
        </div>

        {/* Hero Quick Links */}
        <div className="flex space-x-4">
          <QuickLinkCard icon="brain" label="Emotional Health" />
          <QuickLinkCard icon="droplet" label="Diabetes" />
          <QuickLinkCard icon="eye" label="Visual Sharpness" />
        </div>
      </div>

      {/* Content Section */}
      <div className="px-6 -mt-6">
        {/* Health Bytes Section */}
        <section className="mt-12 mb-8">
          <div className="flex justify-between items-end mb-4">
            <div>
              <h3 className="text-2xl font-bold">Health Bytes</h3>
              <p className="text-gray-500 text-sm">Quick tips for a healthier you</p>
            </div>
          </div>
          <div className="flex overflow-x-auto space-x-4 pb-4 hide-scrollbar snap-x snap-mandatory">
            {HEALTH_BYTES.map((byte) => (
              <div key={byte.id} className="min-w-[280px] bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100 snap-center">
                <img src={byte.imageUrl} alt={byte.title} className="h-40 w-full object-cover" />
                <div className="p-4">
                  <h4 className="font-bold text-lg mb-1">{byte.title}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{byte.description}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Self-Health Checks Grid */}
        <section className="mb-8">
          <div className="mb-4">
            <h3 className="text-2xl font-bold">Self-Health Checks</h3>
            <p className="text-gray-500 text-sm">Identify potential risks of developing a condition</p>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="grid grid-cols-3 gap-6">
              <HealthCheckIcon icon="droplet" label="Diabetes" color="text-teal-500" />
              <HealthCheckIcon icon="heart" label="Heart Disease" color="text-teal-500" />
              <HealthCheckIcon icon="brain" label="Emotional Health" color="text-teal-500" />
              <HealthCheckIcon icon="activity" label="Migraine" color="text-teal-500" />
              <HealthCheckIcon icon="activity" label="PCOS" color="text-teal-500" />
              <button 
                onClick={onNavigateToAssessments}
                className="flex flex-col items-center space-y-2 group"
              >
                <div className="w-12 h-12 rounded-full bg-teal-500 text-white flex items-center justify-center transition-transform group-hover:scale-110 shadow-lg shadow-teal-100">
                  <ChevronRight size={24} />
                </div>
                <span className="text-xs font-semibold text-gray-600">View All</span>
              </button>
            </div>
          </div>
        </section>

        {/* Health Records Banner */}
        <section className="mb-8">
          <div className="mb-4">
            <h3 className="text-2xl font-bold">Health Records</h3>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 overflow-hidden relative">
            <img src="https://picsum.photos/seed/doctor/600/300" alt="Health Records" className="w-full h-40 object-cover rounded-2xl mb-4" />
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              Securely manage, access and share your health records anytime, anywhere
            </p>
            <button 
              onClick={onNavigateToRecords}
              className="w-full py-3.5 bg-teal-400 text-white font-bold rounded-2xl shadow-lg shadow-teal-100 hover:bg-teal-500 transition-all active:scale-95 transform"
            >
              View Records
            </button>
          </div>
        </section>

        {/* Health Patri Section */}
        <section className="mb-8">
          <div className="mb-4">
            <h3 className="text-2xl font-bold">Health Patri</h3>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <img src="https://picsum.photos/seed/tracking/600/300" alt="Track Vitals" className="w-full h-40 object-cover rounded-2xl mb-4" />
            <p className="text-sm text-gray-600 mb-6 leading-relaxed">
              Track your vitals daily for color-coded interpretation of your key health indicators
            </p>
            <div className="flex justify-between items-center mb-6 px-4">
              <StatusIndicator color="bg-green-500" label="Doing Well" />
              <StatusIndicator color="bg-yellow-400" label="Borderline" />
              <StatusIndicator color="bg-red-500" label="Needs Attention" />
            </div>
            <button 
              onClick={onNavigateToHealthPatri}
              className="w-full py-3.5 bg-teal-400 text-white font-bold rounded-2xl shadow-lg shadow-teal-100 hover:bg-teal-500 transition-all"
            >
              Start Tracking
            </button>
          </div>
        </section>

        {/* Support Section */}
        <section className="mb-12">
          <div className="mb-4">
            <h3 className="text-2xl font-bold">Help and Support</h3>
            <p className="text-gray-500 text-sm">24/7 support to address your queries</p>
          </div>
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100">
            <div className="flex justify-around items-center">
              <SupportOption icon={HelpCircle} label="FAQs" color="text-teal-400" />
              <SupportOption icon={Mail} label="Email" color="text-teal-400" />
              <SupportOption icon={MessageSquare} label="WhatsApp" color="text-green-500" />
            </div>
          </div>
        </section>

        {/* Bottom Banner */}
        <div className="text-center pb-8 pt-4">
          <h4 className="text-5xl font-black text-gray-100 uppercase leading-tight select-none pointer-events-none">
            Small<br />Steps<br />Big<br />Changes
          </h4>
        </div>
      </div>
    </div>
  );
};

const QuickLinkCard = ({ icon, label }: { icon: string; label: string }) => (
  <div className="flex-1 bg-white rounded-3xl p-4 flex flex-col items-center justify-between shadow-md h-32">
    <div className="text-teal-500 p-2">
      {getIcon(icon, 32)}
    </div>
    <span className="text-[10px] font-bold text-center leading-tight uppercase tracking-wide">{label}</span>
  </div>
);

const HealthCheckIcon = ({ icon, label, color }: { icon: string; label: string; color: string }) => (
  <div className="flex flex-col items-center space-y-2">
    <div className={`w-12 h-12 rounded-full bg-teal-50 flex items-center justify-center ${color}`}>
      {getIcon(icon, 24)}
    </div>
    <span className="text-[10px] font-medium text-gray-600 text-center leading-tight">{label}</span>
  </div>
);

const StatusIndicator = ({ color, label }: { color: string; label: string }) => (
  <div className="flex flex-col items-center space-y-1">
    <div className={`w-3 h-3 rounded-full ${color}`} />
    <span className="text-[10px] font-medium text-gray-500">{label}</span>
  </div>
);

const SupportOption = ({ icon: Icon, label, color }: { icon: any; label: string; color: string }) => (
  <div className="flex flex-col items-center space-y-2">
    <div className={`w-12 h-12 rounded-full bg-gray-50 flex items-center justify-center text-teal-400`}>
      <Icon size={24} />
    </div>
    <span className="text-xs font-semibold text-gray-600">{label}</span>
  </div>
);

export default Home;
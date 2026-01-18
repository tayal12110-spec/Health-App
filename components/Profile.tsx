
import React, { useState } from 'react';
import { 
  Settings, 
  Shield, 
  CreditCard, 
  History, 
  HelpCircle, 
  ChevronRight, 
  LogOut,
  Smartphone,
  CheckCircle2,
  Crown,
  Zap,
  Loader2
} from 'lucide-react';
import { useMutation } from "convex/react";
import { api } from "../convex/_generated/api";

interface ProfileProps {
  user?: any;
  onLogout: () => void;
}

const Profile: React.FC<ProfileProps> = ({ user, onLogout }) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const createOrder = useMutation(api.payments.createOrder);
  const verifyPayment = useMutation(api.payments.verifyPayment);

  const handleUpgrade = async () => {
    if (!user) return;
    setIsProcessing(true);
    
    try {
      const orderId = await createOrder({ 
        userId: user._id, 
        amount: 999 
      });

      const options = {
        key: "rzp_test_YOUR_KEY", // Replace with real Razorpay Key
        amount: "99900",
        currency: "INR",
        name: "HealthHub Premium",
        description: "Yearly Subscription Plan",
        order_id: orderId,
        handler: async function (response: any) {
          await verifyPayment({
            orderId: orderId,
            paymentId: response.razorpay_payment_id,
            signature: response.razorpay_signature
          });
          alert("Payment Successful! You are now a Premium member.");
        },
        prefill: {
          name: user.name,
          email: user.email,
        },
        theme: {
          color: "#26ceac",
        },
      };

      const rzp = new (window as any).Razorpay(options);
      rzp.open();
    } catch (err) {
      console.error(err);
      alert("Failed to initiate payment.");
    } finally {
      setIsProcessing(false);
    }
  };

  return (
    <div className="animate-in fade-in duration-500 pb-24">
      {/* Profile Header */}
      <div className="bg-white px-6 pt-8 pb-12 rounded-b-[3rem] shadow-sm mb-6 border-b border-gray-100 relative overflow-hidden">
        {/* Decorative Background Element */}
        <div className="absolute -top-24 -right-24 w-64 h-64 bg-teal-50 rounded-full blur-3xl opacity-60" />
        
        <div className="flex justify-between items-start mb-6 relative">
          <h2 className="text-3xl font-bold tracking-tight">Profile</h2>
          <button className="p-2.5 bg-gray-50 text-gray-400 hover:text-gray-600 rounded-2xl transition-all">
            <Settings size={22} />
          </button>
        </div>

        <div className="flex items-center space-x-6 relative">
          <div className="relative">
            <div className="w-24 h-24 rounded-[2.5rem] bg-gradient-to-tr from-teal-400 to-[#26ceac] flex items-center justify-center text-white text-3xl font-black shadow-xl border-4 border-white">
              {user?.name?.substring(0, 2).toUpperCase() || "VG"}
            </div>
            {user?.subscriptionStatus === 'premium' && (
              <div className="absolute -top-2 -right-2 bg-yellow-400 text-[#1a202c] p-1.5 rounded-xl border-4 border-white shadow-lg animate-float">
                <Crown size={16} fill="currentColor" />
              </div>
            )}
          </div>
          <div className="space-y-1">
            <h3 className="text-2xl font-black text-gray-900 leading-tight">{user?.name || "Guest"}</h3>
            <p className="text-[#8696a0] text-sm font-medium">{user?.email || "Connect email"}</p>
            <div className="flex items-center space-x-2 pt-1">
              <span className={`px-3 py-1.5 rounded-full text-[10px] font-black uppercase tracking-wider flex items-center space-x-1.5 ${user?.subscriptionStatus === 'premium' ? 'bg-yellow-100 text-yellow-700' : 'bg-teal-50 text-teal-600'}`}>
                {user?.subscriptionStatus === 'premium' ? <Zap size={10} fill="currentColor" /> : null}
                <span>{user?.subscriptionStatus || "Basic"} Member</span>
              </span>
            </div>
          </div>
        </div>

        {/* Quick Vitals Stats */}
        <div className="grid grid-cols-3 gap-4 mt-10 relative">
          <StatBox label="Weight" value="72" unit="kg" />
          <StatBox label="Height" value="178" unit="cm" />
          <StatBox label="Blood" value="O+" unit="Group" />
        </div>
      </div>

      <div className="px-6 space-y-6">
        {/* Subscription Promo */}
        {user?.subscriptionStatus !== 'premium' && (
          <div className="bg-[#1a202c] rounded-[2.5rem] p-6 text-white relative overflow-hidden shadow-2xl group active:scale-[0.98] transition-all">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#26ceac] rounded-full blur-3xl opacity-20 -mr-16 -mt-16" />
            <div className="relative z-10 flex flex-col space-y-4">
              <div className="flex items-center space-x-3">
                <div className="p-2.5 bg-yellow-400 rounded-xl text-[#1a202c]">
                  <Crown size={24} fill="currentColor" />
                </div>
                <div>
                  <h4 className="font-black text-lg">HealthHub Premium</h4>
                  <p className="text-white/60 text-xs font-bold">Unleash the full potential</p>
                </div>
              </div>
              <p className="text-sm text-white/80 leading-relaxed font-medium">
                Get priority reports, unlimited records, and 24/7 expert consultations.
              </p>
              <button 
                onClick={handleUpgrade}
                disabled={isProcessing}
                className="w-full h-12 bg-white text-[#1a202c] font-black rounded-2xl flex items-center justify-center space-x-2 shadow-lg hover:bg-teal-50 transition-colors disabled:opacity-50"
              >
                {isProcessing ? <Loader2 size={20} className="animate-spin" /> : <><span>Upgrade Now</span> <Zap size={16} fill="currentColor" /></>}
              </button>
            </div>
          </div>
        )}

        <section>
          <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 ml-4">Personal Dashboard</h4>
          <div className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm">
            <MenuButton icon={Shield} label="Privacy & Security" />
            <div className="h-px bg-gray-50 mx-8" />
            <MenuButton icon={CreditCard} label="Subscription & Plans" />
            <div className="h-px bg-gray-50 mx-8" />
            <MenuButton icon={History} label="Medical History" />
          </div>
        </section>

        <section>
          <h4 className="text-[11px] font-black text-gray-400 uppercase tracking-[0.2em] mb-4 ml-4">Support & Account</h4>
          <div className="bg-white rounded-[2.5rem] overflow-hidden border border-gray-100 shadow-sm">
            <MenuButton icon={HelpCircle} label="Help Center" />
            <div className="h-px bg-gray-50 mx-8" />
            <button 
              onClick={onLogout}
              className="w-full flex items-center justify-between p-6 hover:bg-red-50 transition-colors group"
            >
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center text-red-500 group-hover:scale-105 transition-transform">
                  <LogOut size={22} />
                </div>
                <span className="font-bold text-red-600">Logout Session</span>
              </div>
              <ChevronRight size={20} className="text-red-200" />
            </button>
          </div>
        </section>

        {/* Version Info */}
        <div className="text-center pt-6 pb-12">
          <p className="text-[11px] text-gray-400 font-black tracking-widest uppercase">HealthHub CARE EDITION v2.8</p>
          <p className="text-[10px] text-gray-300 font-bold mt-2">© 2026 HealthHub Global Systems</p>
        </div>
      </div>
    </div>
  );
};

const StatBox = ({ label, value, unit }: { label: string; value: string; unit: string }) => (
  <div className="bg-white rounded-3xl p-4 text-center border border-gray-100 shadow-sm group hover:border-[#26ceac] transition-all">
    <p className="text-[10px] text-gray-400 font-black uppercase tracking-widest mb-2">{label}</p>
    <p className="text-2xl font-black text-gray-900 leading-none">{value}</p>
    <p className="text-[10px] text-[#26ceac] font-black uppercase tracking-tighter mt-1">{unit}</p>
  </div>
);

const MenuButton = ({ icon: Icon, label }: { icon: any; label: string }) => (
  <button className="w-full flex items-center justify-between p-6 hover:bg-gray-50 transition-all group">
    <div className="flex items-center space-x-5">
      <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-[#26ceac] group-hover:scale-110 transition-transform">
        <Icon size={22} />
      </div>
      <span className="font-bold text-gray-800 text-[15px]">{label}</span>
    </div>
    <ChevronRight size={20} className="text-gray-200 group-hover:text-[#26ceac] transition-colors" />
  </button>
);

export default Profile;


import React, { useState, useEffect } from 'react';
import { View } from './types';
import Home from './components/Home';
import Assessments from './components/Assessments';
import Records from './components/Records';
import AllRecords from './components/AllRecords';
import Profile from './components/Profile';
import DiabetesAssessment from './components/DiabetesAssessment';
import HeartAssessment from './components/HeartAssessment';
import HealthPatri from './components/HealthPatri';
import KeyVitals from './components/KeyVitals';
import VitalDetails from './components/VitalDetails';
import AddManualEntry from './components/AddManualEntry';
import Conditions from './components/Conditions';
import AddCondition from './components/AddCondition';
import PostPrandialGlucose from './components/PostPrandialGlucose';
import Login from './components/Login';
import { Home as HomeIcon, ClipboardList, Heart, User } from 'lucide-react';
import { useQuery, useMutation } from "convex/react";
import { api } from "./convex/_generated/api";

const App: React.FC = () => {
  const [authToken, setAuthToken] = useState<string | null>(localStorage.getItem('healthhub_token'));
  const [currentView, setCurrentView] = useState<View>(View.HOME);
  const [selectedVital, setSelectedVital] = useState<string>('Temperature');
  
  const isDemo = authToken === 'demo_mode';

  // Conditional Queries: Skip if demo mode
  const userQuery = useQuery(api.users.getMe, (authToken && !isDemo) ? { tokenIdentifier: authToken } : "skip");
  const userConditionsQuery = useQuery(api.conditions.getUserConditions, (authToken && !isDemo) ? { userId: authToken } : "skip");
  
  // Use mock data if in demo mode, otherwise use query results
  const user = isDemo 
    ? { _id: "demo_id", name: "Demo User", email: "demo@healthhub.com", subscriptionStatus: "premium" } 
    : userQuery;
    
  const userConditions = isDemo 
    ? ['diabetes-2', 'hypertension'] 
    : (userConditionsQuery || []);

  const updateConditions = useMutation(api.conditions.updateConditions);

  // Clear session if user is explicitly null (e.g. deleted from backend) but NOT in demo mode
  useEffect(() => {
    if (authToken && !isDemo && user === null) {
      handleLogout();
    }
  }, [user, authToken, isDemo]);

  const handleNavigateToVitalDetails = (vitalName: string) => {
    setSelectedVital(vitalName);
    setCurrentView(View.VITAL_DETAILS);
  };

  const handleUpdateConditions = async (selectedIds: string[]) => {
    if (isDemo) {
      alert("In Demo Mode: Conditions updated locally (visual only).");
      setCurrentView(View.CONDITIONS);
      return;
    }
    if (!authToken) return;
    try {
      await updateConditions({ conditionIds: selectedIds, userId: authToken });
      setCurrentView(View.CONDITIONS);
    } catch (err) {
      console.error("Condition Update Failed:", err);
      alert("Could not update conditions. Check your connection.");
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('healthhub_token');
    setAuthToken(null);
    setCurrentView(View.HOME);
  };

  if (!authToken) {
    return <Login onLogin={setAuthToken} />;
  }

  // If loading and not in demo mode
  const isLoading = !isDemo && user === undefined;

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center space-y-6">
          <div className="w-16 h-16 border-4 border-[#26ceac] border-t-transparent rounded-full animate-spin"></div>
          <div className="text-center">
            <p className="text-lg font-bold text-gray-900">HealthHub</p>
            <p className="text-sm font-medium text-gray-400">Authenticating...</p>
          </div>
        </div>
      );
    }

    switch (currentView) {
      case View.HOME:
        return (
          <Home 
            onNavigateToAssessments={() => setCurrentView(View.ASSESSMENTS)} 
            onNavigateToRecords={() => setCurrentView(View.RECORDS)}
            onNavigateToHealthPatri={() => setCurrentView(View.HEALTH_PATRI)}
          />
        );
      case View.ASSESSMENTS:
      case View.DISCOVER:
        return (
          <Assessments 
            onBack={() => setCurrentView(View.HOME)} 
            onStartDiabetes={() => setCurrentView(View.DIABETES_FLOW)}
            onStartHeart={() => setCurrentView(View.HEART_FLOW)}
          />
        );
      case View.DIABETES_FLOW:
        return (
          <DiabetesAssessment 
            onBack={() => setCurrentView(View.ASSESSMENTS)} 
            onStartHeart={() => setCurrentView(View.HEART_FLOW)}
          />
        );
      case View.HEART_FLOW:
        return <HeartAssessment onBack={() => setCurrentView(View.ASSESSMENTS)} />;
      case View.RECORDS:
        return <Records onNavigateToLabs={() => setCurrentView(View.ALL_RECORDS)} />;
      case View.ALL_RECORDS:
        return <AllRecords authToken={authToken} onBack={() => setCurrentView(View.RECORDS)} />;
      case View.PROFILE:
        return <Profile user={user} onLogout={handleLogout} />;
      case View.HEALTH_PATRI:
        return (
          <HealthPatri 
            onBack={() => setCurrentView(View.HOME)} 
            onNavigateToKeyVitals={() => setCurrentView(View.KEY_VITALS)}
            onNavigateToConditions={() => setCurrentView(View.CONDITIONS)}
          />
        );
      case View.KEY_VITALS:
        return (
          <KeyVitals 
            onBack={() => setCurrentView(View.HEALTH_PATRI)} 
            onNavigateToVitalDetails={handleNavigateToVitalDetails}
          />
        );
      case View.VITAL_DETAILS:
        return (
          <VitalDetails 
            vitalName={selectedVital} 
            authToken={authToken}
            onBack={() => setCurrentView(View.KEY_VITALS)}
            onNavigateToAddEntry={() => setCurrentView(View.ADD_ENTRY)}
          />
        );
      case View.ADD_ENTRY:
        return (
          <AddManualEntry 
            vitalName={selectedVital}
            authToken={authToken}
            onBack={() => {
               if (selectedVital === 'Post Prandial Glucose') {
                 setCurrentView(View.POST_PRANDIAL_GLUCOSE);
               } else {
                 setCurrentView(View.VITAL_DETAILS);
               }
            }}
          />
        );
      case View.CONDITIONS:
        return (
          <Conditions 
            onBack={() => setCurrentView(View.HEALTH_PATRI)}
            onNavigateToAddCondition={() => setCurrentView(View.ADD_CONDITION)}
            onNavigateToPostPrandialGlucose={() => {
              setSelectedVital('Post Prandial Glucose');
              setCurrentView(View.POST_PRANDIAL_GLUCOSE);
            }}
            conditions={userConditions}
          />
        );
      case View.ADD_CONDITION:
        return (
          <AddCondition 
            onBack={() => setCurrentView(View.CONDITIONS)}
            onUpdate={handleUpdateConditions}
            initialSelected={userConditions}
          />
        );
      case View.POST_PRANDIAL_GLUCOSE:
        return (
          <PostPrandialGlucose 
            onBack={() => setCurrentView(View.CONDITIONS)}
            authToken={authToken}
            onAddEntry={() => {
              setSelectedVital('Post Prandial Glucose');
              setCurrentView(View.ADD_ENTRY);
            }}
          />
        );
      default:
        return <Home 
          onNavigateToAssessments={() => setCurrentView(View.ASSESSMENTS)} 
          onNavigateToRecords={() => setCurrentView(View.RECORDS)} 
          onNavigateToHealthPatri={() => setCurrentView(View.HEALTH_PATRI)}
        />;
    }
  };

  const NavItem = ({ view, icon: Icon, label }: { view: View; icon: any; label: string }) => {
    const isActive = currentView === view;
    return (
      <button 
        onClick={() => setCurrentView(view)}
        className={`flex flex-col items-center justify-center space-y-1 transition-all ${isActive ? 'text-[#26ceac] scale-110' : 'text-gray-400'}`}
      >
        <Icon size={24} strokeWidth={isActive ? 2.5 : 2} />
        <span className="text-[11px] font-bold">{label}</span>
      </button>
    );
  };

  const hideNavViews = [
    View.DIABETES_FLOW, 
    View.HEART_FLOW, 
    View.HEALTH_PATRI, 
    View.KEY_VITALS, 
    View.VITAL_DETAILS, 
    View.ADD_ENTRY,
    View.CONDITIONS,
    View.ADD_CONDITION,
    View.POST_PRANDIAL_GLUCOSE,
    View.ALL_RECORDS,
    View.ASSESSMENTS
  ];

  return (
    <div className="relative min-h-screen bg-white pb-20 max-w-md mx-auto shadow-2xl overflow-x-hidden">
      {isDemo && (
        <div className="bg-amber-100 text-amber-800 text-[10px] font-bold text-center py-1 sticky top-0 z-[60]">
          DEMO MODE • Offline Data
        </div>
      )}
      <main>
        {renderContent()}
      </main>

      {!hideNavViews.includes(currentView) && !isLoading && (
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-8 py-4 flex justify-between items-center z-50 rounded-t-[2.5rem] shadow-[0_-8px_30px_rgba(0,0,0,0.05)]">
          <NavItem view={View.HOME} icon={HomeIcon} label="Home" />
          <NavItem view={View.RECORDS} icon={ClipboardList} label="Records" />
          <NavItem view={View.ASSESSMENTS} icon={Heart} label="Discover" />
          <NavItem view={View.PROFILE} icon={User} label="Profile" />
        </nav>
      )}
    </div>
  );
};

export default App;

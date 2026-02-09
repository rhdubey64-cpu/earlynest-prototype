
import React, { useState } from 'react';
import Layout from './components/Layout';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import { UserProfile, InvestorPersona } from './types';
import { determinePersona } from './services/geminiService';

const App: React.FC = () => {
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [isClassifying, setIsClassifying] = useState(false);

  const handleOnboardingComplete = async (profile: UserProfile) => {
    setIsClassifying(true);
    try {
      const persona = await determinePersona(profile);
      setUserProfile({ ...profile, persona });
    } catch (err) {
      console.error(err);
      // Fallback
      setUserProfile({ ...profile, persona: InvestorPersona.BALANCED });
    } finally {
      setIsClassifying(false);
    }
  };

  return (
    <Layout>
      {!userProfile && !isClassifying && (
        <div className="py-12 flex flex-col items-center text-center space-y-8">
          <div className="max-w-xl">
            <h2 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight leading-tight">
              Grow Your Nest Egg with <span className="text-indigo-600">AI Intelligence.</span>
            </h2>
            <p className="text-lg text-gray-500 leading-relaxed">
              EarlyNest is your digital financial mentor. We help young adults plan for the future with goal-based advice and long-term discipline.
            </p>
          </div>
          <Onboarding onComplete={handleOnboardingComplete} />
        </div>
      )}

      {isClassifying && (
        <div className="flex flex-col items-center justify-center py-32 space-y-6">
          <div className="relative">
            <div className="w-24 h-24 border-8 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <i className="fas fa-brain text-indigo-600 text-2xl"></i>
            </div>
          </div>
          <div className="text-center">
            <h3 className="text-xl font-bold text-gray-800">Calculating Your Financial Personality</h3>
            <p className="text-gray-500 text-sm">Gemini is mapping your risk profile and goal trajectory...</p>
          </div>
        </div>
      )}

      {userProfile && !isClassifying && (
        <Dashboard userProfile={userProfile} />
      )}
    </Layout>
  );
};

export default App;

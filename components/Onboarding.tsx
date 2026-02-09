
import React, { useState } from 'react';
import { UserProfile, InvestorPersona, FinancialGoal, GoalPlanningMode } from '../types';

interface OnboardingProps {
  onComplete: (profile: UserProfile) => void;
}

const Onboarding: React.FC<OnboardingProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    age: 22,
    monthlyIncome: 0,
    monthlyExpenses: 0,
    monthlySavingsAvailable: 0,
    riskTolerance: 5,
    investmentKnowledge: 'Beginner',
    goals: [],
    hasEmergencyFund: false,
    hasInsurance: false,
  });

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const handleGoalAdd = () => {
    const newGoal: FinancialGoal = {
      id: Math.random().toString(36).substr(2, 9),
      name: '',
      targetAmount: 0,
      timelineYears: 5,
      category: 'Other',
      planningMode: 'MANUAL'
    };
    setProfile(p => ({ ...p, goals: [...(p.goals || []), newGoal] }));
  };

  const handleGoalChange = (id: string, field: keyof FinancialGoal, value: any) => {
    setProfile(p => ({
      ...p,
      goals: p.goals?.map(g => g.id === id ? { ...g, [field]: value } : g)
    }));
  };

  const isFinalStep = step === 4;

  const handleSubmit = () => {
    const surplus = (profile.monthlyIncome || 0) - (profile.monthlyExpenses || 0);
    onComplete({ ...profile, monthlySavingsAvailable: surplus > 0 ? surplus : 0 } as UserProfile);
  };

  return (
    <div className="glass-card rounded-2xl p-8 shadow-xl max-w-2xl mx-auto text-left">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-gray-800">
            {step === 1 && "Start Your Journey"}
            {step === 2 && "Indian Financial Snapshot"}
            {step === 3 && "Risk Assessment"}
            {step === 4 && "Your Ambitions"}
          </h2>
          <span className="text-sm text-gray-400">Step {step} of 4</span>
        </div>
        <div className="h-2 w-full bg-gray-100 rounded-full overflow-hidden">
          <div 
            className="h-full bg-indigo-600 transition-all duration-300" 
            style={{ width: `${(step / 4) * 100}%` }}
          ></div>
        </div>
      </div>

      <div className="space-y-6">
        {step === 1 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Your Age</label>
              <input 
                type="number" 
                value={profile.age} 
                onChange={e => setProfile({...profile, age: Number(e.target.value)})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
              <p className="text-sm text-indigo-800 leading-relaxed">
                <i className="fas fa-flag-checkered mr-2"></i>
                EarlyNest is optimized for the Indian economy. Let's build your financial future.
              </p>
            </div>
          </div>
        )}

        {step === 2 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Take-home Pay (₹)</label>
              <input 
                type="number" 
                value={profile.monthlyIncome || ''} 
                placeholder="e.g. 75000"
                onChange={e => setProfile({...profile, monthlyIncome: Number(e.target.value)})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Monthly Expenses (₹)</label>
              <input 
                type="number" 
                value={profile.monthlyExpenses || ''} 
                placeholder="e.g. 35000"
                onChange={e => setProfile({...profile, monthlyExpenses: Number(e.target.value)})}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none"
              />
              <p className="mt-1 text-[10px] text-gray-400 italic">Include rent, EMIs, and lifestyle spends.</p>
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Comfort with Market Volatility (1-10)</label>
              <input 
                type="range" min="1" max="10" 
                value={profile.riskTolerance}
                onChange={e => setProfile({...profile, riskTolerance: Number(e.target.value)})}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
              />
              <div className="flex justify-between text-xs text-gray-500 mt-2">
                <span>Low (Safe)</span>
                <span>Balanced</span>
                <span>High (Equity)</span>
              </div>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Stock Market Knowledge</label>
              <div className="grid grid-cols-3 gap-3">
                {['Beginner', 'Intermediate', 'Advanced'].map(k => (
                  <button
                    key={k}
                    onClick={() => setProfile({...profile, investmentKnowledge: k as any})}
                    className={`py-2 px-3 rounded-lg border text-sm transition-all ${
                      profile.investmentKnowledge === k 
                        ? 'border-indigo-600 bg-indigo-50 text-indigo-700' 
                        : 'border-gray-200 text-gray-600 hover:border-indigo-300'
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {step === 4 && (
          <div className="space-y-4">
            <p className="text-sm text-gray-500">Add your financial dreams:</p>
            <div className="max-h-64 overflow-y-auto pr-2 space-y-4">
              {profile.goals?.map(goal => (
                <div key={goal.id} className="p-4 bg-gray-50 rounded-xl border border-gray-100 space-y-3 relative">
                  <button 
                    onClick={() => setProfile(p => ({ ...p, goals: p.goals?.filter(g => g.id !== goal.id) }))}
                    className="absolute top-2 right-2 text-gray-300 hover:text-red-500"
                  >
                    <i className="fas fa-times-circle"></i>
                  </button>
                  <div className="grid grid-cols-2 gap-2">
                    <select 
                      value={goal.category} 
                      onChange={e => handleGoalChange(goal.id, 'category', e.target.value)}
                      className="px-2 py-1 border rounded text-xs bg-white"
                    >
                      <option>Education</option>
                      <option>Marriage</option>
                      <option>Vehicle</option>
                      <option>Travel</option>
                      <option>Retirement</option>
                      <option>Home</option>
                      <option>Emergency</option>
                      <option>Other</option>
                    </select>
                    <input 
                      type="text" 
                      value={goal.name} 
                      onChange={e => handleGoalChange(goal.id, 'name', e.target.value)}
                      className="px-2 py-1 border rounded text-xs"
                      placeholder="e.g. SUV, London Trip"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">Target Amount (₹)</label>
                    <input 
                      type="number" 
                      value={goal.targetAmount || ''} 
                      onChange={e => handleGoalChange(goal.id, 'targetAmount', Number(e.target.value))}
                      className="w-full px-2 py-1 border rounded text-xs"
                      placeholder="e.g. 500000"
                    />
                  </div>
                  <div className="flex items-center gap-4 py-1">
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="radio" 
                        name={`mode-${goal.id}`}
                        checked={goal.planningMode === 'MANUAL'}
                        onChange={() => handleGoalChange(goal.id, 'planningMode', 'MANUAL')}
                        className="accent-indigo-600"
                      />
                      <span className="text-[11px] text-gray-600 group-hover:text-indigo-600">I have a timeline</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer group">
                      <input 
                        type="radio" 
                        name={`mode-${goal.id}`}
                        checked={goal.planningMode === 'SUGGESTED'}
                        onChange={() => handleGoalChange(goal.id, 'planningMode', 'SUGGESTED')}
                        className="accent-indigo-600"
                      />
                      <span className="text-[11px] text-gray-600 group-hover:text-indigo-600">AI suggest timeline</span>
                    </label>
                  </div>
                  {goal.planningMode === 'MANUAL' && (
                    <div>
                      <label className="block text-[10px] uppercase font-bold text-gray-400 mb-1">In how many years?</label>
                      <input 
                        type="number" 
                        value={goal.timelineYears || ''} 
                        onChange={e => handleGoalChange(goal.id, 'timelineYears', Number(e.target.value))}
                        className="w-full px-2 py-1 border rounded text-xs"
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
            <button 
              onClick={handleGoalAdd}
              className="w-full py-2 border-2 border-dashed border-gray-200 rounded-xl text-gray-400 hover:text-indigo-600 hover:border-indigo-200 transition-colors text-sm"
            >
              + Add New Goal
            </button>
          </div>
        )}
      </div>

      <div className="mt-10 flex justify-between">
        <button 
          onClick={prevStep} 
          disabled={step === 1}
          className="px-6 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 disabled:opacity-0 transition-opacity"
        >
          Back
        </button>
        <button 
          onClick={isFinalStep ? handleSubmit : nextStep}
          className="px-8 py-2 bg-indigo-600 text-white rounded-lg font-semibold shadow-lg shadow-indigo-200 hover:bg-indigo-700 transition-all transform active:scale-95"
        >
          {isFinalStep ? "Generate Plan" : "Continue"}
        </button>
      </div>
    </div>
  );
};

export default Onboarding;

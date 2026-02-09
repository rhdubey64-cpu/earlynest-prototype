
import React, { useState, useEffect } from 'react';
import { UserProfile, RoadmapData, InvestorPersona } from '../types';
import { generateRoadmap } from '../services/geminiService';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, Legend } from 'recharts';
import Chat from './Chat';
import LearningConsole from './LearningConsole';
import InfoMark from './InfoMark';

interface DashboardProps {
  userProfile: UserProfile;
}

const COLORS = ['#4f46e5', '#10b981', '#f59e0b', '#64748b'];

const Dashboard: React.FC<DashboardProps> = ({ userProfile }) => {
  const [roadmap, setRoadmap] = useState<RoadmapData | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'overview' | 'chat' | 'learning'>('overview');

  useEffect(() => {
    const fetchRoadmap = async () => {
      try {
        const data = await generateRoadmap(userProfile);
        setRoadmap(data);
      } catch (err) {
        console.error("Failed to generate roadmap", err);
      } finally {
        setLoading(false);
      }
    };
    fetchRoadmap();
  }, [userProfile]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center py-20 space-y-4">
        <div className="w-16 h-16 border-4 border-indigo-100 border-t-indigo-600 rounded-full animate-spin"></div>
        <p className="text-gray-500 font-medium animate-pulse">Designing your Indian Market Strategy...</p>
      </div>
    );
  }

  const chartData = roadmap ? [
    { name: 'Equity', value: roadmap.assetAllocation.equity },
    { name: 'Debt', value: roadmap.assetAllocation.debt },
    { name: 'Gold', value: roadmap.assetAllocation.gold },
    { name: 'Cash', value: roadmap.assetAllocation.cash },
  ].filter(d => d.value > 0) : [];

  return (
    <div className="space-y-6 text-left">
      <div className="flex items-center gap-4 bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <div className="w-12 h-12 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-600 text-xl font-bold">
          {userProfile.persona.charAt(0)}
        </div>
        <div>
          <h3 className="font-bold text-gray-900">{userProfile.persona}</h3>
          <p className="text-xs text-gray-500">Wealth Strategy: INR Active</p>
        </div>
        <div className="ml-auto flex gap-1 sm:gap-2">
          {['overview', 'chat', 'learning'].map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab as any)}
              className={`px-3 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all capitalize ${
                activeTab === tab ? 'bg-indigo-600 text-white shadow-md' : 'bg-gray-50 text-gray-600 hover:bg-gray-100'
              }`}
            >
              {tab === 'overview' ? 'Roadmap' : tab === 'chat' ? 'AI Mentor' : 'Learning'}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'learning' ? (
        <LearningConsole />
      ) : activeTab === 'overview' ? (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 space-y-6">
            <div className="glass-card p-6 rounded-2xl shadow-sm space-y-6">
              <h4 className="font-bold text-gray-800 flex items-center gap-2">
                <i className="fas fa-chart-pie text-indigo-500"></i>
                Indian Market Portfolio Mix
              </h4>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={chartData}
                      cx="50%"
                      cy="50%"
                      innerRadius={60}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {chartData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                    <Legend />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 bg-indigo-50 rounded-xl border border-indigo-100">
                  <p className="text-xs text-indigo-400 font-bold uppercase mb-1 flex items-center gap-1">
                    Recommended Monthly <InfoMark term="SIP" />
                  </p>
                  <p className="text-2xl font-bold text-indigo-900">₹{roadmap?.suggestedMonthlySIP?.toLocaleString('en-IN')}</p>
                </div>
                <div className="p-4 bg-emerald-50 rounded-xl border border-emerald-100">
                  <p className="text-xs text-emerald-400 font-bold uppercase mb-1">Available Surplus</p>
                  <p className="text-2xl font-bold text-emerald-900">₹{userProfile.monthlySavingsAvailable?.toLocaleString('en-IN')}</p>
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl shadow-sm">
              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <i className="fas fa-list-check text-indigo-600"></i>
                Your Execution Path (Practical Steps)
              </h4>
              <div className="space-y-4">
                {roadmap?.executionSteps.map((step, i) => (
                  <div key={i} className="flex gap-4 p-4 rounded-2xl bg-gray-50 border border-gray-100 items-start hover:bg-white hover:border-indigo-100 transition-all group">
                    <div className="w-6 h-6 rounded-lg bg-indigo-100 flex-shrink-0 flex items-center justify-center text-indigo-600 font-bold text-xs mt-0.5 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
                      {i + 1}
                    </div>
                    <div>
                      <h5 className="text-sm font-bold text-gray-800 flex items-center gap-2">
                        {step.step}
                        {step.isCritical && <span className="text-[8px] bg-red-100 text-red-600 px-1.5 py-0.5 rounded uppercase">Critical</span>}
                      </h5>
                      <p className="text-xs text-gray-500 mt-1 leading-relaxed">{step.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-6">
             <div className="glass-card p-6 rounded-2xl shadow-sm">
              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <i className="fas fa-bullseye text-red-500"></i>
                Goal Analysis
              </h4>
              <div className="space-y-4">
                {roadmap?.goalFeasibility.map((feat) => {
                  const goal = userProfile.goals.find(g => g.id === feat.goalId);
                  if (!goal) return null;
                  return (
                    <div key={feat.goalId} className="p-4 border border-gray-100 rounded-xl bg-gray-50">
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <p className="font-bold text-gray-800 text-xs">{goal.name || goal.category}</p>
                          <p className="text-[10px] text-gray-500">Target: ₹{goal.targetAmount.toLocaleString('en-IN')}</p>
                        </div>
                        <span className={`px-1.5 py-0.5 rounded text-[8px] font-bold uppercase ${
                          feat.status === 'Feasible' ? 'bg-green-100 text-green-700' :
                          feat.status === 'Ambitious' ? 'bg-amber-100 text-amber-700' : 'bg-red-100 text-red-700'
                        }`}>
                          {feat.status}
                        </span>
                      </div>
                      <p className="text-[10px] text-gray-600 italic leading-tight">"{feat.reasoning}"</p>
                      {feat.suggestedTimeline && (
                        <p className="mt-2 text-[9px] font-bold text-indigo-600">
                          AI SUGGESTED: {feat.suggestedTimeline} YEARS
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="glass-card p-6 rounded-2xl shadow-sm">
              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <i className="fas fa-lightbulb text-amber-500"></i>
                Smart Insights
              </h4>
              <ul className="space-y-3">
                {roadmap?.recommendations.slice(0, 3).map((rec, i) => (
                  <li key={i} className="flex gap-3 text-xs text-gray-600 leading-relaxed">
                    <span className="w-4 h-4 bg-amber-50 text-amber-600 rounded-full flex-shrink-0 flex items-center justify-center text-[8px] font-bold">
                      <i className="fas fa-star"></i>
                    </span>
                    {rec}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-6 rounded-2xl shadow-xl text-white">
              <h4 className="font-bold mb-2 flex items-center gap-2">
                <i className="fas fa-user-check"></i>
                Verify Plan
              </h4>
              <p className="text-[10px] text-indigo-200 mb-4 leading-relaxed">EarlyNest provides educational guidance. For complex tax structures like <InfoMark term="PPF" /> management, consult a certified expert.</p>
              <button className="w-full py-2 bg-indigo-600 hover:bg-indigo-500 rounded-lg text-[10px] font-bold transition-all border border-indigo-400">
                Book CFP Session
              </button>
            </div>
          </div>
        </div>
      ) : (
        <Chat userProfile={userProfile} />
      )}
    </div>
  );
};

export default Dashboard;

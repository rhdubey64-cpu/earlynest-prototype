
import React, { useState } from 'react';
import { generateTutorialVideo } from '../services/geminiService';

const LearningConsole: React.FC = () => {
  const [videoUrl, setVideoUrl] = useState<string | null>(null);
  const [loadingVideo, setLoadingVideo] = useState(false);

  const guides = [
    {
      title: "Opening a Demat Account",
      steps: [
        "Select a broker (Zerodha, Groww, Upstox, etc.)",
        "Keep PAN, Aadhaar, and Bank Statement ready",
        "Complete e-KYC using Aadhaar OTP",
        "Submit E-sign and wait 24-48 hours for activation"
      ],
      topic: "set up a Demat account in India"
    },
    {
      title: "Adding Funds & First Trade",
      steps: [
        "Link your bank account via UPI or Net Banking",
        "Transfer a small amount (e.g. ₹500) to 'Add Funds'",
        "Search for an Index ETF (e.g. NIFTYBEES)",
        "Place a 'Market Order' to buy 1 unit"
      ],
      topic: "transfer money to a broker and buy your first ETF"
    },
    {
      title: "Starting an ELSS/SIP",
      steps: [
        "Choose a high-rated ELSS Mutual Fund",
        "Select 'Monthly SIP' option",
        "Set an Auto-Pay mandate with your bank",
        "Track your goals monthly"
      ],
      topic: "start a SIP in a Mutual Fund"
    }
  ];

  const handleWatchVideo = async (topic: string) => {
    setLoadingVideo(true);
    setVideoUrl(null);
    try {
      const url = await generateTutorialVideo(topic);
      setVideoUrl(url);
    } catch (err) {
      console.error(err);
      alert("AI Video generation is taking longer than expected. Please try again later.");
    } finally {
      setLoadingVideo(false);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="space-y-4">
          <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <i className="fas fa-graduation-cap text-indigo-600"></i>
            Practical Step-by-Step Guides
          </h3>
          <p className="text-sm text-gray-500">Master the tools needed to follow your roadmap.</p>
          
          <div className="space-y-4">
            {guides.map((guide, i) => (
              <div key={i} className="glass-card p-5 rounded-2xl shadow-sm hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-4">
                  <h4 className="font-bold text-gray-800">{guide.title}</h4>
                  <button 
                    onClick={() => handleWatchVideo(guide.topic)}
                    className="flex items-center gap-1.5 text-[10px] font-bold uppercase py-1.5 px-3 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition-colors"
                  >
                    <i className="fas fa-play"></i> Watch AI Tutorial
                  </button>
                </div>
                <ul className="space-y-2">
                  {guide.steps.map((step, si) => (
                    <li key={si} className="flex gap-3 text-xs text-gray-600">
                      <span className="text-indigo-400 font-bold">{si + 1}.</span>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-4">
           <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <i className="fas fa-video text-indigo-600"></i>
            AI Video Player
          </h3>
          
          <div className="aspect-video bg-gray-900 rounded-3xl overflow-hidden shadow-2xl flex items-center justify-center relative">
            {loadingVideo ? (
              <div className="text-center space-y-4 px-8">
                <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                <div>
                  <p className="text-white text-sm font-bold">Generative AI at Work...</p>
                  <p className="text-gray-400 text-[10px] mt-1">We are rendering a custom 720p tutorial for you. This takes about 60-90 seconds.</p>
                </div>
              </div>
            ) : videoUrl ? (
              <video 
                src={videoUrl} 
                controls 
                autoPlay 
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="text-center p-8">
                <i className="fas fa-clapperboard text-gray-700 text-4xl mb-3"></i>
                <p className="text-gray-400 text-sm">Select a guide to generate an AI Video Tutorial.</p>
              </div>
            )}
          </div>

          <div className="p-5 bg-amber-50 rounded-2xl border border-amber-100">
            <h5 className="text-xs font-bold text-amber-800 mb-1 flex items-center gap-2">
              <i className="fas fa-shield-halved"></i> Security Reminder
            </h5>
            <p className="text-[10px] text-amber-700 leading-relaxed">
              Never share your Demat password, OTP, or PIN with anyone, even if they claim to be from EarlyNest or your brokerage. Official apps never ask for these details via chat.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LearningConsole;

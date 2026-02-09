
import React, { useState, useRef, useEffect } from 'react';
import { UserProfile, ChatMessage } from '../types';
import { getFinancialAdvice } from '../services/geminiService';
import ReactMarkdown from 'https://esm.sh/react-markdown';
import InfoMark from './InfoMark';

interface ChatProps {
  userProfile: UserProfile;
}

// Custom component to render terms with InfoMarks
const TermRenderer = (props: any) => {
  const text = props.children;
  if (typeof text !== 'string') return text;

  const terms = ['SIP', 'DEMAT', 'ELSS', 'KYC', 'PPF', 'ETF', 'CAGR', 'NSE', 'BSE'];
  const regex = new RegExp(`\\b(${terms.join('|')})\\b`, 'gi');
  
  const parts = text.split(regex);
  return (
    <span>
      {parts.map((part, i) => {
        if (terms.includes(part.toUpperCase())) {
          return <InfoMark key={i} term={part} />;
        }
        return part;
      })}
    </span>
  );
};

const Chat: React.FC<ChatProps> = ({ userProfile }) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    { role: 'model', content: `Hi there! I'm your EarlyNest Digital Financial Guide. I've broken down your journey into practical steps. If you see a term like SIP or ELSS that you don't recognize, just hover over it for a quick explanation!` }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, isTyping]);

  const handleSend = async () => {
    if (!input.trim() || isTyping) return;

    const userMessage: ChatMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsTyping(true);

    try {
      const stream = await getFinancialAdvice(userProfile, messages, input);
      let fullContent = '';
      
      setMessages(prev => [...prev, { role: 'model', content: '' }]);

      for await (const chunk of stream) {
        const text = chunk.text;
        fullContent += text;
        setMessages(prev => {
          const last = prev[prev.length - 1];
          const rest = prev.slice(0, -1);
          return [...rest, { ...last, content: fullContent }];
        });
      }
    } catch (err) {
      console.error(err);
      setMessages(prev => [...prev, { role: 'model', content: "I'm sorry, I hit a snag. Let's try that again!" }]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <div className="glass-card rounded-2xl shadow-sm border border-gray-100 flex flex-col h-[600px] overflow-hidden">
      <div className="p-4 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
        <h4 className="font-bold text-gray-800 text-sm">Advisor Chat</h4>
        <span className="text-[10px] text-indigo-500 font-bold uppercase flex items-center gap-1">
          <span className="w-1.5 h-1.5 bg-indigo-500 rounded-full animate-pulse"></span>
          AI Mentorship Active
        </span>
      </div>
      
      <div ref={scrollRef} className="flex-grow overflow-y-auto p-4 space-y-4">
        {messages.map((m, i) => (
          <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-2 text-sm shadow-sm ${
              m.role === 'user' 
                ? 'bg-indigo-600 text-white rounded-tr-none' 
                : 'bg-white border border-gray-100 text-gray-800 rounded-tl-none'
            }`}>
              <ReactMarkdown 
                className="prose prose-sm max-w-none"
                components={{
                  p: TermRenderer,
                  li: TermRenderer
                }}
              >
                {m.content}
              </ReactMarkdown>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="flex justify-start">
             <div className="bg-white border border-gray-100 rounded-2xl px-4 py-3 flex gap-1 shadow-sm">
                <span className="w-1.5 h-1.5 bg-indigo-200 rounded-full animate-bounce"></span>
                <span className="w-1.5 h-1.5 bg-indigo-400 rounded-full animate-bounce delay-75"></span>
                <span className="w-1.5 h-1.5 bg-indigo-600 rounded-full animate-bounce delay-150"></span>
             </div>
          </div>
        )}
      </div>

      <div className="p-4 border-t border-gray-100 bg-white">
        <div className="flex gap-2">
          <input 
            type="text" 
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && handleSend()}
            placeholder="Ask about KYC, Demat, or your SIP..."
            className="flex-grow px-4 py-2 border border-gray-200 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none text-sm"
          />
          <button 
            onClick={handleSend}
            disabled={isTyping}
            className="w-10 h-10 bg-indigo-600 text-white rounded-xl flex items-center justify-center hover:bg-indigo-700 transition-colors disabled:opacity-50"
          >
            <i className="fas fa-paper-plane"></i>
          </button>
        </div>
        <p className="text-[10px] text-gray-400 mt-2 text-center">
          Powered by Gemini 3 Pro. Tips are for educational purposes.
        </p>
      </div>
    </div>
  );
};

export default Chat;

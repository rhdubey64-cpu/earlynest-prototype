
import React, { useState } from 'react';

const TERMS_DB: Record<string, { definition: string; example: string; importance: string }> = {
  'SIP': {
    definition: 'Systematic Investment Plan. A way to invest a fixed amount regularly (monthly/quarterly) in mutual funds.',
    example: 'Investing ₹2,000 every month on your salary day.',
    importance: 'Uses rupee-cost averaging and compounding to build wealth without timing the market.'
  },
  'DEMAT': {
    definition: 'Short for Dematerialized Account. It holds your shares and securities in electronic form.',
    example: 'Think of it as a bank account, but for your stocks instead of cash.',
    importance: 'Mandatory for trading in the Indian stock market.'
  },
  'ELSS': {
    definition: 'Equity Linked Savings Scheme. A type of mutual fund that invests primarily in stocks.',
    example: 'Investing ₹1.5 Lakh to save up to ₹46,800 in taxes.',
    importance: 'Helps in tax saving under Section 80C with the shortest lock-in period (3 years).'
  },
  'KYC': {
    definition: 'Know Your Customer. A process mandated by SEBI to verify your identity.',
    example: 'Uploading your PAN Card and Aadhaar for account verification.',
    importance: 'Essential for all financial transactions in India to prevent fraud.'
  },
  'PPF': {
    definition: 'Public Provident Fund. A long-term savings scheme backed by the Indian Govt.',
    example: 'Opening an account at a post office or bank for a 15-year period.',
    importance: 'Safe, government-backed, and offers tax-free returns.'
  }
};

interface InfoMarkProps {
  term: string;
}

const InfoMark: React.FC<InfoMarkProps> = ({ term }) => {
  const [show, setShow] = useState(false);
  const info = TERMS_DB[term.toUpperCase()] || { 
    definition: 'A financial term related to the Indian market.', 
    example: 'N/A', 
    importance: 'Helpful for your wealth strategy.' 
  };

  return (
    <span className="relative inline-block group">
      <span className="cursor-help border-b border-dotted border-indigo-400 font-medium text-indigo-700">
        {term}
        <i className="fas fa-info-circle ml-1 text-[10px] text-indigo-300"></i>
      </span>
      
      <div className="invisible group-hover:visible opacity-0 group-hover:opacity-100 transition-all absolute z-50 bottom-full left-1/2 -translate-x-1/2 mb-2 w-64 p-4 bg-white rounded-xl shadow-2xl border border-gray-100 text-xs">
        <h5 className="font-bold text-indigo-600 mb-1">{term.toUpperCase()}</h5>
        <p className="text-gray-600 mb-2 leading-relaxed">{info.definition}</p>
        <div className="bg-gray-50 p-2 rounded-lg space-y-2">
           <p className="text-gray-500 italic"><span className="font-bold text-gray-700 not-italic">Example:</span> {info.example}</p>
           <p className="text-gray-500 italic"><span className="font-bold text-gray-700 not-italic">Why it matters:</span> {info.importance}</p>
        </div>
        <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 border-8 border-transparent border-t-white"></div>
      </div>
    </span>
  );
};

export default InfoMark;

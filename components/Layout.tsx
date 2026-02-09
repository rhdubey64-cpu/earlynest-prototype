
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <header className="mb-8 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center">
            <i className="fas fa-nesting-dolls text-white text-xl"></i>
          </div>
          <div>
            <h1 className="text-2xl font-bold text-gray-900 tracking-tight">EarlyNest AI</h1>
            <p className="text-xs text-indigo-600 font-semibold uppercase tracking-wider">Financial Guide</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-4 text-sm font-medium text-gray-500">
          <span className="flex items-center gap-1"><i className="fas fa-shield-halved text-green-500"></i> Secure</span>
          <span className="flex items-center gap-1"><i className="fas fa-user-tie text-indigo-500"></i> Expert Mentor</span>
        </div>
      </header>
      <main className="flex-grow">
        {children}
      </main>
      <footer className="mt-12 py-6 border-t border-gray-200 text-center">
        <p className="text-sm text-gray-500">
          &copy; {new Date().getFullYear()} EarlyNest. Your identity is private. We only use anonymized trends to improve our guidance.
        </p>
      </footer>
    </div>
  );
};

export default Layout;


import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
  showNav?: boolean;
  onReset?: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, showNav = true, onReset }) => {
  return (
    <div className="min-h-screen flex flex-col px-6 py-8 md:px-12 md:py-12 max-w-5xl mx-auto selection:bg-stone-200">
      <header className="flex justify-between items-center mb-16 md:mb-24">
        <button 
          onClick={onReset}
          className="text-xl md:text-2xl font-serif tracking-widest hover:opacity-70 transition-opacity"
        >
          REFLECT
        </button>
        {showNav && (
          <div className="text-xs uppercase tracking-[0.2em] text-stone-400">
            A quiet inquiry
          </div>
        )}
      </header>
      
      <main className="flex-grow flex flex-col justify-center">
        {children}
      </main>

      <footer className="mt-24 pt-8 border-t border-stone-200 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] md:text-xs uppercase tracking-[0.15em] text-stone-400">
        <div>Your answers never leave this device.</div>
        <div>© {new Date().getFullYear()} Reflect. Minimal, Local, Private.</div>
      </footer>
    </div>
  );
};

export default Layout;

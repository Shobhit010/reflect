
import React from 'react';

interface HomeProps {
  onStart: () => void;
}

const Home: React.FC<HomeProps> = ({ onStart }) => {
  return (
    <div className="max-w-2xl fade-in">
      <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">
        A few questions.<br />A little clarity.
      </h1>
      <p className="text-lg md:text-xl text-stone-500 mb-12 font-light leading-relaxed">
        REFLECT is a modern personality test designed to reveal patterns in thinking, energy, and decision-making — without labels or stereotypes.
      </p>
      
      <div className="flex flex-col gap-6">
        <button 
          onClick={onStart}
          className="w-fit bg-stone-800 text-stone-50 px-10 py-4 text-sm uppercase tracking-widest hover:bg-stone-700 transition-all-slow active:scale-95"
        >
          Begin
        </button>
        <span className="text-xs text-stone-400 uppercase tracking-widest">
          Takes about 3 minutes
        </span>
      </div>
    </div>
  );
};

export default Home;

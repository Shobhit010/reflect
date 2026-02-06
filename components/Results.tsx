
import React from 'react';
import { Dimension, ScoreData, SpectrumResult } from '../types';
import { QUESTIONS, RESULTS_MAPPING } from '../constants';

interface ResultsProps {
  answers: Record<number, number>;
  onReset: () => void;
}

const Results: React.FC<ResultsProps> = ({ answers, onReset }) => {
  // Logic: Calculate average score (-2 to 2) per dimension
  const calculateScores = (): ScoreData => {
    const sums: Record<Dimension, { total: number, count: number }> = {
      [Dimension.ENERGY]: { total: 0, count: 0 },
      [Dimension.DECISION]: { total: 0, count: 0 },
      [Dimension.STRUCTURE]: { total: 0, count: 0 },
      [Dimension.PROCESSING]: { total: 0, count: 0 },
    };

    QUESTIONS.forEach(q => {
      const val = answers[q.id];
      if (val !== undefined) {
        // Map 1-5 scale to -2 to 2
        let score = val - 3;
        if (!q.direction) score = -score;
        
        sums[q.dimension].total += score;
        sums[q.dimension].count += 1;
      }
    });

    const result = {} as ScoreData;
    Object.values(Dimension).forEach(dim => {
      const { total, count } = sums[dim];
      result[dim] = count > 0 ? total / count : 0;
    });

    return result;
  };

  const scores = calculateScores();

  const getResultDetails = (dim: Dimension, score: number): SpectrumResult => {
    if (score < -0.5) return RESULTS_MAPPING[dim].low;
    if (score > 0.5) return RESULTS_MAPPING[dim].high;
    return RESULTS_MAPPING[dim].neutral;
  };

  return (
    <div className="fade-in pb-20">
      <div className="mb-20">
        <h1 className="text-4xl md:text-6xl font-serif mb-6 leading-tight">The Mirror.</h1>
        <p className="text-lg text-stone-500 font-light max-w-xl">
          Insights into your unique rhythm and patterns. These aren't categories, but tendencies—a snapshot of how you process the world today.
        </p>
      </div>

      <div className="space-y-24">
        {Object.values(Dimension).map((dim) => {
          const score = scores[dim];
          const details = getResultDetails(dim, score);
          // Map score (-2 to 2) to 0% to 100%
          const markerPos = ((score + 2) / 4) * 100;

          return (
            <div key={dim} className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
              <div>
                <h3 className="text-xs uppercase tracking-[0.2em] text-stone-400 mb-4">{details.title}</h3>
                <h2 className="text-2xl font-serif mb-6 italic">
                  "{details.description}"
                </h2>
                <div className="space-y-6">
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-stone-500 mb-2">Natural Strengths</h4>
                    <ul className="text-sm text-stone-600 space-y-1">
                      {details.strengths.map((s, i) => <li key={i}>• {s}</li>)}
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-[10px] uppercase tracking-widest text-stone-500 mb-2">Considerations</h4>
                    <ul className="text-sm text-stone-600 space-y-1">
                      {details.watchouts.map((w, i) => <li key={i}>• {w}</li>)}
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-center h-full pt-4">
                <div className="relative mb-12">
                  <div className="w-full h-[1px] bg-stone-200" />
                  <div 
                    className="absolute top-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-stone-800 shadow-xl transition-all-slow"
                    style={{ left: `calc(${markerPos}% - 8px)` }}
                  />
                  <div className="flex justify-between mt-4 text-[10px] uppercase tracking-widest text-stone-400">
                    <span>{details.lowLabel}</span>
                    <span>{details.highLabel}</span>
                  </div>
                </div>
                
                <div className="bg-stone-100/50 p-8 border border-stone-200/50">
                  <h4 className="text-[10px] uppercase tracking-[0.2em] text-stone-400 mb-3">Reflection Prompt</h4>
                  <p className="text-stone-700 italic font-serif">
                    {details.growthPrompt}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mt-32 text-center max-w-lg mx-auto">
        <h3 className="text-2xl font-serif mb-8">Move with intention.</h3>
        <p className="text-sm text-stone-500 mb-12 leading-relaxed">
          These insights are merely a mirror. How you choose to step through the world tomorrow is entirely up to you.
        </p>
        <button 
          onClick={onReset}
          className="text-xs uppercase tracking-[0.3em] text-stone-400 hover:text-stone-800 transition-colors border-b border-transparent hover:border-stone-800 pb-1"
        >
          Begin Reflection Anew
        </button>
      </div>
    </div>
  );
};

export default Results;

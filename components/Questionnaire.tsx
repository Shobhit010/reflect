
import React, { useState } from 'react';
import { Question } from '../types';
import { QUESTIONS } from '../constants';

interface QuestionnaireProps {
  onComplete: (answers: Record<number, number>) => void;
}

const Questionnaire: React.FC<QuestionnaireProps> = ({ onComplete }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  
  const currentQuestion = QUESTIONS[currentIndex];
  const progress = ((currentIndex + 1) / QUESTIONS.length) * 100;

  const handleSelect = (value: number) => {
    const updatedAnswers = { ...answers, [currentQuestion.id]: value };
    setAnswers(updatedAnswers);
    
    // Slight delay for visual feedback before auto-advancing
    setTimeout(() => {
      if (currentIndex < QUESTIONS.length - 1) {
        setCurrentIndex(currentIndex + 1);
      } else {
        onComplete(updatedAnswers);
      }
    }, 400);
  };

  const scale = [
    { label: "Strongly Disagree", value: 1 },
    { label: "Disagree", value: 2 },
    { label: "Neutral", value: 3 },
    { label: "Agree", value: 4 },
    { label: "Strongly Agree", value: 5 },
  ];

  return (
    <div className="max-w-3xl mx-auto w-full fade-in" key={currentIndex}>
      <div className="mb-12">
        <div className="flex justify-between items-end mb-4">
          <span className="text-[10px] uppercase tracking-widest text-stone-400">
            Observation {currentIndex + 1} of {QUESTIONS.length}
          </span>
          <div className="w-32 h-[1px] bg-stone-200 overflow-hidden">
            <div 
              className="h-full bg-stone-400 transition-all-slow" 
              style={{ width: `${progress}%` }} 
            />
          </div>
        </div>
        <h2 className="text-2xl md:text-4xl font-serif leading-snug">
          "{currentQuestion.text}"
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-4 md:gap-2">
        {scale.map((item) => {
          const isSelected = answers[currentQuestion.id] === item.value;
          return (
            <button
              key={item.value}
              onClick={() => handleSelect(item.value)}
              className={`
                group flex flex-col items-center justify-center p-6 md:p-8 border 
                transition-all-slow hover:border-stone-400
                ${isSelected ? 'bg-stone-800 border-stone-800 text-stone-50' : 'border-stone-200 bg-white/50 text-stone-500'}
              `}
            >
              <div className={`
                w-3 h-3 rounded-full mb-4 border transition-all-slow
                ${isSelected ? 'bg-stone-50 border-stone-50' : 'border-stone-300 group-hover:border-stone-400'}
              `} />
              <span className="text-[10px] md:text-[8px] lg:text-[10px] uppercase tracking-widest text-center">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>

      {currentIndex > 0 && (
        <button 
          onClick={() => setCurrentIndex(currentIndex - 1)}
          className="mt-12 text-[10px] uppercase tracking-widest text-stone-400 hover:text-stone-800 transition-colors"
        >
          &larr; Previous Question
        </button>
      )}
    </div>
  );
};

export default Questionnaire;

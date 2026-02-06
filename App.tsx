
import React, { useState, useCallback } from 'react';
import { AppView } from './types';
import Layout from './components/Layout';
import Home from './components/Home';
import Questionnaire from './components/Questionnaire';
import Results from './components/Results';

const App: React.FC = () => {
  const [view, setView] = useState<AppView>('HOME');
  const [answers, setAnswers] = useState<Record<number, number>>({});

  const handleStart = useCallback(() => {
    setView('QUIZ');
  }, []);

  const handleComplete = useCallback((finalAnswers: Record<number, number>) => {
    setAnswers(finalAnswers);
    setView('RESULTS');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReset = useCallback(() => {
    setAnswers({});
    setView('HOME');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  return (
    <Layout onReset={handleReset} showNav={view !== 'HOME'}>
      {view === 'HOME' && <Home onStart={handleStart} />}
      
      {view === 'QUIZ' && (
        <Questionnaire onComplete={handleComplete} />
      )}
      
      {view === 'RESULTS' && (
        <Results answers={answers} onReset={handleReset} />
      )}
    </Layout>
  );
};

export default App;

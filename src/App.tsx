import { useState } from 'react';
import { AnimatePresence } from 'motion/react';
import Home from './components/Home';
import Theory from './components/Theory';
import Quiz from './components/Quiz';
import Result from './components/Result';
import Vocabulary from './components/Vocabulary';

type Screen = 'home' | 'theory' | 'quiz' | 'result' | 'vocabulary';

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('home');
  const [score, setScore] = useState(0);
  const [totalQuestions, setTotalQuestions] = useState(0);

  const handleNavigate = (screen: Screen) => {
    setCurrentScreen(screen);
    window.scrollTo(0, 0);
  };

  const handleQuizComplete = (finalScore: number, total: number) => {
    setScore(finalScore);
    setTotalQuestions(total);
    handleNavigate('result');
  };

  return (
    <div className="min-h-screen bg-fuchsia-50 font-sans selection:bg-pink-200">
      <header className="bg-white shadow-sm py-3 px-4 sm:py-4 sm:px-6 sticky top-0 z-10 border-b-4 border-primary/10">
        <div className="max-w-4xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 sm:gap-0">
          <div 
            className="flex items-center gap-2 cursor-pointer w-full sm:w-auto justify-center sm:justify-start"
            onClick={() => handleNavigate('home')}
          >
            <div className="w-8 h-8 sm:w-10 sm:h-10 bg-primary rounded-xl flex items-center justify-center text-white font-bold text-lg sm:text-xl shadow-md">
              S
            </div>
            <span className="text-lg sm:text-xl font-bold text-slate-800">
              Final S/ES
            </span>
          </div>
          <nav className="flex gap-2 sm:gap-4 w-full sm:w-auto justify-center overflow-x-auto pb-1 sm:pb-0 hide-scrollbar">
            <button 
              onClick={() => handleNavigate('theory')}
              className={`px-3 py-1.5 sm:px-4 sm:py-2 rounded-full font-bold text-sm sm:text-base transition-colors whitespace-nowrap ${
                currentScreen === 'theory' 
                  ? 'bg-primary text-white shadow-md' 
                  : 'text-slate-600 hover:bg-purple-100'
              }`}
            >
              Theory
            </button>
            <button 
              onClick={() => handleNavigate('vocabulary')}
              className={`px-4 py-2 rounded-full font-bold text-sm sm:text-base transition-colors whitespace-nowrap ${
                currentScreen === 'vocabulary' 
                  ? 'bg-blue-500 text-white shadow-md' 
                  : 'text-slate-600 hover:bg-blue-100'
              }`}
            >
              Vocabulary
            </button>
            <button 
              onClick={() => handleNavigate('quiz')}
              className={`px-4 py-2 rounded-full font-bold text-sm sm:text-base transition-colors whitespace-nowrap ${
                currentScreen === 'quiz' 
                  ? 'bg-secondary text-white shadow-md' 
                  : 'text-slate-600 hover:bg-pink-100'
              }`}
            >
              Quiz
            </button>
          </nav>
        </div>
      </header>

      <main className="py-8">
        <AnimatePresence mode="wait">
          {currentScreen === 'home' && (
            <Home key="home" onNavigate={handleNavigate} />
          )}
          {currentScreen === 'theory' && (
            <Theory key="theory" onBack={() => handleNavigate('home')} />
          )}
          {currentScreen === 'vocabulary' && (
            <Vocabulary key="vocabulary" onBack={() => handleNavigate('home')} />
          )}
          {currentScreen === 'quiz' && (
            <Quiz 
              key="quiz" 
              onBack={() => handleNavigate('home')} 
              onComplete={handleQuizComplete} 
            />
          )}
          {currentScreen === 'result' && (
            <Result 
              key="result" 
              score={score} 
              total={totalQuestions} 
              onRetry={() => handleNavigate('quiz')}
              onHome={() => handleNavigate('home')}
            />
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}

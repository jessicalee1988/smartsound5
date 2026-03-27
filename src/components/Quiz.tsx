import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle2, XCircle, ArrowRight } from 'lucide-react';
import { quizData } from '../data';

interface QuizProps {
  key?: string;
  onBack: () => void;
  onComplete: (score: number, total: number) => void;
}

export default function Quiz({ onBack, onComplete }: QuizProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [score, setScore] = useState(0);

  const question = quizData[currentIndex];
  const totalQuestions = quizData.length;

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    
    setSelectedOption(index);
    setIsAnswered(true);
    
    if (index === question.correctAnswerIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalQuestions - 1) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      onComplete(score, totalQuestions);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-2xl mx-auto px-3 sm:px-4 py-6 sm:py-8 pb-24"
    >
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <button
          onClick={onBack}
          className="p-2 bg-white rounded-full text-primary shadow-md hover:bg-purple-50 transition-colors"
        >
          <ArrowLeft size={24} className="sm:w-7 sm:h-7" />
        </button>
        <div className="bg-white px-3 sm:px-4 py-1.5 sm:py-2 rounded-full shadow-sm border-2 border-primary text-primary font-bold text-sm sm:text-lg">
          Question {currentIndex + 1} / {totalQuestions}
        </div>
      </div>

      <div className="bg-white rounded-2xl sm:rounded-3xl p-5 sm:p-6 md:p-8 shadow-xl border-4 border-primary">
        <h3 className="text-xl sm:text-2xl md:text-3xl font-bold text-slate-800 mb-6 sm:mb-8 text-center">
          {question.instruction}
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 mb-6 sm:mb-8">
          {question.options.map((option, index) => {
            let buttonClass = "bg-purple-50 border-purple-200 text-slate-700 hover:bg-purple-100 hover:border-purple-300";
            
            if (isAnswered) {
              if (index === question.correctAnswerIndex) {
                buttonClass = "bg-green-100 border-green-500 text-green-800 scale-[1.02]";
              } else if (index === selectedOption) {
                buttonClass = "bg-red-100 border-red-500 text-red-800 opacity-70";
              } else {
                buttonClass = "bg-slate-50 border-slate-200 text-slate-400 opacity-50";
              }
            }

            return (
              <motion.button
                key={index}
                whileHover={!isAnswered ? { scale: 1.02 } : {}}
                whileTap={!isAnswered ? { scale: 0.98 } : {}}
                onClick={() => handleOptionClick(index)}
                disabled={isAnswered}
                className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl border-4 text-lg sm:text-xl font-bold transition-all duration-300 flex items-center justify-between ${buttonClass}`}
              >
                <span>{String.fromCharCode(65 + index)}. {option}</span>
                {isAnswered && index === question.correctAnswerIndex && (
                  <CheckCircle2 className="text-green-600 w-5 h-5 sm:w-6 sm:h-6" />
                )}
                {isAnswered && index === selectedOption && index !== question.correctAnswerIndex && (
                  <XCircle className="text-red-600 w-5 h-5 sm:w-6 sm:h-6" />
                )}
              </motion.button>
            );
          })}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              className="mt-6"
            >
              <div className={`p-3 sm:p-4 rounded-xl sm:rounded-2xl mb-4 sm:mb-6 ${
                selectedOption === question.correctAnswerIndex 
                  ? 'bg-green-50 border-2 border-green-200 text-green-800' 
                  : 'bg-red-50 border-2 border-red-200 text-red-800'
              }`}>
                <p className="font-bold text-lg sm:text-xl mb-1 sm:mb-2 flex items-center gap-2">
                  {selectedOption === question.correctAnswerIndex ? (
                    <>🎉 Excellent job!</>
                  ) : (
                    <>💡 Not quite right!</>
                  )}
                </p>
                <p className="text-base sm:text-lg">{question.explanation}</p>
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleNext}
                className="w-full py-3 sm:py-4 bg-secondary text-white rounded-xl sm:rounded-2xl font-bold text-lg sm:text-xl flex items-center justify-center gap-2 shadow-lg hover:bg-pink-600 transition-colors"
              >
                {currentIndex < totalQuestions - 1 ? 'Next Question' : 'See Results'}
                <ArrowRight size={20} className="sm:w-6 sm:h-6" />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}

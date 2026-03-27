import { motion } from 'motion/react';
import { Volume2, ArrowLeft } from 'lucide-react';
import { theoryData } from '../data';

interface TheoryProps {
  key?: string;
  onBack: () => void;
}

export default function Theory({ onBack }: TheoryProps) {
  const playAudio = (words: string[]) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      const text = words.join(', ');
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = 0.75; // Slower for kids
      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
      className="max-w-3xl mx-auto px-3 sm:px-4 py-6 sm:py-8 pb-24"
    >
      <div className="flex items-center mb-6 sm:mb-8">
        <button
          onClick={onBack}
          className="p-2 bg-white rounded-full text-primary shadow-md hover:bg-purple-50 transition-colors mr-3 sm:mr-4"
        >
          <ArrowLeft size={24} className="sm:w-7 sm:h-7" />
        </button>
        <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-primary">Learn the Rules 📚</h2>
      </div>

      <div className="space-y-6 sm:space-y-8">
        {theoryData.map((section, index) => (
          <motion.div
            key={section.sound}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className={`p-5 sm:p-6 md:p-8 rounded-2xl sm:rounded-3xl border-4 shadow-lg bg-white ${
              index === 0 ? 'border-blue-300' : index === 1 ? 'border-pink-300' : 'border-purple-300'
            }`}
          >
            <div className="flex items-center justify-between mb-4 sm:mb-6">
              <h3 className={`text-4xl sm:text-5xl font-black ${
                index === 0 ? 'text-blue-600' : index === 1 ? 'text-pink-600' : 'text-purple-600'
              }`}>
                {section.sound}
              </h3>
            </div>

            <div className="mb-4 sm:mb-5">
              <p className="text-lg sm:text-xl font-bold text-slate-700 mb-2">Rule:</p>
              <p className="text-xl sm:text-2xl font-bold text-slate-800 bg-slate-50 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 border-slate-100">
                {section.rule}
              </p>
            </div>

            <div className="mb-5 sm:mb-6">
              <p className="text-base sm:text-lg text-slate-600 font-medium italic bg-yellow-50 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 border-yellow-100">
                🇻🇳 {section.vietnameseNote}
              </p>
            </div>

            <div>
              <p className="text-lg sm:text-xl font-bold text-slate-700 mb-2 sm:mb-3">Examples:</p>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between bg-slate-50 p-3 sm:p-4 rounded-xl sm:rounded-2xl border-2 border-slate-100 gap-3 sm:gap-4">
                <div className="flex flex-wrap gap-2 sm:gap-3">
                  {section.examples.map((word) => (
                    <span
                      key={word}
                      className={`px-3 sm:px-4 py-1.5 sm:py-2 rounded-lg sm:rounded-xl font-bold text-lg sm:text-xl ${
                        index === 0 ? 'bg-blue-100 text-blue-700' : 
                        index === 1 ? 'bg-pink-100 text-pink-700' : 
                        'bg-purple-100 text-purple-700'
                      }`}
                    >
                      {word}
                    </span>
                  ))}
                </div>
                <button
                  onClick={() => playAudio(section.examples)}
                  className={`flex items-center justify-center gap-2 px-6 py-3 rounded-xl font-bold text-white shadow-md transition-transform hover:scale-105 active:scale-95 w-full sm:w-auto ${
                    index === 0 ? 'bg-blue-500 hover:bg-blue-600' : 
                    index === 1 ? 'bg-pink-500 hover:bg-pink-600' : 
                    'bg-purple-500 hover:bg-purple-600'
                  }`}
                >
                  <Volume2 size={24} />
                  Listen
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
}

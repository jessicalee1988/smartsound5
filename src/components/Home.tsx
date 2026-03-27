import { motion } from 'motion/react';
import { BookOpen, PlayCircle, Volume2 } from 'lucide-react';

interface HomeProps {
  key?: string;
  onNavigate: (screen: 'theory' | 'quiz' | 'vocabulary') => void;
}

export default function Home({ onNavigate }: HomeProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center justify-center min-h-[80vh] px-4 text-center"
    >
      <motion.div
        initial={{ scale: 0.8 }}
        animate={{ scale: 1 }}
        transition={{ type: 'spring', bounce: 0.5 }}
        className="mb-6 sm:mb-8"
      >
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-primary mb-3 sm:mb-4 drop-shadow-sm">
          Final S/ES Sounds
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-secondary font-medium">
          Let's learn and practice at home! 🌟
        </p>
      </motion.div>

      <div className="flex flex-col sm:flex-row flex-wrap justify-center gap-4 sm:gap-6 w-full max-w-3xl mx-auto mt-6 sm:mt-8">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate('theory')}
          className="w-full sm:flex-1 sm:min-w-[200px] flex flex-col items-center justify-center gap-2 sm:gap-3 bg-white border-4 border-primary text-primary rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl hover:bg-purple-50 transition-colors"
        >
          <BookOpen size={40} className="sm:w-12 sm:h-12" strokeWidth={2.5} />
          <span className="text-xl sm:text-2xl font-bold">Learn Theory</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate('vocabulary')}
          className="w-full sm:flex-1 sm:min-w-[200px] flex flex-col items-center justify-center gap-2 sm:gap-3 bg-white border-4 border-blue-500 text-blue-600 rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl hover:bg-blue-50 transition-colors"
        >
          <Volume2 size={40} className="sm:w-12 sm:h-12" strokeWidth={2.5} />
          <span className="text-xl sm:text-2xl font-bold">Vocabulary</span>
        </motion.button>

        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => onNavigate('quiz')}
          className="w-full sm:flex-1 sm:min-w-[200px] flex flex-col items-center justify-center gap-2 sm:gap-3 bg-secondary text-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-xl hover:bg-pink-600 transition-colors border-4 border-secondary"
        >
          <PlayCircle size={40} className="sm:w-12 sm:h-12" strokeWidth={2.5} />
          <span className="text-xl sm:text-2xl font-bold">Practice Quiz</span>
        </motion.button>
      </div>

      <div className="mt-12 sm:mt-16 text-slate-500 font-medium">
        <p>For Grade 5 Students 🎒</p>
      </div>
    </motion.div>
  );
}

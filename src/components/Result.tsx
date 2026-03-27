import { motion } from 'motion/react';
import { Trophy, RotateCcw, Home as HomeIcon, Star } from 'lucide-react';

interface ResultProps {
  key?: string;
  score: number;
  total: number;
  onRetry: () => void;
  onHome: () => void;
}

export default function Result({ score, total, onRetry, onHome }: ResultProps) {
  const percentage = Math.round((score / total) * 100);
  
  let message = "";
  let emoji = "";
  let colorClass = "";

  if (percentage === 100) {
    message = "Perfect! You are a superstar!";
    emoji = "🌟";
    colorClass = "text-yellow-500";
  } else if (percentage >= 80) {
    message = "Great job! Keep it up!";
    emoji = "👏";
    colorClass = "text-green-500";
  } else if (percentage >= 50) {
    message = "Good effort! Practice makes perfect!";
    emoji = "👍";
    colorClass = "text-blue-500";
  } else {
    message = "Don't give up! Let's review the rules and try again!";
    emoji = "💪";
    colorClass = "text-purple-500";
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="max-w-md mx-auto px-4 py-12 text-center"
    >
      <div className="bg-white rounded-3xl p-8 shadow-2xl border-4 border-primary relative overflow-hidden">
        {/* Decorative stars */}
        <Star className="absolute top-4 left-4 text-yellow-300 opacity-50" size={32} />
        <Star className="absolute bottom-4 right-4 text-pink-300 opacity-50" size={40} />
        <Star className="absolute top-1/2 right-4 text-blue-300 opacity-50" size={24} />

        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: 'spring', delay: 0.2 }}
          className="w-32 h-32 mx-auto bg-yellow-100 rounded-full flex items-center justify-center mb-6 border-4 border-yellow-400"
        >
          <Trophy className="text-yellow-500" size={64} />
        </motion.div>

        <h2 className="text-4xl font-bold text-slate-800 mb-2">Quiz Complete!</h2>
        
        <div className="my-8">
          <p className="text-2xl text-slate-600 font-medium mb-2">Your Score</p>
          <div className="text-6xl font-black text-primary drop-shadow-sm">
            {score} <span className="text-4xl text-slate-400">/ {total}</span>
          </div>
        </div>

        <p className={`text-2xl font-bold mb-8 ${colorClass}`}>
          {message} {emoji}
        </p>

        <div className="flex flex-col gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onRetry}
            className="w-full py-4 bg-secondary text-white rounded-2xl font-bold text-xl flex items-center justify-center gap-2 shadow-lg hover:bg-pink-600 transition-colors"
          >
            <RotateCcw size={24} />
            Try Again
          </motion.button>
          
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onHome}
            className="w-full py-4 bg-white border-4 border-primary text-primary rounded-2xl font-bold text-xl flex items-center justify-center gap-2 shadow-lg hover:bg-purple-50 transition-colors"
          >
            <HomeIcon size={24} />
            Back to Home
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
}

import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Volume2, Volume1 } from 'lucide-react';
import { vocabularyData } from '../data';

interface VocabularyProps {
  key?: string;
  onBack: () => void;
}

export default function Vocabulary({ onBack }: VocabularyProps) {
  const [playingIndex, setPlayingIndex] = useState<number | null>(null);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);

  useEffect(() => {
    const loadVoices = () => {
      setVoices(window.speechSynthesis.getVoices());
    };
    loadVoices();
    if (window.speechSynthesis.onvoiceschanged !== undefined) {
      window.speechSynthesis.onvoiceschanged = loadVoices;
    }
    
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  const playAudio = (word: string, url: string, index: number) => {
    window.speechSynthesis.cancel();

    if ('speechSynthesis' in window) {
      const utterance = new SpeechSynthesisUtterance(word);
      utterance.lang = 'en-US';
      utterance.rate = 0.85; // Slightly slower for students
      
      // Try to find a good female US English voice
      const usVoices = voices.filter(v => v.lang.startsWith('en-US') || v.lang === 'en_US');
      const femaleVoice = usVoices.find(v => 
        v.name.includes('Female') || 
        v.name.includes('Samantha') || 
        v.name.includes('Zira') || 
        v.name.includes('Google US English')
      );
      
      if (femaleVoice) {
        utterance.voice = femaleVoice;
      } else if (usVoices.length > 0) {
        utterance.voice = usVoices[0];
      }

      utterance.onstart = () => setPlayingIndex(index);
      utterance.onend = () => setPlayingIndex(null);
      utterance.onerror = () => {
        setPlayingIndex(null);
        playFallback(url, index);
      };

      window.speechSynthesis.speak(utterance);
    } else {
      playFallback(url, index);
    }
  };

  const playFallback = (url: string, index: number) => {
    const audio = new Audio(url);
    setPlayingIndex(index);
    audio.play()
      .then(() => {
        audio.onended = () => setPlayingIndex(null);
      })
      .catch(err => {
        console.error("Error playing audio:", err);
        setPlayingIndex(null);
      });
  };

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className="max-w-5xl mx-auto px-3 sm:px-4 py-6 sm:py-8 pb-24"
    >
      <div className="flex items-center justify-between mb-6 sm:mb-8">
        <button
          onClick={onBack}
          className="p-2 bg-white rounded-full text-primary shadow-md hover:bg-purple-50 transition-colors"
        >
          <ArrowLeft size={24} className="sm:w-7 sm:h-7" />
        </button>
        <div className="bg-white px-4 sm:px-6 py-2 rounded-full shadow-sm border-2 border-primary text-primary font-bold text-base sm:text-lg">
          Basic Vocabulary
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
        {vocabularyData.map((item, index) => {
          const isPlaying = playingIndex === index;
          
          return (
            <motion.div
              key={index}
              whileHover={{ scale: 1.03 }}
              className={`bg-white rounded-2xl sm:rounded-3xl p-4 sm:p-6 shadow-lg border-4 flex flex-col items-center text-center gap-3 sm:gap-4 relative overflow-hidden group transition-colors ${
                isPlaying ? 'border-primary bg-purple-50' : 'border-primary/20'
              }`}
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-secondary opacity-50 group-hover:opacity-100 transition-opacity" />
              
              <div className="mt-2">
                <h3 className="text-2xl sm:text-3xl font-bold text-slate-800 capitalize mb-2">{item.word}</h3>
                <div className="flex items-center justify-center gap-2">
                  <span className={`px-2 sm:px-3 py-1 rounded-full text-xs sm:text-sm font-bold ${
                    item.sound === '/s/' ? 'bg-blue-100 text-blue-800' :
                    item.sound === '/ɪz/' ? 'bg-pink-100 text-pink-800' :
                    'bg-purple-100 text-purple-800'
                  }`}>
                    {item.sound}
                  </span>
                  <p className="text-xl font-mono text-slate-500 bg-slate-100 px-3 py-1 rounded-lg inline-block">
                    {item.ipa}
                  </p>
                </div>
              </div>

              <motion.button
                whileTap={{ scale: 0.95 }}
                onClick={() => playAudio(item.word, item.audio, index)}
                className={`mt-2 w-full py-3 rounded-2xl font-bold text-lg flex items-center justify-center gap-2 transition-colors ${
                  isPlaying 
                    ? 'bg-primary text-white shadow-md' 
                    : 'bg-primary/10 text-primary hover:bg-primary hover:text-white'
                }`}
              >
                {isPlaying ? (
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ repeat: Infinity, duration: 1 }}
                    className="flex items-center gap-2"
                  >
                    <Volume1 size={24} />
                    <span>Playing...</span>
                  </motion.div>
                ) : (
                  <>
                    <Volume2 size={24} />
                    <span>Listen</span>
                  </>
                )}
              </motion.button>
            </motion.div>
          );
        })}
      </div>
    </motion.div>
  );
}

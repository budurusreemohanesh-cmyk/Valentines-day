import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from './GlassCard';
import { Heart, X, Check, ArrowRight, Sparkles } from 'lucide-react';

const questions = [
  {
    id: 1,
    text: "Do you believe in love at first sight?",
    emoji: "👀",
    yesText: "Yes, definitely!",
    noText: "Hmm, maybe..."
  },
  {
    id: 2,
    text: "Are you ready for a lifetime of adventure?",
    emoji: "🌎",
    yesText: "Born ready!",
    noText: "I need coffee first ☕"
  },
  {
    id: 3,
    text: "Do you know how special you are to me?",
    emoji: "✨",
    yesText: "Tell me more...",
    noText: "I'm blushing 😊"
  }
];

const rejectionMessages = [
  "Are you sure? 🥺",
  "Think again... 💭",
  "Don't do this to me 💔",
  "I'll buy you tacos! 🌮",
  "Please? 🙏",
  "Pretty please? 🥺",
  "I'm going to cry... 😭",
  "You're breaking my heart 💔",
  "Final offer! 🌹",
  "Okay, I'll ask nicely... 😊"
];

const ProposalCard = ({ onYes }) => {
  const [stage, setStage] = useState('questions'); // 'questions' or 'proposal'
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
  const [yesScale, setYesScale] = useState(1);
  const containerRef = useRef(null);

  // Audio for button clicks (optional, if we added sound effects)
  
  const handleNextQuestion = () => {
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(prev => prev + 1);
    } else {
      setStage('proposal');
    }
  };

  const moveNoButton = () => {
    if (!containerRef.current) return;
    
    // Get container dimensions
    const containerRect = containerRef.current.getBoundingClientRect();
    const buttonWidth = 100; // Approx width
    const buttonHeight = 50;  // Approx height
    
    // Calculate max boundaries
    const maxX = containerRect.width / 2 - buttonWidth;
    const maxY = containerRect.height / 2 - buttonHeight;
    const minX = -maxX;
    const minY = -maxY;

    // Generate random position
    const newX = Math.random() * (maxX - minX) + minX;
    const newY = Math.random() * (maxY - minY) + minY;

    setNoPosition({ x: newX, y: newY });
    setNoCount(prev => prev + 1);
    
    // Exponentially grow the Yes button
    setYesScale(prev => Math.min(prev * 1.2, 15)); // Cap at 15x size
  };

  const handleYesClick = () => {
    onYes();
  };

  return (
    <GlassCard className="p-8 md:p-16 max-w-4xl w-full text-center mx-4 relative overflow-hidden transition-all duration-500 hover:shadow-[0_0_50px_rgba(230,68,94,0.3)] border-white/20">
      <div ref={containerRef} className="relative z-10 flex flex-col items-center justify-center min-h-[400px]">
        
        <AnimatePresence mode='wait'>
          {stage === 'questions' ? (
            <motion.div
              key="question-flow"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="space-y-10 max-w-2xl"
            >
              <div className="text-6xl animate-bounce mb-4">{questions[currentQuestionIndex].emoji}</div>
              <h3 className="text-3xl md:text-5xl font-serif font-bold text-white drop-shadow-lg leading-tight">
                {questions[currentQuestionIndex].text}
              </h3>
              
              <div className="flex flex-col md:flex-row gap-6 mt-12 justify-center w-full">
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNextQuestion}
                  className="px-10 py-5 bg-gradient-to-r from-pink-500 to-rose-500 rounded-full text-white text-xl font-bold shadow-xl hover:shadow-pink-500/40 transition-all flex items-center justify-center gap-2 group"
                >
                  {questions[currentQuestionIndex].yesText}
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </motion.button>

                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleNextQuestion} // Even generic answers lead to love!
                  className="px-10 py-5 bg-white/10 backdrop-blur-md rounded-full text-white/90 text-xl font-medium border border-white/20 hover:bg-white/20 transition-all"
                >
                    {questions[currentQuestionIndex].noText}
                </motion.button>
              </div>
              
              <div className="flex gap-2 justify-center mt-8">
                {questions.map((_, idx) => (
                  <div 
                    key={idx}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${idx === currentQuestionIndex ? 'bg-pink-500 scale-125' : 'bg-white/20'}`}
                  />
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="final-proposal"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ type: "spring", bounce: 0.5 }}
              className="w-full flex flex-col items-center"
            >
               <h2 className="text-5xl md:text-7xl font-serif font-black mb-8 leading-tight tracking-tight bg-gradient-to-r from-[#FFB5C5] via-[#E6445E] to-[#FFB5C5] text-transparent bg-clip-text drop-shadow-sm bg-[length:200%_auto] animate-gradient-shift py-2">
                Will You Be My Valentine?
              </h2>
              
              <p className="text-white/80 text-xl md:text-2xl mb-12 max-w-2xl leading-relaxed font-light">
                {noCount === 0 
                  ? "You are the sparkle in my days and the warmth in my heart. I can't imagine celebrating this day of love with anyone but you."
                  : rejectionMessages[Math.min(noCount - 1, rejectionMessages.length - 1)]}
              </p>

              {/* Interaction Area */}
              <div className="relative w-full h-[300px] flex items-center justify-center">
                
                {/* YES BUTTON */}
                <motion.button
                  onClick={handleYesClick}
                  animate={{ 
                    scale: yesScale,
                    rotate: noCount > 0 ? [-1, 1, -1, 1, 0] : 0, // Shake slightly if they click No
                  }}
                  transition={{ type: "spring", stiffness: 200, damping: 10 }}
                  className={`
                    relative z-20 flex items-center justify-center gap-3
                    bg-gradient-to-br from-[#E6445E] to-[#FF4D6D] 
                    text-white font-black shadow-[0_0_50px_rgba(230,68,94,0.6)]
                    hover:shadow-[0_0_80px_rgba(230,68,94,0.8)]
                    transition-shadow duration-300 rounded-full
                    ${yesScale > 2 ? 'px-8 py-4 text-4xl' : 'px-12 py-6 text-2xl'}
                  `}
                  style={{ transformOrigin: 'center' }}
                >
                  Yes! <Heart className="fill-white animate-pulse" />
                </motion.button>

                {/* NO BUTTON */}
                <motion.button
                  initial={{ x: 0, y: 0 }}
                  animate={{ x: noPosition.x, y: noPosition.y }}
                  transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  onMouseEnter={moveNoButton}
                  onTouchStart={moveNoButton} // For mobile
                  onClick={moveNoButton}      // Fallback
                  className="absolute z-30 px-8 py-4 bg-gray-800/80 backdrop-blur-md text-white/50 font-medium rounded-full border border-white/10 hover:bg-gray-700/80 transition-colors cursor-not-allowed"
                  style={{
                    // Position absolute relative to the container center helps with the "orbit" logic
                    // Adding a default offset so it starts next to Yes
                    left: '60%', 
                    top: '50%',
                    transform: 'translate(-50%, -50%)',
                    display: yesScale > 8 ? 'none' : 'block' // Hide if Yes gets too big
                  }}
                >
                  {noCount === 0 ? "No" : "No 😢"}
                </motion.button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </GlassCard>
  );
};

export default ProposalCard;

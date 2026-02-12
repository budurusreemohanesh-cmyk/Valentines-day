import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GlassCard from './GlassCard';

const messages = [
  "Are you sure? 🥺",
  "Think about it... 💭",
  "Don't break my heart 💔",
  "Pretty please? 🙏",
  "I made this whole website for you! 😊",
  "Come on, you know you want to say yes 😉",
  "One more chance? 🌹",
  "I'll even buy you chocolate! 🍫",
  "You're making this difficult 😅",
  "My heart is melting... ❤️‍🔥",
  "Final chance! 💫",
  "Okay, I'll just wait here... 🧍‍♂️"
];

const ProposalCard = ({ onYes }) => {
  const [noCount, setNoCount] = useState(0);
  const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });

  const handleNoClick = () => {
    setNoCount(prev => prev + 1);
    if (noCount >= 2) {
      const x = Math.random() * 200 - 100;
      const y = Math.random() * 100 - 50;
      setNoPosition({ x, y });
    }
  };

  const getYesSize = () => 1 + noCount * 0.15;
  const getNoOpacity = () => Math.max(0, 1 - noCount * 0.1);

  return (
    <GlassCard className="p-8 md:p-12 max-w-xl w-full text-center mx-4">
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <h2 className="text-4xl md:text-5xl font-serif font-bold mb-6 tracking-tight bg-gradient-to-r from-[#FFB5C5] via-[#E6445E] to-[#FFB5C5] text-transparent bg-clip-text drop-shadow-sm bg-[length:200%_auto] animate-gradient-shift">
          Will You Be My Valentine?
        </h2>
        
        <p className="text-white/90 font-sans text-lg md:text-xl mb-8 leading-relaxed font-light tracking-wide">
          You are the sparkle in my days and the warmth in my heart. I can't imagine celebrating this day of love with anyone but you.
        </p>

        <div className="text-[#D4AF37] font-medium tracking-[0.2em] uppercase text-sm mb-8 opacity-80">
          February 14, 2026
        </div>

        <div className="h-8 mb-8 text-[#FFB5C5] italic font-serif text-lg min-h-[2rem]">
          <AnimatePresence mode='wait'>
            {noCount > 0 && noCount <= messages.length && (
              <motion.div
                key={noCount}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
              >
                {messages[Math.min(noCount - 1, messages.length - 1)]}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        <div className="flex flex-wrap justify-center items-center gap-6 relative min-h-[80px]">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            animate={{
              scale: getYesSize(),
              boxShadow: "0 0 20px rgba(230, 68, 94, 0.5)"
            }}
            onClick={onYes}
            className="group relative px-8 py-3 rounded-full bg-gradient-to-br from-[#E6445E] to-[#8B2635] text-white font-semibold tracking-wide shadow-lg overflow-hidden"
            style={{
                fontSize: `${1 + noCount * 0.05}rem`,
                padding: `${0.75 + noCount * 0.1}rem ${2 + noCount * 0.2}rem`
            }}
          >
            <span className="relative z-10 flex items-center gap-2">
                Yes! 💖
            </span>
            <div className="absolute inset-0 bg-white/20 translate-y-[100%] group-hover:translate-y-0 transition-transform duration-300" />
            <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 shadow-[inset_0_0_20px_rgba(255,255,255,0.5)] rounded-full" />
          </motion.button>

          {noCount < 12 && (
            <motion.button
              onClick={handleNoClick}
              animate={{
                x: noPosition.x,
                y: noPosition.y,
                opacity: getNoOpacity(),
              }}
              whileHover={{ x: noCount >= 3 ? (Math.random() * 100 - 50) : 0 }}
              className="px-8 py-3 rounded-full border border-white/20 text-white/70 hover:bg-white/5 hover:text-white transition-colors"
            >
              No
            </motion.button>
          )}
        </div>
      </motion.div>
    </GlassCard>
  );
};

export default ProposalCard;

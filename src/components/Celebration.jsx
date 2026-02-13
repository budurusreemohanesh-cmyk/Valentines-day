import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Heart } from 'lucide-react';

const Celebration = () => {
  useEffect(() => {
    const duration = 15 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min, max) => Math.random() * (max - min) + min;

    const interval = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }
      });
      confetti({
        ...defaults, particleCount,
        origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }
      });
    }, 250);

    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "backOut" }}
      className="text-center z-50 px-4"
    >
      <h2 className="text-5xl md:text-7xl font-serif font-black mb-8 drop-shadow-[0_0_15px_rgba(230,68,94,0.5)] animate-pulse leading-tight">
        <span className="bg-gradient-to-r from-[#FFB5C5] via-[#E6445E] to-[#FFB5C5] text-transparent bg-clip-text bg-[length:200%_auto] animate-gradient-shift">
          My Heart Is<br />Officially Yours!
        </span> 💖
      </h2>
      
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1], 
          rotate: [0, 5, -5, 0],
          filter: ["drop-shadow(0 0 0px rgba(230,68,94,0))", "drop-shadow(0 0 20px rgba(230,68,94,0.5))", "drop-shadow(0 0 0px rgba(230,68,94,0))"]
        }}
        transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        className="mb-10 inline-block"
      >
        <Heart className="w-32 h-32 md:w-40 md:h-40 text-[#E6445E] fill-[#E6445E]" />
      </motion.div>

      <div className="space-y-6 text-xl md:text-3xl font-serif text-white/90 drop-shadow-md max-w-2xl mx-auto leading-relaxed">
        <p>I promise to make every moment count and every day feel like a celebration of us.</p>
        <p className="font-light italic text-white/70 text-lg md:text-xl">
          Here's to a lifetime of laughter, adventures, and endless love.
        </p>
        <p className="mt-10 text-[#FFD700] font-bold tracking-wide uppercase text-sm md:text-base border-t border-white/20 pt-8 inline-block px-12">
          Let the countdown to February 14th begin! 🌹✨
        </p>
      </div>
    </motion.div>
  );
};

export default Celebration;

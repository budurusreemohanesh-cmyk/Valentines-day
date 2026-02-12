import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';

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
      className="text-center z-50"
    >
      <h2 className="text-4xl md:text-6xl font-serif font-black text-[#E6445E] mb-6 drop-shadow-lg animate-pulse">
        You Made Me The Happiest! 💕
      </h2>
      
      <motion.div
        animate={{ scale: [1, 1.2, 1], rotate: [0, 10, -10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
        className="text-8xl md:text-9xl mb-8 inline-block"
      >
        ❤️
      </motion.div>

      <div className="space-y-4 text-xl md:text-2xl font-serif text-[#8B2635]">
        <p>I promise to make every day feel like Valentine's Day.</p>
        <p>To endless love, laughter, and unforgettable moments together.</p>
        <p className="mt-8 text-[#E6445E] italic font-bold">
          Can't wait to celebrate with you on February 14th! 🌹✨
        </p>
      </div>
    </motion.div>
  );
};

export default Celebration;

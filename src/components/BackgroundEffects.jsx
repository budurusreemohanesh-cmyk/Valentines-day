import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const BackgroundEffects = () => {
  const [hearts, setHearts] = useState([]);
  const [sparkles, setSparkles] = useState([]);

  useEffect(() => {
    // Generate static initial positions to avoid hydration mismatch if SSR (though this is SPA)
    // But mainly to have them ready.
    const newHearts = Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      delay: Math.random() * 5,
      duration: Math.random() * 10 + 10,
      scale: Math.random() * 0.5 + 0.5,
      symbol: ['💕', '💖', '💗', '💓', '💝', '❤️', '🌹'][Math.floor(Math.random() * 7)]
    }));
    setHearts(newHearts);

    const newSparkles = Array.from({ length: 30 }).map((_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 5,
    }));
    setSparkles(newSparkles);
  }, []);

  return (
    <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
      {/* Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#2d1b3d] via-[#4a1942] to-[#1a0a14] bg-[length:400%_400%] animate-gradient-shift opacity-80" />

      {/* Floating Hearts */}
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          className="absolute text-2xl"
          initial={{ y: '110vh', x: 0, opacity: 0 }}
          animate={{
            y: '-10vh',
            x: Math.random() * 50 - 25, // Random wobble
            opacity: [0, 0.8, 0.8, 0],
            rotate: [0, 360]
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear"
          }}
          style={{
            left: `${heart.left}%`,
            fontSize: `${20 * heart.scale}px`
          }}
        >
          {heart.symbol}
        </motion.div>
      ))}

      {/* Sparkles */}
      {sparkles.map((sparkle) => (
        <motion.div
          key={sparkle.id}
          className="absolute w-1 h-1 bg-[#D4AF37] rounded-full shadow-[0_0_10px_#D4AF37]"
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1, 0], opacity: [0, 1, 0] }}
          transition={{
            duration: Math.random() * 3 + 2,
            repeat: Infinity,
            delay: sparkle.delay,
            repeatDelay: Math.random() * 5
          }}
          style={{
            left: `${sparkle.left}%`,
            top: `${sparkle.top}%`
          }}
        />
      ))}
    </div>
  );
};

export default BackgroundEffects;

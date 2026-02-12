import React, { useEffect } from 'react';
import { motion, useAnimation } from 'framer-motion';

const Cat = ({ type = 'king' }) => {
  const isKing = type === 'king';
  const controls = useAnimation();

  // Color Palettes
  const colors = isKing ? {
    furDark: '#1E3A8A', // Blue-900
    furMid: '#3B82F6',  // Blue-500
    furLight: '#60A5FA', // Blue-400
    highlight: '#BFDBFE', // Blue-200
    earInner: '#FBCFE8', // Pink-200
  } : {
    furDark: '#831843', // Pink-900
    furMid: '#DB2777',  // Pink-600
    furLight: '#F472B6', // Pink-400
    highlight: '#FBCFE8', // Pink-200
    earInner: '#FEE2E2', // Red-100
  };

  useEffect(() => {
    const breathe = async () => {
      await controls.start({
        scale: [1, 1.02, 1],
        transition: { duration: 4, repeat: Infinity, ease: "easeInOut" }
      });
    };
    breathe();
  }, [controls]);

  return (
    <motion.div
      className="relative w-40 h-48 sm:w-48 sm:h-56 filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.5)]"
      initial={{ y: 20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 1, ease: "easeOut" }}
    >
      <svg viewBox="0 0 200 240" className="w-full h-full overflow-visible">
        <defs>
          <radialGradient id={`grad-body-${type}`} cx="30%" cy="30%" r="80%">
            <stop offset="0%" stopColor={colors.furLight} />
            <stop offset="50%" stopColor={colors.furMid} />
            <stop offset="100%" stopColor={colors.furDark} />
          </radialGradient>
          <linearGradient id="gold-gradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FBBF24" />
            <stop offset="50%" stopColor="#F59E0B" />
            <stop offset="100%" stopColor="#B45309" />
          </linearGradient>
          <filter id="glow-soft">
            <feGaussianBlur stdDeviation="2" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Tail Animation */}
        <motion.path
          d="M160 190 Q 190 190 190 150 T 160 110"
          stroke={`url(#grad-body-${type})`}
          strokeWidth="16"
          fill="none"
          strokeLinecap="round"
          initial={{ rotate: 0 }}
          animate={{ rotate: [0, 5, 0, -5, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "160px 190px" }}
        />

        {/* Main Body */}
        <motion.ellipse 
            cx="100" cy="160" rx="70" ry="60" 
            fill={`url(#grad-body-${type})`} 
            animate={controls}
        />

        {/* Head Group */}
        <motion.g animate={{ y: [0, -2, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}>
            
            {/* Ears */}
            <path d="M40 70 L 30 20 L 80 50 Z" fill={colors.furMid} />
            <path d="M160 70 L 170 20 L 120 50 Z" fill={colors.furMid} />
            <path d="M45 65 L 38 35 L 70 55 Z" fill={colors.earInner} opacity="0.8" />
            <path d="M155 65 L 162 35 L 130 55 Z" fill={colors.earInner} opacity="0.8" />

            {/* Face Shape */}
            <ellipse cx="100" cy="90" rx="60" ry="50" fill={`url(#grad-body-${type})`} />
            
            {/* Highlight/Shine */}
            <ellipse cx="80" cy="70" rx="20" ry="15" fill="white" opacity="0.1" />

            {/* Eyes Container */}
            <g transform="translate(60, 75)">
                <ellipse cx="10" cy="0" rx="12" ry="15" fill="white" />
                <motion.circle 
                    cx="10" cy="0" r="6" fill="#1F2937"
                    animate={{ scaleY: [1, 0.1, 1] }} // Blink
                    transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3 }}
                />
                
                <ellipse cx="70" cy="0" rx="12" ry="15" fill="white" />
                <motion.circle 
                    cx="70" cy="0" r="6" fill="#1F2937"
                    animate={{ scaleY: [1, 0.1, 1] }} // Blink
                    transition={{ duration: 0.2, repeat: Infinity, repeatDelay: 3, delay: 0.1 }}
                />
            </g>

            {/* Muzzle Area */}
            <ellipse cx="100" cy="105" rx="15" ry="10" fill="white" opacity="0.2" />
            <path d="M92 102 Q 100 110 108 102 L 100 115 Z" fill="#F43F5E" /> {/* Nose */}
            
            {/* Mouth */}
            <path d="M100 115 Q 90 125 80 120" stroke="#374151" strokeWidth="2" fill="none" />
            <path d="M100 115 Q 110 125 120 120" stroke="#374151" strokeWidth="2" fill="none" />

            {/* Whiskers */}
            <g stroke="white" strokeWidth="1" opacity="0.4">
                <line x1="30" y1="95" x2="60" y2="100" />
                <line x1="25" y1="105" x2="60" y2="105" />
                <line x1="30" y1="115" x2="60" y2="110" />

                <line x1="170" y1="95" x2="140" y2="100" />
                <line x1="175" y1="105" x2="140" y2="105" />
                <line x1="170" y1="115" x2="140" y2="110" />
            </g>
        </motion.g>

        {/* Crown - Only for everyone because they are both royalty */}
        <g transform="translate(70, 0)">
            <path d="M0 30 L 10 0 L 20 20 L 30 0 L 40 20 L 50 0 L 60 30 Z" fill="url(#gold-gradient)" filter="url(#glow-soft)" />
            <circle cx="10" cy="0" r="3" fill="#E6445E" />
            <circle cx="30" cy="0" r="3" fill="#E6445E" />
            <circle cx="50" cy="0" r="3" fill="#E6445E" />
        </g>

      </svg>
    </motion.div>
  );
};

export default Cat;

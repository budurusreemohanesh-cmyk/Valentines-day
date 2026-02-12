import React from 'react';
import { motion } from 'framer-motion';

const AuroraBackground = () => {
    return (
        <div className="fixed inset-0 z-0 overflow-hidden bg-[#0f0510]">
            {/* Deep Atmosphere */}
            <div className="absolute inset-0 bg-gradient-to-b from-[#1a0b1e] via-[#0f0510] to-[#050205] opacity-90" />

            {/* Aurora Blobs */}
            <motion.div 
                animate={{ 
                    x: [0, 100, 0], 
                    y: [0, -50, 0],
                    scale: [1, 1.2, 1],
                    opacity: [0.3, 0.5, 0.3]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
                className="absolute top-[-20%] left-[-10%] w-[50vw] h-[50vw] rounded-full bg-[#4A1942] blur-[120px] opacity-30 mix-blend-screen" 
            />
            
            <motion.div 
                animate={{ 
                    x: [0, -100, 0], 
                    y: [0, 50, 0],
                    scale: [1, 1.3, 1],
                    opacity: [0.2, 0.4, 0.2]
                }}
                transition={{ duration: 25, repeat: Infinity, ease: "easeInOut", delay: 2 }}
                className="absolute top-[20%] right-[-10%] w-[60vw] h-[60vw] rounded-full bg-[#8B2635] blur-[140px] opacity-20 mix-blend-screen" 
            />

            <motion.div 
                animate={{ 
                    x: [0, 50, 0], 
                    y: [0, 20, 0],
                    opacity: [0.1, 0.3, 0.1]
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 5 }}
                className="absolute bottom-[-20%] left-[20%] w-[70vw] h-[70vw] rounded-full bg-[#E6445E] blur-[160px] opacity-10 mix-blend-screen" 
            />
            
            {/* Gold Dust Overlay - using CSS radial gradients for performance */}
            <div className="absolute inset-0 opacity-20" style={{
                backgroundImage: 'radial-gradient(circle at center, #D4AF37 1px, transparent 1px)',
                backgroundSize: '100px 100px',
                maskImage: 'linear-gradient(to bottom, transparent, black, transparent)'
            }} />
        </div>
    );
};

export default AuroraBackground;

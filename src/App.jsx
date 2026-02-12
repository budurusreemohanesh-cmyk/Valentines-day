import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import AuroraBackground from './components/AuroraBackground';
import Cat from './components/Cat';
import ProposalCard from './components/ProposalCard';
import Celebration from './components/Celebration';
import MusicPlayer from './components/MusicPlayer';
import BackgroundEffects from './components/BackgroundEffects';

function App() {
  const [isAccepted, setIsAccepted] = useState(false);

  return (
    <div className="min-h-screen w-full relative overflow-hidden flex flex-col items-center justify-center p-4">
      <AuroraBackground />
      <BackgroundEffects />
      <MusicPlayer autoPlay={isAccepted} />

      <main className="relative z-10 w-full max-w-5xl flex flex-col items-center gap-10">
        {/* Header Section */}
        <AnimatePresence>
          {!isAccepted && (
            <motion.div
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -30, transition: { duration: 0.5 } }}
              transition={{ duration: 1, delay: 0.2 }}
              className="text-center space-y-6 mb-4"
            >
              <h1 className="text-5xl md:text-8xl font-serif font-black text-transparent bg-clip-text bg-gradient-to-br from-white via-[#FFD700] to-white drop-shadow-[0_0_10px_rgba(212,175,55,0.3)] tracking-tight">
                My Love Letter
              </h1>
              <p className="text-white/80 text-xl font-light tracking-widest uppercase text-sm">
                To The One Who Holds My Heart
              </p>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Cats Interaction */}
        <motion.div
          layout
          className="flex justify-center items-end gap-8 md:gap-16 mb-4 filter drop-shadow-[0_0_30px_rgba(230,68,94,0.2)]"
        >
          <Cat type="king" />
          <Cat type="queen" />
        </motion.div>

        {/* Main Card Area */}
        <AnimatePresence mode='wait'>
          {isAccepted ? (
            <motion.div
              key="celebration"
              initial={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
              animate={{ scale: 1, opacity: 1, filter: "blur(0px)" }}
              transition={{ duration: 0.8, ease: "circOut" }}
            >
              <Celebration />
            </motion.div>
          ) : (
            <motion.div
              key="proposal"
              exit={{ scale: 0.9, opacity: 0, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
            >
              <ProposalCard onYes={() => setIsAccepted(true)} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Elegant Footer */}
      <footer className="absolute bottom-6 text-white/30 text-xs font-sans tracking-[0.3em] uppercase mix-blend-overlay">
        Made with Eternal Love • 2026
      </footer>
    </div>
  );
}

export default App;

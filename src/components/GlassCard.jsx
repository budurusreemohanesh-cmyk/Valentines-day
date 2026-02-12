import React from 'react';
import { motion } from 'framer-motion';
import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

const GlassCard = ({ children, className, ...props }) => {
  return (
    <motion.div
      className={twMerge(
        clsx(
          "relative overflow-hidden",
          "bg-white/5 backdrop-blur-2xl",
          "border border-white/10",
          "rounded-[32px]",
          "shadow-[0_8px_32px_0_rgba(0,0,0,0.3)]",
          "before:absolute before:inset-0 before:bg-gradient-to-br before:from-white/10 before:to-transparent before:pointer-events-none",
          "after:absolute after:inset-[1px] after:rounded-[31px] after:border after:border-white/5 after:pointer-events-none"
        ),
        className
      )}
      {...props}
    >
      {/* Glossy Reflection */}
      <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10">
        {children}
      </div>
    </motion.div>
  );
};

export default GlassCard;

import React from 'react';
import { Shield } from 'lucide-react';
import { motion } from 'motion/react';

export const CatLogo: React.FC<{ className?: string }> = ({ className }) => {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      className={`relative flex items-center justify-center bg-gradient-to-br from-[#4F86F7] to-[#9B4DFF] rounded-[30%] shadow-lg ${className}`}
      style={{ 
        aspectRatio: '1/1',
        boxShadow: '0 10px 25px -5px rgba(79, 134, 247, 0.4)'
      }}
    >
      <Shield 
        className="text-white w-[60%] h-[60%]" 
        strokeWidth={1.5}
      />
      {/* Subtle Inner Glow */}
      <div className="absolute inset-0 rounded-[30%] border border-white/20 pointer-events-none"></div>
    </motion.div>
  );
};


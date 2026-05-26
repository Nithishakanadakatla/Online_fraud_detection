import React from 'react';
import { motion } from 'framer-motion';

const GlassCard = ({ children, className = '', hover = false, ...props }) => {
  return (
    <motion.div 
      className={`glass-card rounded-xl p-6 ${hover ? 'glass-card-hover cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </motion.div>
  );
};

export default GlassCard;

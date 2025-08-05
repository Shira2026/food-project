import React from 'react';
import { motion } from 'framer-motion';
import '../Css/eden.css';

const Eden = () => {
  return (
    <motion.div 
      className="eden-logo"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
    >
      Eden
    </motion.div>
  );
};

export default Eden;
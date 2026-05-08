import React, { useEffect } from 'react'
import { motion } from 'framer-motion'

const Loader = () => {
  return (
    <motion.div 
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
      className="loader-wrapper"
    >
      <div className="flex flex-col items-center justify-center relative">
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="text-gold-gradient font-playfair text-3xl md:text-5xl tracking-widest uppercase relative z-10 text-center"
        >
          Shahnaz D Princess
        </motion.div>
        
        <motion.div 
          initial={{ width: 0 }}
          animate={{ width: "100%" }}
          transition={{ duration: 1.5, delay: 0.5, ease: "easeInOut" }}
          className="h-[1px] bg-luxury-gold mt-6"
        />
        
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1, ease: "easeOut" }}
          className="text-luxury-textLight text-sm md:text-base tracking-[0.3em] uppercase mt-4 font-light"
        >
          Luxury Beauty Redefined
        </motion.p>
      </div>
    </motion.div>
  )
}

export default Loader

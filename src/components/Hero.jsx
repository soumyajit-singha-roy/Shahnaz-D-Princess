import React from 'react'
import { motion } from 'framer-motion'

const Hero = () => {
  return (
    <section id="home" className="relative h-screen w-full flex items-center justify-center overflow-hidden">
      {/* Background Video/Image */}
      <div className="absolute inset-0 w-full h-full">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline
          className="object-cover w-full h-full scale-105"
          style={{ filter: 'brightness(0.6)' }}
        >
          <source src="https://player.vimeo.com/external/517610636.sd.mp4?s=1c28c895101a7566cb4b2ebfc02c52119102bd4a&profile_id=165&oauth2_token_id=57447761" type="video/mp4" />
          {/* Fallback image */}
          <img src="https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1974&auto=format&fit=crop" alt="Salon Interior" className="w-full h-full object-cover" />
        </video>
        {/* Light Luxury Overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-white/80 via-white/60 to-luxury-bg"></div>
      </div>

      {/* Floating Particles (Simple CSS implementation) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(20)].map((_, i) => (
          <div 
            key={i}
            className="absolute bg-luxury-gold/30 rounded-full blur-[1px]"
            style={{
              width: Math.random() * 6 + 2 + 'px',
              height: Math.random() * 6 + 2 + 'px',
              top: Math.random() * 100 + '%',
              left: Math.random() * 100 + '%',
              animation: `float ${Math.random() * 10 + 10}s linear infinite`,
              animationDelay: `-${Math.random() * 10}s`
            }}
          />
        ))}
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto mt-20">
        <motion.p 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="text-luxury-gold tracking-[0.3em] uppercase text-sm md:text-base mb-6 font-light"
        >
          Welcome to Elite Beauty
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.4 }}
          className="text-5xl md:text-7xl lg:text-8xl font-playfair text-luxury-text mb-8 leading-tight"
        >
          Luxury Beauty <br className="hidden md:block"/>
          <span className="text-gold-gradient italic">Redefined</span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="text-luxury-textLight max-w-2xl mx-auto text-sm md:text-lg mb-12 font-light leading-relaxed"
        >
          Experience world-class makeovers, premium hair care, and ultimate relaxation in an atmosphere of pure luxury and sophistication.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <a href="#book" className="w-full sm:w-auto px-10 py-4 bg-luxury-gold text-luxury-ivory uppercase tracking-widest text-sm font-medium hover:bg-luxury-text transition-colors duration-300">
            Book Appointment
          </a>
          <a href="#services" className="w-full sm:w-auto px-10 py-4 border border-luxury-gold text-luxury-gold uppercase tracking-widest text-sm hover:bg-luxury-gold/10 transition-colors duration-300 glassmorphism-light">
            Explore Services
          </a>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.2, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-luxury-gold/60 text-xs tracking-widest uppercase rotate-90 mb-6">Scroll</span>
        <div className="w-[1px] h-16 bg-luxury-gold/20 relative overflow-hidden">
          <div className="w-full h-1/2 bg-luxury-gold absolute top-0 animate-[scrollDown_2s_ease-in-out_infinite]" />
        </div>
      </motion.div>

      <style>{`
        @keyframes float {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 1; }
          90% { opacity: 1; }
          100% { transform: translateY(-100vh) translateX(20px); opacity: 0; }
        }
        @keyframes scrollDown {
          0% { top: -50%; }
          100% { top: 100%; }
        }
      `}</style>
    </section>
  )
}

export default Hero

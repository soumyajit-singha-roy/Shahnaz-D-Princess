import React, { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { HiMenuAlt4, HiX } from 'react-icons/hi'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true)
      } else {
        setIsScrolled(false)
      }
    }
    
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Bridal', href: '#bridal' },
    { name: 'Gallery', href: '#gallery' },
    { name: 'Contact', href: '#contact' }
  ]

  return (
    <>
      <nav className={`fixed w-full z-50 transition-all duration-500 ${isScrolled ? 'glassmorphism-light py-4' : 'bg-transparent py-6'}`}>
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
          
          <a href="#home" className="text-2xl md:text-3xl font-playfair tracking-widest text-gold-gradient uppercase z-50">
            Shahnaz D Princess
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-10 items-center">
            {navLinks.map((link, index) => (
              <a 
                key={index} 
                href={link.href}
                className="text-sm tracking-widest uppercase text-luxury-text hover:text-luxury-gold transition-colors duration-300"
              >
                {link.name}
              </a>
            ))}
            <a 
              href="#book"
              className="border border-luxury-gold px-6 py-2 text-sm uppercase tracking-widest text-luxury-gold hover:bg-luxury-gold hover:text-luxury-ivory transition-all duration-300"
            >
              Book Now
            </a>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden text-luxury-gold z-50"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <HiX size={30} /> : <HiMenuAlt4 size={30} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
            className="fixed inset-0 z-40 bg-[#FAF9F6] flex flex-col justify-center px-10 md:px-20 overflow-hidden"
          >
            {/* Elegant Background Accents */}
            <div className="absolute top-[-10%] right-[-10%] w-96 h-96 bg-[#C5A059] rounded-full mix-blend-multiply filter blur-[100px] opacity-10 pointer-events-none"></div>
            <div className="absolute bottom-[-10%] left-[-10%] w-96 h-96 bg-[#C5A059] rounded-full mix-blend-multiply filter blur-[100px] opacity-10 pointer-events-none"></div>

            <div className="relative z-10 flex flex-col space-y-6 mt-12">
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1, duration: 0.6 }}
                className="text-[#C5A059] tracking-[0.3em] uppercase text-xs mb-4 font-light"
              >
                Navigation
              </motion.p>
              
              {navLinks.map((link, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -40 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + (index * 0.1), duration: 0.7, ease: [0.2, 0.8, 0.2, 1] }}
                >
                  <a
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="text-4xl md:text-6xl font-playfair tracking-wider text-[#2A2A2A] hover:text-[#C5A059] transition-colors duration-500 inline-block relative group"
                  >
                    {link.name}
                    <span className="absolute -bottom-1 left-0 w-0 h-[1px] bg-[#C5A059] transition-all duration-700 ease-out group-hover:w-full"></span>
                  </a>
                </motion.div>
              ))}
              
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8, duration: 0.7, ease: "easeOut" }}
                className="pt-10"
              >
                <a
                  href="#book"
                  onClick={() => setMobileMenuOpen(false)}
                  className="inline-block bg-[#C5A059] text-white px-10 py-4 text-xs uppercase tracking-[0.2em] hover:bg-[#2A2A2A] transition-all duration-500 shadow-xl shadow-[#C5A059]/20"
                >
                  Book Appointment
                </a>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Navbar

import React from 'react'
import { motion } from 'framer-motion'
import { FaCrown, FaCut, FaSpa } from 'react-icons/fa'
import { BsStars } from 'react-icons/bs'
import { GiFingernail } from 'react-icons/gi'
import { MdOutlineFaceRetouchingNatural } from 'react-icons/md'

const Services = () => {
  const services = [
    { icon: <FaCut />, title: "Hair Styling", desc: "Bespoke cuts, coloring, and styling tailored to your features." },
    { icon: <FaCrown />, title: "Bridal Makeup", desc: "Signature bridal transformations for your most special day." },
    { icon: <MdOutlineFaceRetouchingNatural />, title: "Skin Therapy", desc: "Advanced facials and clinical skin treatments for a radiant glow." },
    { icon: <FaSpa />, title: "Luxury Spa", desc: "Rejuvenating therapies to relax your mind and revitalize your body." },
    { icon: <GiFingernail />, title: "Nail Art", desc: "Premium manicures, pedicures, and intricate nail artistry." },
    { icon: <BsStars />, title: "Keratin Treatment", desc: "Transformative smoothing treatments for flawless, silky hair." }
  ]

  return (
    <section id="services" className="py-24 md:py-32 bg-luxury-section relative overflow-hidden">
      {/* Premium section divider */}
      <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-luxury-gold/50 to-transparent"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-luxury-gold tracking-[0.3em] uppercase text-sm font-light mb-4"
          >
            Our Expertise
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-playfair text-luxury-text"
          >
            Premium <span className="text-gold-gradient italic">Services</span>
          </motion.h2>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.6 }}
              className="group relative p-10 glassmorphism hover:bg-white/60 transition-all duration-500 cursor-pointer overflow-hidden border border-luxury-gold/20 hover:border-luxury-gold/30"
            >
              {/* Hover Glow Effect */}
              <div className="absolute inset-0 bg-luxury-gold/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="w-16 h-16 flex items-center justify-center text-3xl text-luxury-gold mb-6 border border-luxury-gold/20 rounded-full group-hover:scale-110 transition-transform duration-500">
                  {service.icon}
                </div>
                <h3 className="text-2xl font-playfair text-luxury-text mb-4 group-hover:text-luxury-gold transition-colors duration-300">
                  {service.title}
                </h3>
                <p className="text-luxury-textLight/70 font-light text-sm leading-relaxed">
                  {service.desc}
                </p>
                
                <div className="mt-8 flex items-center text-xs tracking-widest uppercase text-luxury-gold opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all duration-300">
                  <span>Explore</span>
                  <BsStars className="ml-2" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  )
}

export default Services

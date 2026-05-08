import React from 'react'
import { motion, useMotionValue, useTransform } from 'framer-motion'
import { FaGem, FaMedal, FaStar, FaLeaf, FaShieldAlt } from 'react-icons/fa'
import { GiSparkles } from 'react-icons/gi'

const FeatureCard = ({ icon, title, desc, delay }) => {
  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const rotateX = useTransform(y, [-100, 100], [10, -10])
  const rotateY = useTransform(x, [-100, 100], [-10, 10])

  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect()
    x.set(event.clientX - rect.left - rect.width / 2)
    y.set(event.clientY - rect.top - rect.height / 2)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      style={{ perspective: 1000 }}
    >
      <motion.div
        style={{ rotateX, rotateY }}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="glassmorphism-light p-8 h-full flex flex-col items-center text-center border border-luxury-gold/20 hover:border-luxury-gold/50 transition-colors duration-300 relative overflow-hidden group"
      >
        {/* Animated Background Gradient */}
        <div className="absolute -inset-full bg-gradient-to-tr from-luxury-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 group-hover:animate-spin-slow transition-opacity duration-700"></div>

        <div className="relative z-10">
          <div className="text-4xl text-luxury-gold mb-6 group-hover:scale-110 transition-transform duration-500">
            {icon}
          </div>
          <h3 className="text-xl font-playfair text-luxury-text mb-4">{title}</h3>
          <p className="text-luxury-textLight/70 text-sm font-light leading-relaxed">{desc}</p>
        </div>
      </motion.div>
    </motion.div>
  )
}

const WhyChooseUs = () => {
  const features = [
    { icon: <FaMedal />, title: "Certified Experts", desc: "Internationally trained stylists and makeup artists." },
    { icon: <FaGem />, title: "Premium Products", desc: "Only top-tier luxury brands like MAC, Huda Beauty, and Kerastase." },
    { icon: <GiSparkles />, title: "Luxury Experience", desc: "A serene, opulent environment designed for your ultimate relaxation." },
    { icon: <FaStar />, title: "Celebrity-Level Service", desc: "Red-carpet readiness tailored to your unique personality." },
    { icon: <FaShieldAlt />, title: "Hygienic Environment", desc: "Impeccable sanitation protocols for a safe, worry-free visit." },
    { icon: <FaLeaf />, title: "Personalized Styling", desc: "Consultations ensuring the final look is flawlessly 'you'." }
  ]

  return (
    <section className="py-24 md:py-32 bg-luxury-section relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-luxury-gold tracking-[0.3em] uppercase text-sm font-light mb-4"
          >
            The Princess Standard
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-playfair text-luxury-text"
          >
            Why Choose <span className="text-gold-gradient italic">Us</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <FeatureCard 
              key={idx} 
              icon={feature.icon} 
              title={feature.title} 
              desc={feature.desc} 
              delay={idx * 0.1} 
            />
          ))}
        </div>

      </div>
    </section>
  )
}

export default WhyChooseUs

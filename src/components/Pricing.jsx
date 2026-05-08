import React from 'react'
import { motion } from 'framer-motion'
import { BsCheck2 } from 'react-icons/bs'

const PricingCard = ({ title, price, features, isPopular, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ delay, duration: 0.6 }}
      className={`relative p-8 md:p-10 transition-transform duration-500 hover:-translate-y-2 ${isPopular ? 'bg-luxury-gold text-luxury-black' : 'glassmorphism-light text-luxury-text border border-luxury-gold/20 hover:border-luxury-gold/50'}`}
    >
      {isPopular && (
        <div className="absolute top-0 right-8 transform -translate-y-1/2 bg-luxury-bg text-luxury-gold text-xs tracking-widest uppercase px-4 py-1 border border-luxury-gold">
          Most Popular
        </div>
      )}
      
      <h3 className={`text-2xl font-playfair mb-2 ${isPopular ? 'text-luxury-black' : 'text-luxury-text'}`}>
        {title}
      </h3>
      
      <div className="flex items-end mb-8">
        <span className={`text-4xl font-light ${isPopular ? 'text-luxury-black' : 'text-luxury-gold'}`}>₹{price}</span>
        <span className={`text-sm mb-1 ml-2 ${isPopular ? 'text-black/60' : 'text-luxury-textLight/60'}`}>/onwards</span>
      </div>
      
      <div className="w-full h-px bg-current opacity-20 mb-8"></div>
      
      <ul className="space-y-4 mb-10">
        {features.map((feature, idx) => (
          <li key={idx} className="flex items-start">
            <BsCheck2 className={`mt-1 mr-3 flex-shrink-0 ${isPopular ? 'text-luxury-black' : 'text-luxury-gold'}`} />
            <span className={`font-light text-sm ${isPopular ? 'text-black/80' : 'text-luxury-textLight/80'}`}>
              {feature}
            </span>
          </li>
        ))}
      </ul>
      
      <a 
        href="#book"
        className={`block w-full text-center py-4 uppercase tracking-widest text-xs font-medium transition-colors duration-300 ${
          isPopular 
            ? 'bg-luxury-bg text-luxury-gold hover:bg-black/90' 
            : 'border border-luxury-gold text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black'
        }`}
      >
        Book Now
      </a>
    </motion.div>
  )
}

const Pricing = () => {
  const packages = [
    {
      title: "Essential Hair Care",
      price: "2,500",
      features: [
        "Premium Hair Wash & Conditioning",
        "Expert Styling & Blow Dry",
        "Deep Nourishing Hair Spa",
        "Scalp Massage Therapy"
      ],
      isPopular: false
    },
    {
      title: "Royal Bridal Package",
      price: "25,000",
      features: [
        "Pre-Bridal Consultation",
        "HD/Airbrush Makeup",
        "Premium Hair Styling",
        "Draping & Accessories Setup",
        "Premium Touch-up Kit"
      ],
      isPopular: true
    },
    {
      title: "Luxury Skin Glow",
      price: "5,500",
      features: [
        "Skin Analysis & Consultation",
        "Signature O3+ Facial",
        "Diamond Detan Therapy",
        "Relaxing Face Massage"
      ],
      isPopular: false
    }
  ]

  return (
    <section className="py-24 md:py-32 bg-luxury-bg relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-20">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-luxury-gold tracking-[0.3em] uppercase text-sm font-light mb-4"
          >
            Invest in Beauty
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-playfair text-luxury-text"
          >
            Curated <span className="text-gold-gradient italic">Packages</span>
          </motion.h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {packages.map((pkg, idx) => (
            <PricingCard 
              key={idx}
              title={pkg.title}
              price={pkg.price}
              features={pkg.features}
              isPopular={pkg.isPopular}
              delay={idx * 0.2}
            />
          ))}
        </div>
        
        <div className="mt-16 text-center">
          <p className="text-luxury-textLight/60 text-sm font-light italic">
            * Prices are indicative and may vary based on specific requirements and hair length.
          </p>
        </div>

      </div>
    </section>
  )
}

export default Pricing

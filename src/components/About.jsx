import React from 'react'
import { motion } from 'framer-motion'

const About = () => {
  const stats = [
    { num: '10+', label: 'Years of Excellence' },
    { num: '5k+', label: 'Happy Clients' },
    { num: '50+', label: 'Beauty Experts' },
    { num: '15+', label: 'Awards Won' }
  ]

  return (
    <section id="about" className="py-24 md:py-32 relative bg-luxury-bg overflow-hidden">
      {/* Background Accent */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-luxury-section skew-x-12 translate-x-20 opacity-50"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          {/* Images Grid */}
          <div className="relative">
            <div className="grid grid-cols-2 gap-4 relative z-10">
              <motion.img 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8 }}
                src="https://images.unsplash.com/photo-1521590832167-7bfc17484d04?q=80&w=1974&auto=format&fit=crop" 
                alt="Salon Interior" 
                className="w-full h-[300px] object-cover mt-12 rounded-sm"
              />
              <motion.img 
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: 0.2 }}
                src="https://images.unsplash.com/photo-1600948836101-f9ffda59d250?q=80&w=2036&auto=format&fit=crop" 
                alt="Makeup Setup" 
                className="w-full h-[300px] object-cover rounded-sm"
              />
            </div>
            {/* Gold Accent Frame */}
            <div className="absolute -inset-4 border border-luxury-gold/30 z-0 hidden md:block"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-luxury-gold rounded-full filter blur-[100px] opacity-20 z-0"></div>
          </div>

          {/* Text Content */}
          <div className="space-y-8">
            <div className="space-y-2">
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                className="text-luxury-gold tracking-[0.3em] uppercase text-sm font-light"
              >
                The Brand Story
              </motion.p>
              <motion.h2 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-4xl md:text-5xl font-playfair text-luxury-text"
              >
                An Elite Oasis of <br/>
                <span className="text-gold-gradient italic">Beauty & Grace</span>
              </motion.h2>
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="text-luxury-textLight/80 font-light leading-relaxed"
            >
              Shahnaz D Princess was founded on the philosophy that every individual deserves to feel like royalty. Our premium studio blends avant-garde styling with timeless elegance, offering a sanctuary where luxury meets personalized care.
            </motion.p>
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="text-luxury-textLight/80 font-light leading-relaxed"
            >
              Step into a world where internationally trained experts use the finest products to curate your signature look. From bespoke bridal makeovers to rejuvenating therapies, experience beauty that transcends the ordinary.
            </motion.p>

            {/* Stats */}
            <div className="grid grid-cols-2 gap-8 pt-8 border-t border-luxury-gold/20">
              {stats.map((stat, idx) => (
                <motion.div 
                  key={idx}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (idx * 0.1) }}
                >
                  <h4 className="text-3xl font-playfair text-luxury-gold mb-1">{stat.num}</h4>
                  <p className="text-xs uppercase tracking-widest text-luxury-text/60">{stat.label}</p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="pt-4"
            >
              <img src="https://upload.wikimedia.org/wikipedia/commons/f/f6/Signature_of_John_Hancock.svg" alt="Signature" className="w-32 opacity-50 invert" />
              <p className="text-xs uppercase tracking-widest text-luxury-gold mt-2">Founder & Master Stylist</p>
            </motion.div>
          </div>
          
        </div>
      </div>
    </section>
  )
}

export default About

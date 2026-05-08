import React from 'react'
import { motion } from 'framer-motion'
import { FiInstagram } from 'react-icons/fi'

const Instagram = () => {
  const posts = [
    "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1516975080661-46bfa99281d8?q=80&w=600&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1512413914595-fd845bc25e16?q=80&w=600&auto=format&fit=crop"
  ]

  return (
    <section className="py-0 relative overflow-hidden bg-luxury-bg">
      <div className="max-w-[2000px] mx-auto">
        <div className="flex flex-col md:flex-row">
          
          {/* Text Area */}
          <div className="w-full md:w-1/3 bg-luxury-section p-12 md:p-20 flex flex-col justify-center border-r border-luxury-gold/20">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <FiInstagram className="text-4xl text-luxury-gold mb-6" />
              <h2 className="text-3xl md:text-4xl font-playfair text-luxury-text mb-4">
                Join our <br/>
                <span className="text-gold-gradient italic">Community</span>
              </h2>
              <p className="text-luxury-textLight/70 font-light text-sm mb-8">
                Follow us on Instagram for daily beauty inspiration, transformation videos, and exclusive behind-the-scenes content.
              </p>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noreferrer"
                className="inline-block border border-luxury-gold px-8 py-3 text-xs uppercase tracking-widest text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-colors duration-300"
              >
                @shahnazdprincess
              </a>
            </motion.div>
          </div>

          {/* Grid Area */}
          <div className="w-full md:w-2/3 grid grid-cols-2 md:grid-cols-5">
            {posts.map((post, idx) => (
              <motion.a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1, duration: 0.5 }}
                className="group relative aspect-square overflow-hidden"
              >
                <img 
                  src={post} 
                  alt={`Instagram Post ${idx + 1}`} 
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-luxury-gold/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <FiInstagram className="text-3xl text-luxury-black transform scale-0 group-hover:scale-100 transition-transform duration-500 delay-100" />
                </div>
              </motion.a>
            ))}
          </div>

        </div>
      </div>
    </section>
  )
}

export default Instagram

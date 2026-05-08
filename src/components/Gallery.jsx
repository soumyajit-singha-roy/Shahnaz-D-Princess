import React, { useState } from 'react'
import { motion } from 'framer-motion'
import Lightbox from "yet-another-react-lightbox"
import "yet-another-react-lightbox/styles.css"

const Gallery = () => {
  const [open, setOpen] = useState(false)
  const [currentIndex, setCurrentIndex] = useState(0)

  const images = [
    { src: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1974&auto=format&fit=crop", width: 800, height: 1200 },
    { src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?q=80&w=2071&auto=format&fit=crop", width: 800, height: 600 },
    { src: "https://images.unsplash.com/photo-1560869713-7d0a29430803?q=80&w=1926&auto=format&fit=crop", width: 800, height: 1000 },
    { src: "https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?q=80&w=2069&auto=format&fit=crop", width: 800, height: 800 },
    { src: "https://images.unsplash.com/photo-1515377905703-c4788e51af15?q=80&w=2070&auto=format&fit=crop", width: 800, height: 600 },
    { src: "https://images.unsplash.com/photo-1492106087820-71f1a00d2b11?q=80&w=1974&auto=format&fit=crop", width: 800, height: 1200 },
    { src: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=1974&auto=format&fit=crop", width: 800, height: 1000 },
    { src: "https://images.unsplash.com/photo-1516975080661-46bfa99281d8?q=80&w=2070&auto=format&fit=crop", width: 800, height: 800 },
  ]

  const handleImageClick = (index) => {
    setCurrentIndex(index)
    setOpen(true)
  }

  return (
    <section id="gallery" className="py-24 md:py-32 bg-luxury-bg relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-luxury-gold tracking-[0.3em] uppercase text-sm font-light mb-4"
          >
            Portfolio
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-playfair text-luxury-text"
          >
            Luxury <span className="text-gold-gradient italic">Gallery</span>
          </motion.h2>
        </div>

        {/* Masonry Layout */}
        <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
          {images.map((img, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 4) * 0.1 }}
              className="break-inside-avoid relative group overflow-hidden cursor-pointer"
              onClick={() => handleImageClick(idx)}
            >
              <img 
                src={img.src} 
                alt={`Gallery ${idx + 1}`} 
                className="w-full h-auto object-cover transform group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-luxury-gold border border-luxury-gold px-6 py-2 uppercase tracking-widest text-xs">View</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      <Lightbox
        open={open}
        close={() => setOpen(false)}
        index={currentIndex}
        slides={images}
      />
    </section>
  )
}

export default Gallery

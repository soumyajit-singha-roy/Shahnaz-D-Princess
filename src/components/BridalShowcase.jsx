import React from 'react'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { EffectFade, Navigation, Pagination, Autoplay } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import 'swiper/css/navigation'
import 'swiper/css/pagination'

const BridalShowcase = () => {
  const brides = [
    {
      img: "https://images.unsplash.com/photo-1595476108010-b4d1f10d5e43?q=80&w=1974&auto=format&fit=crop",
      title: "The Royal Bride",
      desc: "A timeless, elegant look with subtle gold accents and flawless base."
    },
    {
      img: "https://images.unsplash.com/photo-1522337660859-02fbefca4702?q=80&w=1974&auto=format&fit=crop",
      title: "Modern Glamour",
      desc: "Bold eyes, nude lips, and a radiant, glowing finish."
    },
    {
      img: "https://images.unsplash.com/photo-1516975080661-46bfa99281d8?q=80&w=2070&auto=format&fit=crop",
      title: "Classic Elegance",
      desc: "Traditional aesthetics blended with contemporary makeup techniques."
    }
  ]

  return (
    <section id="bridal" className="py-24 md:py-32 bg-luxury-bg relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
          <div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-luxury-gold tracking-[0.3em] uppercase text-sm font-light mb-4"
            >
              Signature Collection
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-playfair text-luxury-text"
            >
              Bridal <span className="text-gold-gradient italic">Transformations</span>
            </motion.h2>
          </div>
          <motion.a 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            href="#gallery"
            className="text-sm tracking-widest uppercase text-luxury-gold border-b border-luxury-gold pb-1 hover:text-luxury-text transition-colors"
          >
            View Full Gallery
          </motion.a>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          {/* Custom Swiper Styles for Luxury Feel */}
          <style>{`
            .bridal-swiper .swiper-pagination-bullet {
              background: #F7E7CE;
              opacity: 0.5;
            }
            .bridal-swiper .swiper-pagination-bullet-active {
              background: #D4AF37;
              opacity: 1;
            }
            .bridal-swiper .swiper-button-next,
            .bridal-swiper .swiper-button-prev {
              color: #D4AF37;
            }
          `}</style>
          
          <Swiper
            modules={[EffectFade, Navigation, Pagination, Autoplay]}
            effect="fade"
            navigation
            pagination={{ clickable: true }}
            autoplay={{ delay: 5000, disableOnInteraction: false }}
            className="bridal-swiper h-[600px] md:h-[700px] w-full"
          >
            {brides.map((bride, idx) => (
              <SwiperSlide key={idx}>
                <div className="relative w-full h-full">
                  <img 
                    src={bride.img} 
                    alt={bride.title} 
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                  {/* Luxury Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-black/40 to-transparent"></div>
                  
                  <div className="absolute bottom-16 left-8 md:left-16 max-w-lg z-10">
                    <motion.h3 
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      className="text-3xl md:text-5xl font-playfair text-luxury-text mb-4"
                    >
                      {bride.title}
                    </motion.h3>
                    <motion.p 
                      initial={{ opacity: 0 }}
                      whileInView={{ opacity: 1 }}
                      transition={{ delay: 0.2 }}
                      className="text-luxury-textLight/80 font-light"
                    >
                      {bride.desc}
                    </motion.p>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

      </div>
    </section>
  )
}

export default BridalShowcase

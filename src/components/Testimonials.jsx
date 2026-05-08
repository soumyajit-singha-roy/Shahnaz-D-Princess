import React from 'react'
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import { Pagination, Autoplay } from 'swiper/modules'
import { FaStar, FaQuoteLeft } from 'react-icons/fa'
import 'swiper/css'
import 'swiper/css/pagination'

const Testimonials = () => {
  const testimonials = [
    {
      name: "Aisha Khan",
      role: "Bride",
      image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=1976&auto=format&fit=crop",
      text: "The bridal package was absolutely phenomenal. The team made me feel like an actual princess on my big day. The makeup stayed flawless for 12 hours!"
    },
    {
      name: "Sarah Williams",
      role: "Regular Client",
      image: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?q=80&w=1964&auto=format&fit=crop",
      text: "Every visit is a luxurious retreat. The keratin treatment transformed my hair completely. Highly recommend their bespoke styling services."
    },
    {
      name: "Priya Sharma",
      role: "Fashion Model",
      image: "https://images.unsplash.com/photo-1554151228-14d9def656e4?q=80&w=1972&auto=format&fit=crop",
      text: "Their attention to detail is unmatched. From the ambient setting to the premium products used, everything speaks of true luxury."
    },
    {
      name: "Elena Rodriguez",
      role: "Business Executive",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=2070&auto=format&fit=crop",
      text: "The spa therapy is my monthly escape. A perfectly hygienic environment and staff that genuinely cares about your comfort and glow."
    }
  ]

  return (
    <section className="py-24 md:py-32 bg-luxury-section relative overflow-hidden">
      {/* Decorative Gold Elements */}
      <div className="absolute top-20 left-10 w-40 h-40 border border-luxury-gold/10 rounded-full"></div>
      <div className="absolute bottom-20 right-10 w-60 h-60 border border-luxury-gold/10 rounded-full"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="text-center mb-16">
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-luxury-gold tracking-[0.3em] uppercase text-sm font-light mb-4"
          >
            Client Diaries
          </motion.p>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-playfair text-luxury-text"
          >
            Words of <span className="text-gold-gradient italic">Appreciation</span>
          </motion.h2>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <style>{`
            .testimonial-swiper .swiper-pagination-bullet {
              background: #F7E7CE;
              opacity: 0.3;
              margin: 0 8px !important;
            }
            .testimonial-swiper .swiper-pagination-bullet-active {
              background: #D4AF37;
              opacity: 1;
              width: 24px;
              border-radius: 4px;
              transition: all 0.3s ease;
            }
          `}</style>
          
          <Swiper
            modules={[Pagination, Autoplay]}
            spaceBetween={30}
            slidesPerView={1}
            breakpoints={{
              768: { slidesPerView: 2 },
              1024: { slidesPerView: 3 }
            }}
            pagination={{ clickable: true, el: '.custom-pagination' }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            className="testimonial-swiper pb-16"
          >
            {testimonials.map((test, idx) => (
              <SwiperSlide key={idx}>
                <div className="glassmorphism p-10 h-full flex flex-col relative border border-luxury-gold/20 hover:border-luxury-gold/30 transition-colors duration-500">
                  <FaQuoteLeft className="text-4xl text-luxury-gold/20 absolute top-6 right-6" />
                  
                  <div className="flex text-luxury-gold mb-6 space-x-1">
                    {[...Array(5)].map((_, i) => <FaStar key={i} size={14} />)}
                  </div>
                  
                  <p className="text-luxury-textLight/80 font-light italic leading-relaxed mb-8 flex-grow">
                    "{test.text}"
                  </p>
                  
                  <div className="flex items-center mt-auto">
                    <img 
                      src={test.image} 
                      alt={test.name} 
                      className="w-14 h-14 rounded-full object-cover border-2 border-luxury-gold mr-4"
                    />
                    <div>
                      <h4 className="text-luxury-text font-playfair text-lg">{test.name}</h4>
                      <p className="text-luxury-gold text-xs tracking-widest uppercase">{test.role}</p>
                    </div>
                  </div>
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
          
          {/* Custom Pagination Container */}
          <div className="custom-pagination flex justify-center mt-8"></div>
        </motion.div>

      </div>
    </section>
  )
}

export default Testimonials

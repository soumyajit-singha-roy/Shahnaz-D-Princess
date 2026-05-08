import React, { useState } from 'react'
import { motion } from 'framer-motion'

const Booking = () => {
  const [focusedField, setFocusedField] = useState(null)

  return (
    <section id="book" className="py-24 md:py-32 relative bg-luxury-bg">
      {/* Background Image with Parallax effect */}
      <div 
        className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1527799820374-dcf8d9d4a388?q=80&w=2071&auto=format&fit=crop')] bg-cover bg-center bg-fixed opacity-20"
      ></div>
      <div className="absolute inset-0 bg-gradient-to-t from-luxury-black via-luxury-black/80 to-transparent"></div>
      
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        
        <div className="text-center mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-playfair text-luxury-text"
          >
            Reserve Your <span className="text-gold-gradient italic">Experience</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-luxury-textLight/70 font-light mt-4"
          >
            Schedule your appointment with our master stylists and beauty experts.
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="glassmorphism-light p-8 md:p-12 border border-luxury-gold/20 relative overflow-hidden"
        >
          {/* Decorative Corner Borders */}
          <div className="absolute top-0 left-0 w-16 h-16 border-t-2 border-l-2 border-luxury-gold/50 pointer-events-none"></div>
          <div className="absolute bottom-0 right-0 w-16 h-16 border-b-2 border-r-2 border-luxury-gold/50 pointer-events-none"></div>
          
          <form className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              
              {/* Name */}
              <div className="relative group">
                <input 
                  type="text" 
                  id="name"
                  required
                  className="w-full bg-transparent border-b border-luxury-gold/20 py-3 text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors peer"
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                />
                <label 
                  htmlFor="name" 
                  className={`absolute left-0 transition-all duration-300 pointer-events-none font-light uppercase tracking-widest text-xs
                    ${focusedField === 'name' ? '-top-4 text-luxury-gold text-[10px]' : 'top-3 text-luxury-textLight/50 peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-luxury-gold'}`}
                >
                  Full Name
                </label>
              </div>

              {/* Phone */}
              <div className="relative group">
                <input 
                  type="tel" 
                  id="phone"
                  required
                  className="w-full bg-transparent border-b border-luxury-gold/20 py-3 text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors peer"
                  onFocus={() => setFocusedField('phone')}
                  onBlur={() => setFocusedField(null)}
                />
                <label 
                  htmlFor="phone" 
                  className={`absolute left-0 transition-all duration-300 pointer-events-none font-light uppercase tracking-widest text-xs
                    ${focusedField === 'phone' ? '-top-4 text-luxury-gold text-[10px]' : 'top-3 text-luxury-textLight/50 peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-luxury-gold'}`}
                >
                  Phone Number
                </label>
              </div>

              {/* Service */}
              <div className="relative">
                <select 
                  id="service"
                  required
                  defaultValue=""
                  className="w-full bg-transparent border-b border-luxury-gold/20 py-3 text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors appearance-none cursor-pointer font-light uppercase tracking-widest text-xs"
                >
                  <option value="" disabled className="bg-luxury-bg text-luxury-textLight/50">Select Service</option>
                  <option value="hair" className="bg-luxury-bg text-luxury-text">Hair Styling & Care</option>
                  <option value="bridal" className="bg-luxury-bg text-luxury-text">Bridal Makeup</option>
                  <option value="skin" className="bg-luxury-bg text-luxury-text">Skin Therapy</option>
                  <option value="spa" className="bg-luxury-bg text-luxury-text">Luxury Spa</option>
                  <option value="nails" className="bg-luxury-bg text-luxury-text">Nail Artistry</option>
                </select>
                <div className="absolute right-0 top-1/2 transform -translate-y-1/2 pointer-events-none text-luxury-gold">
                  ▼
                </div>
              </div>

              {/* Date */}
              <div className="relative group">
                <input 
                  type="date" 
                  id="date"
                  required
                  className="w-full bg-transparent border-b border-luxury-gold/20 py-3 text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors font-light uppercase tracking-widest text-xs [color-scheme:dark]"
                />
              </div>

            </div>

            {/* Message */}
            <div className="relative group">
              <textarea 
                id="message"
                rows="3"
                className="w-full bg-transparent border-b border-luxury-gold/20 py-3 text-luxury-text focus:outline-none focus:border-luxury-gold transition-colors peer resize-none"
                onFocus={() => setFocusedField('message')}
                onBlur={() => setFocusedField(null)}
              ></textarea>
              <label 
                htmlFor="message" 
                className={`absolute left-0 transition-all duration-300 pointer-events-none font-light uppercase tracking-widest text-xs
                  ${focusedField === 'message' ? '-top-4 text-luxury-gold text-[10px]' : 'top-3 text-luxury-textLight/50 peer-valid:-top-4 peer-valid:text-[10px] peer-valid:text-luxury-gold'}`}
              >
                Special Requests (Optional)
              </label>
            </div>

            <button 
              type="submit"
              className="w-full bg-luxury-gold text-luxury-black py-4 uppercase tracking-widest text-sm font-medium hover:bg-luxury-ivory transition-colors duration-300 relative overflow-hidden group"
            >
              <span className="relative z-10">Confirm Reservation</span>
              <div className="absolute inset-0 bg-white transform scale-x-0 origin-left group-hover:scale-x-100 transition-transform duration-500 ease-out z-0"></div>
            </button>
          </form>
        </motion.div>

      </div>
    </section>
  )
}

export default Booking

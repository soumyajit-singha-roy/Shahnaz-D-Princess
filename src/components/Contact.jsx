import React from 'react'
import { motion } from 'framer-motion'
import { FaMapMarkerAlt, FaPhoneAlt, FaRegEnvelope, FaWhatsapp } from 'react-icons/fa'

const Contact = () => {
  return (
    <section id="contact" className="py-24 md:py-32 bg-luxury-section relative border-t border-luxury-gold/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Contact Details */}
          <div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-luxury-gold tracking-[0.3em] uppercase text-sm font-light mb-4"
            >
              Get in Touch
            </motion.p>
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="text-4xl md:text-5xl font-playfair text-luxury-text mb-12"
            >
              Visit Our <span className="text-gold-gradient italic">Studio</span>
            </motion.h2>

            <div className="space-y-8">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="flex items-start"
              >
                <div className="w-12 h-12 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold mr-6 flex-shrink-0">
                  <FaMapMarkerAlt />
                </div>
                <div>
                  <h4 className="text-xl font-playfair text-luxury-text mb-2">Location</h4>
                  <p className="text-luxury-textLight/70 font-light text-sm leading-relaxed">
                    123 Luxury Avenue, Prestige Tower<br/>
                    Dubai Marina, Dubai, UAE
                  </p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3 }}
                className="flex items-start"
              >
                <div className="w-12 h-12 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold mr-6 flex-shrink-0">
                  <FaPhoneAlt />
                </div>
                <div>
                  <h4 className="text-xl font-playfair text-luxury-text mb-2">Contact</h4>
                  <p className="text-luxury-textLight/70 font-light text-sm mb-1">+971 50 123 4567</p>
                  <p className="text-luxury-textLight/70 font-light text-sm">booking@shahnazdprincess.com</p>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="flex items-start"
              >
                <div className="w-12 h-12 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold mr-6 flex-shrink-0">
                  <FaRegEnvelope />
                </div>
                <div>
                  <h4 className="text-xl font-playfair text-luxury-text mb-2">Opening Hours</h4>
                  <p className="text-luxury-textLight/70 font-light text-sm mb-1">Mon - Sat: 10:00 AM - 9:00 PM</p>
                  <p className="text-luxury-textLight/70 font-light text-sm">Sunday: 11:00 AM - 7:00 PM</p>
                </div>
              </motion.div>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="mt-12"
            >
              <a 
                href="https://wa.me/1234567890" 
                target="_blank" 
                rel="noreferrer"
                className="inline-flex items-center px-8 py-4 bg-[#25D366] text-white uppercase tracking-widest text-xs font-medium hover:bg-[#128C7E] transition-colors duration-300"
              >
                <FaWhatsapp className="text-xl mr-3" />
                Chat on WhatsApp
              </a>
            </motion.div>
          </div>

          {/* Map Embed */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="w-full h-[400px] lg:h-full min-h-[400px] border border-luxury-gold/20 grayscale hover:grayscale-0 transition-all duration-1000"
          >
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d115456.76295240216!2d55.15582355!3d25.26528705!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f43496ad9c645%3A0xbde66e5084295162!2sDubai%20-%20United%20Arab%20Emirates!5e0!3m2!1sen!2sus!4v1715104443425!5m2!1sen!2sus" 
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              allowFullScreen="" 
              loading="lazy" 
              referrerPolicy="no-referrer-when-downgrade"
            ></iframe>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

export default Contact

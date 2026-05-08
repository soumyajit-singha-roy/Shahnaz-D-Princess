import React from 'react'
import { FaInstagram, FaFacebookF, FaYoutube, FaTiktok } from 'react-icons/fa'

const Footer = () => {
  return (
    <footer className="bg-luxury-bg pt-24 pb-12 relative overflow-hidden border-t border-luxury-gold/20">
      {/* Background Element */}
      <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-[800px] h-[300px] bg-luxury-gold rounded-[100%] filter blur-[150px] opacity-[0.03] pointer-events-none"></div>
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8 mb-16">
          
          {/* Brand */}
          <div className="col-span-1 lg:col-span-1">
            <h2 className="text-2xl font-playfair tracking-widest text-gold-gradient uppercase mb-6">
              Shahnaz D Princess
            </h2>
            <p className="text-luxury-textLight/70 font-light text-sm leading-relaxed mb-8">
              Where luxury meets artistry. Experience the epitome of beauty and relaxation in our premium studio.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-colors duration-300">
                <FaInstagram />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-colors duration-300">
                <FaFacebookF />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-colors duration-300">
                <FaYoutube />
              </a>
              <a href="#" className="w-10 h-10 rounded-full border border-luxury-gold/30 flex items-center justify-center text-luxury-gold hover:bg-luxury-gold hover:text-luxury-black transition-colors duration-300">
                <FaTiktok />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-luxury-text font-playfair text-xl mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><a href="#home" className="text-luxury-textLight/70 hover:text-luxury-gold text-sm font-light transition-colors uppercase tracking-widest">Home</a></li>
              <li><a href="#about" className="text-luxury-textLight/70 hover:text-luxury-gold text-sm font-light transition-colors uppercase tracking-widest">About Studio</a></li>
              <li><a href="#services" className="text-luxury-textLight/70 hover:text-luxury-gold text-sm font-light transition-colors uppercase tracking-widest">Services</a></li>
              <li><a href="#bridal" className="text-luxury-textLight/70 hover:text-luxury-gold text-sm font-light transition-colors uppercase tracking-widest">Bridal</a></li>
              <li><a href="#gallery" className="text-luxury-textLight/70 hover:text-luxury-gold text-sm font-light transition-colors uppercase tracking-widest">Gallery</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-luxury-text font-playfair text-xl mb-6">Expertise</h4>
            <ul className="space-y-4">
              <li className="text-luxury-textLight/70 text-sm font-light">Advanced Hair Styling</li>
              <li className="text-luxury-textLight/70 text-sm font-light">Signature Bridal Makeup</li>
              <li className="text-luxury-textLight/70 text-sm font-light">Clinical Skin Therapy</li>
              <li className="text-luxury-textLight/70 text-sm font-light">Luxury Spa & Relaxation</li>
              <li className="text-luxury-textLight/70 text-sm font-light">Nail Artistry & Care</li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h4 className="text-luxury-text font-playfair text-xl mb-6">Newsletter</h4>
            <p className="text-luxury-textLight/70 font-light text-sm mb-4">
              Subscribe to receive exclusive offers and beauty insights.
            </p>
            <form className="relative">
              <input 
                type="email" 
                placeholder="YOUR EMAIL" 
                className="w-full bg-transparent border-b border-luxury-gold/20 py-3 text-luxury-text text-xs uppercase tracking-widest focus:outline-none focus:border-luxury-gold transition-colors"
                required
              />
              <button 
                type="submit" 
                className="absolute right-0 top-1/2 transform -translate-y-1/2 text-luxury-gold text-xs uppercase tracking-widest hover:text-luxury-text transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-luxury-gold/20 flex flex-col md:flex-row justify-between items-center">
          <p className="text-luxury-textLight/50 text-xs font-light tracking-wider mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Shahnaz D Princess. All Rights Reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-luxury-textLight/50 hover:text-luxury-gold text-xs font-light tracking-wider transition-colors">Privacy Policy</a>
            <a href="#" className="text-luxury-textLight/50 hover:text-luxury-gold text-xs font-light tracking-wider transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  )
}

export default Footer

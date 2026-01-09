import React from 'react';
import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';

// --- Color Constants ---
const PRIMARY_BLUE_BG = 'bg-[rgb(0,172,238)]';
const ACCENT_PINK = 'rgb(218,65,128)';
const ACCENT_PINK_HOVER = `hover:text-[${ACCENT_PINK}]`;
const ACCENT_PINK_BG = `bg-[${ACCENT_PINK}]`;
// -----------------------

const Footer: React.FC = () => {
  return (
    // Applied a stronger background, slightly reduced vertical padding
    <footer className={`${PRIMARY_BLUE_BG} text-white relative overflow-hidden`}>
      
      {/* Subtle Background Overlay for texture/depth */}
      <div className="absolute inset-0 opacity-10" style={{backgroundImage: 'radial-gradient(ellipse at 50% 10%, rgba(255,255,255,0.2) 0%, transparent 80%)'}}></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-8">

        {/* Main grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 sm:gap-10 md:gap-12 lg:gap-16 mb-16">

          {/* 1. Brand & Mission */}
          <div className="col-span-2"> 
            <h3 className="text-2xl font-extrabold mb-4 tracking-wider uppercase">
              Zambia Daily Mail
            </h3>
            <p className="text-white/90 text-sm leading-relaxed max-w-md">
              Zambia's leading daily newspaper, dedicated to delivering 
              **trusted, timely, and independent journalism** without fear or favor.
            </p>
          </div>

          {/* 2. Sections */}
          <div>
            <h4 className="font-extrabold mb-5 uppercase text-sm tracking-widest text-white/90 border-b border-white/20 pb-1">
              Sections
            </h4>
            <ul className="space-y-3 text-sm text-white/90">
              {['News', 'Business', 'Sports', 'Entertainment', 'Opinion'].map(item => (
                <li
                  key={item}
                  className={`relative group ${ACCENT_PINK_HOVER} transition-colors cursor-pointer w-fit`}
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[rgb(218,65,128)] transition-all duration-300 group-hover:w-full"></span>
                </li>
              ))}
            </ul>
          </div>

          {/* 3. Company */}
          <div>
            <h4 className="font-extrabold mb-5 uppercase text-sm tracking-widest text-white/90 border-b border-white/20 pb-1">
              Company
            </h4>
            <ul className="space-y-3 text-sm text-white/90">
              {['About Us', 'Careers', 'Contact', 'Advertising', 'Terms of Service'].map(item => (
                <li
                  key={item}
                  className={`relative group ${ACCENT_PINK_HOVER} transition-colors cursor-pointer w-fit`}
                >
                  {item}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-[rgb(218,65,128)] transition-all duration-300 group-hover:w-full"></span>
                </li>
              ))}
            </ul>
          </div>

          {/* 4. Connect / Social */}
          <div className="col-span-2 md:col-span-1">
            <h4 className="font-extrabold mb-5 uppercase text-sm tracking-widest text-white/90 border-b border-white/20 pb-1">
              Connect
            </h4>
            <div className="flex space-x-3">
              <a
                href="#"
                aria-label="Facebook"
                className={`w-10 h-10 flex items-center justify-center rounded-full border border-white/40
                           bg-white/10 ${ACCENT_PINK_BG} hover:bg-white text-white hover:text-[${ACCENT_PINK}]
                           transition-all duration-300 shadow-md transform hover:scale-110`}
              >
                <Facebook size={18} />
              </a>
              <a
                href="#"
                aria-label="Twitter"
                className={`w-10 h-10 flex items-center justify-center rounded-full border border-white/40
                           bg-white/10 ${ACCENT_PINK_BG} hover:bg-white text-white hover:text-[${ACCENT_PINK}]
                           transition-all duration-300 shadow-md transform hover:scale-110`}
              >
                <Twitter size={18} />
              </a>
              <a
                href="#"
                aria-label="Instagram"
                className={`w-10 h-10 flex items-center justify-center rounded-full border border-white/40
                           bg-white/10 ${ACCENT_PINK_BG} hover:bg-white text-white hover:text-[${ACCENT_PINK}]
                           transition-all duration-300 shadow-md transform hover:scale-110`}
              >
                <Instagram size={18} />
              </a>
              <a
                href="#"
                aria-label="Email"
                className={`w-10 h-10 flex items-center justify-center rounded-full border border-white/40
                           bg-white/10 ${ACCENT_PINK_BG} hover:bg-white text-white hover:text-[${ACCENT_PINK}]
                           transition-all duration-300 shadow-md transform hover:scale-110`}
              >
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/30 pt-6 flex flex-col md:flex-row justify-between items-center text-xs text-white/70 font-light">
          <p className="order-2 md:order-1">
            &copy; {new Date().getFullYear()} 
            <span className="font-semibold text-white/90"> Zambia Daily Mail</span>. All rights reserved.
          </p>
          <p className="mt-3 md:mt-0 order-1 md:order-2">
            Built with <span className={`text-[${ACCENT_PINK}] font-extrabold`}>Passion</span> | Powered by <span className={`text-[${ACCENT_PINK}] font-extrabold`}>E-Paper Tech</span>
          </p>
        </div>

      </div>
      
      {/* Pink bar at the very bottom of the page */}
      <div className="h-1.5 bg-[rgb(218,65,128)] w-full"></div>
    </footer>
  );
};

export default Footer;
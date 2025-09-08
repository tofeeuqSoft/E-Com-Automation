
import { Facebook, Instagram, Linkedin, MessageCircle, Settings, MapPin, Clock, User, HelpCircle } from 'lucide-react';

// Navigation Link Component
const FooterLink = ({ to, children, className, ...props }) => {
  const handleClick = (e) => {
    e.preventDefault();
    console.log(`Navigating to: ${to}`);
    window.dispatchEvent(new CustomEvent('navigate', { detail: { to } }));
  };

  return (
    <a 
      href={to} 
      onClick={handleClick} 
      className={className}
      {...props}
    >
      {children}
    </a>
  );
};

const Footer = () => {
  return (
    <footer className="bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-20 w-32 h-32 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute bottom-20 right-32 w-40 h-40 bg-white/10 rounded-full blur-xl"></div>
        <div className="absolute top-32 right-20 w-24 h-24 bg-white/10 rounded-full blur-xl"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
          
          {/* Company Logo and Description */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-6">
              <div className="bg-white text-indigo-900 px-3 py-2 rounded-lg font-bold text-xl">
                A<span className="text-purple-700 text-2xl">✗</span>SELLER<span className="text-blue-900">i</span>T
              </div>
            </div>
            <p className="text-white/90 text-sm leading-relaxed max-w-xs">
              We provide the best FBA, WFS, TikTok and Shopify. Our dedicated team will research products and manage the store.
            </p>
          </div>

          {/* Important Links */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-6">Important Links</h3>
            <ul className="space-y-3">
              <li>
                <FooterLink 
                  to="/" 
                  className="text-white/90 hover:text-white transition-colors duration-300 text-sm flex items-center"
                >
                  <span className="w-1 h-1 bg-white rounded-full mr-2 opacity-70"></span> Home
                </FooterLink>
              </li>
              <li>
                <FooterLink 
                  to="/about" 
                  className="text-white/90 hover:text-white transition-colors duration-300 text-sm flex items-center"
                >
                  <span className="w-1 h-1 bg-white rounded-full mr-2 opacity-70"></span> About Us
                </FooterLink>
              </li>
              <li>
                <FooterLink 
                  to="/services" 
                  className="text-white/90 hover:text-white transition-colors duration-300 text-sm flex items-center"
                >
                  <span className="w-1 h-1 bg-white rounded-full mr-2 opacity-70"></span> Services
                </FooterLink>
              </li>
              <li>
                <FooterLink 
                  to="/contact" 
                  className="text-white/90 hover:text-white transition-colors duration-300 text-sm flex items-center"
                >
                  <span className="w-1 h-1 bg-white rounded-full mr-2 opacity-70"></span> Contact Us
                </FooterLink>
              </li>
              <li>
                <FooterLink 
                  to="/blog" 
                  className="text-white/90 hover:text-white transition-colors duration-300 text-sm flex items-center"
                >
                  <span className="w-1 h-1 bg-white rounded-full mr-2 opacity-70"></span> Blog
                </FooterLink>
              </li>
            </ul>
          </div>

          {/* Follow Us */}
          <div className="lg:col-span-1">
            <h3 className="text-white font-semibold text-lg mb-6">Follow Us</h3>
            <div className="flex flex-wrap gap-3 mb-6">
              <a 
                href="https://facebook.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-lg transition-colors duration-300 transform hover:scale-105"
              >
                <Facebook size={20} />
              </a>
              <a 
                href="https://instagram.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-lg transition-colors duration-300 transform hover:scale-105"
              >
                <Instagram size={20} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-lg transition-colors duration-300 transform hover:scale-105"
              >
                <Linkedin size={20} />
              </a>
              <a 
                href="https://whatsapp.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="bg-white/10 hover:bg-white/20 text-white p-3 rounded-lg transition-colors duration-300 transform hover:scale-105"
              >
                <MessageCircle size={20} />
              </a>
            </div>
            <button className="bg-indigo-700 hover:bg-indigo-600 text-white px-6 py-3 rounded-lg font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl w-full md:w-auto">
              JOIN WITH US
            </button>
          </div>

          {/* 24/7 Service Illustration */}
          <div className="lg:col-span-1 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Service illustration */}
              <div className="bg-white/10 backdrop-blur-md rounded-2xl p-6 max-w-xs">
                <div className="text-center">
                  {/* Animated elements around the service person */}
                  <div className="relative inline-block">
                    <div className="absolute -top-2 -right-2 animate-pulse">
                      <div className="bg-white/20 rounded-full p-2">
                        <Settings size={16} className="text-white animate-spin" style={{ animationDuration: '3s' }} />
                      </div>
                    </div>
                    <div className="absolute -top-3 -left-3 animate-bounce">
                      <div className="bg-indigo-700 rounded-full p-2">
                        <Clock size={16} className="text-white" />
                      </div>
                    </div>
                    <div className="absolute -bottom-2 -right-3 animate-pulse">
                      <div className="bg-white/20 rounded-full p-2">
                        <HelpCircle size={16} className="text-white" />
                      </div>
                    </div>
                    <div className="absolute -bottom-1 -left-2 animate-bounce" style={{ animationDelay: '0.5s' }}>
                      <div className="bg-white/30 rounded-full p-2">
                        <User size={14} className="text-white" />
                      </div>
                    </div>
                    <div className="absolute top-1 right-8 animate-pulse" style={{ animationDelay: '1s' }}>
                      <div className="bg-purple-700 rounded-full p-1">
                        <MapPin size={12} className="text-white" />
                      </div>
                    </div>
                    
                    {/* Service person avatar */}
                    <div className="bg-gradient-to-br from-blue-700 to-purple-700 rounded-full w-24 h-24 flex items-center justify-center border-4 border-white/20">
                      <div className="bg-blue-400 rounded-full w-16 h-16 flex items-center justify-center">
                        <div className="text-2xl">👩‍💼</div>
                      </div>
                    </div>
                  </div>

                  {/* 24/7 Service text */}
                  <div className="mt-4">
                    <div className="text-white font-bold text-xl mb-1">
                      24/7
                    </div>
                    <div className="text-white/90 font-semibold text-lg">
                      SERVICE
                    </div>
                  </div>

                  {/* Chat bubble */}
                  <div className="absolute -right-2 top-8 bg-white rounded-full p-3 shadow-lg animate-bounce" style={{ animationDelay: '2s' }}>
                    <div className="flex space-x-1">
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse"></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Border */}
        <div className="mt-12 pt-6 border-t border-white/20">
          <div className="text-center text-white/80 text-sm">
            <p>&copy; 2024 AXSELLERiT. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
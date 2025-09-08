import React, { useState, useEffect } from 'react';
import { ChevronDown, Menu, X } from 'lucide-react';

// Navigation Link Component - Replace with your router's Link component
const NavLink = ({ to, children, className, onClick, isActive, ...props }) => {
  const handleClick = (e) => {
    e.preventDefault();
    if (onClick) onClick();
    
    //URL and trigger navigation
    window.history.pushState({}, '', to);
    console.log(`Navigating to: ${to}`);
    
    // Trigger a custom navigation event
    window.dispatchEvent(new CustomEvent('navigate', { detail: { to } }));
    
    // Trigger popstate event to update the navbar
    window.dispatchEvent(new PopStateEvent('popstate'));
  };

  // Add active state styling
  const baseClasses = className || '';
  const activeClasses = isActive 
    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' 
    : '';
  
  const combinedClasses = `${baseClasses} ${activeClasses}`.trim();

  return (
    <a 
      href={to} 
      onClick={handleClick} 
      className={combinedClasses}
      {...props}
    >
      {children}
    </a>
  );
};

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);
  const [currentPath, setCurrentPath] = useState('');

  // Initialize current path from browser URL
  useEffect(() => {
    const getCurrentPath = () => {
      const path = window.location.pathname;
      setCurrentPath(path === '/' ? '/home' : path);
    };

    // Set initial path
    getCurrentPath();

    // Listen for browser back/forward buttons and custom navigation
    const handleNavigation = () => {
      getCurrentPath();
    };

    window.addEventListener('popstate', handleNavigation);
    window.addEventListener('navigate', handleNavigation);

    // Cleanup
    return () => {
      window.removeEventListener('popstate', handleNavigation);
      window.removeEventListener('navigate', handleNavigation);
    };
  }, []);

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const toggleServices = () => {
    setIsServicesOpen(!isServicesOpen);
  };

  const closeMenu = () => {
    setIsOpen(false);
    setIsServicesOpen(false);
  };

  // Function to handle navigation and update active state
  const handleNavigation = (path) => {
    // Update the URL
    window.history.pushState({}, '', path);
    
    // Update current path state
    setCurrentPath(path === '/' ? '/home' : path);
    
    // Close mobile menu
    closeMenu();
    
    // Trigger custom navigation event
    window.dispatchEvent(new CustomEvent('navigate', { detail: { to: path } }));
  };

  // Check if current path is active
  const isActive = (path) => {
    if (path === '/services') {
      // Check if any service page is active
      return currentPath.startsWith('/services/');
    }
    // Handle root path
    if (path === '/' && currentPath === '/home') {
      return true;
    }
    if (path === '/home' && (currentPath === '/' || currentPath === '/home')) {
      return true;
    }
    return currentPath === path;
  };

  const servicesItems = [
    { name: 'Amazon FBA Wholesale', path: '/services/fba-wholesale' },
    { name: 'Amazon Private Level', path: '/services/amz-level' },
    { name: 'Amazon Dropshipping', path: '/services/amz-drop' },
    { name: 'Walmart WFS Services', path: '/services/wfs' },
    { name: 'Walmart Dropshipping', path: '/services/wal-drop' },
    { name: 'Shopify SFN Services', path: '/services/wal-drop' }
  ];

  return (
    <>
      <nav className="bg-gradient-to-r from-blue-900 via-purple-900 to-indigo-900 shadow-2xl sticky top-0 z-50 border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="flex-shrink-0 flex items-center">
              <NavLink 
                to="/"
                onClick={() => handleNavigation('/')}
                isActive={isActive('/')}
                className="bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-xl font-bold text-xl shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105"
              >
                <span className="bg-gradient-to-r from-white to-cyan-100 bg-clip-text text-transparent">
                 SA Ecom Express
                </span>
              </NavLink>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-1">
                <NavLink
                  to="/home"
                  onClick={() => handleNavigation('/home')}
                  isActive={isActive('/home')}
                  className="text-white hover:text-cyan-300 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
                >
                  Home
                </NavLink>
                <NavLink
                  to="/about"
                  onClick={() => handleNavigation('/about')}
                  isActive={isActive('/about')}
                  className="text-white hover:text-cyan-300 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
                >
                  About
                </NavLink>
                
                {/* Services Dropdown */}
                <div className="relative">
                  <NavLink
                  to="/services"
                    onClick={toggleServices}
                    className={`text-white hover:text-cyan-300 px-4 py-2 rounded-lg text-sm font-medium flex items-center transition-all duration-300 hover:bg-white/10 backdrop-blur-sm ${
                      isActive('/services') ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : ''
                    }`}
                  >
                    Services
                    <ChevronDown className={`ml-1 h-4 w-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                  </NavLink>
                  
                  {isServicesOpen && (
                    <div className="absolute top-full left-0 mt-2 w-56 bg-white/10 backdrop-blur-md rounded-xl shadow-2xl py-2 z-50 border border-white/20">
                      {servicesItems.map((item, index) => (
                        <NavLink
                          key={index}
                          to={item.path}
                          onClick={() => handleNavigation(item.path)}
                          isActive={isActive(item.path)}
                          className="block px-4 py-3 text-sm text-white hover:bg-white/20 hover:text-cyan-300 transition-all duration-300 rounded-lg mx-2"
                        >
                          {item.name}
                        </NavLink>
                      ))}
                    </div>
                  )}
                </div>

                <NavLink
                  to="/blog"
                  onClick={() => handleNavigation('/blog')}
                  isActive={isActive('/blog')}
                  className="text-white hover:text-cyan-300 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
                >
                  Blog
                </NavLink>
                <NavLink
                  to="/prap-center"
                  onClick={() => handleNavigation('/prap-center')}
                  isActive={isActive('/prap-center')}
                  className="text-white hover:text-cyan-300 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
                >
                  Prap Center
                </NavLink>
                <NavLink
                  to="/faq"
                  onClick={() => handleNavigation('/faq')}
                  isActive={isActive('/faq')}
                  className="text-white hover:text-cyan-300 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
                >
                  FAQ
                </NavLink>
                <NavLink
                  to="/contact"
                  onClick={() => handleNavigation('/contact')}
                  isActive={isActive('/Ccontact')}
                  className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl ${
                    isActive('/contact') 
                      ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-white border-2 border-cyan-300' 
                      : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white'
                  }`}
                >
                  Contact
                </NavLink>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <button
                onClick={toggleMenu}
                className="text-white hover:text-cyan-300 inline-flex items-center justify-center p-2 rounded-lg focus:outline-none transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
              >
                {isOpen ? (
                  <X className="h-6 w-6" />
                ) : (
                  <Menu className="h-6 w-6" />
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="md:hidden bg-gradient-to-b from-blue-900/95 to-indigo-900/95 backdrop-blur-md border-t border-white/10">
            <div className="px-4 pt-2 pb-3 space-y-1">
              <NavLink
                to="/home"
                onClick={() => handleNavigation('/home')}
                isActive={isActive('/home')}
                className="text-white hover:text-cyan-300 block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
              >
                Home
              </NavLink>
              <NavLink
                to="/about"
                onClick={() => handleNavigation('/about')}
                isActive={isActive('/about')}
                className="text-white hover:text-cyan-300 block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
              >
                About
              </NavLink>
              
              {/* Mobile Services Dropdown */}
              <div>
                <button
                  onClick={toggleServices}
                  className={`text-white hover:text-cyan-300 w-full text-left px-4 py-3 rounded-lg text-base font-medium flex items-center justify-between transition-all duration-300 hover:bg-white/10 backdrop-blur-sm ${
                    isActive('/services') ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30' : ''
                  }`}
                >
                  Services
                  <ChevronDown className={`h-4 w-4 transition-transform duration-300 ${isServicesOpen ? 'rotate-180' : ''}`} />
                </button>
                
                {isServicesOpen && (
                  <div className="ml-4 mt-2 space-y-1 bg-white/5 rounded-lg p-2">
                    {servicesItems.map((item, index) => (
                      <NavLink
                        key={index}
                        to={item.path}
                        onClick={() => handleNavigation(item.path)}
                        isActive={isActive(item.path)}
                        className="block px-4 py-2 text-sm text-gray-200 hover:text-cyan-300 transition-all duration-300 rounded-lg hover:bg-white/10"
                      >
                        {item.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>

              <NavLink
                to="/blog"
                onClick={() => handleNavigation('/blog')}
                isActive={isActive('/blog')}
                className="text-white hover:text-cyan-300 block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
              >
                Blog
              </NavLink>
              <NavLink
                to="/prap-center"
                onClick={() => handleNavigation('/prap-center')}
                isActive={isActive('/prap-center')}
                className="text-white hover:text-cyan-300 block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
              >
                Prap Center
              </NavLink>
              <NavLink
                to="/faq"
                onClick={() => handleNavigation('/faq')}
                isActive={isActive('/faq')}
                className="text-white hover:text-cyan-300 block px-4 py-3 rounded-lg text-base font-medium transition-all duration-300 hover:bg-white/10 backdrop-blur-sm"
              >
                FAQ
              </NavLink>
              <NavLink
                to="/contact"
                onClick={() => handleNavigation('/contact')}
                isActive={isActive('/contact')}
                className={`block text-center px-4 py-3 rounded-full text-base font-medium transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl mx-2 mt-4 ${
                  isActive('/contact') 
                    ? 'bg-gradient-to-r from-cyan-400 to-blue-500 text-white border-2 border-cyan-300' 
                    : 'bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white'
                }`}
              >
                Contact
              </NavLink>
            </div>
          </div>
        )}
      </nav>

      {/* Overlay for closing dropdown when clicking outside */}
      {isServicesOpen && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setIsServicesOpen(false)}
        />
      )}
    </>
  );
};

export default Navbar;
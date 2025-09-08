import React, { useState, useEffect } from 'react';
import { ShoppingCart, Star, Zap, Music } from 'lucide-react';

const Home = () => {
  const [clientSatisfaction, setClientSatisfaction] = useState(0);
  const [clientHappy, setClientHappy] = useState(0);
  const [currentTextIndex, setCurrentTextIndex] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);

  // Array of animated texts
  const animatedTexts = [
    "Innovative Digital Solutions",
    "Custom Web Development",
    "Mobile App Creation",
    "AI & Machine Learning",
    "Cloud Infrastructure"
  ];

  // Counter animation effect
  useEffect(() => {
    const animateCounter = (target, setter, duration = 2000) => {
      let start = 0;
      const increment = target / (duration / 16); // 60fps
      
      const timer = setInterval(() => {
        start += increment;
        if (start >= target) {
          setter(target);
          clearInterval(timer);
        } else {
          setter(Math.floor(start));
        }
      }, 16);
      
      return timer;
    };

    // Start animations with slight delay between them
    const timer1 = setTimeout(() => animateCounter(100, setClientSatisfaction), 500);
    const timer2 = setTimeout(() => animateCounter(95, setClientHappy), 800);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, []);

  // Text animation effect
  useEffect(() => {
    const textInterval = setInterval(() => {
      setIsAnimating(true);
      
      setTimeout(() => {
        setCurrentTextIndex((prev) => (prev + 1) % animatedTexts.length);
        setIsAnimating(false);
      }, 300); // Half of animation duration for smooth transition
      
    }, 3000); // Change text every 3 seconds

    return () => clearInterval(textInterval);
  }, [animatedTexts.length]);

  return (
    <div className="relative min-h-screen flex flex-col justify-center overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
        {/* Floating Animation Elements */}
        <div className="absolute inset-0">
          {/* Animated circles */}
          <div className="absolute top-20 left-10 w-20 h-20 bg-blue-400 rounded-full opacity-20 animate-pulse"></div>
          <div className="absolute top-40 right-20 w-32 h-32 bg-purple-400 rounded-full opacity-15 animate-bounce"></div>
          <div className="absolute bottom-32 left-20 w-24 h-24 bg-indigo-400 rounded-full opacity-25 animate-pulse"></div>
          <div className="absolute bottom-20 right-10 w-16 h-16 bg-pink-400 rounded-full opacity-20 animate-bounce"></div>
          
          {/* Moving gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-pulse"></div>
          
          {/* Geometric shapes */}
          <div className="absolute top-1/4 left-1/4 w-8 h-8 bg-cyan-300 opacity-30 rotate-45 animate-spin" style={{ animationDuration: '8s' }}></div>
          <div className="absolute top-1/2 right-1/3 w-12 h-12 bg-yellow-300 opacity-25 rotate-12 animate-ping"></div>
          <div className="absolute bottom-1/3 left-1/2 w-6 h-6 bg-green-300 opacity-35 animate-bounce"></div>
        </div>
      </div>

      {/* Hero Content - SWAPPED ORDER */}
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto flex-grow flex flex-col justify-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          
          {/* Right Side - Company Information (NOW ON LEFT) */}
          <div className="order-1 lg:order-1 text-center lg:text-left">
            {/* Company Name */}
            <h1 className="text-3xl text-center sm:text-4xl lg:text-6xl xl:text-7xl font-bold mb-4 sm:mb-6 bg-gradient-to-r from-white via-cyan-200 to-blue-200 bg-clip-text text-transparent animate-pulse">
              SA Ecom Express
            </h1>

            {/* Company Title - Animated Text Cycling */}
            <h2 className={`text-lg text-center sm:text-xl lg:text-2xl xl:text-3xl font-semibold mb-6 sm:mb-8 text-cyan-200 transition-all duration-600 transform ${
              isAnimating ? 'opacity-0 scale-95 translate-y-2' : 'opacity-100 scale-100 translate-y-0'
            }`}>
              <span className="bg-gradient-to-r from-cyan-200 via-blue-200 to-purple-200 bg-clip-text text-transparent">
                {animatedTexts[currentTextIndex]}
              </span>
            </h2>

            {/* Counter Section */}
            <div className="mb-8 sm:mb-12">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 max-w-lg mx-auto lg:mx-0">
                {/* Client Satisfaction Counter */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-1">
                    {clientSatisfaction}<span className="text-cyan-300">%</span>
                  </div>
                  <p className="text-gray-200 text-xs sm:text-sm font-medium">
                    Client Satisfaction
                  </p>
                </div>

                {/* Client Happy Counter */}
                <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-4 sm:p-6 border border-white/20 hover:bg-white/15 transition-all duration-300">
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-1">
                    {clientHappy}<span className="text-green-300">%</span>
                  </div>
                  <p className="text-gray-200 text-xs sm:text-sm font-medium">
                    Happy Clients
                  </p>
                </div>
              </div>
            </div>
            
            {/* Company Description */}
            <p className="text-sm sm:text-base lg:text-lg text-gray-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed mb-8 sm:mb-12">
              We transform businesses through cutting-edge technology and creative digital solutions. 
              Our expert team delivers exceptional results that drive growth, enhance user experiences, 
              and bring your vision to life with precision and innovation.
            </p>
          </div>

          {/* Left Side - Banner/Image (NOW ON RIGHT) */}
          <div className="order-2 lg:order-2 flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main Banner Container */}
              <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 border border-white/20 shadow-2xl hover:bg-white/15 transition-all duration-500 transform hover:scale-105">
                {/* Banner Content */}
                <div className="text-center space-y-6">
                  {/* Icon/Graphic */}
                  <div className="relative mx-auto w-32 h-32 mb-6">
                    <div className="absolute inset-0 bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-full animate-spin" style={{ animationDuration: '10s' }}></div>
                    <div className="absolute inset-2 bg-gradient-to-br from-blue-900 to-purple-900 rounded-full flex items-center justify-center">
                      <div className="text-white text-4xl font-bold">SA</div>
                    </div>
                    {/* Floating elements around the circle */}
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-cyan-400 rounded-full animate-bounce"></div>
                    <div className="absolute -bottom-2 -left-2 w-4 h-4 bg-purple-400 rounded-full animate-pulse"></div>
                    <div className="absolute top-1/2 -left-4 w-3 h-3 bg-blue-400 rounded-full animate-ping"></div>
                  </div>
                  
                  {/* Banner Title */}
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                    <span className="bg-gradient-to-r from-cyan-200 to-blue-200 bg-clip-text text-transparent">
                      Automation Excellence
                    </span>
                  </h3>
                  
                  {/* Banner Features */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-center space-x-3">
                      <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                      <span className="text-white/90 text-sm">24/7 Automated Systems</span>
                    </div>
                    <div className="flex items-center justify-center space-x-3">
                      <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse"></div>
                      <span className="text-white/90 text-sm">AI-Powered Solutions</span>
                    </div>
                    <div className="flex items-center justify-center space-x-3">
                      <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse"></div>
                      <span className="text-white/90 text-sm">Scalable Infrastructure</span>
                    </div>
                  </div>
                  
                  {/* CTA Button */}
                  <button className="mt-6 bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white font-semibold py-3 px-6 rounded-full transition-all duration-300 transform hover:scale-105 shadow-lg">
                    Get Started
                  </button>
                </div>
              </div>
              
              {/* Decorative elements around banner */}
              <div className="absolute -top-4 -left-4 w-8 h-8 bg-cyan-400/30 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -right-4 w-6 h-6 bg-purple-400/30 rounded-full animate-bounce"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Brand Logos Section - Bottom */}
      <div className="relative z-10 pb-8 sm:pb-12">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Section Title */}
          <div className="text-center mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl text-white/80 font-medium mb-2">
              Trusted Partners
            </h3>
            <div className="w-16 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-400 mx-auto"></div>
          </div>

          {/* Logo Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 sm:gap-8 items-center justify-items-center">
            {/* Amazon Logo */}
            <div className="group bg-white/10 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 w-full max-w-[160px] h-[100px] flex flex-col items-center justify-center">
              <ShoppingCart className="w-10 h-10 sm:w-12 sm:h-12 text-white group-hover:text-orange-400 transition-colors duration-300 mb-2" />
              <span className="text-sm sm:text-base text-white/80 group-hover:text-orange-400 font-semibold transition-colors duration-300">
                Amazon
              </span>
            </div>

            {/* Walmart Logo */}
            <div className="group bg-white/10 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 w-full max-w-[160px] h-[100px] flex flex-col items-center justify-center">
              <Star className="w-10 h-10 sm:w-12 sm:h-12 text-white group-hover:text-blue-400 transition-colors duration-300 mb-2" />
              <span className="text-sm sm:text-base text-white/80 group-hover:text-blue-400 font-semibold transition-colors duration-300">
                Walmart
              </span>
            </div>

            {/* Spiffy Logo */}
            <div className="group bg-white/10 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 w-full max-w-[160px] h-[100px] flex flex-col items-center justify-center">
              <Zap className="w-10 h-10 sm:w-12 sm:h-12 text-white group-hover:text-green-400 transition-colors duration-300 mb-2" />
              <span className="text-sm sm:text-base text-white/80 group-hover:text-green-400 font-semibold transition-colors duration-300">
                Spiffy
              </span>
            </div>

            {/* TikTok Logo */}
            <div className="group bg-white/10 backdrop-blur-sm rounded-xl p-6 sm:p-8 border border-white/20 hover:bg-white/15 transition-all duration-300 hover:scale-105 w-full max-w-[160px] h-[100px] flex flex-col items-center justify-center">
              <Music className="w-10 h-10 sm:w-12 sm:h-12 text-white group-hover:text-pink-400 transition-colors duration-300 mb-2" />
              <span className="text-sm sm:text-base text-white/80 group-hover:text-pink-400 font-semibold transition-colors duration-300">
                TikTok
              </span>
            </div>
          </div>

          {/* Bottom Text */}
          <div className="text-center mt-6 sm:mt-8">
            <p className="text-sm sm:text-base text-white/60">
              Powering success across leading eCommerce platforms
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
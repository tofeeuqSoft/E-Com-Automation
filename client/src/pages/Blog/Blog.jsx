import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, Circle, ArrowRight, Clock, User } from 'lucide-react';
import image1 from '../../assets/images.jpeg';
const Blog = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  // E-commerce services data with static images
  const ecommerceServices = [
    {
      id: 1,
      title: "Amazon Private Label",
      subtitle: "Build Your Own Brand Empire on Amazon's Marketplace",
      description: "Learn how to create and launch your private label products on Amazon. From product research to brand building, discover the strategies that successful sellers use to dominate their niches and build sustainable businesses.",
      image: {image1},
      benefits: ["Higher profit margins", "Brand control", "Customer loyalty", "Scalable business model"]
    },
    {
      id: 2,
      title: "Shopify SFN Service",
      subtitle: "Streamline Your Fulfillment with Shopify's Network",
      description: "Discover how Shopify Fulfillment Network can revolutionize your order fulfillment process. Fast shipping, reduced costs, and improved customer satisfaction - all managed through Shopify's integrated platform.",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      benefits: ["2-day shipping", "Inventory management", "Cost reduction", "Seamless integration"]
    },
    {
      id: 3,
      title: "Walmart WFS Services",
      subtitle: "Leverage Walmart's Fulfillment Solutions for Growth",
      description: "Explore Walmart Fulfillment Services and how it can expand your reach to millions of customers. Learn about the benefits, requirements, and strategies to succeed on America's largest retailer platform.",
      image: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=600&h=400&fit=crop",
      benefits: ["Massive customer base", "Prime competitor", "Fast delivery", "Trusted platform"]
    },
    {
      id: 4,
      title: "Amazon FBA Wholesale",
      subtitle: "Scale Your Business with Amazon's Fulfillment Network",
      description: "Master the art of wholesale selling on Amazon FBA. From finding profitable products to managing inventory, learn how to build a sustainable wholesale business that generates consistent revenue.",
      image: "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=600&h=400&fit=crop",
      benefits: ["Hands-off fulfillment", "Prime eligibility", "Global reach", "Predictable inventory"]
    },
    {
      id: 5,
      title: "Amazon Dropshipping",
      subtitle: "Start Your E-commerce Journey with Minimal Investment",
      description: "Learn the fundamentals of dropshipping on Amazon. Understand the compliance requirements, find reliable suppliers, and build a profitable dropshipping business while following Amazon's terms of service.",
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=600&h=400&fit=crop",
      benefits: ["Low startup costs", "No inventory risk", "Flexible location", "Quick market testing"]
    },
    {
      id: 6,
      title: "Walmart Dropshipping",
      subtitle: "Tap into Walmart's Massive Customer Base",
      description: "Discover how to successfully dropship on Walmart Marketplace. Learn about their unique requirements, approval process, and strategies to compete effectively while maintaining high customer satisfaction.",
      image: "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?w=600&h=400&fit=crop",
      benefits: ["Growing marketplace", "Less competition", "Trusted brand", "Diverse categories"]
    }
  ];

  // Latest blog posts for slider
  const latestBlogs = [
    {
      id: 1,
      title: "E-commerce Trends 2025: What's Next?",
      excerpt: "Explore the latest trends shaping the e-commerce landscape and how to stay ahead of the competition.",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop",
      author: "Sarah Johnson",
      date: "Aug 20, 2025",
      readTime: "5 min read",
      category: "Trends"
    },
    {
      id: 2,
      title: "Maximizing ROI with Amazon PPC",
      excerpt: "Advanced strategies to optimize your Amazon advertising campaigns and boost your return on investment.",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop",
      author: "Mike Chen",
      date: "Aug 18, 2025",
      readTime: "8 min read",
      category: "Marketing"
    },
    {
      id: 3,
      title: "Shopify vs Amazon: Which Platform?",
      excerpt: "A comprehensive comparison to help you choose the right platform for your e-commerce business.",
      image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800&h=400&fit=crop",
      author: "Emma Davis",
      date: "Aug 15, 2025",
      readTime: "6 min read",
      category: "Platforms"
    },
    {
      id: 4,
      title: "Building Brand Loyalty in E-commerce",
      excerpt: "Proven strategies to create lasting relationships with your customers and increase lifetime value.",
      image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&h=400&fit=crop",
      author: "David Wilson",
      date: "Aug 12, 2025",
      readTime: "7 min read",
      category: "Branding"
    }
  ];

  // Auto-slide functionality
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % latestBlogs.length);
    }, 4000);

    return () => clearInterval(interval);
  }, [latestBlogs.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % latestBlogs.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + latestBlogs.length) % latestBlogs.length);
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br" style={{ backgroundColor: '#462188' }}>
      {/* Header Section */}
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-6xl font-bold bg-gradient-to-r bg-white bg-clip-text text-transparent mb-6">
            SA Ecom Express
          </h1>
          <p className="text-lg md:text-xl text-white max-w-3xl mx-auto leading-relaxed">
             Your trusted Eccomerce partner
          </p>
        </div>

        {/* Services Grid with Static Images */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20">
          {ecommerceServices.map((service) => (
            <div key={service.id} className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 overflow-hidden">
              <div className="relative overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-48 object-cover transition-transform duration-500 hover:scale-110"
                />
                <div className="absolute inset-0 bg-black bg-opacity-20 hover:bg-opacity-10 transition-all duration-300"></div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-2">
                  {service.title}
                </h3>
                <h4 className="text-sm md:text-base text-blue-600 font-medium mb-4">
                  {service.subtitle}
                </h4>
                <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
                  {service.description}
                </p>
                
                <div className="space-y-2 mb-6">
                  {service.benefits.map((benefit, index) => (
                    <div key={index} className="flex items-center text-sm text-gray-700">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      {benefit}
                    </div>
                  ))}
                </div>
                
                <button className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-3 px-6 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg flex items-center justify-center group">
                  Learn More
                  <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Latest Blogs Slider Section */}
        <div className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-4">
              Latest Blog Posts
            </h2>
            <p className="text-gray-600 text-lg max-w-2xl mx-auto">
              Stay updated with our latest insights, tips, and strategies to grow your e-commerce business.
            </p>
          </div>

          <div className="relative max-w-5xl mx-auto">
            <div className="relative overflow-hidden rounded-xl shadow-lg">
              {/* Slides Container */}
              <div 
                className="flex transition-transform duration-700 ease-out"
                style={{ transform: `translateX(-${currentSlide * 100}%)` }}
              >
                {latestBlogs.map((blog) => (
                  <div key={blog.id} className="min-w-full">
                    <div className="grid md:grid-cols-2 bg-white">
                      {/* Image Section */}
                      <div className="relative overflow-hidden">
                        <img
                          src={blog.image}
                          alt={blog.title}
                          className="w-full h-64 md:h-80 object-cover transition-transform duration-700 hover:scale-105"
                        />
                        <div className="absolute top-4 left-4">
                          <span className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-medium">
                            {blog.category}
                          </span>
                        </div>
                      </div>
                      
                      {/* Content Section */}
                      <div className="p-6 md:p-8 flex flex-col justify-center">
                        <div className="flex flex-wrap items-center gap-4 mb-4 text-sm text-gray-500">
                          <div className="flex items-center gap-1">
                            <User size={14} />
                            {blog.author}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock size={14} />
                            {blog.readTime}
                          </div>
                          <span>{blog.date}</span>
                        </div>
                        
                        <h3 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4 leading-tight">
                          {blog.title}
                        </h3>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                          {blog.excerpt}
                        </p>
                        <button className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg self-start flex items-center group">
                          Read Full Article
                          <ArrowRight size={16} className="ml-2 group-hover:translate-x-1 transition-transform duration-300" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
              >
                <ChevronLeft size={20} />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white/90 hover:bg-white text-gray-800 p-3 rounded-full shadow-lg transition-all duration-300 hover:scale-110 z-10"
              >
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Dots Indicator */}
            <div className="flex justify-center mt-6 space-x-2">
              {latestBlogs.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-300 ${
                    index === currentSlide
                      ? 'text-blue-600 scale-125'
                      : 'text-gray-400 hover:text-blue-400'
                  }`}
                >
                  <Circle
                    size={10}
                    fill={index === currentSlide ? 'currentColor' : 'none'}
                    stroke="currentColor"
                    strokeWidth={2}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Newsletter Section */}
        <div className="mt-16 text-center bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 md:p-12 text-white">
          <h3 className="text-2xl md:text-3xl font-bold mb-4">
            Stay Ahead of the Competition
          </h3>
          <p className="text-blue-100 max-w-2xl mx-auto mb-8 text-base md:text-lg">
            Get exclusive e-commerce insights, strategies, and updates delivered straight to your inbox. 
            Join thousands of successful sellers who trust our expertise.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="Enter your email address"
              className="flex-1 px-4 py-3 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-blue-300"
            />
            <button className="bg-white text-blue-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-medium transition-colors duration-300 whitespace-nowrap">
              Subscribe Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Blog;
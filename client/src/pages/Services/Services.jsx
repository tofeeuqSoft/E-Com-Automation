import React, { useState } from 'react';
import { X, ShoppingCart, Package, Store, Building2, Globe, Truck } from 'lucide-react';

const Services = () => {
  const [activeModal, setActiveModal] = useState(null);

  const services = [
    {
      id: 1,
      number: "01",
      title: "Amazon Private Label",
      icon: <Package className="w-8 h-8" />,
      shortDescription: "Looking to kickstart your e-commerce venture but unsure where to start?",
      fullDescription: "Look no further than the world of online retail with our comprehensive Amazon Private Label service. Tailored to help you launch your own lucrative brand on the world's largest marketplace, we provide end-to-end support from product research and sourcing to branding and marketing. Our expert team will guide you through every step of the process, ensuring your private label products stand out in the competitive Amazon ecosystem.",
      features: [
        "Product research and validation",
        "Supplier sourcing and negotiation",
        "Brand development and design",
        "Amazon listing optimization",
        "Marketing and promotion strategies"
      ]
    },
    {
      id: 2,
      number: "02",
      title: "Amazon Dropshipping",
      icon: <Truck className="w-8 h-8" />,
      shortDescription: "Are you interested in starting an e-commerce business but don't know where to begin?",
      fullDescription: "Look no further! I can provide you with a comprehensive Walmart Dropshipping service that will help you start your own profitable online store. Our dropshipping model eliminates the need for inventory investment, allowing you to start your business with minimal upfront costs while we handle the logistics and fulfillment.",
      features: [
        "No inventory investment required",
        "Automated order processing",
        "Supplier relationship management",
        "Product listing and optimization",
        "24/7 customer support"
      ]
    },
    {
      id: 3,
      number: "02",
      title: "Amazon FBA Wholesale",
      icon: <Building2 className="w-8 h-8" />,
      shortDescription: "Are you looking for a hassle-free way to sell your products online and expand your business globally?",
      fullDescription: "Look no further than Amazon FBA services. With Amazon FBA, you can streamline your logistics, shipping, and customer service to Amazon. Our comprehensive wholesale program connects you with verified suppliers and helps you scale your business efficiently while Amazon handles storage, packaging, and shipping.",
      features: [
        "Access to verified wholesale suppliers",
        "Amazon FBA setup and management",
        "Inventory planning and forecasting",
        "Global marketplace expansion",
        "Automated customer service"
      ]
    },
    {
      id: 4,
      number: "03",
      title: "Walmart Dropshipping",
      icon: <Store className="w-8 h-8" />,
      shortDescription: "Are you interested in starting an e-commerce business but don't know where to begin?",
      fullDescription: "Look no further! I can provide you with a comprehensive Walmart Dropshipping service that will help you start your own profitable online store. Walmart's marketplace offers excellent opportunities for dropshippers with less competition and high conversion rates.",
      features: [
        "Walmart marketplace setup",
        "Product research and listing",
        "Order fulfillment automation",
        "Performance monitoring",
        "Compliance management"
      ]
    },
    {
      id: 5,
      number: "04",
      title: "Walmart WFS Services",
      icon: <Globe className="w-8 h-8" />,
      shortDescription: "Are you looking for a way to sell your products on Walmart.com, the largest online marketplace in the US?",
      fullDescription: "Do you want to leverage Walmart's world-class supply chain and fulfillment network to deliver your products to customers fast and efficiently? Our Walmart WFS (Walmart Fulfillment Services) offering provides comprehensive support to help you succeed on this major platform.",
      features: [
        "Walmart WFS account setup",
        "Inventory management",
        "Fast and reliable shipping",
        "Returns processing",
        "Performance analytics"
      ]
    },
    {
      id: 6,
      number: "06",
      title: "Shopify SFN Service",
      icon: <ShoppingCart className="w-8 h-8" />,
      shortDescription: "Are you looking for a professional and reliable Shopify expert to help you set up and optimize your Shopify store?",
      fullDescription: "With SFN (Shopify Fulfillment Network), if yes, then you are in the right place! I am an experienced Shopify partner with 5th expert with over 5 years of experience. We'll help you create a stunning, conversion-optimized store that drives sales and grows your business.",
      features: [
        "Custom Shopify store design",
        "Shopify SFN integration",
        "Payment gateway setup",
        "SEO optimization",
        "Ongoing maintenance and support"
      ]
    }
  ];

  const openModal = (service) => {
    setActiveModal(service);
  };

  const closeModal = () => {
    setActiveModal(null);
  };

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6 lg:px-8" style={{ backgroundColor: '#581888' }}>
      {/* Header Section */}
      <div className="max-w-7xl mx-auto text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-6" style={{ color: '#FFFFFF' }}>
          Our Services
        </h1>
        <p className="text-lg md:text-xl max-w-3xl mx-auto leading-relaxed" style={{ color: '#FFFFFF' }}>
          Experience comprehensive support with our wide range of services designed to boost your online business success.
        </p>
      </div>

      {/* Services Grid */}
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service, index) => (
            <div
              key={service.id}
              className={`relative bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden group cursor-pointer transform hover:-translate-y-2 ${
                index < 3 ? 'lg:mb-8' : ''
              }`}
              onClick={() => openModal(service)}
            >
              {/* Gradient Background */}
              <div className="absolute inset-0 bg-gradient-to-br bg-gray-200  opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
              
            {/* Service Number */}

             <div className="absolute top-6 left-6 w-12 h-12 rounded-full flex items-center justify-center bg-gray-100 text-gray-800 font-bold text-xl"
                 >
               {service.number}
             </div>

              {/* Content */}
              <div className="p-8 pt-20">
                <div className="flex items-center justify-center bg-gray-100 w-16 h-16 rounded-full mb-6 mx-auto"
                    >
                  <div className="text-gray-800">
                    {service.icon}
                  </div>
                </div>
                
                <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 text-center">
                  {service.title}
                </h3>
                
                <p className="text-gray-900 text-sm md:text-base leading-relaxed text-center">
                  {service.shortDescription}
                </p>

                {/* Learn More Button */}
                <div className="mt-6 text-center">
                  <button
                    className="inline-flex items-center px-6 py-3 text-sm font-semibold bg-gray-200 text-gray-800 rounded-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500">
                    Learn More
                    <svg className="ml-2 w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Modal */}
      {activeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between rounded-t-2xl">
              <div className="flex items-center space-x-4">
                <div className="flex items-center justify-center w-12 h-12 rounded-full"
                     style={{ backgroundColor: '#581888' }}>
                  <div className="text-white">
                    {activeModal.icon}
                  </div>
                </div>
                <h2 className="text-2xl md:text-3xl font-bold text-gray-900">
                  {activeModal.title}
                </h2>
              </div>
              <button
                onClick={closeModal}
                className="p-2 hover:bg-gray-100 rounded-full transition-colors duration-200"
              >
                <X className="w-6 h-6 text-gray-500" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-6 md:p-8">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Description */}
                <div className="lg:col-span-2">
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Service Overview
                  </h3>
                  <p className="text-gray-600 leading-relaxed mb-6">
                    {activeModal.fullDescription}
                  </p>
                </div>

                {/* Features */}
                <div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-4">
                    Key Features
                  </h3>
                  <ul className="space-y-3">
                    {activeModal.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-3">
                        <div className="flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center mt-0.5"
                             style={{ backgroundColor: '#581888' }}>
                          <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                        <span className="text-gray-700 text-sm">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA Section */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <button
                    className="px-8 py-3 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-purple-500"
                    style={{ backgroundColor: '#581888' }}
                  >
                    Get Started Today
                  </button>
                  <button
                    onClick={closeModal}
                    className="px-8 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
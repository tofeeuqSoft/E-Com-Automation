import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState({});

  const toggleItem = (index) => {
    setOpenItems(prev => ({
      ...prev,
      [index]: !prev[index]
    }));
  };

  const faqData = [
    {
      question: "Who is AX Seller IT?",
      answer: "AX Seller IT is your one-stop shop for eCommerce automation services, including Amazon Automation, FBA-related services, and Walmart Consultation. Our knowledgeable and experienced staff are always available to assist our clients with Amazon, Walmart, and eBay dropshipping services. We ensure that both new and existing stores comply with Amazon's Terms of Service (TOS), maintaining optimal performance and adherence to guidelines. As a leading eCommerce automation company, AX Seller IT prides itself on delivering top-tier services that drive success for your online business."
    },
    {
      question: "Is there a money-back guarantee?",
      answer: "Yes, we offer a comprehensive money-back guarantee for our services. If you're not satisfied with our performance within the first 30 days, we'll provide a full refund. Our guarantee covers all automation services, and we stand behind the quality of our work. Terms and conditions apply, and specific details can be discussed during our initial consultation."
    },
    {
      question: "How Many People Work for AX Seller IT?",
      answer: "AX Seller IT has a dedicated team of over 50 professionals, including eCommerce specialists, Amazon experts, virtual assistants, customer service representatives, and technical support staff. Our team is strategically distributed across different time zones to provide 24/7 support to our clients. Each team member is thoroughly trained in the latest eCommerce trends and Amazon policies."
    },
    {
      question: "Is FBA better than dropshipping?",
      answer: "Both FBA (Fulfillment by Amazon) and dropshipping have their advantages. FBA offers faster shipping, better customer service, and Prime eligibility, which can lead to higher conversion rates and customer satisfaction. However, it requires upfront inventory investment. Dropshipping requires less capital but offers less control over shipping times and customer experience. We help you choose the best model based on your budget, goals, and business strategy."
    },
    {
      question: "How Many Stores Do We Manage?",
      answer: "Currently, AX Seller IT manages over 500+ active eCommerce stores across various platforms including Amazon, Walmart, and eBay. Our portfolio includes businesses ranging from small startups to established enterprises with multiple revenue streams. Each store receives personalized attention and customized strategies based on their specific niche and market conditions."
    },
    {
      question: "How Long Has Your Oldest Client Been with You?",
      answer: "Our oldest client has been with us for over 4 years now. They started as a small Amazon FBA business and have grown into a multi-million dollar operation across multiple platforms. This long-term relationship demonstrates our commitment to sustained growth and ongoing support. Many of our clients have been with us for 2+ years, which speaks to our service quality and results."
    },
    {
      question: "What Can My Expected Returns Be Each Month?",
      answer: "Expected returns vary significantly based on factors such as initial investment, product category, market conditions, and business model. Typically, our clients see returns ranging from 15-40% monthly ROI. New stores usually break even within 3-6 months, with substantial profits starting from month 6-12. We provide detailed projections during our consultation based on your specific situation and investment level."
    },
    {
      question: "How Long Has AX Seller IT Been Around?",
      answer: "AX Seller IT has been operating in the eCommerce automation space for over 5 years. We started as a small team of Amazon specialists and have grown into a comprehensive eCommerce automation company. During this time, we've adapted to numerous Amazon policy changes, market shifts, and have continuously evolved our services to meet changing client needs."
    },
    {
      question: "Is there a limit to how big you can grow your Amazon store?",
      answer: "There's no inherent limit to how large your Amazon store can grow with proper management and strategy. We've helped clients scale from zero to 7-figure annual revenues. Growth is primarily limited by factors such as capital investment, market demand, inventory management, and your risk tolerance. Our scaling strategies are designed to grow sustainably while maintaining Amazon TOS compliance."
    },
    {
      question: "What support do you provide after store setup?",
      answer: "We provide comprehensive ongoing support including daily store monitoring, inventory management, customer service, policy compliance updates, performance optimization, monthly reporting, and strategic consultation. Our support team is available 24/7 for urgent matters, and each client has a dedicated account manager for personalized service."
    },
    {
      question: "Do you handle product research and sourcing?",
      answer: "Yes, we offer complete product research and sourcing services. Our team uses advanced tools and market analysis to identify profitable products with low competition. We also have established relationships with reliable suppliers worldwide, ensuring quality products at competitive prices. This includes sample testing, quality assurance, and negotiating favorable terms."
    },
    {
      question: "What makes AX Seller IT different from competitors?",
      answer: "Our key differentiators include personalized service with dedicated account managers, proven track record with 500+ managed stores, transparent reporting and communication, comprehensive compliance management, and continuous education on platform changes. We focus on building long-term partnerships rather than just providing services, ensuring sustainable growth for our clients."
    }
  ];

  return (
    <div className="min-h-screen bg-purple-900 py-8 sm:py-12 px-3 sm:px-4 md:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <h1 className="text-2xl sm:text-3xl md:text-6xl font-bold text-white mb-3 sm:mb-4 px-4">
            General Questions
          </h1>
          <div className="w-16 sm:w-24 h-1 bg-blue-500 mx-auto"></div>
        </div>

        {/* FAQ Container */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden mx-2 sm:mx-0">
          {faqData.map((item, index) => (
            <div key={index} className="border-b border-gray-200 last:border-b-0">
              {/* Question Button */}
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-4 sm:px-6 py-4 sm:py-5 text-left hover:bg-gray-50 transition-colors duration-200 focus:outline-none focus:bg-gray-50"
              >
                <div className="flex items-center justify-between">
                  <h3 className="text-sm sm:text-base md:text-lg font-medium text-gray-800 pr-3 sm:pr-4 leading-snug">
                    {item.question}
                  </h3>
                  <div className="flex-shrink-0 ml-2">
                    {openItems[index] ? (
                      <ChevronUp className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                    ) : (
                      <ChevronDown className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500" />
                    )}
                  </div>
                </div>
              </button>

              {/* Answer Dropdown */}
              <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${
                  openItems[index] 
                    ? 'max-h-screen opacity-100' 
                    : 'max-h-0 opacity-0'
                }`}
              >
                <div className="px-4 sm:px-6 pb-4 pt-2">
                  <div className="text-sm sm:text-base text-gray-600 leading-relaxed bg-gray-50 p-3 sm:p-4 rounded-lg">
                    {item.answer}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Contact Section */}
        <div className="mt-8 sm:mt-12 text-center bg-blue-50 rounded-lg p-6 sm:p-8 mx-2 sm:mx-0">
          <h2 className="text-xl sm:text-2xl font-bold text-gray-800 mb-3 sm:mb-4">
            Still Have Questions?
          </h2>
          <p className="text-sm sm:text-base text-gray-600 mb-4 sm:mb-6 max-w-2xl mx-auto px-2">
            Our team of eCommerce experts is here to help. Get in touch with us for personalized answers to your specific questions.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
            <button className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 px-4 sm:px-6 rounded-lg transition-colors duration-200 text-sm sm:text-base">
              Contact Our Team
            </button>
            <button className="border border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-semibold py-3 px-4 sm:px-6 rounded-lg transition-colors duration-200 text-sm sm:text-base">
              Schedule Consultation
            </button>
          </div>
        </div>

        {/* Stats Section */}
        <div className="mt-8 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 md:gap-8 px-2 sm:px-0">
          <div className="text-center bg-white p-4 sm:p-6 rounded-lg shadow-sm">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">500+</div>
            <div className="text-gray-600 text-xs sm:text-sm">Stores Managed</div>
          </div>
          <div className="text-center bg-white p-4 sm:p-6 rounded-lg shadow-sm">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">5+</div>
            <div className="text-gray-600 text-xs sm:text-sm">Years Experience</div>
          </div>
          <div className="text-center bg-white p-4 sm:p-6 rounded-lg shadow-sm">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">50+</div>
            <div className="text-gray-600 text-xs sm:text-sm">Team Members</div>
          </div>
          <div className="text-center bg-white p-4 sm:p-6 rounded-lg shadow-sm">
            <div className="text-2xl sm:text-3xl font-bold text-blue-600 mb-1 sm:mb-2">24/7</div>
            <div className="text-gray-600 text-xs sm:text-sm">Support Available</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
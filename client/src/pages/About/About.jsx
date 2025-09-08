import pearsion from "../../assets/images.jpeg";
import teamPhoto from "../../assets/team.jpg"
import member from "../../assets/member.jpeg"
import { CheckCircle, Users, Target, TrendingUp, Facebook, Twitter, Linkedin } from 'lucide-react';

const About = () => {
  const teamMembers = [
    {
      name: "MD Shakil Hossain",
      position: "Owner & Founder",
      image: member,
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    },
    {
      name: "Manik Talukder",
      position: "Senior Account Manager",
      image: member,
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    },
    {
      name: "Kawsar Hossain",
      position: "Account Manager",
      image: member,
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    },
    {
      name: "Alli Hossain Ayon",
      position: "Marketing Advisor",
      image: "/api/placeholder/300/300",
      social: {
        facebook: "#",
        twitter: "#",
        linkedin: "#"
      }
    }
  ];

  const features = [
    {
      icon: <Users className="w-6 h-6" />,
      title: "Experience and Expertise",
      description: "With over four years in the industry, we bring a wealth of knowledge and proven strategies to the table. Our track record with more than 84 clients speaks for itself."
    },
    {
      icon: <Target className="w-6 h-6" />,
      title: "Dedicated Team",
      description: "Our team of experts is passionate about e-commerce and committed to your success. We work tirelessly to ensure your store performs at its best."
    },
    {
      icon: <CheckCircle className="w-6 h-6" />,
      title: "Tailored Solutions",
      description: "We understand that each business is unique. That's why we offer personalized services that align with your specific goals and challenges."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Results-Driven",
      description: "Our focus is on delivering measurable results. We use data-driven approaches to optimize your store's performance and maximize your ROI."
    }
  ];

  return (
    <div className="bg-[#5A188B] text-white">
      {/* Hero Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="mb-6">
                <span className="text-cyan-300 text-lg font-semibold mb-4 block">About Us</span>
                <h1 className="text-4xl lg:text-5xl font-bold mb-6 leading-tight">
                  Control Your Business With Us!
                </h1>
              </div>
              
              <p className="text-gray-200 mb-6 text-lg leading-relaxed">
                We are here with 4 years of Amazon, Walmart, and Shopify store management experience.
              </p>
              
              <p className="text-gray-200 mb-6 leading-relaxed">
                Welcome to AxSellerIT, where we turn your e-commerce dreams into reality. With over 4 years of dedicated service, we have partnered with more than 84 clients, helping them navigate the complex world of online retail. Our expertise spans across Amazon FBA, Walmart Fulfillment Services (WFS), TikTok, and Shopify, ensuring a comprehensive approach to managing and growing your e-commerce business.
              </p>
              
              <p className="text-gray-200 leading-relaxed">
                AXSELLENT offers a comprehensive suite of services for individuals and businesses looking to establish or expand their online presence. Whether it's through Amazon FBA, Walmart Dropshipping, website development, or SEO services, you seem to cover a wide range of needs in the e-commerce and online business space.
              </p>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-yellow-400 to-cyan-400 rounded-3xl p-8 transform rotate-3 shadow-2xl">
                <div className="bg-white rounded-2xl p-6 transform -rotate-3">
                  <img 
                    src={pearsion}
                    alt="Business person working" 
                    className="w-full h-64 object-cover rounded-xl"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4 bg-[#4C1D95]">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="relative order-2 lg:order-1">
              <img 
                src={teamPhoto}
                alt="Team working together" 
                className="w-full h-80 object-cover rounded-2xl shadow-2xl"
              />
            </div>
            
            <div className="order-1 lg:order-2">
              <h2 className="text-3xl lg:text-4xl font-bold mb-8">
                Why Choose AxSellerIT?
              </h2>
              
              <div className="space-y-8">
                {features.map((feature, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="flex-shrink-0">
                      <div className="w-12 h-12 bg-cyan-500 rounded-full flex items-center justify-center text-white">
                        {feature.icon}
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                      <p className="text-gray-200 leading-relaxed">{feature.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">Our Team Members</h2>
            <p className="text-gray-200 text-lg">Meet the experts behind your success</p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6 mx-auto w-48 h-48">
                  <img 
                    src={member.image} 
                    alt={member.name}
                    className="w-full h-full object-cover rounded-2xl shadow-lg group-hover:shadow-2xl transition-all duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#5A188B]/50 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                
                <h3 className="text-xl font-bold mb-2">{member.name}</h3>
                <p className="text-gray-300 mb-4">{member.position}</p>
                
                <div className="flex justify-center space-x-3">
                  <a 
                    href={member.social.facebook} 
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors duration-300"
                  >
                    <Facebook className="w-5 h-5" />
                  </a>
                  <a 
                    href={member.social.twitter} 
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors duration-300"
                  >
                    <Twitter className="w-5 h-5" />
                  </a>
                  <a 
                    href={member.social.linkedin} 
                    className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-cyan-500 transition-colors duration-300"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#4C1D95] to-[#5A188B] relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-purple-900/50 to-indigo-900/50"></div>
        <div className="relative max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold mb-6 leading-tight">
                Your Business Potential with Our Proven Strategies
              </h2>
              <p className="text-gray-200 mb-8 text-lg leading-relaxed">
                Unlock your business potential with our proven strategies, designed to optimize operations and drive significant growth in the e-commerce market. Partner with us to achieve unparalleled success.
              </p>
              <button className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 px-8 py-4 rounded-full text-white font-semibold text-lg transition-all duration-300 transform hover:scale-105 shadow-lg hover:shadow-xl">
                GET A SCHEDULE
              </button>
            </div>
            
            <div className="relative">
              <div className="bg-gradient-to-br from-cyan-400/20 to-purple-600/20 rounded-3xl p-8 backdrop-blur-sm border border-white/10">
                <img 
                  src={teamPhoto}
                  alt="Business success illustration" 
                  className="w-full h-64 object-cover rounded-2xl opacity-90"
                />
              </div>
            </div>
          </div>
        </div>
        
        {/* Decorative Elements */}
        <div className="absolute top-10 right-10 w-20 h-20 bg-cyan-500/20 rounded-full blur-xl"></div>
        <div className="absolute bottom-10 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl"></div>
      </section>
    </div>
  );
};

export default About;
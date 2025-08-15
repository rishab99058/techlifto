import React from 'react';
import { Globe, MessageCircle, MapPin, Smartphone, Search, ShoppingCart } from 'lucide-react';

export default function Services() {
  const services = [
    {
      icon: Globe,
      title: "Basic Website",
      description: "1–5 pages (Home, About, Contact, Gallery, Services)",
      features: ["Responsive Design", "1 Year Hosting", "WhatsApp Intergation"]
    },
    {
      icon: MessageCircle,
      title: "Business Website + WhatsApp",
      description: "WhatsApp button, Google Map, Contact Form",
      features: ["WhatsApp Integration", "Google Maps", "Contact Forms"]
    },
    {
      icon: Smartphone,
      title: "Startup Package",
      description: "Everything + Custom Domain, Email ID, and 1 month support",
      features: ["Custom Domain", "Business Email", "1 Month Support"]
    },
    {
      icon: Search,
      title: "SEO Optimization",
      description: "Search engine friendly URLs and optimization",
      features: ["SEO Friendly", "Google Analytics", "Sitemap"]
    },
    {
      icon: ShoppingCart,
      title: "E-commerce Solutions",
      description: "Complete shopping website with payment gateway",
      features: ["Payment Gateway", "Product Management", "Order Tracking"]
    },
    {
      icon: MapPin,
      title: "Local Business Focus",
      description: "Specialized solutions for local businesses and shops",
      features: ["Local SEO", "Google Business", "Location Mapping"]
    }
  ];

  return (
    <section id="services" className="py-20 bg-gradient-to-br from-green-50 via-white to-lime-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-500">Services</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We offer comprehensive web development solutions tailored for local businesses, startups, and service providers.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <div 
              key={index}
              className="bg-white p-8 rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 hover:transform hover:-translate-y-2 border border-green-100"
            >
              <div className="bg-gradient-to-r from-green-600 to-lime-500 p-3 rounded-lg w-fit mb-6">
                <service.icon className="h-6 w-6 text-white" />
              </div>
              
              <h3 className="text-xl font-semibold text-gray-900 mb-4">{service.title}</h3>
              <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
              
              <div className="space-y-2">
                {service.features.map((feature, idx) => (
                  <div key={idx} className="flex items-center space-x-2">
                    <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                    <span className="text-sm text-gray-600">{feature}</span>
                  </div>
                ))}
              </div>
              
              <button className="w-full mt-6 bg-gradient-to-r from-green-600 to-lime-500 text-white py-3 rounded-lg hover:from-green-700 hover:to-lime-600 transition-all duration-200 shadow-lg hover:shadow-xl">
                Learn More
              </button>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mt-16 bg-white rounded-2xl p-8 shadow-lg border border-green-100">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Additional Services</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="text-center p-4">
              <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-4">
                <Globe className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Domain & Hosting</h4>
              <p className="text-sm text-gray-600">₹3,000+/year</p>
            </div>
            
            <div className="text-center p-4">
              <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-4">
                <Search className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">SEO Services</h4>
              <p className="text-sm text-gray-600">₹12,000+/month</p>
            </div>
            
            <div className="text-center p-4">
              <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-4">
                <MessageCircle className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Digital Marketing</h4>
              <p className="text-sm text-gray-600">₹5,000+/campaign</p>
            </div>
            
            <div className="text-center p-4">
              <div className="bg-green-100 p-3 rounded-full w-fit mx-auto mb-4">
                <Smartphone className="h-6 w-6 text-green-600" />
              </div>
              <h4 className="font-semibold text-gray-900 mb-2">Mobile Apps</h4>
              <p className="text-sm text-gray-600">₹50,000+</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
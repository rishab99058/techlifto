import React from 'react';
import { Heart, Target, Zap } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Vision Section */}
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-500">Vision</span>
          </h2>
          <div className="max-w-3xl mx-auto">
            <blockquote className="text-2xl text-gray-700 italic font-medium leading-relaxed">
              "To lift local businesses into the digital world — one website at a time."
            </blockquote>
          </div>
        </div>

        {/* What We Do */}
        <div className="mb-20">
          <h3 className="text-2xl font-bold text-center text-gray-900 mb-12">What TechLifto Does</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-green-50 to-lime-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-green-600 to-lime-500 p-3 rounded-lg w-fit mb-6">
                <Zap className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Fast & Professional</h4>
              <p className="text-gray-600 leading-relaxed">
                We design and build professional websites for clinics, shops, tuition centers, and freelancers with lightning-fast delivery.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-lime-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-green-600 to-lime-500 p-3 rounded-lg w-fit mb-6">
                <Target className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Feature-Rich</h4>
              <p className="text-gray-600 leading-relaxed">
                WhatsApp chat, Google Maps, photo galleries, custom domains, and SEO optimization - all included in our packages.
              </p>
            </div>
            
            <div className="bg-gradient-to-br from-green-50 to-lime-50 p-8 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300">
              <div className="bg-gradient-to-r from-green-600 to-lime-500 p-3 rounded-lg w-fit mb-6">
                <Heart className="h-6 w-6 text-white" />
              </div>
              <h4 className="text-xl font-semibold text-gray-900 mb-4">Affordable Pricing</h4>
              <p className="text-gray-600 leading-relaxed">
                Starting from just ₹2,999, we provide budget-friendly solutions without compromising on quality and features.
              </p>
            </div>
          </div>
        </div>

        {/* Founders Message */}
        <div className="bg-gradient-to-br from-gray-50 to-green-50 rounded-2xl p-8 md:p-12">
          <div className="max-w-4xl mx-auto">
            <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">Founder's Message</h3>
            
            <div className="space-y-6 text-gray-700 leading-relaxed">
              <p className="text-lg">
                <span className="font-semibold">Dear Visitors,</span>
              </p>
              
              <p>
                We are <span className="font-semibold text-green-700">Saharsh & Ehtesham</span>, the founders of <span className="font-semibold text-green-700">TechLifto</span> - a company born out of a simple idea:
              </p>
              
              <blockquote className="text-xl font-semibold text-center py-6 px-8 bg-white rounded-lg shadow-lg border-l-4 border-green-500">
                "Every business, no matter how small, deserves a great online presence."
              </blockquote>
              
              <p>
                In today's digital age, many local businesses are still missing out on the opportunities the internet provides. That's where TechLifto comes in. We help shop owners, tutors, freelancers, and service providers launch their very own websites — fast, professionally, and affordably.
              </p>
              
              <p>
                Whether you need a simple site to showcase your work or a complete business website with WhatsApp, Google Maps, and more — we're here to help you <span className="font-semibold text-green-700">go online with confidence.</span>
              </p>
              
              <p className="text-center pt-4">
                Thank you for trusting TechLifto. Let's lift your business to new heights 🚀
              </p>
              
              <div className="text-center pt-4">
                <p className="font-semibold text-green-700">— Ehtesham & Saharsh</p>
                <p className="text-sm italic text-gray-600">Founders, TechLifto</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
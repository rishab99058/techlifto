import React from 'react';
import { ArrowRight, Star, Users, Zap } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="bg-gradient-to-br from-green-50 via-white to-lime-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="flex items-center space-x-2 text-green-600">
              <Star className="h-5 w-5 fill-current" />
              <span className="text-sm font-semibold tracking-wide uppercase">Professional Web Development</span>
            </div>
            
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              Lift Your Business
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-600 to-lime-500"> Online</span>
            </h1>
            
            <p className="text-xl text-gray-600 leading-relaxed">
              TechLifto helps small businesses go online with custom websites that are fast, mobile-friendly, and budget-friendly. Starting from just ₹2,999.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-gradient-to-r from-green-600 to-lime-500 text-white px-8 py-4 rounded-lg hover:from-green-700 hover:to-lime-600 transition-all duration-200 shadow-lg hover:shadow-xl flex items-center justify-center group">
                Start Your Website
                <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform duration-200" />
              </button>
              {/* <button className="border-2 border-green-600 text-green-600 px-8 py-4 rounded-lg hover:bg-green-600 hover:text-white transition-all duration-200">
                View Portfolio
              </button> */}
            </div>
            
            <div className="flex items-center space-x-8 pt-4">
              <div className="flex items-center space-x-2">
                <Users className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-600">100+ Happy Clients</span>
              </div>
              <div className="flex items-center space-x-2">
                <Zap className="h-5 w-5 text-green-600" />
                <span className="text-sm text-gray-600">5-7 Days Delivery</span>
              </div>
            </div>
          </div>
          
          <div className="lg:pl-8">
            <div className="bg-white rounded-2xl shadow-2xl p-8 transform hover:scale-105 transition-transform duration-300">
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-lg font-semibold text-gray-800">Website Preview</h3>
                  <div className="flex space-x-1">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                  </div>
                </div>
                <div className="bg-gradient-to-br from-green-100 to-lime-100 rounded-lg p-6 space-y-3">
                  <div className="h-4 bg-green-300 rounded w-3/4"></div>
                  <div className="h-3 bg-green-200 rounded w-1/2"></div>
                  <div className="h-3 bg-green-200 rounded w-2/3"></div>
                  <div className="grid grid-cols-2 gap-2 pt-2">
                    <div className="h-12 bg-white rounded-lg shadow-sm"></div>
                    <div className="h-12 bg-white rounded-lg shadow-sm"></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
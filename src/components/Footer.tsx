
import {  Mail, Phone, MapPin, Facebook, Instagram, Linkedin } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-6">
            <div className="flex items-center space-x-2">
               <img src='https://res.cloudinary.com/ddyfpjq8w/image/upload/v1755279902/TechLifto_logo_oppga7.png' className='w-10 h-10'></img>
              <span className="text-2xl font-bold text-white">TechLifto</span>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Lifting local businesses into the digital world with professional, affordable websites. Your success online starts here.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-green-600 transition-colors duration-200">
                <Facebook className="h-5 w-5" />
              </a>
              {/* <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-green-600 transition-colors duration-200">
                <Twitter className="h-5 w-5" />
              </a> */}
              <a href="https://www.instagram.com/techlifto?igsh=MXJ0dno2dG5wbDVybg==" className="bg-gray-800 p-2 rounded-lg hover:bg-green-600 transition-colors duration-200">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="bg-gray-800 p-2 rounded-lg hover:bg-green-600 transition-colors duration-200">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Our Services</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200">Website Development</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200">E-commerce Solutions</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200">SEO Optimization</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200">Digital Marketing</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200">Mobile Apps</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200">Domain & Hosting</a></li>
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <ul className="space-y-3 text-gray-400">
              <li><a href="#home" className="hover:text-green-400 transition-colors duration-200">Home</a></li>
              <li><a href="#about" className="hover:text-green-400 transition-colors duration-200">About Us</a></li>
              <li><a href="#services" className="hover:text-green-400 transition-colors duration-200">Services</a></li>
              <li><a href="#pricing" className="hover:text-green-400 transition-colors duration-200">Pricing</a></li>
              <li><a href="#contact" className="hover:text-green-400 transition-colors duration-200">Contact</a></li>
              <li><a href="#" className="hover:text-green-400 transition-colors duration-200">Portfolio</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4 text-gray-400">
              <div className="flex items-start space-x-3">
                <Phone className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p>+91 91531 62465</p>
                  <p>+91 62075 77121</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Mail className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                <div>
                  <p>tech4lifto@gmail.com</p>
                  <p>brandliftoworld@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-green-400 mt-1 flex-shrink-0" />
                <p>India<br />Serving businesses nationwide</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 pt-8 mt-12">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2024 TechLifto. All rights reserved. | Designed by TechLifto Team
            </div>
            <div className="flex space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-green-400 transition-colors duration-200">Privacy Policy</a>
              <a href="#" className="hover:text-green-400 transition-colors duration-200">Terms of Service</a>
              <a href="#" className="hover:text-green-400 transition-colors duration-200">Refund Policy</a>
            </div>
          </div>
          
          <div className="text-center mt-6 p-4 bg-gradient-to-r from-green-900/50 to-lime-900/50 rounded-lg">
            <p className="text-green-300 font-medium">
              🚀 Ready to lift your business online? Starting from just ₹2,999!
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
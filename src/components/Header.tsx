import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          <div className="flex items-center space-x-2">
            {/* <div className="bg-gradient-to-r from-green-600 to-lime-500 p-1 rounded-lg"> */}
              <img src='https://res.cloudinary.com/ddyfpjq8w/image/upload/v1755279902/TechLifto_logo_oppga7.png' className='w-10 h-10'></img>
            {/* </div> */}
            <span className="text-2xl font-bold text-green-800">TechLifto</span>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <a href="#home" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Home</a>
            <a href="#about" className="text-gray-700 hover:text-green-600 transition-colors duration-200">About</a>
            <a href="#services" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Services</a>
            <a href="#pricing" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Pricing</a>
            <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Contact</a>
          </nav>

          <button className="hidden md:block bg-gradient-to-r from-green-600 to-lime-500 text-white px-6 py-2 rounded-lg hover:from-green-700 hover:to-lime-600 transition-all duration-200 shadow-lg hover:shadow-xl">
            Get Started
          </button>

          {/* Mobile menu button */}
          <button 
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden text-gray-700 hover:text-green-600"
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col space-y-4">
              <a href="#home" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Home</a>
              <a href="#about" className="text-gray-700 hover:text-green-600 transition-colors duration-200">About</a>
              <a href="#services" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Services</a>
              <a href="#pricing" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Pricing</a>
              <a href="#contact" className="text-gray-700 hover:text-green-600 transition-colors duration-200">Contact</a>
              <button className="bg-gradient-to-r from-green-600 to-lime-500 text-white px-6 py-2 rounded-lg hover:from-green-700 hover:to-lime-600 transition-all duration-200 shadow-lg w-full">
                Get Started
              </button>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
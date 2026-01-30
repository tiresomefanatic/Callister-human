import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronDown, Smile } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isServicesOpen, setIsServicesOpen] = useState(false);

  const services = [
    { name: 'Management Consulting', path: '/management-consulting' },
    { name: 'Data Analytics and AI', path: '/data-analytics-and-ai' },
    { name: 'Website Development', path: '/website-development' },
    { name: 'Digital Marketing', path: '/digital-marketing' },
    { name: 'Graphic Solutions', path: '/graphic-solutions' },
  ];

  return (
    <nav className="fixed top-0 left-0 w-full z-50 bg-human-bg/90 backdrop-blur-md transition-all duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-4">
        <div className="bg-white rounded-full shadow-lg shadow-[#3D405B]/5 px-6 sm:px-8 h-20 flex justify-between items-center border border-gray-100">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 group">
             <div className="w-10 h-10 bg-human-primary/20 rounded-full flex items-center justify-center text-human-primary group-hover:scale-110 transition-transform">
                <Smile className="w-6 h-6" />
             </div>
             <span className="font-heading font-extrabold text-2xl text-human-text tracking-tight">
               Callister
             </span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-2">
            <Link to="/" className="px-5 py-2 rounded-full text-human-text font-bold font-heading hover:bg-human-bg transition-colors">Home</Link>
            <Link to="/about" className="px-5 py-2 rounded-full text-human-text font-bold font-heading hover:bg-human-bg transition-colors">About</Link>
            
            <div className="relative group">
              <button 
                className="px-5 py-2 rounded-full text-human-text font-bold font-heading hover:bg-human-bg transition-colors inline-flex items-center"
              >
                Services <ChevronDown className="ml-1 h-5 w-5 text-human-primary" />
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 mt-2 w-64 bg-white rounded-3xl shadow-xl border border-gray-100 p-3 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 ease-out transform origin-top top-full">
                <div className="space-y-1">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-3 text-sm font-bold text-human-text hover:bg-human-bg hover:text-human-primary rounded-2xl transition-colors font-heading"
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <Link to="/contact-us" className="px-5 py-2 rounded-full text-human-text font-bold font-heading hover:bg-human-bg transition-colors">Contact</Link>
            
            <div className="pl-4">
               <Link to="/contact-us" className="btn-human text-base px-6 py-2">
                 Let's Talk
               </Link>
            </div>
          </div>

          {/* Mobile menu button */}
          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-full text-human-text hover:bg-human-bg focus:outline-none"
            >
              <span className="sr-only">Open main menu</span>
              {isOpen ? <X className="block h-7 w-7" /> : <Menu className="block h-7 w-7" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-28 left-4 right-4 bg-white rounded-[2rem] shadow-2xl border border-gray-100 p-6 animate-fade-in z-50">
          <div className="space-y-2">
            <Link 
              to="/" 
              className="block px-4 py-3 rounded-xl text-lg font-bold font-heading text-human-text hover:bg-human-bg"
              onClick={() => setIsOpen(false)}
            >
              Home
            </Link>
            <Link 
              to="/about" 
              className="block px-4 py-3 rounded-xl text-lg font-bold font-heading text-human-text hover:bg-human-bg"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <div>
              <button
                onClick={() => setIsServicesOpen(!isServicesOpen)}
                className="w-full text-left flex justify-between items-center px-4 py-3 rounded-xl text-lg font-bold font-heading text-human-text hover:bg-human-bg"
              >
                Services <ChevronDown className={`h-5 w-5 transform transition-transform ${isServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              {isServicesOpen && (
                <div className="pl-4 space-y-1 mt-2 mb-2">
                  {services.map((service) => (
                    <Link
                      key={service.path}
                      to={service.path}
                      className="block px-4 py-2 rounded-xl text-base font-semibold text-gray-500 hover:text-human-primary"
                      onClick={() => setIsOpen(false)}
                    >
                      {service.name}
                    </Link>
                  ))}
                </div>
              )}
            </div>
            <Link 
              to="/contact-us" 
              className="block px-4 py-3 rounded-xl text-lg font-bold font-heading text-human-text hover:bg-human-bg"
              onClick={() => setIsOpen(false)}
            >
              Contact
            </Link>
            <div className="pt-4">
              <Link 
                to="/contact-us" 
                className="block w-full text-center btn-human"
                onClick={() => setIsOpen(false)}
              >
                Let's Talk
              </Link>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
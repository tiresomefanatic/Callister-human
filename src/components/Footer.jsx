import React from 'react';
import { Link } from 'react-router-dom';
import { Linkedin, Smile } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white pt-24 pb-12 rounded-t-[4rem] shadow-[0_-10px_40px_rgba(0,0,0,0.02)] mt-12 border-t border-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6">
               <div className="w-10 h-10 bg-human-accent/30 rounded-full flex items-center justify-center text-[#8C701B]">
                  <Smile className="w-6 h-6" />
               </div>
               <h3 className="text-2xl font-heading font-extrabold text-human-text">Callister</h3>
            </div>
            <p className="text-gray-600 mb-8 leading-relaxed font-medium">
              Holistic Business Consulting. <br/>
              Nurturing growth since 2020.
            </p>
            <a 
              href="https://www.linkedin.com/company/69738068/admin/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="inline-block w-12 h-12 bg-human-bg rounded-full flex items-center justify-center text-human-text hover:bg-human-primary hover:text-white transition-all shadow-sm hover:shadow-lg hover:-translate-y-1"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
          
          <div>
            <h3 className="font-bold text-human-primary mb-6 text-lg">Company</h3>
            <ul className="space-y-3 font-medium text-gray-600">
              <li><Link to="/" className="hover:text-human-secondary transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-human-secondary transition-colors">About Us</Link></li>
              <li><Link to="/contact-us" className="hover:text-human-secondary transition-colors">Contact</Link></li>
              <li><Link to="/contact-us" className="hover:text-human-secondary transition-colors">Careers</Link></li>
            </ul>
          </div>
          
          <div>
            <h3 className="font-bold text-human-primary mb-6 text-lg">Services</h3>
            <ul className="space-y-3 font-medium text-gray-600">
              <li><Link to="/management-consulting" className="hover:text-human-secondary transition-colors">Management Consulting</Link></li>
              <li><Link to="/data-analytics-and-ai" className="hover:text-human-secondary transition-colors">Data Analytics & AI</Link></li>
              <li><Link to="/website-development" className="hover:text-human-secondary transition-colors">Website Development</Link></li>
              <li><Link to="/digital-marketing" className="hover:text-human-secondary transition-colors">Digital Marketing</Link></li>
              <li><Link to="/graphic-solutions" className="hover:text-human-secondary transition-colors">Graphic Solutions</Link></li>
            </ul>
          </div>

          <div>
             <h3 className="font-bold text-human-primary mb-6 text-lg">Say Hello</h3>
             <ul className="space-y-3 font-medium text-gray-600">
                <li>Australia</li>
                <li>+61 0408 423 066</li>
                <li><a href="mailto:info@callister.com.au" className="hover:text-human-secondary transition-colors text-human-text font-bold">info@callister.com.au</a></li>
             </ul>
             
             <div className="mt-8">
               <Link to="/contact-us" className="inline-block px-6 py-2 bg-human-bg text-human-text font-bold rounded-full hover:bg-human-primary hover:text-white transition-all shadow-sm">
                 Book a Chat
               </Link>
             </div>
          </div>
        </div>
        
        <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-sm text-gray-500 font-medium">
          <p>&copy; {new Date().getFullYear()} Callister Consulting & Contracting.</p>
          <div className="mt-4 md:mt-0 space-x-8">
            <a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer" className="hover:text-human-primary transition-colors">Privacy Policy</a>
            <a href="https://policies.google.com/terms" target="_blank" rel="noopener noreferrer" className="hover:text-human-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
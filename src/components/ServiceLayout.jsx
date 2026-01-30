import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle } from 'lucide-react';

const ServiceLayout = ({ 
  title, 
  description, 
  heroImage, 
  secondaryImage, 
  features,
  ctaText = "Start Your Journey"
}) => {
  return (
    <div className="pt-24 pb-20 overflow-hidden bg-human-bg">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 pb-20 text-center relative">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-white rounded-full blur-3xl opacity-60 -z-10"></div>
        
        <span className="inline-block py-2 px-4 rounded-full bg-human-accent/30 text-[#8C701B] font-bold text-sm tracking-wide mb-6">
           Services
        </span>
        
        <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold text-human-text mb-8">
          {title}
        </h1>
        
        <div className="max-w-3xl mx-auto text-xl text-gray-600 leading-relaxed mb-10">
          {description}
        </div>
        
        <div className="flex justify-center gap-4">
           <Link
            to="/contact-us"
            className="btn-human"
          >
            {ctaText}
          </Link>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        
        {secondaryImage && (
          <div className="mb-24 relative">
             <div className="absolute inset-0 bg-human-secondary rounded-[3rem] transform rotate-2 translate-y-4 -z-10 opacity-20"></div>
             <img
              className="rounded-[3rem] shadow-xl w-full object-cover h-[400px] md:h-[600px] border-8 border-white"
              src={secondaryImage}
              alt="Service illustration"
            />
          </div>
        )}

        {/* Features Grid */}
        {features && features.length > 0 && (
          <div>
             <div className="text-center mb-16">
                <h3 className="text-3xl font-bold text-human-text mb-4">How we help you grow</h3>
                <div className="w-24 h-2 bg-human-primary rounded-full mx-auto opacity-50"></div>
             </div>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
               {features.map((feature, index) => (
                 <div key={index} className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
                    <div className="flex items-center gap-4 mb-4">
                       {feature.icon ? (
                         <div className="text-human-primary w-12 h-12 bg-human-primary/10 rounded-full flex items-center justify-center">
                            {feature.icon}
                         </div>
                       ) : (
                         <CheckCircle className="text-human-primary w-8 h-8" />
                       )}
                       <h4 className="text-xl font-bold text-human-text leading-tight">{feature.title}</h4>
                    </div>
                    <p className="text-gray-600 leading-relaxed pl-2 border-l-2 border-gray-100">
                      {feature.description}
                    </p>
                 </div>
               ))}
             </div>
          </div>
        )}
        
         <div className="mt-32 bg-human-primary rounded-[3rem] p-12 sm:p-20 text-center relative overflow-hidden text-white shadow-2xl shadow-human-primary/30">
            <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full blur-2xl transform translate-x-1/3 -translate-y-1/3"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-human-secondary opacity-20 rounded-full blur-2xl transform -translate-x-1/3 translate-y-1/3"></div>
            
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-5xl font-extrabold mb-6">Ready to nurture your business?</h2>
              <p className="text-white/90 max-w-2xl mx-auto mb-10 text-xl font-medium">
                Let's discuss how our holistic approach can bring balance and growth to your organization.
              </p>
              <Link
                to="/contact-us"
                className="inline-block bg-white text-human-primary px-10 py-4 rounded-full font-bold text-lg shadow-lg hover:bg-gray-50 hover:scale-105 transition-all"
              >
                Let's Connect
              </Link>
            </div>
         </div>
      </div>
    </div>
  );
};

export default ServiceLayout;
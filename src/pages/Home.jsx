import React from 'react';
import { Link } from 'react-router-dom';
import { Briefcase, Users, Rocket, RefreshCw, Heart, Coffee } from 'lucide-react';

const Home = () => {
  return (
    <div className="pt-24 pb-20 overflow-hidden">
      
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24 relative">
        {/* Decorative Blobs */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-human-accent/30 blob-shape blur-3xl -z-10"></div>
        <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-human-primary/20 blob-shape-2 blur-3xl -z-10"></div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="relative z-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm border border-human-primary/20 mb-6">
               <Heart className="w-4 h-4 text-human-secondary" fill="currentColor" />
               <span className="text-sm font-bold text-human-text">Business with Heart</span>
            </div>
            
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-human-text mb-6 leading-tight">
              Grow your business <br/>
              <span className="text-human-primary relative inline-block">
                holistically.
                <svg className="absolute w-full h-3 -bottom-1 left-0 text-human-accent -z-10" viewBox="0 0 100 10" preserveAspectRatio="none">
                   <path d="M0 5 Q 50 10 100 5" stroke="currentColor" strokeWidth="8" fill="none" />
                </svg>
              </span>
            </h1>
            
            <p className="text-xl text-gray-600 mb-8 leading-relaxed max-w-lg">
              We help you manage the complex ecosystem of your organization with empathy, strategy, and care.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4">
              <Link to="/contact-us" className="btn-human text-center">
                Start Growing
              </Link>
              <Link to="/about" className="btn-human-outline text-center border-2">
                Our Story
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4 text-sm font-bold text-gray-500">
               <div className="flex -space-x-2">
                  <div className="w-10 h-10 rounded-full bg-gray-200 border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-gray-300 border-2 border-white"></div>
                  <div className="w-10 h-10 rounded-full bg-gray-400 border-2 border-white"></div>
               </div>
               <p>Trusted by 50+ founders</p>
            </div>
          </div>
          
          <div className="relative">
             <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-2xl shadow-human-primary/20 transform rotate-2 hover:rotate-0 transition-transform duration-500">
                <img 
                  src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=2070" 
                  alt="Team collaboration" 
                  className="w-full h-full object-cover"
                />
             </div>
             <div className="absolute inset-0 bg-human-secondary rounded-[3rem] transform -rotate-2 scale-105 opacity-20 -z-10"></div>
          </div>
        </div>
      </div>

      {/* Why Choose Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center mb-16 max-w-2xl mx-auto">
          <h2 className="text-4xl font-extrabold text-human-text mb-6">Why partner with Callister?</h2>
          <p className="text-lg text-gray-600">We don't just fix problems; we nurture your business ecosystem to thrive on its own.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Card 1 */}
          <div className="card-human group">
            <div className="w-16 h-16 bg-human-primary/20 rounded-2xl flex items-center justify-center text-human-primary mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform">
              <Briefcase className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-human-text mb-3">Your Virtual COO</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Dreaming of more time to focus on your craft? We handle the operational heavy lifting so you can get back to what you love.
            </p>
            <Link to="/management-consulting" className="text-human-secondary font-bold hover:underline">Read more</Link>
          </div>

          {/* Card 2 */}
          <div className="card-human group">
            <div className="w-16 h-16 bg-human-secondary/20 rounded-2xl flex items-center justify-center text-human-secondary mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform">
              <Users className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-human-text mb-3">Strengthen Your Board</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              A healthy board needs diverse perspectives. Our holistic directors ensure every voice is heard and every issue is seen fully.
            </p>
            <Link to="/management-consulting" className="text-human-secondary font-bold hover:underline">Read more</Link>
          </div>

          {/* Card 3 */}
          <div className="card-human group">
            <div className="w-16 h-16 bg-human-accent/40 rounded-2xl flex items-center justify-center text-[#9A7D0A] mb-6 group-hover:scale-110 group-hover:rotate-6 transition-transform">
              <Rocket className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-human-text mb-3">Business Growth Pilot</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Growth is a journey, not a switch. We guide you through the metamorphic phases with care, understanding the "why" of change.
            </p>
            <Link to="/management-consulting" className="text-human-secondary font-bold hover:underline">Read more</Link>
          </div>

          {/* Card 4 */}
          <div className="card-human group">
            <div className="w-16 h-16 bg-gray-200 rounded-2xl flex items-center justify-center text-gray-600 mb-6 group-hover:scale-110 group-hover:-rotate-6 transition-transform">
              <RefreshCw className="w-8 h-8" />
            </div>
            <h3 className="text-2xl font-bold text-human-text mb-3">Transformation Pilot</h3>
            <p className="text-gray-600 leading-relaxed mb-6">
              Change can be scary. We reduce the risk by looking at your business as a whole system, ensuring a healthy transition.
            </p>
            <Link to="/management-consulting" className="text-human-secondary font-bold hover:underline">Read more</Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
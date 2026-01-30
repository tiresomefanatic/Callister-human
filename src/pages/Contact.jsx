import React from 'react';
import { Phone, Mail, MapPin, Coffee } from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-24 pb-20 overflow-hidden bg-human-bg">
      <div className="max-w-4xl mx-auto px-4 text-center pt-16 pb-20">
         <span className="inline-block p-3 bg-white rounded-full shadow-sm mb-6">
            <Coffee className="w-8 h-8 text-human-secondary" />
         </span>
         <h1 className="text-5xl sm:text-7xl font-extrabold text-human-text mb-6">Let's Chat.</h1>
         <p className="text-xl text-gray-600 font-medium">
            We'd love to hear your story. Grab a virtual coffee with us.
         </p>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-start">
          
          <div>
            <div className="bg-human-primary/10 rounded-[3rem] p-10 sm:p-16 relative overflow-hidden">
               <div className="absolute top-0 right-0 -mr-10 -mt-10 w-40 h-40 bg-human-primary/20 rounded-full blur-2xl"></div>
               <div className="absolute bottom-0 left-0 -ml-10 -mb-10 w-40 h-40 bg-human-accent/30 rounded-full blur-2xl"></div>
               
               <h2 className="text-3xl font-bold text-human-text mb-10 relative z-10">Reach Out</h2>
               
               <div className="space-y-8 relative z-10">
                  <div className="flex items-center gap-6 group cursor-pointer">
                     <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-human-primary shadow-sm group-hover:scale-110 transition-transform">
                        <Phone className="w-6 h-6" />
                     </div>
                     <div>
                        <p className="font-bold text-human-text text-lg">Phone</p>
                        <p className="text-gray-600 font-medium">+61 0408 423 066</p>
                     </div>
                  </div>
                  
                  <div className="flex items-center gap-6 group cursor-pointer">
                     <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-human-secondary shadow-sm group-hover:scale-110 transition-transform">
                        <Mail className="w-6 h-6" />
                     </div>
                     <div>
                        <p className="font-bold text-human-text text-lg">Email</p>
                        <p className="text-gray-600 font-medium">info@callister.com.au</p>
                     </div>
                  </div>
                  
                  <div className="flex items-center gap-6 group cursor-pointer">
                     <div className="w-14 h-14 bg-white rounded-2xl flex items-center justify-center text-human-accent shadow-sm group-hover:scale-110 transition-transform">
                        <MapPin className="w-6 h-6" />
                     </div>
                     <div>
                        <p className="font-bold text-human-text text-lg">Location</p>
                        <p className="text-gray-600 font-medium">Australia</p>
                     </div>
                  </div>
               </div>
            </div>
            
            <div className="mt-12 pl-8 border-l-4 border-human-accent/30">
               <p className="text-gray-500 italic text-lg">
                  "The best way to predict the future is to create it." <br/>
                  <span className="font-bold text-human-text not-italic text-sm mt-2 block">– Peter Drucker</span>
               </p>
            </div>
          </div>

          <div className="bg-white rounded-[3rem] p-10 sm:p-12 shadow-xl shadow-human-text/5 border border-gray-100">
            <h2 className="text-3xl font-bold text-human-text mb-8">Send a Message</h2>
            <form className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-bold text-human-text mb-2 ml-4">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  id="name"
                  className="block w-full bg-human-bg border-none rounded-2xl p-4 text-human-text font-medium focus:ring-2 focus:ring-human-primary transition-all placeholder-gray-400"
                  placeholder="What should we call you?"
                />
              </div>
              <div>
                <label htmlFor="email" className="block text-sm font-bold text-human-text mb-2 ml-4">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  id="email"
                  required
                  className="block w-full bg-human-bg border-none rounded-2xl p-4 text-human-text font-medium focus:ring-2 focus:ring-human-primary transition-all placeholder-gray-400"
                  placeholder="Where can we reach you?"
                />
              </div>
              <div>
                <label htmlFor="phone" className="block text-sm font-bold text-human-text mb-2 ml-4">
                  Phone
                </label>
                <input
                  type="tel"
                  name="phone"
                  id="phone"
                  className="block w-full bg-human-bg border-none rounded-2xl p-4 text-human-text font-medium focus:ring-2 focus:ring-human-primary transition-all placeholder-gray-400"
                  placeholder="Your number (optional)"
                />
              </div>
              <div>
                <label htmlFor="message" className="block text-sm font-bold text-human-text mb-2 ml-4">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  className="block w-full bg-human-bg border-none rounded-2xl p-4 text-human-text font-medium focus:ring-2 focus:ring-human-primary transition-all placeholder-gray-400 resize-none"
                  placeholder="Tell us about your business..."
                />
              </div>
              <div className="pt-4">
                <button
                  type="submit"
                  className="w-full btn-human shadow-xl shadow-human-primary/30"
                >
                  Send with Love
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
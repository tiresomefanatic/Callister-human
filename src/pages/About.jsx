import React from 'react';
import { Quote } from 'lucide-react';

const About = () => {
  const team = [
    {
      name: 'Sahana Ramesh',
      role: 'Co-Founder',
      bio: "Sahana has a strong passion for serving the community. She brings warmth and global experience to marketing strategy and social engagement.",
      image: 'https://img1.wsimg.com/isteam/ip/f75394fd-ede2-4d24-98e7-7341330b3707/Sahana%20Ramesh%20Photo.jpg/:/cr=t:0%25,l:16.63%25,w:66.75%25,h:100%25/rs=w:600,h:600,cg:true'
    },
    {
      name: 'Brendon Callister',
      role: 'Co-Founder',
      bio: "An empathetic business leader with decades of experience. Brendon guides organisations through innovation and stability with a steady hand.",
      image: 'https://ui-avatars.com/api/?name=Brendon+Callister&background=81B29A&color=fff&size=256'
    },
    {
      name: 'Alistair Toscano',
      role: 'Partner',
      bio: "A transformational professional who helps build solutions. Alistair guides teams through change with a focus on sustainable growth.",
      image: 'https://ui-avatars.com/api/?name=Alistair+Toscano&background=E07A5F&color=fff&size=256'
    }
  ];

  return (
    <div className="pt-24 pb-20 overflow-hidden bg-human-bg">
      {/* Header */}
      <div className="max-w-4xl mx-auto px-4 text-center pt-16 pb-24 relative">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-full bg-white rounded-[100%] blur-3xl opacity-50 -z-10"></div>
         
         <p className="text-human-primary font-bold tracking-wide uppercase mb-4">Our Story</p>
         <h1 className="text-5xl sm:text-7xl font-extrabold text-human-text mb-8 leading-tight">
            People first. <br/> <span className="text-human-secondary">Business second.</span>
         </h1>
         <p className="text-xl text-gray-600 leading-relaxed">
            Callister Consulting was founded by Brendon Callister and Sahana Ramesh in 2020. We believe that businesses are ecosystems of people, and true growth comes from understanding that human connection.
         </p>
      </div>

      {/* Leadership Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="text-center mb-20">
          <h2 className="text-3xl font-bold text-human-text">Meet the Humans behind Callister</h2>
          <div className="w-16 h-2 bg-human-accent rounded-full mx-auto mt-4"></div>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-16">
          {team.map((person) => (
            <div key={person.name} className="flex flex-col items-center group">
              <div className="mb-8 relative w-56 h-56">
                 <div className="absolute inset-0 bg-human-primary rounded-full transform rotate-6 translate-y-2 opacity-20 group-hover:rotate-12 transition-transform duration-500"></div>
                 <div className="absolute inset-0 bg-human-secondary rounded-full transform -rotate-3 translate-x-2 opacity-20 group-hover:-rotate-6 transition-transform duration-500"></div>
                 <img 
                  className="relative w-full h-full object-cover rounded-full border-4 border-white shadow-xl transform group-hover:scale-105 transition-transform duration-500" 
                  src={person.image} 
                  alt={person.name} 
                />
              </div>
              
              <div className="text-center bg-white p-8 rounded-[2rem] shadow-sm w-full relative border border-gray-100">
                 <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 bg-human-accent rounded-full flex items-center justify-center text-white shadow-lg">
                    <Quote className="w-6 h-6 fill-current" />
                 </div>
                 
                 <h3 className="text-2xl font-bold text-human-text mb-1 mt-4">{person.name}</h3>
                 <p className="text-human-primary font-bold text-sm uppercase tracking-wide mb-6">{person.role}</p>
                 <p className="text-gray-600 leading-relaxed italic">
                   "{person.bio}"
                 </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default About;
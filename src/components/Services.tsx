import { useState } from 'react';
import { motion } from 'framer-motion';
import { Camera, Heart, Film, Plane, Users, ArrowRight } from 'lucide-react';

// Reusing existing photos to ensure they load properly
import w1 from "../pics/w1.webp"; // Wedding
import w4 from "../pics/w4.webp"; // Pre-Wedding
import a3 from "../pics/a3.webp"; // Cinematic
import a6 from "../pics/a6.webp"; // Drone
import c2 from "../pics/c2.jpg";  // Event

const services = [
  {
    id: 1,
    title: "Wedding Photography",
    shortDesc: "Capturing the magic of your special day.",
    icon: <Camera className="w-6 h-6" />,
    image: w1,
  },
  {
    id: 2,
    title: "Pre-Wedding Shoots",
    shortDesc: "Beautiful portraits to celebrate your engagement.",
    icon: <Heart className="w-6 h-6" />,
    image: w4,
  },
  {
    id: 3,
    title: "Cinematic Videography",
    shortDesc: "Telling your love story through breathtaking film.",
    icon: <Film className="w-6 h-6" />,
    image: a3,
  },
  
  {
    id: 4,
    title: "Event Coverage",
    shortDesc: "Documenting your most important celebrations.",
    icon: <Users className="w-6 h-6" />,
    image: c2,
  }
];

export default function Services() {
  const [hoveredIndex, setHoveredIndex] = useState<number>(0);

  return (
    <section id="services" className="py-24 px-6 bg-slate-50 dark:bg-slate-900 overflow-hidden transition-colors duration-1000">
      <div className="container mx-auto max-w-7xl">
        
        {/* Header */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-luxury-brown dark:text-neon-purple dark:drop-shadow-[0_0_35px_rgba(176,38,255,1)] mb-4 transition-all duration-700">Our Services</h2>
          <div className="flex justify-center items-center gap-4 mb-6">
             <div className="h-[1px] w-12 bg-luxury-brown/40 dark:bg-neon-purple/40" />
             <p className="text-slate-500 dark:text-slate-400 font-light tracking-[0.2em] uppercase text-sm">Crafting Timeless Memories</p>
             <div className="h-[1px] w-12 bg-luxury-brown/40 dark:bg-neon-purple/40" />
          </div>
        </motion.div>

        {/* Expanding Cards Layout (Desktop flex-row, Mobile flex-col) */}
        <motion.div 
          initial={{ opacity: 0,  scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
          className="flex flex-col lg:flex-row w-full h-[800px] lg:h-[500px] gap-2 lg:gap-4"
        >
          {services.map((service, index) => {
            const isActive = hoveredIndex === index;
            return (
              <div
                key={service.id}
                onMouseEnter={() => setHoveredIndex(index)}
                onClick={() => setHoveredIndex(index)} // For mobile tap
                className={`relative rounded-3xl overflow-hidden cursor-pointer transition-all duration-[800ms] ease-[cubic-bezier(0.25,1,0.5,1)] group ${
                  isActive 
                    ? 'flex-[3] lg:flex-[4] shadow-[0_20px_40px_-15px_rgba(0,0,0,0.5)]' 
                    : 'flex-[1] shadow-md'
                }`}
              >
                {/* Background Image */}
                <img 
                  src={service.image} 
                  alt={service.title} 
                  className={`absolute inset-0 w-full h-full object-cover transition-transform duration-[2000ms] ${isActive ? 'scale-105' : 'scale-100'} filter brightness-75`}
                />
                
                {/* Gradient Overlay for Text Readability */}
                <div className={`absolute inset-0 bg-gradient-to-t transition-opacity duration-700 ${isActive ? 'from-black/80 via-black/20 to-transparent' : 'from-black/60 to-black/20'} dark:mix-blend-overlay`} />
                <div className="absolute inset-0 bg-black/20 dark:bg-slate-900/30" />

                {/* Content Overlay */}
                <div className="absolute inset-0 p-6 sm:p-8 flex flex-col justify-end">
                   
                   {/* Top Icon Block (Visible mainly when collapsed or active) */}
                   <div className={`w-12 h-12 rounded-full border border-white/20 bg-black/30 backdrop-blur-md flex items-center justify-center text-white mb-auto transition-all duration-700 ${isActive ? 'opacity-100 shadow-[0_0_15px_rgba(176,38,255,0.4)] border-neon-purple/50' : 'opacity-70 delay-100'}`}>
                     {service.icon}
                   </div>

                   {/* Active Text Block */}
                   <div className={`transition-all duration-700 ease-out transform ${isActive ? 'translate-y-0 opacity-100 delay-200' : 'translate-y-8 opacity-0'} overflow-hidden`}>
                     <h3 className="text-2xl sm:text-3xl font-serif text-white tracking-wide mb-2 drop-shadow-md">
                       {service.title}
                     </h3>
                     
                     <div className={`transition-all duration-700 delay-300 ${isActive ? 'max-h-20 opacity-100' : 'max-h-0 opacity-0'}`}>
                        <p className="text-slate-200 font-light tracking-wide text-sm sm:text-base line-clamp-2 drop-shadow-sm mb-4">
                          {service.shortDesc}
                        </p>
                        
                        <button 
                          onClick={(e) => {
                            e.stopPropagation();
                            document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                          }}
                          className="flex items-center gap-2 text-xs uppercase tracking-widest font-semibold text-white group/btn w-fit z-20 relative cursor-pointer"
                        >
                          <span className="border-b border-white/30 pb-0.5 group-hover/btn:border-neon-purple transition-colors duration-300">Book Now</span>
                          <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-2 group-hover/btn:text-neon-purple transition-all duration-300" />
                        </button>
                     </div>
                   </div>

                   {/* Collapsed Text Variant (Vertical or hidden) - specifically for Desktop */}
                   <div className={`absolute bottom-8 left-0 right-0 flex justify-center lg:-rotate-90 origin-center transition-all duration-500 whitespace-nowrap hidden lg:flex pointer-events-none ${isActive ? 'opacity-0 scale-90' : 'opacity-100 scale-100 delay-300'}`}>
                      <h3 className="text-xl font-serif text-white tracking-widest uppercase drop-shadow-lg">{service.title}</h3>
                   </div>
                </div>

              </div>
            );
          })}
        </motion.div>

      </div>
    </section>
  );
}

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah & James",
    role: "Wedding Clients",
    text: "Moonlight Photography captured our wedding perfectly. The cinematic style and attention to detail left us speechless. Every time we look at the photos, we relive the magic.",
    rating: 5,
  },
  {
    name: "Michael Chen",
    role: "Portrait Session",
    text: "An absolute professional. Made me feel so comfortable in front of the camera, and the final portrait results exceeded all my expectations.",
    rating: 5,
  },
  {
    name: "Elena & David",
    role: "Pre-Wedding Shoot",
    text: "The vision and creativity they brought to our pre-wedding shoot was incredible. The photos look like they belong in a luxury magazine.",
    rating: 5,
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-6 bg-luxury-cream dark:bg-slate-950 overflow-hidden transition-colors duration-1000">
      <div className="container mx-auto max-w-6xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-luxury-brown dark:text-neon-purple dark:drop-shadow-[0_0_35px_rgba(176,38,255,1)] mb-4 transition-all duration-700">Client Stories</h2>
          <p className="text-slate-600 dark:text-slate-400 font-light tracking-widest uppercase text-sm mt-4">Love from our clients</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((testi, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.8, ease: "easeOut", delay: i * 0.3 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-slate-900 p-8 rounded-tr-3xl rounded-bl-3xl shadow-lg border border-slate-100 dark:border-slate-800 relative z-10 transition-colors duration-1000 hover:shadow-2xl flex flex-col"
            >
               <Quote className="absolute top-6 right-8 w-10 h-10 text-luxury-brown/10 dark:text-neon-purple/10" />
               <div className="flex gap-1 mb-6">
                 {[...Array(testi.rating)].map((_, i) => (
                   <Star key={i} className="w-4 h-4 fill-luxury-brown text-luxury-brown dark:fill-neon-purple dark:text-neon-purple" />
                 ))}
               </div>
               <p className="text-slate-700 dark:text-slate-300 font-light leading-relaxed mb-8 italic flex-1">
                 "{testi.text}"
               </p>
               <div className="border-t border-slate-100 dark:border-slate-800 pt-6 mt-auto">
                 <h4 className="text-lg font-medium text-slate-900 dark:text-white">{testi.name}</h4>
                 <p className="text-sm text-slate-500 dark:text-slate-400 tracking-wide">{testi.role}</p>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

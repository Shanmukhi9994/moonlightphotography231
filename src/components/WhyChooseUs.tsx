import { motion } from 'framer-motion';
import { Wand2, Clock, Users, Aperture } from 'lucide-react';

const reasons = [
  {
    icon: <Wand2 className="w-8 h-8" />,
    title: "High-Quality Editing",
    desc: "Meticulous color grading and retouching for a flawless cinematic finish."
  },
  {
    icon: <Clock className="w-8 h-8" />,
    title: "Fast Delivery",
    desc: "Quick turnaround times without compromising on our premium quality standards."
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: "Experienced Team",
    desc: "Over 4+ years of expertise in capturing weddings, portraits, and exclusive events."
  },
  {
    icon: <Aperture className="w-8 h-8" />,
    title: "Latest Equipment",
    desc: "Utilizing top-tier cameras, drones, and elite lighting modules for breathtaking captures."
  }
];

export default function WhyChooseUs() {
  return (
    <section id="why-choose-us" className="py-24 px-6 bg-slate-50 dark:bg-slate-900 overflow-hidden transition-colors duration-1000">
      <div className="container mx-auto max-w-7xl">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.8, ease: "easeOut" }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-luxury-brown dark:text-neon-purple dark:drop-shadow-[0_0_35px_rgba(176,38,255,1)] mb-4 transition-all duration-700">Why Choose Us</h2>
          <div className="flex justify-center items-center gap-4 mb-6">
             <div className="h-[1px] w-12 bg-luxury-brown/40 dark:bg-neon-purple/40" />
             <p className="text-slate-500 dark:text-slate-400 font-light tracking-[0.2em] uppercase text-sm">Our Promise</p>
             <div className="h-[1px] w-12 bg-luxury-brown/40 dark:bg-neon-purple/40" />
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1.5, ease: "easeOut", delay: i * 0.2 }}
              whileHover={{ y: -10 }}
              className="bg-white dark:bg-slate-950 p-8 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-800 transition-all duration-500 hover:shadow-[0_15px_30px_-10px_rgba(176,38,255,0.2)] group text-center flex flex-col items-center"
            >
               <div className="w-16 h-16 mb-6 rounded-full bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-neon-purple/30 flex items-center justify-center text-luxury-brown dark:text-neon-purple group-hover:scale-110 transition-transform duration-500 shadow-sm dark:shadow-[0_0_15px_rgba(176,38,255,0.3)]">
                 {reason.icon}
               </div>
               <h3 className="text-xl font-serif text-slate-900 dark:text-white mb-4 tracking-wide group-hover:text-neon-purple dark:group-hover:text-neon-purple transition-colors duration-300">
                 {reason.title}
               </h3>
               <p className="text-slate-600 dark:text-slate-400 font-light tracking-wide leading-relaxed text-sm lg:text-base">
                 {reason.desc}
               </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

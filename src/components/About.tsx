import { Award, Heart, Camera, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';
import img1 from '../pics/w1.webp';
import img2 from '../pics/p1.webp';
export default function About() {
  return (
    <section id="about" className="py-20 px-6 bg-white dark:bg-slate-950 overflow-hidden">
      <div className="container mx-auto max-w-6xl">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeOut" }}
          >
            <div className="grid grid-cols-2 gap-4 sm:gap-6">
              <div className="flex flex-col gap-4 sm:gap-6 mt-12">
                 {/* Arch Shape */}
                 <div className="w-full aspect-[9/16] rounded-t-full rounded-b-3xl overflow-hidden shadow-xl group">
                   <img src={img1} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" alt="Gallery item 1" />
                 </div>
              </div>
              
              <div className="flex flex-col gap-4 sm:gap-6 mb-12">
                 {/* Pill Shape */}
                 <div className="w-full aspect-[9/16] rounded-full overflow-hidden shadow-xl group">
                   <img src={img2} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-[2000ms]" alt="Gallery item 2" />
                 </div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.8, ease: "easeOut", delay: 0.3 }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-wide text-slate-800 dark:text-white dark:drop-shadow-[0_0_35px_rgba(176,38,255,1)] mb-6 transition-all duration-700">About Me</h2>
            <p className="text-slate-600 dark:text-slate-400 font-light tracking-wide leading-relaxed mb-6">
             With 4+ years of experience, I capture real moments with creativity and purpose. My goal is to create timeless visuals that tell genuine stories.
            </p>
            <p className="text-slate-600 dark:text-slate-400 font-light tracking-wide leading-relaxed mb-8">
             From weddings to portraits, every shoot is guided by detail, emotion, and connection—ensuring each image feels personal and meaningful.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mt-8">
              <motion.div 
                whileHover={{ y: -5 }}
                transition={{ duration: 0.5 }}
                className="text-center p-6 bg-slate-50 dark:bg-slate-900 rounded-sm shadow-sm transition-colors duration-700"
              >
                <Award className="w-8 h-8 text-slate-700 dark:text-neon-purple mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-2xl font-light text-slate-800 dark:text-white mb-1">500+</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-light tracking-wide">Projects</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                transition={{ duration: 0.5 }}
                className="text-center p-6 bg-slate-50 dark:bg-slate-900 rounded-sm shadow-sm transition-colors duration-700"
              >
                <Heart className="w-8 h-8 text-slate-700 dark:text-neon-purple mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-2xl font-light text-slate-800 dark:text-white mb-1">300+</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-light tracking-wide">Happy Clients</p>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                transition={{ duration: 0.5 }}
                className="text-center p-6 bg-slate-50 dark:bg-slate-900 rounded-sm shadow-sm transition-colors duration-700"
              >
                <Camera className="w-8 h-8 text-slate-700 dark:text-neon-purple mx-auto mb-3" strokeWidth={1.5} />
                <p className="text-2xl font-light text-slate-800 dark:text-white mb-1">4+</p>
                <p className="text-sm text-slate-600 dark:text-slate-400 font-light tracking-wide">Years Experience</p>
              </motion.div>
            </div>

            {/* Branches Section */}
            <div className="mt-12 pt-8 border-t border-slate-100 dark:border-slate-800">
              <h3 className="text-xl font-light tracking-wide text-slate-800 dark:text-white mb-6">Our Branches</h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <motion.div 
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-900 rounded-sm shadow-sm border border-slate-100 dark:border-slate-800"
                >
                  <MapPin className="w-5 h-5 text-neon-purple" />
                  <span className="text-slate-700 dark:text-slate-300 font-light tracking-wide">Vizag</span>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-900 rounded-sm shadow-sm border border-slate-100 dark:border-slate-800"
                >
                  <MapPin className="w-5 h-5 text-neon-purple" />
                  <span className="text-slate-700 dark:text-slate-300 font-light tracking-wide">Vijayawada</span>
                </motion.div>
                <motion.div 
                  whileHover={{ y: -3 }}
                  className="flex items-center gap-3 p-4 bg-slate-50 dark:bg-slate-900 rounded-sm shadow-sm border border-slate-100 dark:border-slate-800"
                >
                  <MapPin className="w-5 h-5 text-neon-purple" />
                  <span className="text-slate-700 dark:text-slate-300 font-light tracking-wide">Hyderabad</span>
                </motion.div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

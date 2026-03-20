import { motion } from 'framer-motion';

export default function Hero() {

  return (
    <section className="relative h-screen flex flex-col items-center justify-center overflow-hidden bg-luxury-cream dark:bg-slate-950 transition-colors duration-1000">
      
      {/* Background Image */}
      <div className="absolute inset-0 z-0 pointer-events-none">
        <img
          src="https://images.pexels.com/photos/1787220/pexels-photo-1787220.jpeg?auto=compress&cs=tinysrgb&w=1920"
          alt="Camera Background"
          className="w-full h-full object-cover"
        />
        {/* Theme-aware overlay to ensure text readability */}
        <div className="absolute inset-0 bg-luxury-cream/80 dark:bg-slate-950/80 transition-colors duration-1000"></div>
      </div>

      {/* Beautiful Animated Gradient Background */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
         {/* Top Left Orb */}
         <motion.div
           animate={{ scale: [1, 1.1, 1], opacity: [0.4, 0.6, 0.4] }}
           transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
           className="absolute -top-[20%] -left-[10%] w-[60vw] h-[60vw] rounded-full bg-neon-purple/10 dark:bg-purple-900/20 blur-[100px] md:blur-[150px]"
         />
         {/* Bottom Right Orb */}
         <motion.div
           animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3] }}
           transition={{ duration: 18, repeat: Infinity, ease: "easeInOut", delay: 2 }}
           className="absolute -bottom-[20%] -right-[10%] w-[70vw] h-[70vw] rounded-full bg-purple-600/5 dark:bg-blue-900/20 blur-[100px] md:blur-[150px]"
         />
      </div>

      {/* Floating Particles */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full bg-neon-purple/30 dark:bg-white/20 blur-[1px]"
            style={{
              width: Math.random() * 3 + 1 + 'px',
              height: Math.random() * 3 + 1 + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{ y: [0, -150 - Math.random() * 100], opacity: [0, 0.8, 0] }}
            transition={{ duration: Math.random() * 8 + 7, repeat: Infinity, ease: "linear", delay: Math.random() * 5 }}
          />
        ))}
      </div>

      {/* Minimalist Cinematic Text Appearance */}
      <motion.div 
        initial={{ opacity: 0, y: 30, filter: 'blur(10px)' }}
        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
        transition={{ duration: 2.5, delay: 0.2, ease: "easeOut" }}
        className="relative z-20 text-center px-4 sm:px-6 w-full max-w-5xl flex flex-col items-center"
      >
        <h1 className="text-4xl sm:text-6xl md:text-[8rem] lg:text-[9rem] font-sans font-bold tracking-[0.15em] sm:tracking-[0.2em] md:tracking-[0.3em] uppercase text-luxury-brown dark:text-white dark:drop-shadow-[0_0_40px_rgba(176,38,255,1)] mb-4 sm:mb-6 transition-all duration-500">
          MOONLIGHT
        </h1>
        <h2 className="text-xs sm:text-sm md:text-lg font-sans font-light tracking-[0.2em] sm:tracking-[0.3em] md:tracking-[0.5em] uppercase text-luxury-brown dark:text-neon-purple dark:drop-shadow-[0_0_20px_rgba(176,38,255,0.9)] mb-8 sm:mb-12 transition-all duration-500">
          Photography
        </h2>
        <p className="text-xs sm:text-sm md:text-lg font-sans font-light tracking-[0.2em] sm:tracking-[0.3em] md:tracking-[0.5em] uppercase text-luxury-brown dark:text-neon-purple dark:drop-shadow-[0_0_20px_rgba(176,38,255,0.9)] mb-8 sm:mb-12 transition-all duration-500">
          Where Every Frame Tells A Story
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => document.getElementById('gallery')?.scrollIntoView({ behavior: 'smooth' })}
          className="bg-transparent border border-luxury-brown/30 text-luxury-brown dark:border-neon-purple/60 dark:text-neon-purple px-12 py-3.5 rounded-full font-light tracking-widest hover:bg-luxury-brown hover:text-white dark:hover:bg-neon-purple dark:hover:text-white dark:hover:shadow-[0_0_25px_rgba(176,38,255,0.8)] transition-all duration-500 shadow-sm"
        >
          Explore Gallery
        </motion.button>
      </motion.div>
      
    </section>
  );
}

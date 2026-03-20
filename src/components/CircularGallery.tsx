import { motion } from 'framer-motion';

interface Photo {
  id: number | string;
  url: string;
  category: string;
  type?: 'image' | 'video';
}

interface CircularGalleryProps {
  photos: Photo[];
}

export default function CircularGallery({ photos }: CircularGalleryProps) {
  // Select a subset of unique images across all categories to form the circle
  // 12 images is a good number for a dense circle without overlapping too much
  const circularPhotos = photos.filter(p => p.type === 'image').slice(0, 12);
  const radius = 280; // Radius of the circle

  return (
    <div className="relative w-full overflow-hidden py-32 bg-luxury-cream dark:bg-slate-950 flex flex-col items-center justify-center">
      <div className="text-center mb-24 z-10 relative">
         <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-luxury-brown dark:text-neon-purple dark:drop-shadow-[0_0_35px_rgba(176,38,255,1)] mb-4 relative inline-block">
            A Glimpse of Everything
            <div className="absolute -bottom-2 left-1/4 right-1/4 h-[1px] bg-luxury-brown/30 dark:bg-neon-purple/30"></div>
          </h2>
          <p className="text-slate-500 dark:text-slate-400 mt-6 font-sans font-light tracking-wide text-lg">
            A continuous loop through all our magical moments.
          </p>
      </div>

      <div className="relative w-[600px] h-[600px] flex items-center justify-center scale-75 md:scale-100">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
          className="relative w-full h-full rounded-full flex items-center justify-center"
        >
          {circularPhotos.map((photo, index) => {
            // Calculate angle for each photo
            const angle = (index / circularPhotos.length) * 360;
            // Convert angle to radians for x, y coordinates
            const radian = (angle * Math.PI) / 180;
            const x = Math.cos(radian) * radius;
            const y = Math.sin(radian) * radius;

            return (
              <motion.div
                key={photo.id}
                className="absolute w-[140px] h-[140px] rounded-full overflow-hidden shadow-xl border-4 border-white dark:border-slate-800 bg-slate-200"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: 'translate(-50%, -50%)',
                }}
                // Counter-rotate the individual image so it stays upright
                animate={{ rotate: -360 }}
                transition={{
                  duration: 40,
                  repeat: Infinity,
                  ease: "linear",
                }}
              >
                <img
                  src={photo.url}
                  alt={photo.category}
                  className="w-full h-full object-cover"
                />
              </motion.div>
            );
          })}
        </motion.div>

        {/* Center Logo/Text */}
        <div className="absolute w-[200px] h-[200px] rounded-full bg-white dark:bg-slate-900 shadow-2xl flex flex-col items-center justify-center border border-luxury-brown/10 z-10">
           <span className="text-sm tracking-[0.2em] text-luxury-brown/60 dark:text-neon-purple/60 uppercase font-sans mb-2">Since</span>
           <span className="text-4xl font-serif text-luxury-brown dark:text-neon-purple">2019</span>
        </div>
      </div>
    </div>
  );
}

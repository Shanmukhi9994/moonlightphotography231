import { useState } from 'react';
import { X, Play } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay } from 'swiper/modules';

// Import Swiper styles
import 'swiper/css';

// --- Imports (Keep your existing paths) ---
import preVideo from "../pics/pre.mp4";
import weVideo from "../pics/wed.mp4";
import pre1Video from "../pics/pre1.mp4";
import wed1Video from "../pics/wed1.mp4";
import l1 from "../pics/1.png";
import l2 from "../pics/2.png";
import l3 from "../pics/3.png";
import l4 from "../pics/4.png";
import w1 from "../pics/w1.webp";
import w2 from "../pics/w2.webp";
import w3 from "../pics/w3.webp";
import w4 from "../pics/w4.webp";
import w5 from "../pics/w5.webp";
import w6 from "../pics/w6.webp";
import p1 from "../pics/p1.webp";
import p2 from "../pics/p2.jpg";
import p3 from "../pics/p3.webp";
import p4 from "../pics/p4.webp";
import p5 from "../pics/p5.webp";
import c1 from "../pics/c1.jpg";
import c2 from "../pics/c2.jpg";
import c3 from "../pics/c3.webp";
import c4 from "../pics/c4.jpg";
import c5 from "../pics/c5.webp";
import c6 from "../pics/c6.webp";
import a1 from "../pics/a1.webp";
import a2 from "../pics/a2.webp";
import a3 from "../pics/a3.webp";
import a4 from "../pics/a4.webp";
import a5 from "../pics/a5.webp";
import a6 from "../pics/a6.webp";
import ph1 from "../pics/ph1.png";
import ph2 from "../pics/ph2.png";
import ph3 from "../pics/ph3.png";
import ph4 from "../pics/ph4.png";
import ph5 from "../pics/ph5.png";
import ph6 from "../pics/ph6.png";
import ph7 from "../pics/ph7.png";

interface Photo {
  id: number | string;
  url: string;
  category: string;
  title?: string;
  type?: 'image' | 'video';
  subCategory?: string;
}
export const photos: Photo[] = [
  // 🔥 Latest Engagement Pics (NEW TOP)
  { id: 1, url: l1, category: 'weddings', type: 'image', subCategory: 'engagement' },
  { id: 2, url: l2, category: 'weddings', type: 'image', subCategory: 'engagement' },
  { id: 3, url: l3, category: 'weddings', type: 'image', subCategory: 'engagement' },
  { id: 4, url: l4, category: 'weddings', type: 'image', subCategory: 'engagement' },

  // 👉 Existing wedding photos (ids shifted)
  { id: 5, url: w1, category: 'weddings', type: 'image', subCategory: 'bride' },
  { id: 6, url: w5, category: 'weddings', type: 'image', subCategory: 'groom' },
  { id: 7, url: w2, category: 'weddings', type: 'image', subCategory: 'bride' },
  { id: 8, url: w6, category: 'weddings', type: 'image', subCategory: 'bride' },
  { id: 9, url: w3, category: 'weddings', type: 'image', subCategory: 'groom' },
  { id: 10, url: w4, category: 'weddings', type: 'image', subCategory: 'pre-wedding' },
  { id: 'ph1', url: ph1, category: 'weddings', type: 'image', subCategory: 'pre-wedding' },
  { id: 'ph2', url: ph2, category: 'weddings', type: 'image', subCategory: 'pre-wedding' },
  { id: 'ph3', url: ph3, category: 'weddings', type: 'image', subCategory: 'pre-wedding' },
  { id: 'ph4', url: ph4, category: 'weddings', type: 'image', subCategory: 'pre-wedding' },
  { id: 'ph5', url: ph5, category: 'weddings', type: 'image', subCategory: 'pre-wedding' },
  { id: 'ph6', url: ph6, category: 'weddings', type: 'image', subCategory: 'pre-wedding' },
  { id: 'ph7', url: ph7, category: 'weddings', type: 'image', subCategory: 'pre-wedding' },

  // 👉 Photoshoots
  { id: 11, url: p3, category: 'photoshoots', type: 'image' },
  { id: 12, url: p1, category: 'photoshoots', type: 'image' },
  { id: 13, url: p5, category: 'photoshoots', type: 'image' },
  { id: 14, url: p4, category: 'photoshoots', type: 'image' },
  { id: 15, url: p2, category: 'photoshoots', type: 'image' },

  // 👉 Candids
  { id: 16, url: c3, category: 'candids', type: 'image' },
  { id: 17, url: c2, category: 'candids', type: 'image' },
  { id: 18, url: c6, category: 'candids', type: 'image' },
  { id: 19, url: c4, category: 'candids', type: 'image' },
  { id: 20, url: c5, category: 'candids', type: 'image' },
  { id: 21, url: c1, category: 'candids', type: 'image' },

  // 👉 Cine Vibes
  { id: 22, url: a1, category: 'cinevibes', type: 'image' },
  { id: 23, url: a3, category: 'cinevibes', type: 'image' },
  { id: 24, url: a6, category: 'cinevibes', type: 'image' },
  { id: 25, url: a2, category: 'cinevibes', type: 'image' },
  { id: 26, url: a4, category: 'cinevibes', type: 'image' },
  { id: 27, url: a5, category: 'cinevibes', type: 'image' },
];
export const galleryVideos: Photo[] = [
  // Weddings (4)
  { id: 'w-vid-1', url: preVideo, category: 'weddings', type: 'video' },
  { id: 'w-vid-2', url: weVideo, category: 'weddings', type: 'video' },
  { id: 'w-vid-3', url: pre1Video, category: 'weddings', type: 'video' },
  { id: 'w-vid-4', url: wed1Video, category: 'weddings', type: 'video' },
  // Photoshoots (4)
  { id: 'p-vid-1', url: preVideo, category: 'photoshoots', type: 'video' },
  { id: 'p-vid-2', url: weVideo, category: 'photoshoots', type: 'video' },
  { id: 'p-vid-3', url: pre1Video, category: 'photoshoots', type: 'video' },
  { id: 'p-vid-4', url: wed1Video, category: 'photoshoots', type: 'video' },
  // Candids (4)
  { id: 'c-vid-1', url: weVideo, category: 'candids', type: 'video' },
  { id: 'c-vid-2', url: preVideo, category: 'candids', type: 'video' },
  { id: 'c-vid-3', url: wed1Video, category: 'candids', type: 'video' },
  { id: 'c-vid-4', url: pre1Video, category: 'candids', type: 'video' },
  // Cine Vibes (4)
  { id: 'a-vid-1', url: preVideo, category: 'cinevibes', type: 'video' },
  { id: 'a-vid-2', url: weVideo, category: 'cinevibes', type: 'video' },
  { id: 'a-vid-3', url: pre1Video, category: 'cinevibes', type: 'video' },
  { id: 'a-vid-4', url: wed1Video, category: 'cinevibes', type: 'video' },
];


const categories = [
  { id: 'weddings', label: 'Weddings' },
  { id: 'photoshoots', label: 'Photoshoots' },
  { id: 'candids', label: 'Candids' },
  { id: 'cinevibes', label: 'Cine Vibes' },
];



const videoAlignments = [
  'mt-0',
  'mt-16 md:mt-24'
];

const photoShapeClasses = [
  'aspect-[3/4]',
  'aspect-square',
  'aspect-[4/3]',
  'aspect-[9/16]',
  'aspect-[16/9]'
];

interface GalleryProps {
  activeCategory: string;
  setActiveCategory: (category: string) => void;
}

export default function Gallery({ activeCategory, setActiveCategory }: GalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<Photo | null>(null);
  const [activeSubCategory, setActiveSubCategory] = useState<string>('all-weddings');

  const weddingSubCategories = [
    { id: 'all-weddings', label: 'All Weddings' },
    { id: 'pre-wedding', label: 'Pre Wedding' },
    { id: 'bride', label: 'Bride' },
    { id: 'groom', label: 'Groom' },
    { id: 'engagement', label: 'Engagement' },
  ];

  let filteredPhotos = [...photos];
  let filteredVideos: Photo[] = [];

  filteredPhotos = photos.filter(photo => photo.category === activeCategory);
  filteredVideos = galleryVideos.filter(video => video.category === activeCategory).slice(0, 4);

  if (activeCategory === 'weddings' && activeSubCategory !== 'all-weddings') {
    filteredPhotos = filteredPhotos.filter(photo => photo.subCategory === activeSubCategory);
  }

  return (
    <section id="gallery" className="py-24 px-6 bg-luxury-cream dark:bg-slate-950 transition-colors duration-500 overflow-hidden relative">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl md:text-6xl lg:text-7xl font-serif font-bold text-luxury-brown dark:text-neon-purple dark:drop-shadow-[0_0_35px_rgba(176,38,255,1)] mb-6 relative inline-block">
            Capturing your wedding's magic
            <div className="absolute -bottom-4 left-1/4 right-1/4 h-[1px] bg-luxury-brown/30 dark:bg-neon-purple/30"></div>
          </h2>
          <p className="max-w-2xl mx-auto text-slate-500 dark:text-slate-400 mt-10 font-sans font-light tracking-wide text-lg leading-relaxed">
            Every glance, every tear, every smile. We preserve authentic emotions in a cinematic way.
          </p>
        </motion.div>

        {/* Categories */}
        <div className="flex flex-wrap justify-center gap-4 mb-6">
          {categories.map(category => (
            <button
              key={category.id}
              onClick={() => {
                setActiveCategory(category.id);
                if (category.id !== 'weddings') setActiveSubCategory('all-weddings');
              }}
              className={`px-8 py-2.5 rounded-full font-sans tracking-wide transition-all duration-300 text-sm ${activeCategory === category.id
                ? 'bg-luxury-brown text-white dark:bg-neon-purple dark:text-slate-900 shadow-md'
                : 'bg-transparent border border-luxury-brown/20 text-luxury-brown hover:bg-luxury-brown/5 dark:border-neon-purple/30 dark:text-neon-purple dark:hover:bg-neon-purple/10'
                }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Wedding Subcategories */}
        <AnimatePresence>
          {activeCategory === 'weddings' && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="flex flex-wrap justify-center gap-3 mb-12"
            >
              {weddingSubCategories.map(subCat => (
                <button
                  key={subCat.id}
                  onClick={() => setActiveSubCategory(subCat.id)}
                  className={`px-6 py-2 rounded-full font-sans tracking-wide transition-all duration-300 text-xs ${activeSubCategory === subCat.id
                    ? 'bg-luxury-brown/80 text-white dark:bg-neon-purple/80 dark:text-slate-900 shadow-sm'
                    : 'bg-transparent border border-luxury-brown/10 text-luxury-brown/80 hover:bg-luxury-brown/5 dark:border-neon-purple/20 dark:text-neon-purple/80 dark:hover:bg-neon-purple/10'
                    }`}
                >
                  {subCat.label}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="relative w-full overflow-hidden pb-16 pt-10 min-h-[500px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeCategory}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-4 sm:gap-6 pb-10 space-y-4 sm:space-y-6">
                {filteredPhotos.map((photo, i) => {
                  const currentShape = photoShapeClasses[i % photoShapeClasses.length];
                  return (
                    <motion.div
                      layout
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      key={photo.id}
                      onClick={() => setSelectedPhoto(photo)}
                      className={`group relative break-inside-avoid w-full ${currentShape} overflow-hidden cursor-pointer bg-slate-200 dark:bg-slate-800 rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-500`}
                    >
                      <img src={photo.url} alt={photo.category} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" />
                    </motion.div>
                  );
                })}
              </motion.div>
            </motion.div>
          </AnimatePresence>

          {/* DYNAMIC SHAPED VIDEOS SECTION */}
          {filteredVideos.length > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="mt-16 sm:mt-24 pt-12 border-t border-luxury-brown/10 dark:border-neon-purple/10 relative"
            >
              <h3 className="text-3xl font-serif text-center mb-10 text-luxury-brown dark:text-neon-purple dark:drop-shadow-[0_0_15px_rgba(176,38,255,0.7)]">Cinematic Moments</h3>
              <Swiper
                spaceBetween={30}
                slidesPerView={'auto'}
                centeredSlides={false}
                loop={true}
                autoplay={{ delay: 3500, disableOnInteraction: false }}
                modules={[Autoplay]}
                className="w-full pb-10"
              >
                {filteredVideos.map((video, i) => {
                  const currentAlignment = videoAlignments[i % videoAlignments.length];
                  return (
                    <SwiperSlide key={video.id} className="!w-auto">
                      <div
                        onClick={() => setSelectedPhoto(video)}
                        className={`group relative aspect-[9/16] ${currentAlignment} w-[240px] sm:w-[280px] md:w-[320px] h-[426px] sm:h-[497px] md:h-[568px] cursor-pointer rounded-3xl overflow-hidden shadow-[0_20px_40px_-15px_rgba(0,0,0,0.3)] hover:shadow-[0_30px_50px_-15px_rgba(0,0,0,0.5)] transition-all duration-500 bg-black`}
                      >
                        <video
                          src={video.url}
                          className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-all duration-700 group-hover:scale-110"
                          autoPlay
                          loop
                          muted
                          playsInline
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/10 group-hover:bg-transparent transition-all duration-500">
                          <div className="p-4 sm:p-5 rounded-full bg-white/20 backdrop-blur-md border border-white/40 text-white transform group-hover:scale-110 transition-all duration-500 shadow-xl flex items-center justify-center">
                            <Play size={28} fill="currentColor" className="ml-1" />
                          </div>
                        </div>
                      </div>
                    </SwiperSlide>
                  );
                })}
              </Swiper>
            </motion.div>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-8"
        >

        </motion.div>
      </div>




      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-6 backdrop-blur-sm"
            onClick={() => setSelectedPhoto(null)}
          >
            <button className="absolute top-6 right-6 text-white hover:text-neon-purple p-2"><X className="w-8 h-8" /></button>
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="max-w-full max-h-full rounded-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {selectedPhoto.type === 'video' ? (
                <video src={selectedPhoto.url} className="max-w-full max-h-[85vh] bg-black" controls autoPlay />
              ) : (
                <img src={selectedPhoto.url} alt="Gallery item" className="max-w-full max-h-[85vh] object-contain" />
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
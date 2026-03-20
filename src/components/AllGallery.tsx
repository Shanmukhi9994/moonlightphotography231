import { useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { EffectCards, Autoplay } from 'swiper/modules';
import { X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

import 'swiper/css';
import 'swiper/css/effect-cards';
import { photos } from './Gallery';

export default function AllGallery() {
  const [selectedPhoto, setSelectedPhoto] = useState<any>(null);

  // We only want images for this stack card gallery
  const galleryPhotos = photos.filter(p => p.type === 'image' || p.type === undefined);

  return (
    <section className="pt-24 pb-8 px-6 bg-luxury-cream dark:bg-slate-950 transition-colors duration-500 overflow-hidden relative">
      <div className="container mx-auto max-w-7xl">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8 }}
           className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-serif font-bold text-luxury-brown dark:text-neon-purple dark:drop-shadow-[0_0_35px_rgba(176,38,255,1)] mb-6 relative inline-block">
             All Pictures
             <div className="absolute -bottom-4 left-1/4 right-1/4 h-[1px] bg-luxury-brown/30 dark:bg-neon-purple/30"></div>
          </h2>
        </motion.div>
        
        <div className="flex justify-center items-center w-full min-h-[450px]">
          <Swiper
            effect={'cards'}
            grabCursor={true}
            centeredSlides={true}
            slidesPerView={'auto'}
            loop={true}
            speed={600}
            autoplay={{ delay: 1500, disableOnInteraction: false }}
            cardsEffect={{ slideShadows: false, rotate: true, perSlideOffset: 12 }}
            modules={[EffectCards, Autoplay]}
            className="w-[260px] sm:w-[300px] md:w-[340px] lg:w-[400px] !py-8"
          >
            {galleryPhotos.map((photo) => (
              <SwiperSlide key={photo.id} className="w-full">
                <div
                  onClick={() => setSelectedPhoto(photo)}
                  className="group relative aspect-[3/4] cursor-pointer rounded-[2rem] overflow-hidden shadow-xl hover:shadow-2xl bg-slate-200 dark:bg-slate-800 transition-all duration-500"
                >
                  <img src={photo.url} alt={photo.category} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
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

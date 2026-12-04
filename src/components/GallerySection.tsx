import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import SacredDivider from './SacredDivider';
import heroImg from '@/assets/hero-temple.jpg';
import ganeshaImg from '@/assets/deity-ganesha.jpg';
import muruganImg from '@/assets/deity-murugan.jpg';
import ammanImg from '@/assets/deity-amman.jpg';
import poojaImg from '@/assets/pooja-ceremony.jpg';
import festivalImg from '@/assets/festival.jpg';

const galleryImages = [
  { src: heroImg, alt: 'Temple Gopuram at Sunrise', caption: 'The majestic temple tower bathed in golden light' },
  { src: ganeshaImg, alt: 'Lord Ganesha', caption: 'Sri Vinayagar in divine splendor' },
  { src: muruganImg, alt: 'Lord Murugan', caption: 'Lord Murugan with his divine vel' },
  { src: ammanImg, alt: 'Durga Amman', caption: 'The Divine Mother in all her glory' },
  { src: poojaImg, alt: 'Sacred Pooja', caption: 'Devotees in sacred worship' },
  { src: festivalImg, alt: 'Temple Festival', caption: 'Grand festival celebrations' },
];

const GallerySection = () => {
  const [selectedImage, setSelectedImage] = useState<typeof galleryImages[0] | null>(null);

  return (
    <section id="gallery" className="relative py-24 bg-gradient-sacred">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-8"
        >
          <h2 className="font-sacred text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-4">
            Temple <span className="text-gradient-divine">Gallery</span>
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            Glimpses of divine beauty and sacred moments captured within our holy premises.
          </p>
        </motion.div>

        <SacredDivider variant="om" />

        {/* Gallery Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {galleryImages.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, margin: "-30px" }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative group cursor-pointer overflow-hidden rounded-xl ${
                index === 0 ? 'col-span-2 row-span-2' : ''
              }`}
              onClick={() => setSelectedImage(image)}
            >
              <div className={`relative overflow-hidden ${index === 0 ? 'h-96 md:h-[500px]' : 'h-48 md:h-64'}`}>
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-cosmic/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                
                {/* Caption */}
                <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-500">
                  <div className="bg-cosmic/80 backdrop-blur-sm rounded-lg p-3">
                    <p className="text-cosmic-foreground text-sm font-medium">{image.caption}</p>
                  </div>
                </div>

                {/* Corner Decorations */}
                <div className="absolute top-2 left-2 w-6 h-6 border-l-2 border-t-2 border-gold/0 group-hover:border-gold/60 transition-colors duration-500" />
                <div className="absolute top-2 right-2 w-6 h-6 border-r-2 border-t-2 border-gold/0 group-hover:border-gold/60 transition-colors duration-500" />
                <div className="absolute bottom-2 left-2 w-6 h-6 border-l-2 border-b-2 border-gold/0 group-hover:border-gold/60 transition-colors duration-500" />
                <div className="absolute bottom-2 right-2 w-6 h-6 border-r-2 border-b-2 border-gold/0 group-hover:border-gold/60 transition-colors duration-500" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-cosmic/95 backdrop-blur-sm p-6"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-6 right-6 p-2 rounded-full bg-cosmic-foreground/10 hover:bg-cosmic-foreground/20 transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X className="w-6 h-6 text-cosmic-foreground" />
            </motion.button>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="max-w-5xl max-h-[85vh] relative"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="max-w-full max-h-[80vh] object-contain rounded-xl divine-glow"
              />
              <p className="text-center text-cosmic-foreground mt-4 font-sacred text-lg">
                {selectedImage.caption}
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default GallerySection;

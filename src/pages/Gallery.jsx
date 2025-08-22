import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';

const Gallery = () => {
  const images = [
    '/images/gallery-1.svg',
    '/images/gallery-2.svg',
    '/images/gallery-3.svg',
    '/images/gallery-4.svg',
    '/images/gallery-5.svg',
    '/images/gallery-6.svg',
    '/images/seblak-original.svg',
    '/images/seblak-ceker.svg',
  ];

  const [selectedImg, setSelectedImg] = useState(null);

  return (
    <div className="bg-light">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h1 className="text-4xl md:text-5xl font-bold font-serif text-primary">Galeri Seblak Ocha</h1>
          <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
            Lihat lebih dekat kenikmatan dan suasana di warung kami.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {images.map((src, index) => (
            <motion.div
              key={index}
              className="overflow-hidden rounded-lg shadow-md cursor-pointer"
              layoutId={src}
              onClick={() => setSelectedImg(src)}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ scale: 1.05, zIndex: 10, transition: { duration: 0.2 } }}
            >
              <img
                src={src}
                alt={`Gallery image ${index + 1}`}
                className="w-full h-full object-cover aspect-square"
                loading="lazy"
              />
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedImg && (
            <motion.div
              className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedImg(null)}
            >
              <motion.img
                layoutId={selectedImg}
                src={selectedImg}
                alt="Enlarged view"
                className="max-w-full max-h-full rounded-lg shadow-2xl"
                style={{ maxWidth: '90vw', maxHeight: '90vh' }}
              />
              <motion.button
                className="absolute top-5 right-5 text-white bg-primary rounded-full p-2"
                onClick={() => setSelectedImg(null)}
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2 }}
              >
                <X size={24} />
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Gallery;
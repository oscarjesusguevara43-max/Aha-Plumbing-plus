import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

import img1 from "/attached_assets/plumber-scaled_1768703236842.jpg";
import img2 from "/attached_assets/Screenshot_20260117-222314_(1)_1768703195552.jpg";
import img3 from "/attached_assets/Jobs-That-Need-a-Plumber-Norwich_1768703237024.jpg";
import img4 from "/attached_assets/un-hombre-instala-un-sistema-de-calefacción-en-una-casa-y-revi_1768703237154.jpg";
import img5 from "/attached_assets/plomero-en-medellin-24_1768703237192.jpg";

const galleryImages = [
  { src: img1, alt: "Modern Bathroom Installation", span: "row-span-2" },
  { src: img2, alt: "Water Heater Replacement", span: "row-span-1" },
  { src: img3, alt: "Professional Drain Cleaning", span: "row-span-1" },
  { src: img5, alt: "Quality Tools & Equipment", span: "row-span-1" },
  { src: img4, alt: "Expert Repair Work", span: "row-span-1" },
];

export function Gallery() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  return (
    <section id="gallery" className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h4 className="text-destructive font-bold uppercase tracking-wider mb-2 text-sm">Recent Work</h4>
          <h2 className="text-4xl font-heading font-bold text-primary mb-4">Project Gallery</h2>
          <p className="text-gray-600">A showcase of our quality craftsmanship and attention to detail.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 auto-rows-[200px]">
          {galleryImages.map((img, idx) => (
            <motion.div
              key={idx}
              className={`relative overflow-hidden rounded-lg cursor-pointer group ${img.span} shadow-md`}
              whileHover={{ scale: 1.02 }}
              onClick={() => setSelectedImage(img.src)}
              layoutId={`image-${idx}`}
            >
              <img 
                src={img.src} 
                alt={img.alt} 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
              />
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors duration-300 flex items-center justify-center">
                <p className="text-white opacity-0 group-hover:opacity-100 font-medium transform translate-y-4 group-hover:translate-y-0 transition-all duration-300 px-4 text-center">
                  {img.alt}
                </p>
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
            className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
          >
            <button 
              className="absolute top-6 right-6 text-white hover:text-gray-300"
              onClick={() => setSelectedImage(null)}
            >
              <X size={32} />
            </button>
            <motion.img
              src={selectedImage}
              alt="Gallery Preview"
              className="max-w-full max-h-[90vh] rounded-md shadow-2xl"
              layoutId="lightbox-image"
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

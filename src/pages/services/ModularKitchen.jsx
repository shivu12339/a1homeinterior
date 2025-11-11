import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ServiceDetailLayout from '../../components/ServiceDetailLayout'

const ModularKitchen = () => {
  const galleryImages = [
    '/images/modular-kitchen1.jpg',
    '/images/modular-kitchen2.jpg',
    '/images/modular-kitchen3.jpg',
    '/images/modular-kitchen4.jpg',
    '/images/modular-kitchen5.jpg',
    '/images/modular-kitchen6.jpg',
    '/images/modular-kitchen7.jpg',
    '/images/modular-kitchen8.jpg',
    '/images/modular-kitchen9.jpg',
    '/images/modular-kitchen10.jpg',
    '/images/modular-kitchen11.jpg',
    '/images/modular-kitchen12.jpg',
  ]

  const [selectedImage, setSelectedImage] = useState(null)

  return (
    <>
      <ServiceDetailLayout
        title="Modular Kitchen"
        image="/images/modular-kitchen.jpg"
        description="Luxury modular kitchens designed for elegance, functionality, and durability — crafted with precision to fit your modern lifestyle."
        features={[
          'Soft-close drawers and premium hardware fittings',
          'Granite, quartz, or acrylic countertop options',
          'Chimney and hob integration with concealed piping',
          'Pull-out pantry, spice racks, and corner units',
          'Waterproof, termite-resistant materials',
          'Custom finishes in laminate, PU, or veneer',
        ]}
      />

      {/* ✨ Modular Kitchen Gallery */}
      <section className="py-20 bg-gradient-to-b from-[#fffaf2] via-white to-[#fffaf2] relative overflow-hidden">
        {/* Subtle gold light glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2
              className="text-3xl md:text-4xl font-bold mb-4"
              style={{
                fontFamily: "'Playfair Display', serif",
                backgroundImage:
                  'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
                WebkitBackgroundClip: 'text',
                color: 'transparent',
              }}
            >
              Modular Kitchen Gallery
            </h2>
            <p
              className="text-gray-700 max-w-2xl mx-auto leading-relaxed"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Explore elegant modular kitchen designs blending craftsmanship, innovation, and comfort.
            </p>
          </motion.div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {galleryImages.map((img, index) => (
              <motion.div
                key={index}
                className="relative overflow-hidden rounded-2xl border border-[#f1e6c4] shadow-[0_5px_20px_rgba(212,175,55,0.15)] hover:shadow-[0_10px_25px_rgba(212,175,55,0.25)] group cursor-pointer transition-all duration-500"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                onClick={() => setSelectedImage(img)}
              >
                <img
                  src={img}
                  alt={`Modular Kitchen ${index + 1}`}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/40 transition-all flex items-center justify-center opacity-0 group-hover:opacity-100">
                  <p className="text-white text-lg font-semibold tracking-wide">
                    View Design {index + 1}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ✨ Fullscreen Lightbox */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
          >
            <motion.img
              src={selectedImage}
              alt="Preview"
              className="max-w-4xl max-h-[90vh] rounded-2xl border-4 border-[#d4af37]/40 shadow-[0_0_40px_rgba(212,175,55,0.3)] object-contain"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.button
              className="absolute top-6 right-8 text-white text-4xl font-bold hover:text-[#d4af37] transition-colors"
              onClick={() => setSelectedImage(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              ×
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default ModularKitchen

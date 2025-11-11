import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ServiceDetailLayout from '../../components/ServiceDetailLayout'

const Wardrobes = () => {
  const images = [
    '/images/wardrobe1.jpg',
    '/images/wardrobe2.jpg',
    '/images/wardrobe3.jpg',
    '/images/wardrobe4.jpg',
    '/images/wardrobe5.jpg',
    '/images/wardrobe6.jpg',
    '/images/wardrobe7.jpg',
    '/images/wardrobe8.jpg',
    '/images/wardrobe9.jpg',
    '/images/wardrobe10.jpg',
    '/images/wardrobe11.jpg',
    '/images/wardrobe12.jpg',
    '/images/wardrobe13.jpg',
    '/images/wardrobe14.jpg',
    '/images/wardrobe15.jpg',
  ]

  const [selected, setSelected] = useState(null)

  return (
    <>
      {/* ✅ Header Section */}
      <ServiceDetailLayout
        title="Wardrobes"
        image="/images/wardrobe.jpg"
        description="Elegant wardrobes tailored for your lifestyle — offering maximum functionality, refined finishes, and a luxurious aesthetic for every space."
        features={[
          'Sliding and hinged door options',
          'Soft-close drawers and LED lighting',
          'Customizable storage layouts',
          'Built-in mirrors and organizers',
          'Walk-in and modular wardrobe systems',
          'Premium laminates, glass & veneer finishes',
        ]}
      />

      {/* ✅ Gallery Section */}
      <section className="py-20 bg-gradient-to-b from-[#fffaf2] via-white to-[#fffaf2] relative overflow-hidden">
        {/* Subtle Gold Glow Background */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none"></div>

        <div className="container mx-auto px-4 relative z-10">
          {/* Section Heading */}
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
              Wardrobe Gallery
            </h2>
            <p
              className="text-gray-700 max-w-2xl mx-auto"
              style={{ fontFamily: "'Poppins', sans-serif" }}
            >
              Explore our collection of luxurious wardrobe designs — crafted with precision, elegance, and superior materials.
            </p>
          </motion.div>

          {/* Image Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {images.map((img, i) => (
              <motion.div
                key={i}
                onClick={() => setSelected(img)}
                className="relative overflow-hidden rounded-2xl border border-[#f1e6c4] shadow-[0_5px_20px_rgba(212,175,55,0.15)] hover:shadow-[0_10px_25px_rgba(212,175,55,0.25)] group cursor-pointer transition-all duration-500"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
              >
                <img
                  src={img}
                  alt={`Wardrobe ${i + 1}`}
                  className="w-full h-64 object-cover transition-transform duration-700 group-hover:scale-110"
                />
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/30 transition-all flex items-center justify-center">
                  <p className="text-white text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                    View Design {i + 1}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ✅ Fullscreen Lightbox */}
      <AnimatePresence>
        {selected && (
          <motion.div
            className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelected(null)}
          >
            <motion.img
              src={selected}
              alt="Full view"
              className="max-w-4xl max-h-[90vh] rounded-2xl border-4 border-[#d4af37]/40 shadow-[0_0_40px_rgba(212,175,55,0.3)] object-contain"
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />
            <motion.button
              className="absolute top-6 right-8 text-white text-4xl font-bold hover:text-[#d4af37] transition-colors"
              onClick={() => setSelected(null)}
            >
              ×
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export default Wardrobes

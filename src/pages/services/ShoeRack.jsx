import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import ServiceDetailLayout from '../../components/ServiceDetailLayout'

const ShoeRack = () => {
  const images = [
    '/images/shoe-rack1.jpg',
    '/images/shoe-rack2.jpg',
    '/images/shoe-rack3.jpg',
    '/images/shoe-rack4.jpg',
    '/images/shoe-rack5.jpg',
    '/images/shoe-rack6.jpg',
  ]
  const [selected, setSelected] = useState(null)

  return (
    <>
      {/* ✅ Service Header Section */}
      <ServiceDetailLayout
        title="Shoe Rack"
        image="/images/shoe-rack.jpg"
        description="Modern and space-efficient shoe rack designs that combine elegance with practicality — keeping your footwear neatly organized and accessible."
        features={[
          'Closed and open design options',
          'Ventilated compartments for freshness',
          'Customizable storage for boots & sandals',
          'Built-in seating with cushion top options',
          'Premium laminates and finishes',
          'Compact, wall-mounted, or floor-standing models',
        ]}
      />

      {/* ✅ Gallery Section */}
      <Gallery
        title="Shoe Rack Gallery"
        images={images}
        selected={selected}
        setSelected={setSelected}
      />
    </>
  )
}

const Gallery = ({ title, images, selected, setSelected }) => (
  <section className="py-20 bg-gradient-to-b from-[#fffaf2] via-white to-[#fffaf2] relative overflow-hidden">
    {/* Subtle Gold Ambient Glow */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none"></div>

    <div className="container mx-auto px-4 relative z-10">
      {/* Section Heading */}
      <h2
        className="text-3xl md:text-4xl font-bold text-center mb-10"
        style={{
          fontFamily: "'Playfair Display', serif",
          backgroundImage:
            'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
          WebkitBackgroundClip: 'text',
          color: 'transparent',
        }}
      >
        {title}
      </h2>

      {/* Image Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((img, i) => (
          <motion.div
            key={i}
            onClick={() => setSelected(img)}
            className="relative overflow-hidden rounded-2xl border border-[#f1e6c4] shadow-[0_5px_20px_rgba(212,175,55,0.15)] hover:shadow-[0_10px_25px_rgba(212,175,55,0.25)] group cursor-pointer transition-all duration-500"
            whileHover={{ scale: 1.05 }}
          >
            <img
              src={img}
              alt={title}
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
            alt="Preview"
            className="max-w-4xl max-h-[90vh] rounded-2xl border-4 border-[#d4af37]/40 shadow-[0_0_40px_rgba(212,175,55,0.3)] object-contain"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
          />
          <button
            className="absolute top-6 right-8 text-white text-4xl font-bold hover:text-[#d4af37] transition-colors"
            onClick={() => setSelected(null)}
          >
            ×
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  </section>
)

export default ShoeRack

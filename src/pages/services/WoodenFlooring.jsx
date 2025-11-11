import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import ServiceDetailLayout from "../../components/ServiceDetailLayout"

const WoodenFlooring = () => {
  const images = [
    "/images/woodenflooring1.jpg",
    "/images/woodenflooring2.jpg",
    "/images/woodenflooring3.jpg",
    "/images/woodenflooring4.jpg",
    "/images/woodenflooring5.jpg",
    "/images/woodenflooring6.jpg",
  ]
  const [selected, setSelected] = useState(null)

  return (
    <>
      {/* ✅ Page Header */}
      <ServiceDetailLayout
        title="Wooden Flooring"
        image="/images/woodenflooring.jpg"
        description="Add warmth, luxury, and character to your home with our premium wooden flooring options — built for beauty and long-lasting durability."
        features={[
          "Laminate, engineered, and solid wood options",
          "Scratch and water-resistant surfaces",
          "Professional underlayment and installation",
          "Wide range of colors, textures, and finishes",
          "Easy maintenance and long life span",
          "Eco-friendly and termite-resistant materials",
        ]}
      />

      {/* ✅ Gallery Section */}
      <Gallery
        title="Wooden Flooring Gallery"
        images={images}
        selected={selected}
        setSelected={setSelected}
      />
    </>
  )
}

const Gallery = ({ title, images, selected, setSelected }) => (
  <section className="py-20 bg-gradient-to-b from-[#fffaf2] via-white to-[#fffaf2] relative overflow-hidden">
    {/* ✨ Gold Ambient Glow */}
    <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(212,175,55,0.08)_0%,transparent_70%)] pointer-events-none"></div>

    <div className="container mx-auto px-4 relative z-10">
      {/* Title */}
      <h2
        className="text-3xl md:text-4xl font-bold text-center mb-10"
        style={{
          fontFamily: "'Playfair Display', serif",
          backgroundImage:
            "linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)",
          WebkitBackgroundClip: "text",
          color: "transparent",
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

export default WoodenFlooring

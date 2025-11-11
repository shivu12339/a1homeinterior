import { motion } from 'framer-motion'
import heroImage from '../../public/images/hero1.jpg' // ✅ Make sure this file exists

const Hero = () => {
  return (
    <section
      className="relative h-[95vh] flex items-end justify-start bg-cover bg-center"
      style={{ backgroundImage: `url(${heroImage})` }}
    >
      {/* Elegant gradient overlay for contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/60 to-transparent"></div>

      {/* ✅ Bottom-left content */}
      <div className="relative z-10 container mx-auto px-6 pb-10 md:pb-16 text-left">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="max-w-3xl md:max-w-4xl"
        >
          {/* 🪶 Hero Title */}
          <h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold mb-4 leading-tight tracking-tight"
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage:
                'linear-gradient(90deg, #F5D76E 0%, #D4AF37 50%, #CFAF32 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
              textShadow: '0px 0px 25px rgba(245,215,110,0.3)',
            }}
          >
            Designed for You. <br />
            Defined by Luxury.
          </h1>

          {/* ✨ Subheading */}
          <p
            className="text-lg md:text-xl text-gray-200 mb-6 leading-relaxed"
            style={{
              fontFamily: "'Poppins', sans-serif",
              maxWidth: '80%',
            }}
          >
            At <span className="text-[#F5D76E] font-semibold">A1 Home Interior</span>, every design
            tells your story — blending art, comfort, and timeless sophistication into your dream
            home.
          </p>

          {/* ✨ Tagline */}
          <p
            className="italic text-base md:text-lg font-medium mb-8"
            style={{
              color: '#D4AF37',
              fontFamily: "'Cormorant Garamond', serif",
            }}
          >
            “Luxury isn’t just what you see — it’s what you feel when you walk in.”
          </p>

          {/* ✨ CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="/contact"
              className="bg-gradient-to-r from-[#f5d76e] to-[#d4af37] text-black px-9 py-3.5 rounded-lg font-semibold text-base sm:text-lg hover:scale-105 shadow-[0_0_20px_rgba(245,215,110,0.4)] transition-all duration-300"
            >
              Get Free Quote
            </a>
            <a
              href="tel:+918660090946"
              className="border border-[#F5D76E] text-[#F5D76E] px-9 py-3.5 rounded-lg font-semibold text-base sm:text-lg hover:bg-[#F5D76E] hover:text-black transition-all duration-300 shadow-md"
            >
              Call +91 86600 90946
            </a>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Hero

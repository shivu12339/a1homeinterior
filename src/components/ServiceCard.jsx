import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'

const ServiceCard = ({ image, title, description }) => {
  return (
    <motion.div
      className="bg-white rounded-2xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_25px_rgba(212,175,55,0.25)] overflow-hidden transition-all duration-500"
      whileHover={{ scale: 1.03 }}
      transition={{ type: 'spring', stiffness: 200 }}
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* ✅ Image Section */}
      <div className="relative w-full h-64 overflow-hidden group">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent group-hover:from-black/50 transition-all" />
      </div>

      {/* ✅ Text Content */}
      <div className="p-6 text-center">
        <h3
          className="text-2xl font-semibold mb-3 transition-all duration-300"
          style={{
            fontFamily: "'Playfair Display', serif",
            backgroundImage:
              'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
          }}
        >
          {title}
        </h3>
        <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
      </div>

      {/* ✅ Learn More Link */}
      <div className="text-center pb-6">
        <Link
          to="/services"
          className="inline-flex items-center justify-center text-[#b79540] font-semibold hover:text-[#8f772d] transition-all duration-300 group"
        >
          Learn More
          <span className="ml-1 group-hover:translate-x-1 transition-transform">
            →
          </span>
        </Link>
      </div>
    </motion.div>
  )
}

export default ServiceCard

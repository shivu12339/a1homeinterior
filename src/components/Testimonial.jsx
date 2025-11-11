import { StarIcon } from '@heroicons/react/24/solid'

const Testimonial = ({ name, location, rating, text, image }) => {
  return (
    <div className="bg-white border border-[#f1e6c4] rounded-2xl shadow-[0_5px_20px_rgba(212,175,55,0.15)] p-8 hover:shadow-[0_10px_25px_rgba(212,175,55,0.25)] transition-all duration-500">
      {/* ⭐ Rating Stars */}
      <div className="flex items-center mb-4 justify-start">
        {[...Array(5)].map((_, index) => (
          <StarIcon
            key={index}
            className={`h-5 w-5 ${
              index < rating ? 'text-[#d4af37]' : 'text-gray-300'
            }`}
          />
        ))}
      </div>

      {/* 💬 Testimonial Text */}
      <p
        className="text-gray-700 mb-6 italic leading-relaxed"
        style={{ fontFamily: "'Poppins', sans-serif" }}
      >
        “{text}”
      </p>

      {/* 👤 Author Info */}
      <div className="flex items-center space-x-4">
        <div className="relative w-14 h-14 rounded-full overflow-hidden border-2 border-[#d4af37] shadow-md bg-[#fffaf2] flex items-center justify-center">
          {image ? (
            <img
              src={image}
              alt={name}
              className="w-full h-full object-cover"
              loading="lazy"
            />
          ) : (
            <span className="text-[#b79540] font-semibold text-lg">
              {name.charAt(0)}
            </span>
          )}
        </div>

        <div>
          <p
            className="font-semibold text-gray-900"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            {name}
          </p>
          <p className="text-sm text-gray-600">{location}</p>
        </div>
      </div>
    </div>
  )
}

export default Testimonial

import { Link } from 'react-router-dom'
import { ArrowRightIcon, MapPinIcon } from '@heroicons/react/24/outline'

const ProjectCard = ({ project }) => {
  return (
    <Link
      to={`/portfolio/${project.slug}`}
      className="group bg-white rounded-2xl shadow-[0_6px_20px_rgba(0,0,0,0.06)] hover:shadow-[0_10px_25px_rgba(212,175,55,0.25)] transition-all duration-500 overflow-hidden transform hover:-translate-y-2"
      style={{ fontFamily: "'Poppins', sans-serif" }}
    >
      {/* ✅ Project Image */}
      <div className="relative h-64 overflow-hidden">
        <img
          src={project.images.after}
          alt={project.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700 ease-out"
          loading="lazy"
        />
        <div className="absolute top-4 right-4">
          <span
            className="px-3 py-1 rounded-full text-xs font-semibold text-black shadow-sm"
            style={{
              background:
                'linear-gradient(90deg, #f5d76e 0%, #d4af37 50%, #b79540 100%)',
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            {project.category}
          </span>
        </div>
      </div>

      {/* ✅ Card Content */}
      <div className="p-6 text-left">
        <h3
          className="text-xl font-semibold mb-2 transition-all duration-300"
          style={{
            fontFamily: "'Playfair Display', serif",
            backgroundImage:
              'linear-gradient(90deg, #111111 0%, #b79540 50%, #f5d76e 100%)',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
          }}
        >
          {project.title}
        </h3>

        <p className="text-gray-600 mb-4 line-clamp-2">
          {project.description}
        </p>

        {/* ✅ Location */}
        <div className="flex items-center text-sm text-gray-500 mb-4">
          <MapPinIcon className="h-4 w-4 mr-1 text-[#b79540]" />
          <span>{project.details.location}</span>
        </div>

        {/* ✅ View Details */}
        <div className="flex items-center text-[#b79540] font-medium group-hover:text-[#8f772d] transition-all duration-300">
          <span>View Details</span>
          <ArrowRightIcon className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
        </div>
      </div>
    </Link>
  )
}

export default ProjectCard

import {
  MapPinIcon,
  ClockIcon,
  CurrencyRupeeIcon,
  Square2StackIcon,
} from '@heroicons/react/24/outline'

const ProjectDetail = ({ project }) => {
  if (!project) {
    return (
      <div className="text-center py-12">
        <p className="text-gray-500 text-lg">Project not found</p>
      </div>
    )
  }

  return (
    <div className="space-y-16">
      {/* ✅ Project Header */}
      <div className="text-center">
        <span
          className="inline-block px-5 py-1 rounded-full text-sm font-semibold uppercase tracking-wide mb-4 shadow-sm"
          style={{
            background:
              'linear-gradient(90deg, #f5d76e 0%, #d4af37 50%, #b79540 100%)',
            color: '#111',
            fontFamily: "'Poppins', sans-serif",
          }}
        >
          {project.category}
        </span>

        <h1
          className="text-4xl md:text-5xl font-bold mb-4"
          style={{
            fontFamily: "'Playfair Display', serif",
            backgroundImage:
              'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
          }}
        >
          {project.title}
        </h1>

        <p
          className="text-lg md:text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed"
          style={{ fontFamily: "'Poppins', sans-serif" }}
        >
          {project.description}
        </p>
      </div>

      {/* ✅ Project Details Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          {
            icon: <MapPinIcon className="h-7 w-7 text-[#b79540]" />,
            label: 'Location',
            value: project.details.location,
          },
          {
            icon: <Square2StackIcon className="h-7 w-7 text-[#b79540]" />,
            label: 'Area',
            value: project.details.area,
          },
          {
            icon: <ClockIcon className="h-7 w-7 text-[#b79540]" />,
            label: 'Duration',
            value: project.details.duration,
          },
          {
            icon: <CurrencyRupeeIcon className="h-7 w-7 text-[#b79540]" />,
            label: 'Budget',
            value: project.details.budget,
          },
        ].map((item, index) => (
          <div
            key={index}
            className="bg-white hover:bg-[#fffaf2] transition-all duration-500 border border-[#f1e6c4] rounded-2xl p-5 shadow-sm hover:shadow-[0_10px_30px_rgba(212,175,55,0.2)] text-center"
          >
            <div className="flex justify-center mb-3">{item.icon}</div>
            <p className="text-sm text-gray-500 mb-1">{item.label}</p>
            <p className="font-semibold text-gray-900">{item.value}</p>
          </div>
        ))}
      </div>

      {/* ✅ Key Features */}
      <div>
        <h3
          className="text-3xl font-bold mb-6 text-center"
          style={{
            fontFamily: "'Playfair Display', serif",
            backgroundImage:
              'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
            WebkitBackgroundClip: 'text',
            color: 'transparent',
          }}
        >
          Key Features
        </h3>

        <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 max-w-4xl mx-auto">
          {project.features.map((feature, index) => (
            <li
              key={index}
              className="flex items-start space-x-3 bg-white border border-[#f1e6c4] rounded-xl p-4 shadow-sm hover:shadow-[0_10px_25px_rgba(212,175,55,0.15)] transition-all duration-300"
            >
              <svg
                className="h-6 w-6 text-[#b79540] flex-shrink-0 mt-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M5 13l4 4L19 7"
                />
              </svg>
              <span className="text-gray-700 text-base">{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* ✅ Project Gallery */}
      {project.images.gallery && project.images.gallery.length > 0 && (
        <div>
          <h3
            className="text-3xl font-bold mb-8 text-center"
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage:
                'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Project Gallery
          </h3>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {project.images.gallery.map((image, index) => (
              <div
                key={index}
                className="relative group overflow-hidden rounded-2xl shadow-[0_5px_20px_rgba(0,0,0,0.05)] hover:shadow-[0_10px_30px_rgba(212,175,55,0.3)] transition-all duration-500"
              >
                <img
                  src={image}
                  alt={`${project.title} - Image ${index + 1}`}
                  className="w-full h-56 object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent group-hover:from-black/40 transition-all duration-500" />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

export default ProjectDetail

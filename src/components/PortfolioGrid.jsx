import { useState } from 'react'
import ProjectCard from './ProjectCard'
import projectsData from '../utils/sample-data.json'

const PortfolioGrid = ({ limit = null }) => {
  const [selectedCategory, setSelectedCategory] = useState('All')

  const categories = [
    'All',
    'Modular Kitchen',
    'Wardrobes',
    'TV Units',
    'POP Work',
    'Crockery Unit',
    'Complete Interior',
  ]

  const filteredProjects =
    selectedCategory === 'All'
      ? projectsData.projects
      : projectsData.projects.filter((project) => project.category === selectedCategory)

  const displayProjects = limit ? filteredProjects.slice(0, limit) : filteredProjects

  return (
    <div className="text-center">
      {/* ✅ Category Filter */}
      <div className="flex flex-wrap gap-3 mb-12 justify-center">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={`px-5 py-2.5 rounded-full font-medium border transition-all duration-300 shadow-sm ${
              selectedCategory === category
                ? 'bg-gradient-to-r from-[#d4af37] to-[#b79540] text-white border-[#b79540] shadow-md scale-105'
                : 'bg-white text-gray-700 border border-[#f1e6c4] hover:text-[#b79540] hover:border-[#d4af37] hover:shadow-md'
            }`}
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {category}
          </button>
        ))}
      </div>

      {/* ✅ Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {displayProjects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>

      {/* ✅ No Results Message */}
      {displayProjects.length === 0 && (
        <div className="text-center py-12">
          <p
            className="text-gray-600 text-lg"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            No projects found in this category. Check back soon!
          </p>
        </div>
      )}
    </div>
  )
}

export default PortfolioGrid

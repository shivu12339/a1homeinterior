import { useParams, Link } from 'react-router-dom'
import { ArrowLeftIcon } from '@heroicons/react/24/outline'
import SEO from '../components/SEO'
import ProjectDetail from '../components/ProjectDetail'
import projectsData from '../utils/sample-data.json'

const ProjectPage = () => {
  const { slug } = useParams()
  const project = projectsData.projects.find((p) => p.slug === slug)

  if (!project) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-[#fffaf2]">
        <div className="text-center">
          <h1
            className="text-4xl font-bold mb-4"
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage:
                'linear-gradient(90deg, #111111 0%, #b79540 45%, #f5d76e 100%)',
              WebkitBackgroundClip: 'text',
              color: 'transparent',
            }}
          >
            Project Not Found
          </h1>
          <p className="text-gray-700 mb-8" style={{ fontFamily: "'Poppins', sans-serif" }}>
            The project you’re looking for doesn’t exist or has been removed.
          </p>
          <Link
            to="/portfolio"
            className="inline-flex items-center space-x-2 bg-[#d4af37] text-black px-6 py-3 rounded-lg font-semibold hover:bg-[#b79540] transition-all duration-300 shadow-md"
          >
            <ArrowLeftIcon className="h-5 w-5" />
            <span>Back to Portfolio</span>
          </Link>
        </div>
      </div>
    )
  }

  return (
    <>
      <SEO
        title={`${project.title} - A1 Home Interior Portfolio`}
        description={project.description}
        keywords={`${project.category}, interior design, ${project.details.location}, bangalore interior`}
        url={`/portfolio/${project.slug}`}
        ogImage={project.images.after}
      />

      {/* ✅ Header Section */}
      <section className="pt-32 pb-10 bg-gradient-to-r from-[#faf6ef] via-[#fffaf2] to-[#faf6ef]">
        <div className="container mx-auto px-4">
          <Link
            to="/portfolio"
            className="inline-flex items-center space-x-2 text-[#b79540] hover:text-[#8f772d] font-medium transition-colors mb-6"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <ArrowLeftIcon className="h-5 w-5" />
            <span>Back to Portfolio</span>
          </Link>
          <h1
            className="text-4xl md:text-5xl font-bold mb-3"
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
            className="text-lg text-gray-700 max-w-2xl"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            {project.description}
          </p>
        </div>
      </section>

      {/* ✅ Project Details Section */}
      <section className="py-16 bg-gradient-to-b from-white to-[#fffaf2]">
        <div className="container mx-auto px-4">
          <ProjectDetail project={project} />
        </div>
      </section>

      {/* ✅ CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#faf6ef] via-[#fffaf2] to-[#faf6ef] text-center">
        <div className="container mx-auto px-4">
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
            Interested in a Similar Project?
          </h2>
          <p
            className="text-lg md:text-xl text-gray-700 mb-8 max-w-2xl mx-auto"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Let’s collaborate to bring your dream interior to life — crafted with precision, passion, and perfection.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-[#d4af37] text-black px-8 py-4 rounded-lg font-semibold hover:bg-[#b79540] transition-all duration-300 shadow-md"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  )
}

export default ProjectPage

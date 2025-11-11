import { Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'

import Header from './components/Header'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

// 🌐 Main Pages
import Home from './pages/Home'
import About from './pages/About'
import Services from './pages/Services'
import Portfolio from './pages/Portfolio'
import ProjectPage from './pages/ProjectPage'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'

// 🛠️ Individual Service Pages
import ModularKitchen from './pages/services/ModularKitchen'
import Wardrobes from './pages/services/Wardrobes'
import TVUnits from './pages/services/TVUnits'
import CrockeryUnit from './pages/services/CrockeryUnit'
import FalseCeiling from './pages/services/FalseCeiling'
import ShoeRack from './pages/services/ShoeRack'
import BarCounter from './pages/services/BarCounter'
import Dresser from './pages/services/Dresser'
import Partitions from './pages/services/Partitions'
import BathroomStorage from './pages/services/BathroomStorage'
import PoojaUnit from './pages/services/PoojaUnit'
import TexturePainting from './pages/services/TexturePainting'
import Wallpaper from './pages/services/Wallpaper'
import WoodenFlooring from './pages/services/WoodenFlooring'
import ChimneyAndHob from './pages/services/ChimneyAndHob'
import GasPiping from './pages/services/GasPiping'
import CivilWorks from './pages/services/CivilWorks'

/* ✅ Scroll to Top Component (smooth scroll on route change) */
const ScrollToTop = () => {
  const { pathname } = useLocation()

  useEffect(() => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth',
    })
  }, [pathname])

  return null
}

function App() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* ✅ Fixed Header */}
      <Header />

      {/* ✅ Scroll-To-Top Handler */}
      <ScrollToTop />

      {/* ✅ Main Content */}
      <main className="flex-grow">
        <Routes>
          {/* 🏠 Main Pages */}
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
          <Route path="/portfolio" element={<Portfolio />} />
          <Route path="/portfolio/:slug" element={<ProjectPage />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/privacy" element={<Privacy />} />

          {/* 🧰 Individual Service Pages */}
          <Route path="/services/modular-kitchen" element={<ModularKitchen />} />
          <Route path="/services/wardrobes" element={<Wardrobes />} />
          <Route path="/services/tv-units" element={<TVUnits />} />
          <Route path="/services/crockery-unit" element={<CrockeryUnit />} />
          <Route path="/services/false-ceiling" element={<FalseCeiling />} />
          <Route path="/services/shoe-rack" element={<ShoeRack />} />
          <Route path="/services/bar-counter" element={<BarCounter />} />
          <Route path="/services/dresser" element={<Dresser />} />
          <Route path="/services/partitions" element={<Partitions />} />
          <Route path="/services/bathroom-storage" element={<BathroomStorage />} />
          <Route path="/services/pooja-unit" element={<PoojaUnit />} />
          <Route path="/services/texture-painting" element={<TexturePainting />} />
          <Route path="/services/wallpaper" element={<Wallpaper />} />
          <Route path="/services/wooden-flooring" element={<WoodenFlooring />} />
          <Route path="/services/chimney-hob" element={<ChimneyAndHob />} />
          <Route path="/services/gas-piping" element={<GasPiping />} />
          <Route path="/services/civil-works" element={<CivilWorks />} />
        </Routes>
      </main>

      {/* ✅ Footer & WhatsApp Button */}
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App

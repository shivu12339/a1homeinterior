import { useState, useEffect } from "react"
import { Link, useLocation } from "react-router-dom"
import { Bars3Icon, XMarkIcon, PhoneIcon } from "@heroicons/react/24/outline"
import { motion, AnimatePresence } from "framer-motion"

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [showHeader, setShowHeader] = useState(true)
  const [lastScrollY, setLastScrollY] = useState(0)
  const location = useLocation()

  const isHomePage = location.pathname === "/"

  // ✅ Hide header on scroll down, show on scroll up
  useEffect(() => {
    const handleScroll = () => {
      const currentY = window.scrollY
      setShowHeader(currentY < lastScrollY || currentY < 100)
      setLastScrollY(currentY)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [lastScrollY])

  // ✅ Close mobile menu on route change
  useEffect(() => {
    setIsMenuOpen(false)
  }, [location])

  const navigation = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Portfolio", path: "/portfolio" },
    { name: "Contact", path: "/contact" },
  ]

  const isActive = (path) => location.pathname === path

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        showHeader ? "translate-y-0" : "-translate-y-full"
      }`}
      style={{
        background: isHomePage ? "transparent" : "white",
        borderBottom: isHomePage ? "none" : "1px solid #e5e5e5",
        boxShadow: isHomePage ? "none" : "0 2px 10px rgba(0,0,0,0.05)",
      }}
    >
      <nav
        className={`flex items-center justify-between w-full ${
          isHomePage ? "py-3 md:py-4" : "py-2 md:py-2.5"
        }`}
      >
        {/* ✅ Left-Aligned Logo */}
        <Link
          to="/"
          className="flex items-center space-x-3 whitespace-nowrap group pl-0 ml-0"
        >
          <img
            src="/images/logo1.png"
            alt="A1 Home Interior Logo"
            className={`object-contain transition-transform duration-300 group-hover:scale-105 ${
              isHomePage ? "h-16 md:h-24" : "h-10 md:h-14"
            }`}
          />
          <span
            className={`font-bold tracking-wide transition-all duration-300 group-hover:opacity-90 ${
              isHomePage ? "text-3xl md:text-4xl" : "text-2xl md:text-3xl"
            }`}
            style={{
              fontFamily: "'Playfair Display', serif",
              backgroundImage: isHomePage
                ? "linear-gradient(90deg, #fff6d0 0%, #f5d76e 45%, #eac85d 90%)"
                : "linear-gradient(90deg, #333 0%, #000 100%)",
              WebkitBackgroundClip: "text",
              color: "transparent",
            }}
          >
            A1 Home Interior
          </span>
        </Link>

        {/* ✅ Desktop Navigation */}
        <div className="hidden md:flex items-center space-x-8 mr-6">
          {navigation.map((item) => (
            <Link
              key={item.name}
              to={item.path}
              className={`relative text-lg font-medium transition-all duration-200 ${
                isActive(item.path)
                  ? "text-[#d4af37]"
                  : isHomePage
                  ? "text-white hover:text-[#f9e4b7]"
                  : "text-black hover:text-[#d4af37]"
              }`}
              style={{
                fontFamily: "'Poppins', sans-serif",
              }}
            >
              {item.name}
              {isActive(item.path) && (
                <span className="absolute bottom-[-6px] left-0 w-full h-[2px] bg-gradient-to-r from-[#d4af37] to-[#f5d76e] rounded-full"></span>
              )}
            </Link>
          ))}
        </div>

        {/* ✅ Contact + Get Quote */}
        <div className="hidden md:flex items-center space-x-6 pr-5">
          <a
            href="tel:+918660090946"
            className={`flex items-center space-x-2 text-lg font-medium transition-all duration-200 ${
              isHomePage
                ? "text-white hover:text-[#f9e4b7]"
                : "text-black hover:text-[#d4af37]"
            }`}
            style={{
              fontFamily: "'Poppins', sans-serif",
            }}
          >
            <PhoneIcon
              className={`h-6 w-6 ${
                isHomePage ? "text-[#f9e4b7]" : "text-[#d4af37]"
              }`}
            />
            <span>+91 86600 90946</span>
          </a>

          <Link
            to="/contact"
            className={`px-6 py-2 rounded-lg font-semibold text-base border ${
              isHomePage
                ? "border-[#f9e4b7] text-[#f9e4b7] hover:bg-[#f9e4b7] hover:text-black"
                : "border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-white"
            } transition-all duration-300 shadow-md hover:scale-105`}
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            Get Quote
          </Link>
        </div>

        {/* ✅ Mobile Menu Button */}
        <button
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          className="md:hidden p-2 mr-3 rounded-lg transition-colors"
          aria-label="Toggle menu"
        >
          {isMenuOpen ? (
            <XMarkIcon
              className={`h-7 w-7 ${
                isHomePage ? "text-[#f9e4b7]" : "text-black"
              }`}
            />
          ) : (
            <Bars3Icon
              className={`h-7 w-7 ${
                isHomePage ? "text-[#f9e4b7]" : "text-black"
              }`}
            />
          )}
        </button>
      </nav>

      {/* ✅ Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className={`md:hidden pb-5 border-t ${
              isHomePage
                ? "border-gray-700 bg-black/85"
                : "border-gray-200 bg-white"
            } backdrop-blur-md rounded-b-2xl shadow-xl`}
          >
            <div className="flex flex-col space-y-3 pt-3 px-5">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.path}
                  className={`text-base font-medium py-2 transition-colors ${
                    isActive(item.path)
                      ? "text-[#d4af37]"
                      : isHomePage
                      ? "text-gray-300 hover:text-[#f9e4b7]"
                      : "text-black hover:text-[#d4af37]"
                  }`}
                  style={{ fontFamily: "'Poppins', sans-serif" }}
                >
                  {item.name}
                </Link>
              ))}

              <a
                href="tel:+918660090946"
                className={`flex items-center space-x-2 text-base font-medium py-2 ${
                  isHomePage
                    ? "text-gray-300 hover:text-[#f9e4b7]"
                    : "text-black hover:text-[#d4af37]"
                }`}
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                <PhoneIcon
                  className={`h-5 w-5 ${
                    isHomePage ? "text-[#f9e4b7]" : "text-[#d4af37]"
                  }`}
                />
                <span>+91 86600 90946</span>
              </a>

              <Link
                to="/contact"
                className={`px-6 py-2 rounded-lg text-center font-semibold text-sm border ${
                  isHomePage
                    ? "border-[#f9e4b7] text-[#f9e4b7] hover:bg-[#f9e4b7] hover:text-black"
                    : "border-[#d4af37] text-[#d4af37] hover:bg-[#d4af37] hover:text-white"
                } transition-all duration-300 shadow-md`}
                style={{ fontFamily: "'Poppins', sans-serif" }}
              >
                Get Quote
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Header

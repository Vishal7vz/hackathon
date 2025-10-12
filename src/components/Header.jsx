import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaBars, FaTimes } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { isDark } = useTheme()

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navItems = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'Contact', href: '#contact' }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3
      }
    }
  }

  const itemVariants = {
    hidden: { y: -50, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.8,
        ease: "easeOut"
      }
    }
  }

  return (
      <header 
        id="home"
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled 
            ? (isDark ? 'bg-dark/95 backdrop-blur-md' : 'bg-white/95 backdrop-blur-md') 
            : 'bg-transparent'
        }`}
      >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex justify-between items-center">
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
          >
            <img src="/images/logo.png" alt="Logo" className="w-40 h-auto" />
          </motion.div>

          {/* Desktop Menu */}
          <motion.ul 
            className="hidden md:flex space-x-8"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
          >
            {navItems.map((item, index) => (
              <motion.li key={item.name} variants={itemVariants}>
                <a
                  href={item.href}
                  className="text-white hover:text-primary transition-colors duration-300 font-medium text-lg relative group"
                >
                  {item.name}
                  <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-primary transition-all duration-300 group-hover:w-full"></span>
                </a>
              </motion.li>
            ))}
          </motion.ul>

          {/* Mobile Menu Button */}
          <motion.button
            className="md:hidden text-white text-2xl"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            whileTap={{ scale: 0.95 }}
          >
            {isMenuOpen ? <FaTimes /> : <FaBars />}
          </motion.button>
        </div>

        {/* Mobile Menu */}
        <motion.div
          className={`md:hidden absolute top-full left-0 w-full bg-dark/95 backdrop-blur-md transition-all duration-300 ${
            isMenuOpen ? 'opacity-100 visible' : 'opacity-0 invisible'
          }`}
          initial={false}
          animate={{
            height: isMenuOpen ? 'auto' : 0,
            opacity: isMenuOpen ? 1 : 0
          }}
        >
          <ul className="py-4 space-y-4">
            {navItems.map((item, index) => (
              <motion.li
                key={item.name}
                initial={{ x: -50, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
              >
                <a
                  href={item.href}
                  className="block text-white hover:text-primary transition-colors duration-300 font-medium text-lg px-6 py-2"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item.name}
                </a>
              </motion.li>
            ))}
          </ul>
        </motion.div>
      </nav>

      {/* Hero Section */}
      <motion.section
        className="min-h-screen flex items-center justify-center relative overflow-hidden"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
        {/* Background Animation */}
        <div className={`absolute inset-0 transition-all duration-500 ${
          isDark 
            ? 'bg-gradient-to-br from-dark via-gray-900 to-dark' 
            : 'bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50'
        }`}></div>
        <div className="absolute inset-0 bg-[url('/images/background.png.jpg')] bg-cover bg-center opacity-20"></div>
        
        <div className="container mx-auto px-6 text-center relative z-10">
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-4xl mx-auto"
          >
            {/* Profile Image */}
            <motion.div
              variants={itemVariants}
              className="mb-8"
            >
              <motion.img
                src="/images/IMG-4896.jpg"
                alt="Vishal Singh"
                className="w-48 h-48 rounded-full mx-auto border-4 border-primary shadow-2xl animate-float"
                whileHover={{ scale: 1.05, rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              />
            </motion.div>

            {/* Title */}
            <motion.div variants={itemVariants} className="mb-6">
              <p className="text-2xl md:text-3xl text-light mb-4 font-light">
                SOFTWARE DEVELOPER
              </p>
              <h1 className={`text-4xl md:text-6xl font-bold mb-4 transition-colors duration-500 ${
                isDark ? 'text-white' : 'text-gray-800'
              }`}>
                Hi, I'm <span className="text-primary">Vishal</span>
              </h1>
              <p className="text-xl md:text-2xl text-light">
                From India
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              variants={itemVariants}
              className="flex flex-col sm:flex-row gap-4 justify-center items-center"
            >
              <motion.a
                href="#portfolio"
                className="bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors duration-300 shadow-lg hover:shadow-primary/25"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                View My Work
              </motion.a>
              <motion.a
                href="#contact"
                className="border-2 border-primary text-primary px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary hover:text-white transition-all duration-300"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Get In Touch
              </motion.a>
            </motion.div>
          </motion.div>
        </div>

        {/* Spiderman Wave Animation */}
        <motion.div
          className="absolute bottom-10 right-10 w-24 h-24 opacity-30"
          animate={{
            y: [0, -30, 0],
            rotate: [0, 15, 0],
            scale: [1, 1.1, 1]
          }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-full h-full bg-gradient-to-br from-primary to-red-600 rounded-full shadow-lg"></div>
        </motion.div>

        {/* Additional Spiderman Web Lines */}
        <motion.div
          className="absolute top-20 right-20 w-32 h-32 opacity-20"
          animate={{
            rotate: [0, 360],
            scale: [1, 1.2, 1]
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <div className="w-full h-full border-2 border-primary rounded-full"></div>
        </motion.div>

        <motion.div
          className="absolute top-40 right-40 w-16 h-16 opacity-25"
          animate={{
            y: [0, -15, 0],
            rotate: [0, -10, 0]
          }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <div className="w-full h-full bg-primary/50 rounded-full"></div>
        </motion.div>

        {/* Spiderman Web Pattern */}
        <motion.div
          className="absolute top-0 right-0 w-64 h-64 opacity-10"
          animate={{
            rotate: [0, 180, 360]
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }}
        >
          <svg viewBox="0 0 200 200" className="w-full h-full">
            <defs>
              <pattern id="web" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
                <circle cx="20" cy="20" r="1" fill="#ff004f" opacity="0.3"/>
                <line x1="0" y1="20" x2="40" y2="20" stroke="#ff004f" strokeWidth="0.5" opacity="0.2"/>
                <line x1="20" y1="0" x2="20" y2="40" stroke="#ff004f" strokeWidth="0.5" opacity="0.2"/>
              </pattern>
            </defs>
            <rect width="200" height="200" fill="url(#web)"/>
          </svg>
        </motion.div>
      </motion.section>
    </header>
  )
}

export default Header

import React from 'react'
import { motion } from 'framer-motion'
import { FaHeart, FaGithub, FaLinkedin, FaTwitter, FaInstagram } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'

const Footer = () => {
  const { isDark } = useTheme()
  
  const socialLinks = [
    { icon: FaGithub, href: 'https://github.com/Vishal7vz', label: 'GitHub' },
    { icon: FaLinkedin, href: '#', label: 'LinkedIn' },
    { icon: FaTwitter, href: 'https://x.com/vishalsingh7z?s=11', label: 'Twitter' },
    { icon: FaInstagram, href: 'https://www.instagram.com/vishal7.z?igsh=Nml0aDA2NWRjb3Nz', label: 'Instagram' }
  ]

  const quickLinks = [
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
        staggerChildren: 0.1
      }
    }
  }

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        duration: 0.6,
        ease: "easeOut"
      }
    }
  }

  return (
    <footer className={`transition-all duration-500 border-t ${
      isDark 
        ? 'bg-dark border-gray-800' 
        : 'bg-gradient-to-r from-gray-50 to-blue-50 border-gray-200'
    }`}>
      <div className="container mx-auto px-6 py-12">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            {/* Brand Section */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h3 className={`text-2xl font-bold transition-colors duration-500 ${
                isDark ? 'text-white' : 'text-gray-800'
              }`}>Vishal Singh</h3>
              <p className="text-light leading-relaxed">
                Passionate software developer creating innovative solutions with modern technologies. 
                Let's build something amazing together.
              </p>
              <div className="flex space-x-4">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 bg-secondary/50 rounded-full flex items-center justify-center text-light hover:text-primary hover:bg-primary/20 transition-all duration-300"
                    whileHover={{ scale: 1.1, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    initial={{ opacity: 0, scale: 0 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <social.icon className="text-lg" />
                  </motion.a>
                ))}
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Quick Links</h4>
              <ul className="space-y-2">
                {quickLinks.map((link, index) => (
                  <motion.li
                    key={link.name}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <a
                      href={link.href}
                      className="text-light hover:text-primary transition-colors duration-300"
                    >
                      {link.name}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            {/* Contact Info */}
            <motion.div variants={itemVariants} className="space-y-4">
              <h4 className="text-lg font-semibold text-white">Get In Touch</h4>
              <div className="space-y-2">
                <p className="text-light">
                  <span className="text-primary">Email:</span> vishalsingh7vz@gmail.com
                </p>
                <p className="text-light">
                  <span className="text-primary">Phone:</span> +91 7355091752
                </p>
                <p className="text-light">
                  <span className="text-primary">Location:</span> India
                </p>
              </div>
            </motion.div>
          </div>

          {/* Bottom Section */}
          <motion.div
            variants={itemVariants}
            className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0"
          >
            <p className="text-light text-center md:text-left">
              Copyright © 2024 Vishal Singh. All rights reserved.
            </p>
            
            <motion.div
              className="flex items-center space-x-2 text-light"
              whileHover={{ scale: 1.05 }}
            >
              <span>Made with</span>
              <motion.span
                className="text-primary"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 1, repeat: Infinity }}
              >
                <FaHeart />
              </motion.span>
              <span>by Vishal</span>
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer

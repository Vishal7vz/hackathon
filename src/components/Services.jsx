import React from 'react'
import { motion } from 'framer-motion'
import { FaCode, FaPenNib, FaGamepad, FaVideo } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'

const Services = () => {
  const { isDark } = useTheme()
  
  const services = [
    {
      icon: FaCode,
      title: 'Web Development',
      description: 'I can develop web applications using the latest technologies such as React, Angular, Node.js.',
      color: 'from-blue-500 to-cyan-500'
    },
    {
      icon: FaPenNib,
      title: 'UI/UX Design',
      description: 'I can design web and mobile applications using Figma and Adobe XD.',
      color: 'from-purple-500 to-pink-500'
    },
    {
      icon: FaGamepad,
      title: 'Game Development',
      description: 'I can develop mobile games using Unity and Unreal Engine.',
      color: 'from-green-500 to-emerald-500'
    },
    {
      icon: FaVideo,
      title: 'Video Editing',
      description: 'I can edit videos using Adobe Premiere Pro and After Effects.',
      color: 'from-red-500 to-orange-500'
    }
  ]

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  }

  const itemVariants = {
    hidden: { y: 50, opacity: 0 },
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
    <section id="services" className={`py-20 transition-all duration-500 ${
      isDark ? 'bg-secondary' : 'bg-gradient-to-br from-purple-50 to-pink-50'
    }`}>
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="max-w-6xl mx-auto"
        >
          <motion.div variants={itemVariants} className="text-center mb-16">
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 transition-colors duration-500 ${
              isDark ? 'text-white' : 'text-gray-800'
            }`}>
              My <span className="text-primary">Services</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
            <p className="text-light text-lg max-w-2xl mx-auto">
              I offer a wide range of services to help bring your ideas to life
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                variants={itemVariants}
                whileHover={{ 
                  y: -10,
                  scale: 1.05,
                  transition: { duration: 0.3 }
                }}
                className="group"
              >
                <div className="bg-dark/50 backdrop-blur-sm rounded-2xl p-8 h-full border border-gray-800 hover:border-primary/50 transition-all duration-300 group-hover:shadow-2xl group-hover:shadow-primary/10">
                  {/* Icon */}
                  <motion.div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}
                    whileHover={{ rotate: 10 }}
                  >
                    <service.icon className="text-white text-2xl" />
                  </motion.div>

                  {/* Content */}
                  <h3 className="text-xl font-bold mb-4 text-white group-hover:text-primary transition-colors duration-300">
                    {service.title}
                  </h3>
                  
                  <p className="text-light leading-relaxed mb-6">
                    {service.description}
                  </p>

                  {/* Learn More Button */}
                  <motion.a
                    href="#contact"
                    className="inline-flex items-center text-primary font-semibold hover:text-white transition-colors duration-300"
                    whileHover={{ x: 5 }}
                  >
                    Learn More
                    <motion.span
                      className="ml-2"
                      animate={{ x: [0, 5, 0] }}
                      transition={{ duration: 1.5, repeat: Infinity }}
                    >
                      →
                    </motion.span>
                  </motion.a>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Additional Info with Spiderman Wave */}
          <motion.div
            variants={itemVariants}
            className="mt-16 text-center relative"
          >
            <div className="bg-gradient-to-r from-primary/10 to-transparent rounded-2xl p-8 border border-primary/20 relative overflow-hidden">
              {/* Spiderman Wave Background Elements */}
              <motion.div
                className="absolute top-4 right-4 w-16 h-16 bg-primary/20 rounded-full animate-spiderman-wave"
                animate={{
                  y: [0, -10, 0],
                  rotate: [0, 15, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute bottom-4 left-4 w-12 h-12 bg-primary/30 rounded-full animate-web-pulse"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [0.3, 0.6, 0.3]
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              
              <h3 className="text-2xl font-bold mb-4 text-white relative z-10">
                Ready to Work Together?
              </h3>
              <p className="text-light mb-6 max-w-2xl mx-auto relative z-10">
                Let's discuss your project and see how I can help bring your vision to life with cutting-edge technology and creative solutions.
              </p>
              <motion.a
                href="#contact"
                className="inline-block bg-primary text-white px-8 py-4 rounded-full font-semibold text-lg hover:bg-primary/90 transition-colors duration-300 shadow-lg hover:shadow-primary/25 relative z-10"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                Start a Project
              </motion.a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}

export default Services

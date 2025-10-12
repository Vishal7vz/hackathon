import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { useTheme } from '../context/ThemeContext'

const About = () => {
  const [activeTab, setActiveTab] = useState('skills')
  const { isDark } = useTheme()

  const tabs = [
    { id: 'skills', label: 'Skills' },
    { id: 'experience', label: 'Experience' },
    { id: 'education', label: 'Education' }
  ]

  const skillsData = [
    { title: 'Software Developer', description: 'Develop Web Applications' },
    { title: 'UI/UX Designer', description: 'Designing Web Applications' },
    { title: 'Game Developer', description: 'Developing Mobile Games' },
    { title: 'Video Editor', description: 'Editing Videos' }
  ]

  const experienceData = [
    { period: '2022-2022', description: 'Worked as a software developer freelancer at Fiverr company' },
    { period: '2022-2023', description: 'Worked as a UI/UX Designer at ABC company' },
    { period: '2023-2024', description: 'Working as a web developer at PQR company' },
    { period: '2024-2025', description: 'WON HACKATHON AT SIH' }
  ]

  const educationData = [
    { period: '2020-2024', description: 'Bachelor of Technology in Computer Science' },
    { period: '2018-2020', description: 'Higher Secondary Education' },
    { period: '2016-2018', description: 'Secondary Education' }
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

  const getTabContent = () => {
    switch (activeTab) {
      case 'skills':
        return skillsData
      case 'experience':
        return experienceData
      case 'education':
        return educationData
      default:
        return skillsData
    }
  }

  return (
    <section id="about" className={`py-20 transition-all duration-500 ${
      isDark ? 'bg-dark' : 'bg-gradient-to-br from-blue-50 to-purple-50'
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
              About <span className="text-primary">Me</span>
            </h2>
            <div className="w-24 h-1 bg-primary mx-auto mb-8"></div>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left Column - Image */}
            <motion.div
              variants={itemVariants}
              className="relative"
            >
              <motion.div
                className="relative z-10"
                whileHover={{ scale: 1.05 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <img
                  src="/images/IMG-4896.jpg"
                  alt="Vishal Singh"
                  className="w-full max-w-md mx-auto rounded-2xl shadow-2xl"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent rounded-2xl"></div>
              </motion.div>
              
              {/* Spiderman Wave Elements */}
              <motion.div
                className="absolute -top-4 -right-4 w-20 h-20 bg-gradient-to-br from-primary to-red-600 rounded-full shadow-lg animate-spiderman-wave"
                animate={{
                  y: [0, -15, 0],
                  rotate: [0, 10, 0],
                  scale: [1, 1.1, 1]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary/50 rounded-full animate-web-pulse"
                animate={{
                  y: [0, 10, 0],
                  rotate: [0, -10, 0]
                }}
                transition={{
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute top-10 -left-8 w-12 h-12 bg-primary/30 rounded-full animate-web-spin"
                animate={{
                  rotate: [0, 360],
                  scale: [1, 1.2, 1]
                }}
                transition={{
                  duration: 8,
                  repeat: Infinity,
                  ease: "linear"
                }}
              />
            </motion.div>

            {/* Right Column - Content */}
            <motion.div variants={itemVariants} className="space-y-8">
              <div>
                <p className="text-light text-lg leading-relaxed mb-6">
                  I am Vishal, 18 years old, an enthusiastic and self-taught software developer with a strong foundation in programming languages such as Python, JavaScript, C++, React, C, and Java. I have developed several projects such as web applications and mobile games, and I also have a strong hold on UI/UX design and VFX.
                </p>
              </div>

              {/* Tabs */}
              <div className="space-y-6">
                <div className="flex flex-wrap gap-4">
                  {tabs.map((tab) => (
                    <motion.button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-6 py-3 rounded-full font-semibold transition-all duration-300 ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'bg-secondary text-light hover:bg-primary/20'
                      }`}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      {tab.label}
                    </motion.button>
                  ))}
                </div>

                {/* Tab Content */}
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5 }}
                  className="bg-secondary/50 rounded-2xl p-6"
                >
                  <ul className="space-y-4">
                    {getTabContent().map((item, index) => (
                      <motion.li
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start space-x-4"
                      >
                        <div className="w-2 h-2 bg-primary rounded-full mt-3 flex-shrink-0"></div>
                        <div>
                          <span className="text-primary font-semibold">
                            {item.title || item.period}
                          </span>
                          <br />
                          <span className="text-light">
                            {item.description}
                          </span>
                        </div>
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About

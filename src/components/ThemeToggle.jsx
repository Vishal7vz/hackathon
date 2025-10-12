import React from 'react'
import { motion } from 'framer-motion'
import { FaSun, FaMoon } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'

const ThemeToggle = () => {
  const { isDark, toggleTheme } = useTheme()

  return (
    <motion.button
      onClick={toggleTheme}
      className="fixed top-6 right-6 z-50 w-14 h-14 rounded-full bg-gradient-to-r from-yellow-400 to-orange-500 dark:from-blue-600 dark:to-purple-700 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      animate={{
        rotate: isDark ? 180 : 0,
        scale: [1, 1.1, 1]
      }}
      transition={{
        rotate: { duration: 0.5, ease: "easeInOut" },
        scale: { duration: 0.3 }
      }}
    >
      <motion.div
        className="relative w-8 h-8"
        animate={{
          rotate: isDark ? 180 : 0
        }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
      >
        {isDark ? (
          <FaMoon className="text-white text-xl" />
        ) : (
          <FaSun className="text-white text-xl" />
        )}
      </motion.div>
      
      {/* Glow effect */}
      <motion.div
        className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400/30 to-orange-500/30 dark:from-blue-600/30 dark:to-purple-700/30"
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.5, 0.8, 0.5]
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
      />
    </motion.button>
  )
}

export default ThemeToggle

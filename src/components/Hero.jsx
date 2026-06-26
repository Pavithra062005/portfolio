import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { siteMeta } from '../data'

function TypewriterEffect() {
  const titles = ['Full Stack Developer', 'React Developer', 'Computer Science Student']
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [forward, setForward] = useState(true)

  useEffect(() => {
    if (forward) {
      if (subIndex < titles[index].length) {
        const timeout = setTimeout(() => setSubIndex(s => s + 1), 100)
        return () => clearTimeout(timeout)
      }
      const wait = setTimeout(() => setForward(false), 2000)
      return () => clearTimeout(wait)
    } else {
      if (subIndex > 0) {
        const timeout = setTimeout(() => setSubIndex(s => s - 1), 50)
        return () => clearTimeout(timeout)
      }
      setForward(true)
      setIndex(i => (i + 1) % titles.length)
    }
  }, [subIndex, forward, index, titles])

  return (
    <p className="text-2xl md:text-3xl text-[#8B5CF6] font-medium">
      {titles[index].substring(0, subIndex)}
      <span className="animate-pulse">|</span>
    </p>
  )
}

function FloatingIcon({ icon, delay, x, y }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0 }}
      animate={{ 
        opacity: [0.3, 0.7, 0.3],
        scale: [1, 1.1, 1],
        y: [0, -20, 0]
      }}
      transition={{
        duration: 3,
        delay,
        repeat: Infinity,
        repeatType: 'reverse'
      }}
      className="absolute text-4xl text-[#8B5CF6]/30"
      style={{ left: x, top: y }}
    >
      {icon}
    </motion.div>
  )
}

export default function Hero(){
  return (
    <section id="home" className="min-h-[90vh] flex items-center py-8 relative overflow-hidden">
      {/* Floating Particles Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-[#8B5CF6]/20 rounded-full"
            initial={{
              x: Math.random() * 100 + '%',
              y: Math.random() * 100 + '%',
              opacity: 0
            }}
            animate={{
              y: [0, -100, 0],
              opacity: [0, 0.5, 0]
            }}
            transition={{
              duration: 5 + Math.random() * 5,
              delay: Math.random() * 2,
              repeat: Infinity,
              repeatType: 'reverse'
            }}
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`
            }}
          />
        ))}
      </div>

      <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-10">
        <motion.div 
          initial={{opacity: 0, x: -50}}
          animate={{opacity: 1, x: 0}}
          transition={{duration: 0.8}}
          className="space-y-8">
          {/* Glassmorphism Card */}
          <div className="glass-card p-8 backdrop-blur-xl">
            <p className="text-gray-400 text-xl mb-2">{siteMeta.subtitle}</p>
            <h1 className="text-6xl md:text-7xl lg:text-8xl font-bold text-white mb-4 leading-tight">
              {siteMeta.name}
            </h1>
            <TypewriterEffect />
            <p className="text-gray-300 text-lg md:text-xl leading-relaxed max-w-2xl mt-6">
              Final-year Computer Science Engineering student passionate about web development, software engineering, and innovative technology solutions. Skilled in React.js, Java, Python, MySQL, and modern web technologies.
            </p>
            
            <div className="flex flex-wrap gap-4 mt-8">
              <a href="/resume.pdf" download className="px-8 py-4 bg-[#8B5CF6] text-white rounded-xl  hover:bg-[#7C3AED] transition-all font-medium text-lg shadow-lg shadow-[#8B5CF6]/30">
                Download Resume
              </a>
              <a href="#contact" className="px-8 py-4 border-2 border-[#8B5CF6] text-[#8B5CF6] rounded-xl hover:bg-[#8B5CF6]/10 transition-all font-medium text-lg">
                Contact Me
              </a>
            </div>

            <div className="flex gap-8 mt-6">
              <a href={siteMeta.contact.linkedin} className="text-gray-400 hover:text-[#8B5CF6] transition-colors text-2xl">LinkedIn</a>
              <a href={siteMeta.contact.github} className="text-gray-400 hover:text-[#8B5CF6] transition-colors text-2xl">GitHub</a>
              <a href={siteMeta.contact.leetcode} className="text-gray-400 hover:text-[#8B5CF6] transition-colors text-2xl">LeetCode</a>
            </div>
          </div>

          {/* Statistics Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <motion.div 
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.3}}
              className="glass-card p-4 text-center hover:scale-105 transition-transform"
            >
              <p className="text-3xl font-bold text-[#8B5CF6]">3+</p>
              <p className="text-gray-300 text-sm">Projects</p>
            </motion.div>
            <motion.div 
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.4}}
              className="glass-card p-4 text-center hover:scale-105 transition-transform"
            >
              <p className="text-3xl font-bold text-[#8B5CF6]">2</p>
              <p className="text-gray-300 text-sm">Internships</p>
            </motion.div>
            <motion.div 
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.5}}
              className="glass-card p-4 text-center hover:scale-105 transition-transform"
            >
              <p className="text-3xl font-bold text-[#8B5CF6]">4+</p>
              <p className="text-gray-300 text-sm">Certifications</p>
            </motion.div>
            <motion.div 
              initial={{opacity: 0, y: 20}}
              animate={{opacity: 1, y: 0}}
              transition={{delay: 0.6}}
              className="glass-card p-4 text-center hover:scale-105 transition-transform"
            >
              <p className="text-3xl font-bold text-[#8B5CF6]">Final</p>
              <p className="text-gray-300 text-sm">Year CSE</p>
            </motion.div>
          </div>
        </motion.div>

        <motion.div 
          initial={{opacity: 0, scale: 0.8}}
          animate={{opacity: 1, scale: 1}}
          transition={{duration: 0.8, delay: 0.2}}
          className="relative flex justify-center items-center">
          {/* Floating Tech Icons */}
          <FloatingIcon icon="⚛️" delay={0} x="10%" y="20%" />
          <FloatingIcon icon="☕" delay={0.5} x="80%" y="15%" />
          <FloatingIcon icon="🐍" delay={1} x="15%" y="70%" />
          <FloatingIcon icon="🍃" delay={1.5} x="75%" y="75%" />
          <FloatingIcon icon="💻" delay={2} x="5%" y="45%" />
          
          <div className="relative">
            {/* Gradient Glow */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#8B5CF6] to-[#6366F1] rounded-full blur-3xl opacity-40 animate-pulse"></div>
            <div className="relative w-80 h-80 md:w-96 md:h-96 lg:w-[28rem] lg:h-[28rem] rounded-full border-4 border-[#8B5CF6] purple-glow overflow-hidden">
              <img src="/photo.jpeg" alt="Profile" className="w-full h-full object-cover" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

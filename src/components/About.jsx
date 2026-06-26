import React from 'react'
import { motion } from 'framer-motion'
import { about } from '../data'

export default function About(){
  return (
    <section id="about" className="py-24">
      <motion.div 
        initial={{opacity: 0, y: 30}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.6}}
        className="space-y-8">
        <h2 className="text-4xl font-bold text-white text-center">About Me</h2>
        <p className="text-gray-400 text-center text-lg max-w-3xl mx-auto">
          Get to know more about my background, career goals, strengths, and interests
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <motion.div 
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{delay: 0.1}}
            className="glass-card p-8 hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-[#8B5CF6]/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">👤</span>
            </div>
            <h3 className="text-2xl font-bold text-[#8B5CF6] mb-4">About Me</h3>
            <p className="text-gray-300 leading-relaxed">{about.aboutMe}</p>
          </motion.div>
          
          <motion.div 
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{delay: 0.2}}
            className="glass-card p-8 hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-[#8B5CF6]/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">🎯</span>
            </div>
            <h3 className="text-2xl font-bold text-[#8B5CF6] mb-4">Career Objective</h3>
            <p className="text-gray-300 leading-relaxed">{about.careerObjective}</p>
          </motion.div>
          
          <motion.div 
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{delay: 0.3}}
            className="glass-card p-8 hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-[#8B5CF6]/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">💪</span>
            </div>
            <h3 className="text-2xl font-bold text-[#8B5CF6] mb-4">Strengths</h3>
            <ul className="text-gray-300 space-y-3">
              {about.strengths.map((strength, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#8B5CF6] rounded-full"></span>
                  {strength}
                </li>
              ))}
            </ul>
          </motion.div>
          
          <motion.div 
            initial={{opacity: 0, y: 20}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{delay: 0.4}}
            className="glass-card p-8 hover:scale-105 transition-transform">
            <div className="w-12 h-12 bg-[#8B5CF6]/20 rounded-lg flex items-center justify-center mb-4">
              <span className="text-2xl">⚡</span>
            </div>
            <h3 className="text-2xl font-bold text-[#8B5CF6] mb-4">Interests</h3>
            <ul className="text-gray-300 space-y-3">
              {about.interests.map((interest, index) => (
                <li key={index} className="flex items-center gap-3">
                  <span className="w-2 h-2 bg-[#8B5CF6] rounded-full"></span>
                  {interest}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

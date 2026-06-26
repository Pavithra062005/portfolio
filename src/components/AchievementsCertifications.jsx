import React from 'react'
import { motion } from 'framer-motion'
import { achievements, certifications } from '../data'

export default function AchievementsCertifications(){
  return (
    <section id="achievements" className="py-24">
      <motion.div 
        initial={{opacity: 0, y: 30}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.6}}
        className="space-y-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Achievements & Certifications</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Recognition and professional certifications
          </p>
        </div>
        
        <motion.div 
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{delay: 0.2}}
          className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <motion.div 
            initial={{opacity: 0, x: -30}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{delay: 0.3}}
            className="glass-card p-10 hover:scale-105 transition-transform">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#8B5CF6]/20 rounded-xl flex items-center justify-center">
                <span className="text-3xl">🏆</span>
              </div>
              <h3 className="text-3xl font-bold text-[#8B5CF6]">Achievements</h3>
            </div>
            <ul className="space-y-4">
              {achievements.map((achievement, index) => (
                <motion.li 
                  key={index}
                  initial={{opacity: 0, x: -20}}
                  whileInView={{opacity: 1, x: 0}}
                  viewport={{once: true}}
                  transition={{delay: 0.4 + index * 0.1}}
                  className="flex items-start gap-4 text-gray-300 bg-white/5 p-4 rounded-lg">
                  <span className="w-3 h-3 bg-[#8B5CF6] rounded-full mt-2 flex-shrink-0"></span>
                  {achievement}
                </motion.li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            initial={{opacity: 0, x: 30}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{delay: 0.3}}
            className="glass-card p-10 hover:scale-105 transition-transform">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#8B5CF6]/20 rounded-xl flex items-center justify-center">
                <span className="text-3xl">📜</span>
              </div>
              <h3 className="text-3xl font-bold text-[#8B5CF6]">Certifications</h3>
            </div>
            <ul className="space-y-4">
              {certifications.map((cert, index) => (
                <motion.li 
                  key={index}
                  initial={{opacity: 0, x: 20}}
                  whileInView={{opacity: 1, x: 0}}
                  viewport={{once: true}}
                  transition={{delay: 0.4 + index * 0.1}}
                  className="flex items-start gap-4 text-gray-300 bg-white/5 p-4 rounded-lg">
                  <span className="w-3 h-3 bg-[#8B5CF6] rounded-full mt-2 flex-shrink-0"></span>
                  {cert}
                </motion.li>
              ))}
            </ul>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

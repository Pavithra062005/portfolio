import React from 'react'
import { motion } from 'framer-motion'
import { internships } from '../data'

export default function Internships(){
  return (
    <section id="internships" className="py-24">
      <motion.div 
        initial={{opacity: 0, y: 30}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.6}}
        className="space-y-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Internships</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Professional experience and industry exposure
          </p>
        </div>
        
        <motion.div 
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{delay: 0.2}}
          className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {internships.map((internship, index) => (
            <motion.div 
              key={index}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{delay: 0.3 + index * 0.1}}
              className="glass-card p-10 hover:scale-105 transition-transform">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-[#8B5CF6]/20 rounded-xl flex items-center justify-center">
                  <span className="text-3xl">💼</span>
                </div>
                <div>
                  <h3 className="text-2xl font-bold text-[#8B5CF6]">{internship.title}</h3>
                  <p className="text-gray-300 text-lg">{internship.company}</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 mb-6 flex items-center gap-2">
                <span className="text-[#8B5CF6]">📅</span> {internship.period}
              </p>
              <h4 className="font-semibold text-white text-lg mb-4 flex items-center gap-2">
                <span className="text-[#8B5CF6]">📋</span> Responsibilities:
              </h4>
              <ul className="text-gray-300 space-y-3">
                {internship.responsibilities.map((resp, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-[#8B5CF6] rounded-full mt-2 flex-shrink-0"></span>
                    {resp}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

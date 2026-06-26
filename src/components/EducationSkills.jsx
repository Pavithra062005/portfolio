import React from 'react'
import { motion } from 'framer-motion'
import { education, skills } from '../data'

export default function EducationSkills(){
  return (
    <section id="education" className="py-24">
      <motion.div 
        initial={{opacity: 0, y: 30}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.6}}
        className="space-y-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Education & Skills</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            My academic background and technical expertise
          </p>
        </div>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <motion.div 
            initial={{opacity: 0, x: -30}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{delay: 0.2}}
            className="glass-card p-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#8B5CF6]/20 rounded-xl flex items-center justify-center">
                <span className="text-3xl">🎓</span>
              </div>
              <h3 className="text-3xl font-bold text-[#8B5CF6]">Education</h3>
            </div>
            <div className="space-y-8">
              {education.map((edu, index) => (
                <motion.div 
                  key={index}
                  initial={{opacity: 0, x: -20}}
                  whileInView={{opacity: 1, x: 0}}
                  viewport={{once: true}}
                  transition={{delay: 0.3 + index * 0.1}}
                  className="border-l-4 border-[#8B5CF6] pl-6 bg-white/5 p-6 rounded-r-lg">
                  <h4 className="text-xl font-semibold text-white mb-2">{edu.degree}</h4>
                  <p className="text-gray-300 text-lg mb-2">{edu.institution}</p>
                  <p className="text-sm text-gray-400 flex items-center gap-2">
                    <span className="text-[#8B5CF6]">📅</span> {edu.period}
                  </p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div 
            initial={{opacity: 0, x: 30}}
            whileInView={{opacity: 1, x: 0}}
            viewport={{once: true}}
            transition={{delay: 0.2}}
            className="glass-card p-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#8B5CF6]/20 rounded-xl flex items-center justify-center">
                <span className="text-3xl">💻</span>
              </div>
              <h3 className="text-3xl font-bold text-[#8B5CF6]">Technical Skills</h3>
            </div>
            <div className="space-y-6">
              <motion.div 
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{delay: 0.3}}
                className="bg-white/5 p-5 rounded-lg">
                <h4 className="font-semibold text-white text-lg mb-3 flex items-center gap-2">
                  <span className="text-[#8B5CF6]">⚡</span> Programming Languages
                </h4>
                <div className="flex flex-wrap gap-3">
                  {skills.programming.map((skill, index) => (
                    <span key={index} className="px-4 py-2 bg-[#8B5CF6]/20 text-[#8B5CF6] rounded-full text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{delay: 0.4}}
                className="bg-white/5 p-5 rounded-lg">
                <h4 className="font-semibold text-white text-lg mb-3 flex items-center gap-2">
                  <span className="text-[#8B5CF6]">🌐</span> Web Technologies
                </h4>
                <div className="flex flex-wrap gap-3">
                  {skills.web.map((skill, index) => (
                    <span key={index} className="px-4 py-2 bg-[#8B5CF6]/20 text-[#8B5CF6] rounded-full text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{delay: 0.5}}
                className="bg-white/5 p-5 rounded-lg">
                <h4 className="font-semibold text-white text-lg mb-3 flex items-center gap-2">
                  <span className="text-[#8B5CF6]">🗄️</span> Databases
                </h4>
                <div className="flex flex-wrap gap-3">
                  {skills.database.map((skill, index) => (
                    <span key={index} className="px-4 py-2 bg-[#8B5CF6]/20 text-[#8B5CF6] rounded-full text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{delay: 0.6}}
                className="bg-white/5 p-5 rounded-lg">
                <h4 className="font-semibold text-white text-lg mb-3 flex items-center gap-2">
                  <span className="text-[#8B5CF6]">🔧</span> Tools
                </h4>
                <div className="flex flex-wrap gap-3">
                  {skills.tools.map((skill, index) => (
                    <span key={index} className="px-4 py-2 bg-[#8B5CF6]/20 text-[#8B5CF6] rounded-full text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </motion.div>
              
              <motion.div 
                initial={{opacity: 0, y: 10}}
                whileInView={{opacity: 1, y: 0}}
                viewport={{once: true}}
                transition={{delay: 0.7}}
                className="bg-white/5 p-5 rounded-lg">
                <h4 className="font-semibold text-white text-lg mb-3 flex items-center gap-2">
                  <span className="text-[#8B5CF6]">📚</span> Core Subjects
                </h4>
                <div className="flex flex-wrap gap-3">
                  {skills.core.map((skill, index) => (
                    <span key={index} className="px-4 py-2 bg-[#8B5CF6]/20 text-[#8B5CF6] rounded-full text-sm font-medium">{skill}</span>
                  ))}
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </motion.div>
    </section>
  )
}

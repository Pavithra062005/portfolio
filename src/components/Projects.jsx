import React from 'react'
import { motion } from 'framer-motion'
import { projects } from '../data'

export default function Projects(){
  return (
    <section id="projects" className="py-24">
      <motion.div 
        initial={{opacity: 0, y: 30}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.6}}
        className="space-y-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Projects</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Showcase of my development work and technical projects
          </p>
        </div>
        
        <motion.div 
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{delay: 0.2}}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div 
              key={index}
              initial={{opacity: 0, y: 30}}
              whileInView={{opacity: 1, y: 0}}
              viewport={{once: true}}
              transition={{delay: 0.3 + index * 0.1}}
              className="glass-card p-8 hover:scale-105 transition-transform">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-12 h-12 bg-[#8B5CF6]/20 rounded-xl flex items-center justify-center">
                  <span className="text-2xl">🚀</span>
                </div>
                <h3 className="text-2xl font-bold text-[#8B5CF6]">{project.title}</h3>
              </div>
              <p className="text-gray-300 mb-6 leading-relaxed">{project.description}</p>
              <div className="mb-6">
                <p className="text-sm text-gray-400 mb-3 font-medium">Technologies:</p>
                <div className="flex flex-wrap gap-2">
                  {project.technologies.map((tech, i) => (
                    <span key={i} className="px-3 py-1.5 bg-[#8B5CF6]/20 text-[#8B5CF6] rounded-full text-sm font-medium">{tech}</span>
                  ))}
                </div>
              </div>
              <p className="text-sm text-gray-400 mb-4 flex items-center gap-2">
                <span className="text-[#8B5CF6]">👤</span> Role: {project.role}
              </p>
              <ul className="text-sm text-gray-300 space-y-2 mb-6">
                {project.features.map((feature, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <span className="w-2 h-2 bg-[#8B5CF6] rounded-full mt-2 flex-shrink-0"></span>
                    {feature}
                  </li>
                ))}
              </ul>
              <div className="flex gap-3">
                <button className="flex-1 px-4 py-3 bg-[#8B5CF6] text-white rounded-lg hover:bg-[#7C3AED] transition-colors font-medium">
                  GitHub
                </button>
                <button className="flex-1 px-4 py-3 border-2 border-[#8B5CF6] text-[#8B5CF6] rounded-lg hover:bg-[#8B5CF6]/10 transition-colors font-medium">
                  Live Demo
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>
    </section>
  )
}

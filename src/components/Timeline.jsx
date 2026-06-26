import React from 'react'
import { motion } from 'framer-motion'
import { timeline } from '../data'

export default function Timeline(){
  return (
    <section id="timeline" className="py-16">
      <h2 className="text-3xl font-bold text-white mb-8">Journey Timeline</h2>
      <motion.div 
        initial={{opacity: 0, y: 20}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.5}}
        className="glass-card p-8">
        <div className="flex flex-wrap justify-between gap-8">
          {timeline.map((item, index) => (
            <div key={index} className="flex-1 min-w-[200px] text-center">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-[#8B5CF6] flex items-center justify-center">
                <span className="text-white font-bold text-lg">{item.year}</span>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{item.title}</h3>
            </div>
          ))}
        </div>
      </motion.div>
    </section>
  )
}

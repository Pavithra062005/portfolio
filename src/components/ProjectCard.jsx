import React from 'react'
import { motion } from 'framer-motion'

export default function ProjectCard({title, desc}){
  return (
    <motion.div className="glass p-4 rounded-xl hover:scale-[1.02] transform transition"
      whileHover={{scale:1.03}}
      initial={{opacity:0, y:6}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.35}}>
      <h4 className="font-semibold">{title}</h4>
      <p className="text-sm mt-2 text-gray-200">{desc}</p>
      <div className="mt-4 flex gap-2">
        <button className="px-3 py-1 bg-accent rounded text-sm">View</button>
        <button className="px-3 py-1 border rounded text-sm">Source</button>
      </div>
    </motion.div>
  )
}

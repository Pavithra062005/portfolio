import React from 'react'
import { motion } from 'framer-motion'

export default function ProjectCard({title, subtitle, year, tech, desc, points}){
  return (
    <motion.div className="glass p-4 rounded-xl hover:scale-[1.02] transform transition"
      whileHover={{scale:1.03}}
      initial={{opacity:0, y:6}}
      whileInView={{opacity:1, y:0}}
      transition={{duration:0.35}}>
      <h4 className="font-semibold">{title}</h4>
      {subtitle && <p className="text-xs text-accent mt-1">{subtitle}</p>}
      {year && <p className="text-xs text-gray-400">{year}</p>}
      <p className="text-sm mt-2 text-gray-200">{desc}</p>
      {tech && (
        <div className="mt-2 flex flex-wrap gap-2">
          {tech.map((t, i) => (
            <span key={i} className="text-xs px-2 py-1 bg-accent/20 rounded-full">{t}</span>
          ))}
        </div>
      )}
      {points && (
        <ul className="mt-3 text-xs text-gray-300 list-disc list-inside space-y-1">
          {points.map((point, i) => (
            <li key={i}>{point}</li>
          ))}
        </ul>
      )}
      <div className="mt-4 flex gap-2">
        <button className="px-3 py-1 bg-accent rounded text-sm">View</button>
        <button className="px-3 py-1 border rounded text-sm">Source</button>
      </div>
    </motion.div>
  )
}

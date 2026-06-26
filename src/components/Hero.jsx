import React from 'react'
import { siteMeta } from '../data'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Hero(){
  return (
    <section id="home" className="pt-24 pb-12">
      <div className="flex flex-col md:flex-row items-center gap-8">
        <motion.div className="flex-1 glass p-8 rounded-2xl"
          initial={{opacity:0, y:20}}
          animate={{opacity:1, y:0}}
          transition={{duration:0.6}}>
          <h1 className="text-4xl font-extrabold">{siteMeta.name}</h1>
          <p className="mt-2 text-accent font-medium">{siteMeta.title}</p>
          <p className="mt-4 text-sm">{siteMeta.college}</p>
          <p className="mt-4 max-w-xl">{siteMeta.tagline}</p>

          <div className="mt-6 flex gap-3">
            <a href="/resume.pdf" download className="px-4 py-2 bg-white text-[#0b1530] rounded-md font-semibold">Download Resume</a>
            <a href="#contact" className="px-4 py-2 border border-white rounded-md">Contact</a>
          </div>

          <TypewriterLines />
        </motion.div>

        <motion.div className="w-48 h-48 rounded-2xl glass flex items-center justify-center"
          initial={{scale:0.9, opacity:0}}
          animate={{scale:1, opacity:1}}
          transition={{delay:0.2}}>
          <img src="/profile.svg" alt="profile" className="w-40 h-40 rounded-full object-cover" />
        </motion.div>
      </div>
    </section>
  )
}

function TypewriterLines(){
  const lines = ["Full Stack Web Apps.", "AI-driven solutions.", "User-centered products."]
  const [index, setIndex] = useState(0)
  const [subIndex, setSubIndex] = useState(0)
  const [forward, setForward] = useState(true)

  useEffect(()=>{
    if (index >= lines.length) return
    if (forward){
      if (subIndex < lines[index].length){
        const timeout = setTimeout(()=> setSubIndex(s=>s+1), 80)
        return ()=> clearTimeout(timeout)
      }
      const wait = setTimeout(()=> setForward(false), 1200)
      return ()=> clearTimeout(wait)
    } else {
      if (subIndex > 0){
        const timeout = setTimeout(()=> setSubIndex(s=>s-1), 40)
        return ()=> clearTimeout(timeout)
      }
      setForward(true)
      setIndex(i=> (i+1) % lines.length)
    }
  },[subIndex, forward, index, lines])

  return (
    <p className="mt-6 text-sm text-gray-300">I build <span className="text-white font-semibold">{lines[index].substring(0, subIndex)}<span className="text-accent">|</span></span></p>
  )
}

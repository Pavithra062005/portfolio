import React from 'react'
import { motion } from 'framer-motion'

export default function About(){
  return (
    <section id="about" className="mt-12">
      <motion.div className="glass p-6 rounded-2xl"
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.5}}>
        <h2 className="text-2xl font-bold">About Me</h2>
        <p className="mt-3 text-sm">Final-year Computer Science Engineering student. Interested in Full Stack Development, Artificial Intelligence, Web Technologies, and Software Engineering. Strong problem-solving and teamwork abilities. Passionate about building real-world technology solutions.</p>
      </motion.div>
    </section>
  )
}

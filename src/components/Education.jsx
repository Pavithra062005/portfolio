import React from 'react'
import { motion } from 'framer-motion'

export default function Education(){
  return (
    <section id="education" className="mt-8">
      <motion.div className="glass p-6 rounded-2xl"
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.5}}>
        <h3 className="text-xl font-semibold">Education</h3>
        <div className="mt-3">
          <p className="font-medium">B.Tech Computer Science and Engineering</p>
          <p className="text-sm">Sri Venkateshwaraa College of Engineering and Technology — Final Year</p>
        </div>
      </motion.div>
    </section>
  )
}

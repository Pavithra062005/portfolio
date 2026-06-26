import React from 'react'
import { skills } from '../data'
import { motion } from 'framer-motion'

function SkillTag({label}){
  return <span className="px-3 py-1 bg-white/6 rounded-full text-sm">{label}</span>
}

export default function Skills(){
  return (
    <section id="skills" className="mt-8">
      <motion.div className="glass p-6 rounded-2xl"
        initial={{opacity:0}}
        whileInView={{opacity:1}}
        transition={{duration:0.5}}>
        <h3 className="text-xl font-semibold">Skills</h3>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <h4 className="font-medium">Programming Languages</h4>
            <div className="mt-2 flex flex-wrap gap-2">{skills.languages.map(s=> <SkillTag key={s} label={s} />)}</div>
          </div>
          <div>
            <h4 className="font-medium">Frontend</h4>
            <div className="mt-2 flex flex-wrap gap-2">{skills.frontend.map(s=> <SkillTag key={s} label={s} />)}</div>
          </div>
          <div>
            <h4 className="font-medium">Backend</h4>
            <div className="mt-2 flex flex-wrap gap-2">{skills.backend.map(s=> <SkillTag key={s} label={s} />)}</div>
          </div>
          <div>
            <h4 className="font-medium">Database & Tools</h4>
            <div className="mt-2 flex flex-wrap gap-2">{[...skills.database,...skills.tools].map(s=> <SkillTag key={s} label={s} />)}</div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

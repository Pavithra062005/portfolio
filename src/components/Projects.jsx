import React from 'react'
import { projects } from '../data'
import ProjectCard from './ProjectCard'

export default function Projects(){
  return (
    <section id="projects" className="mt-8">
      <div className="glass p-6 rounded-2xl">
        <h3 className="text-xl font-semibold">Projects</h3>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {projects.map(p=> <ProjectCard key={p.title} title={p.title} desc={p.desc} />)}
        </div>
      </div>
    </section>
  )
}

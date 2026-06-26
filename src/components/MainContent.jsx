import React from 'react'
import About from './About'
import Education from './Education'
import Skills from './Skills'
import Experience from './Experience'
import Projects from './Projects'
import Achievements from './Achievements'
import Certifications from './Certifications'

export default function MainContent(){
  return (
    <main className="ml-80 flex-1 p-12 bg-white text-gray-800">
      <About />
      <Education />
      <Skills />
      <Experience />
      <Projects />
      <Achievements />
      <Certifications />
    </main>
  )
}

import React from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import EducationSkills from './components/EducationSkills'
import Projects from './components/Projects'
import Internships from './components/Internships'
import AchievementsCertifications from './components/AchievementsCertifications'
import Contact from './components/Contact'

export default function App(){
  return (
    <div className="min-h-screen bg-[#0B1220]">
      <Navbar />
      <main className="w-[95%] mx-auto pt-20">
        <Hero />
        <About />
        <EducationSkills />
        <Projects />
        <Internships />
        <AchievementsCertifications />
        <Contact />
      </main>
    </div>
  )
}

import React, { useState, useEffect } from 'react'

const links = [
  {to:'#home', label:'Home'},
  {to:'#about', label:'About'},
  {to:'#education', label:'Education'},
  {to:'#skills', label:'Skills'},
  {to:'#projects', label:'Projects'},
  {to:'#internships', label:'Internships'},
  {to:'#achievements', label:'Achievements'},
  {to:'#contact', label:'Contact'}
]

export default function Navbar(){
  const [activeSection, setActiveSection] = useState('home')

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map(l => l.to.substring(1))
      const scrollPosition = window.scrollY + 100

      for (const section of sections) {
        const element = document.getElementById(section)
        if (element) {
          const { offsetTop, offsetHeight } = element
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section)
            break
          }
        }
      }
    }

    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0B1220]/80 backdrop-blur-xl border-b border-white/10">
      <div className="w-[95%] mx-auto px-4 py-4 flex items-center justify-between">
        <a href="#home" className="font-bold text-xl text-white hover:text-[#8B5CF6] transition-colors">K. Pavithra</a>
        
        <div className="hidden md:flex gap-3">
          {links.map(l => {
            const isActive = activeSection === l.to.substring(1)
            return (
              <a 
                key={l.to} 
                href={l.to}
                className={`
                  px-[18px] py-[10px] rounded-full text-sm font-medium transition-all duration-300
                  ${isActive 
                    ? 'bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white shadow-lg shadow-[#8B5CF6]/30' 
                    : 'bg-white/5 border border-[#8B5CF6]/30 text-gray-300 hover:bg-gradient-to-r hover:from-[#8B5CF6] hover:to-[#7C3AED] hover:text-white hover:border-transparent hover:shadow-lg hover:shadow-[#8B5CF6]/30 hover:scale-105'
                  }
                `}
              >
                {l.label}
              </a>
            )
          })}
        </div>
        
        <a 
          href="#contact" 
          className="px-6 py-3 bg-gradient-to-r from-[#8B5CF6] to-[#7C3AED] text-white rounded-full font-medium shadow-lg shadow-[#8B5CF6]/30 hover:shadow-xl hover:shadow-[#8B5CF6]/40 hover:scale-105 transition-all duration-300"
        >
          Contact Me
        </a>
      </div>
    </nav>
  )
}

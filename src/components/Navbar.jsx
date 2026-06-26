import React from 'react'
import { FiMail } from 'react-icons/fi'

const links = [
  {to:'#home', label:'Home'},
  {to:'#about', label:'About'},
  {to:'#education', label:'Education'},
  {to:'#skills', label:'Skills'},
  {to:'#projects', label:'Projects'},
  {to:'#timeline', label:'Timeline'},
  {to:'#contact', label:'Contact'}
]

export default function Navbar(){
  return (
    <nav className="py-4 glass fixed w-full z-30 backdrop-blur-md">
      <div className="container flex items-center justify-between">
        <a href="#home" className="font-bold text-xl">K. Pavithra</a>
        <div className="hidden md:flex gap-6 text-sm">
          {links.map(l=> (
            <a key={l.to} href={l.to} className="hover:text-accent transition">{l.label}</a>
          ))}
        </div>
        <div className="flex items-center gap-3">
          <a href="#contact" className="flex items-center gap-2 px-3 py-1 bg-accent text-white rounded-md">Contact <FiMail /></a>
        </div>
      </div>
    </nav>
  )
}

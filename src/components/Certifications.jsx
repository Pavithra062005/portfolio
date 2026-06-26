import React from 'react'
import { certifications } from '../data'

export default function Certifications(){
  return (
    <section id="certifications" className="mb-8">
      <h2 className="section-title">Certifications</h2>
      <ul className="space-y-2">
        {certifications.map((cert, index) => (
          <li key={index} className="text-gray-700 flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
            {cert}
          </li>
        ))}
      </ul>
    </section>
  )
}

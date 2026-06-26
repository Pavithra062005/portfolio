import React from 'react'
import { experience } from '../data'

export default function Experience(){
  return (
    <section id="experience" className="mb-8">
      <h2 className="section-title">Experience</h2>
      <div className="space-y-6">
        {experience.map((exp, index) => (
          <div key={index} className="border-l-4 border-blue-600 pl-4">
            <h3 className="font-semibold text-lg">{exp.title}</h3>
            <p className="text-blue-700 font-medium">{exp.company}</p>
            <p className="text-sm text-gray-500">{exp.period} • {exp.location}</p>
            <ul className="mt-2 text-gray-700 list-disc list-inside space-y-1">
              {exp.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

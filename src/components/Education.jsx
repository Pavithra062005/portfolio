import React from 'react'
import { education } from '../data'

export default function Education(){
  return (
    <section id="education" className="mb-8">
      <h2 className="section-title">Education</h2>
      <div className="space-y-4">
        {education.map((edu, index) => (
          <div key={index} className="border-l-4 border-blue-600 pl-4">
            <h3 className="font-semibold text-lg">{edu.degree}</h3>
            <p className="text-gray-600">{edu.institution}</p>
            <p className="text-sm text-gray-500">{edu.period} • {edu.location}</p>
            <p className="text-sm font-medium text-blue-700">{edu.cgpa ? `CGPA: ${edu.cgpa}` : `Percentage: ${edu.percentage}`}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

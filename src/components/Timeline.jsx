import React from 'react'
import { timeline, certifications } from '../data'

export default function Timeline(){
  return (
    <section id="timeline" className="mt-8">
      <div className="glass p-6 rounded-2xl">
        <h3 className="text-xl font-semibold">Experience & Achievements</h3>
        <div className="mt-6 border-l border-white/10 pl-4">
          {timeline.map(item => (
            <div key={item.year} className="mb-6">
              <div className="text-sm text-accent font-medium">{item.year}</div>
              <div className="font-medium">{item.title}</div>
              <div className="text-sm text-gray-200">{item.desc}</div>
            </div>
          ))}
        </div>

        <h4 className="mt-6 font-semibold">Certifications & Achievements</h4>
        <ul className="mt-2 list-disc pl-5 text-sm">
          {certifications.map(c=> <li key={c}>{c}</li>)}
        </ul>
      </div>
    </section>
  )
}

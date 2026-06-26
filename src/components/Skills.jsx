import React from 'react'
import { skills } from '../data'

export default function Skills(){
  return (
    <section id="skills" className="mb-8">
      <h2 className="section-title">Skills</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <h3 className="font-semibold mb-2 text-blue-800">Programming Languages</h3>
          <p className="text-gray-700">{skills.languages.join(', ')}</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2 text-blue-800">Concepts</h3>
          <p className="text-gray-700">{skills.concepts.join(', ')}</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2 text-blue-800">Frontend</h3>
          <p className="text-gray-700">{skills.frontend.join(', ')}</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2 text-blue-800">Backend</h3>
          <p className="text-gray-700">{skills.backend.join(', ')}</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2 text-blue-800">Database</h3>
          <p className="text-gray-700">{skills.database.join(', ')}</p>
        </div>
        <div>
          <h3 className="font-semibold mb-2 text-blue-800">Tools</h3>
          <p className="text-gray-700">{skills.tools.join(', ')}</p>
        </div>
      </div>
    </section>
  )
}

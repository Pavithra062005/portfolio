import React from 'react'
import { achievements } from '../data'

export default function Achievements(){
  return (
    <section id="achievements" className="mb-8">
      <h2 className="section-title">Achievements</h2>
      <div className="space-y-3">
        {achievements.map((achievement, index) => (
          <div key={index} className="flex items-start gap-3">
            <div className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></div>
            <p className="text-gray-700">{achievement}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

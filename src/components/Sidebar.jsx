import React from 'react'
import { siteMeta } from '../data'

export default function Sidebar(){
  return (
    <aside className="w-80 bg-slate-800 text-white min-h-screen p-8 fixed left-0 top-0">
      <div className="flex flex-col items-center">
        <img src="/photo.jpeg" alt="Profile" className="w-32 h-32 rounded-full object-cover border-4 border-white mb-6" />
        <h1 className="text-2xl font-bold">{siteMeta.name}</h1>
        <p className="text-blue-300 mt-2">{siteMeta.title}</p>
        
        <div className="w-full mt-8 space-y-4">
          <div className="border-t border-slate-600 pt-4">
            <h3 className="text-lg font-semibold mb-3">Contact</h3>
            {siteMeta.contact && (
              <div className="space-y-2 text-sm">
                <p>📧 {siteMeta.contact.email}</p>
                <p>📱 {siteMeta.contact.phone}</p>
                <p>📍 {siteMeta.contact.location}</p>
              </div>
            )}
          </div>
          
          <div className="border-t border-slate-600 pt-4">
            <h3 className="text-lg font-semibold mb-3">Links</h3>
            {siteMeta.contact && (
              <div className="space-y-2 text-sm">
                <a href="#" className="block text-blue-300 hover:text-white">LinkedIn</a>
                <a href="#" className="block text-blue-300 hover:text-white">GitHub</a>
                <a href="#" className="block text-blue-300 hover:text-white">LeetCode</a>
              </div>
            )}
          </div>
        </div>
      </div>
    </aside>
  )
}

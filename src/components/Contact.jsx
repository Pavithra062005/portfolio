import React from 'react'

export default function Contact(){
  return (
    <section id="contact" className="mt-8">
      <div className="glass p-6 rounded-2xl">
        <h3 className="text-xl font-semibold">Contact</h3>
        <form className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <input placeholder="Name" className="p-2 rounded bg-white/5" />
          <input placeholder="Email" className="p-2 rounded bg-white/5" />
          <textarea placeholder="Message" className="p-2 rounded bg-white/5 sm:col-span-2" rows="4" />
          <div className="sm:col-span-2">
            <button className="px-4 py-2 bg-accent rounded">Send Message</button>
          </div>
        </form>
        <div className="mt-4 flex gap-3">
          <a href="https://github.com/" target="_blank" rel="noreferrer" className="underline">GitHub</a>
          <a href="https://linkedin.com/" target="_blank" rel="noreferrer" className="underline">LinkedIn</a>
          <a href="mailto:youremail@example.com" className="underline">Email</a>
        </div>
      </div>
    </section>
  )
}

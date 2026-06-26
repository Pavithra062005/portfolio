import React from 'react'
import { motion } from 'framer-motion'
import { siteMeta } from '../data'

export default function Contact(){
  return (
    <section id="contact" className="py-24">
      <motion.div 
        initial={{opacity: 0, y: 30}}
        whileInView={{opacity: 1, y: 0}}
        viewport={{once: true}}
        transition={{duration: 0.6}}
        className="space-y-12">
        <div className="text-center">
          <h2 className="text-4xl font-bold text-white mb-4">Contact</h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Get in touch with me for collaborations, opportunities, or just to say hello
          </p>
        </div>
        
        <motion.div 
          initial={{opacity: 0, y: 20}}
          whileInView={{opacity: 1, y: 0}}
          viewport={{once: true}}
          transition={{delay: 0.2}}
          className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div 
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{delay: 0.3}}
            className="glass-card p-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#8B5CF6]/20 rounded-xl flex items-center justify-center">
                <span className="text-3xl">✉️</span>
              </div>
              <h3 className="text-2xl font-bold text-[#8B5CF6]">Contact Form</h3>
            </div>
            <form className="space-y-5">
              <input 
                type="text" 
                placeholder="Name" 
                className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-[#8B5CF6] transition-colors" 
              />
              <input 
                type="email" 
                placeholder="Email" 
                className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-[#8B5CF6] transition-colors" 
              />
              <input 
                type="text" 
                placeholder="Subject" 
                className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-[#8B5CF6] transition-colors" 
              />
              <textarea 
                placeholder="Message" 
                rows="5" 
                className="w-full px-5 py-3 bg-white/5 border border-white/10 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-[#8B5CF6] resize-none transition-colors" 
              />
              <button className="w-full px-5 py-4 bg-[#8B5CF6] text-white rounded-xl hover:bg-[#7C3AED] transition-colors font-medium text-lg shadow-lg shadow-[#8B5CF6]/30">
                Send Message
              </button>
            </form>
          </motion.div>

          <motion.div 
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{delay: 0.4}}
            className="glass-card p-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#8B5CF6]/20 rounded-xl flex items-center justify-center">
                <span className="text-3xl">📞</span>
              </div>
              <h3 className="text-2xl font-bold text-[#8B5CF6]">Contact Information</h3>
            </div>
            <div className="space-y-6">
              <div className="flex items-start gap-4 bg-white/5 p-4 rounded-lg">
                <span className="text-[#8B5CF6] text-2xl">📧</span>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Email</p>
                  <p className="text-white text-lg">{siteMeta.contact.email}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white/5 p-4 rounded-lg">
                <span className="text-[#8B5CF6] text-2xl">📱</span>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Phone</p>
                  <p className="text-white text-lg">{siteMeta.contact.phone}</p>
                </div>
              </div>
              <div className="flex items-start gap-4 bg-white/5 p-4 rounded-lg">
                <span className="text-[#8B5CF6] text-2xl">📍</span>
                <div>
                  <p className="text-gray-400 text-sm mb-1">Location</p>
                  <p className="text-white text-lg">{siteMeta.contact.location}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{opacity: 0, y: 30}}
            whileInView={{opacity: 1, y: 0}}
            viewport={{once: true}}
            transition={{delay: 0.5}}
            className="glass-card p-10">
            <div className="flex items-center gap-4 mb-8">
              <div className="w-14 h-14 bg-[#8B5CF6]/20 rounded-xl flex items-center justify-center">
                <span className="text-3xl">🤝</span>
              </div>
              <h3 className="text-2xl font-bold text-[#8B5CF6]">Let's Connect</h3>
            </div>
            <p className="text-gray-300 mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision. Feel free to reach out through any of the platforms below.
            </p>
            <div className="space-y-4">
              <a href={siteMeta.contact.linkedin} className="flex items-center gap-4 text-gray-300 hover:text-[#8B5CF6] transition-colors bg-white/5 p-4 rounded-lg hover:bg-white/10">
                <span className="text-2xl">💼</span> 
                <span className="text-lg">LinkedIn</span>
              </a>
              <a href={siteMeta.contact.github} className="flex items-center gap-4 text-gray-300 hover:text-[#8B5CF6] transition-colors bg-white/5 p-4 rounded-lg hover:bg-white/10">
                <span className="text-2xl">💻</span> 
                <span className="text-lg">GitHub</span>
              </a>
              <a href={siteMeta.contact.leetcode} className="flex items-center gap-4 text-gray-300 hover:text-[#8B5CF6] transition-colors bg-white/5 p-4 rounded-lg hover:bg-white/10">
                <span className="text-2xl">🧩</span> 
                <span className="text-lg">LeetCode</span>
              </a>
            </div>
          </motion.div>
        </motion.div>
      </motion.div>
    </section>
  )
}

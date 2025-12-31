'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Separator } from '@/components/ui/separator'
import { 
  Github, 
  Mail, 
  MessageCircle, 
  Send, 
  Linkedin,
  Video,
  Hash,
  Menu,
  X
} from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'

export default function Home() {
  const [projects, setProjects] = useState([
    {
      id: 1,
      name: "Web Portfolio",
      description: "Personal portfolio website showcasing my skills and projects",
      year: "2025"
    },
    {
      id: 2,
      name: "Python Scripts",
      description: "Collection of automation scripts and utilities",
      year: "2023"
    },
    {
      id: 3,
      name: "HTML Projects",
      description: "Static websites and landing pages",
      year: "2022"
    }
  ])

  const skills = [
    { year: "2022", technology: "HTML", description: "Started learning web development with HTML basics" },
    { year: "2023", technology: "Python & JavaScript", description: "Explored scripting and interactive web applications" },
    { year: "2024", technology: "Advanced Technologies", description: "Next.js, React, and modern frameworks" },
    { year: "2025", technology: "Full Stack", description: "Full stack development with AI integration" }
  ]

  const contacts = [
    { name: "WhatsApp", url: "https://wa.me/6282197350500", icon: MessageCircle, color: "bg-green-600" },
    { name: "TikTok", url: "https://tiktok.com/@jayellstr", icon: Video, color: "bg-black" },
    { name: "Instagram", url: "https://Instagram.com/senazqt", icon: Hash, color: "bg-gradient-to-br from-purple-600 to-pink-500" },
    { name: "GitHub", url: "https://github.com/jaynatusvincere", icon: Github, color: "bg-gray-800" },
    { name: "Telegram", url: "https://t.me/holaajay", icon: Send, color: "bg-blue-500" },
    { name: "WhatsApp Channel", url: "https://whatsapp.com/channel/0029Vb6s2vYDeON4gU4i4N2J", icon: MessageCircle, color: "bg-emerald-600" },
    { name: "Discord", url: "https://discord.gg/W2XGp9Bt", icon: MessageCircle, color: "bg-indigo-600" },
    { name: "Email", url: "mailto:jayforcooding@gmail.com", icon: Mail, color: "bg-red-500" }
  ]

  const [menuOpen, setMenuOpen] = useState(false)

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
      setMenuOpen(false)
    }
  }

  const generateStars = () => {
    const stars = []
    for (let i = 0; i < 200; i++) {
      stars.push({
        id: i,
        top: `${Math.random() * 100}%`,
        left: `${Math.random() * 100}%`,
        delay: `${Math.random() * 3}s`,
        duration: `${2 + Math.random() * 3}s`,
        size: `${Math.random() * 3 + 1}px`
      })
    }
    return stars
  }

  const stars = generateStars()

  return (
    <div className="min-h-screen flex flex-col bg-black text-white relative overflow-hidden font-mono">
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-black via-purple-950/30 via-blue-950/40 to-black" />
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-purple-600/20 rounded-full blur-[150px] animate-pulse" />
        <div className="absolute top-1/4 right-1/4 w-[600px] h-[600px] bg-blue-600/15 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute bottom-0 left-1/3 w-[400px] h-[400px] bg-pink-600/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[200px] animate-pulse" style={{ animationDelay: '1.5s' }} />
        
        {stars.map((star) => (
          <div
            key={star.id}
            className="absolute bg-white rounded-full animate-pulse"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDelay: star.delay,
              animationDuration: star.duration,
              opacity: Math.random() * 0.7 + 0.3,
              boxShadow: '0 0 6px rgba(255, 255, 255, 0.8), 0 0 12px rgba(147, 197, 253, 0.5)'
            }}
          />
        ))}
        
        <div className="absolute top-1/4 left-0 w-1 h-1 bg-white rounded-full animate-[shooting_3s_infinite]" style={{ boxShadow: '0 0 10px #fff' }} />
        <div className="absolute top-1/3 right-0 w-1 h-1 bg-white rounded-full animate-[shooting_4s_infinite]" style={{ animationDelay: '2s', boxShadow: '0 0 10px #fff' }} />
      </div>

      <style jsx global>{`
        @keyframes shooting {
          0% {
            transform: translateX(0) translateY(0);
            opacity: 1;
          }
          100% {
            transform: translateX(300px) translateY(300px);
            opacity: 0;
          }
        }
        
        * {
          scrollbar-width: thin;
          scrollbar-color: rgba(59, 130, 246, 0.5) transparent;
        }
        
        *::-webkit-scrollbar {
          width: 8px;
        }
        
        *::-webkit-scrollbar-track {
          background: transparent;
        }
        
        *::-webkit-scrollbar-thumb {
          background: rgba(59, 130, 246, 0.5);
          border-radius: 4px;
        }
      `}</style>

      <div className="fixed top-6 right-6 z-50">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="bg-slate-900/80 backdrop-blur-sm border border-blue-500/40 rounded-lg p-3 hover:border-blue-400 transition-all duration-300 hover:shadow-[0_0_30px_rgba(59,130,246,0.5)] group"
        >
          {menuOpen ? (
            <X className="w-6 h-6 text-blue-300 group-hover:shadow-[0_0_10px_rgba(147,197,253,0.8)]" />
          ) : (
            <Menu className="w-6 h-6 text-blue-300 group-hover:shadow-[0_0_10px_rgba(147,197,253,0.8)]" />
          )}
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMenuOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
            />
            
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed top-0 right-0 h-full w-72 bg-slate-900/95 backdrop-blur-md border-l border-blue-500/40 z-50 p-6"
            >
              <div className="h-full flex flex-col justify-center space-y-6">
                <motion.button
                  whileHover={{ scale: 1.05, x: -10 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('home')}
                  className="text-2xl font-bold text-blue-300 hover:text-white transition-colors text-left py-3 px-4 rounded-lg hover:bg-blue-500/10 border border-transparent hover:border-blue-500/30"
                  style={{ textShadow: '0 0 20px rgba(147, 197, 253, 0.5)' }}
                >
                  Home
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05, x: -10 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('journey')}
                  className="text-2xl font-bold text-blue-300 hover:text-white transition-colors text-left py-3 px-4 rounded-lg hover:bg-blue-500/10 border border-transparent hover:border-blue-500/30"
                  style={{ textShadow: '0 0 20px rgba(147, 197, 253, 0.5)' }}
                >
                  Journey
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05, x: -10 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('projects')}
                  className="text-2xl font-bold text-blue-300 hover:text-white transition-colors text-left py-3 px-4 rounded-lg hover:bg-blue-500/10 border border-transparent hover:border-blue-500/30"
                  style={{ textShadow: '0 0 20px rgba(147, 197, 253, 0.5)' }}
                >
                  Projects
                </motion.button>
                
                <motion.button
                  whileHover={{ scale: 1.05, x: -10 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => scrollToSection('contact')}
                  className="text-2xl font-bold text-blue-300 hover:text-white transition-colors text-left py-3 px-4 rounded-lg hover:bg-blue-500/10 border border-transparent hover:border-blue-500/30"
                  style={{ textShadow: '0 0 20px rgba(147, 197, 253, 0.5)' }}
                >
                  Contact
                </motion.button>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 px-4 py-8 md:px-8 md:py-12 relative z-10">
        <div className="max-w-4xl mx-auto space-y-12">
          
          <section id="home" className="text-center space-y-4 pt-16">
            <div className="flex items-center justify-center gap-2 mb-6">
              <div className="flex items-center gap-2 bg-slate-900/50 px-4 py-2 rounded-full border border-blue-500/40 shadow-[0_0_30px_rgba(59,130,246,0.3)]">
                <div className="flex gap-2">
                  <div 
                    className="w-3 h-3 rounded-full bg-red-500 animate-bounce shadow-[0_0_15px_rgba(239,68,68,0.8)]"
                    style={{ animationDelay: '0s' }}
                  />
                  <div 
                    className="w-3 h-3 rounded-full bg-yellow-500 animate-bounce shadow-[0_0_15px_rgba(234,179,8,0.8)]"
                    style={{ animationDelay: '0.2s' }}
                  />
                  <div 
                    className="w-3 h-3 rounded-full bg-green-500 animate-bounce shadow-[0_0_15px_rgba(34,197,94,0.8)]"
                    style={{ animationDelay: '0.4s' }}
                  />
                </div>
              </div>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold bg-gradient-to-r from-blue-400 via-white via-blue-300 to-purple-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(59,130,246,0.8)] animate-pulse" style={{ animationDuration: '4s' }}>
              Jay Natus Vincere
            </h1>
            
            <p className="text-xl md:text-2xl text-blue-300 font-mono shadow-[0_0_30px_rgba(59,130,246,0.6)]" style={{ textShadow: '0 0 25px rgba(147, 197, 253, 0.7)' }}>
              &lt; Developer /&gt;
            </p>

            <p className="text-slate-300 max-w-2xl mx-auto text-lg" style={{ textShadow: '0 0 15px rgba(147, 197, 253, 0.3)' }}>
              Building digital experiences with passion and precision
            </p>
          </section>

          <Separator className="bg-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.4)]" />

          <section id="journey" className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-300" style={{ textShadow: '0 0 35px_rgba(59,130,246,0.8)' }}>
              <span className="text-blue-400" style={{ textShadow: '0 0 30px_rgba(59,130,246,1)' }}>{'//'}</span> Journey
            </h2>
            
            <div className="space-y-4">
              {skills.map((skill, index) => (
                <Card key={index} className="bg-slate-900/50 border-blue-500/40 hover:border-blue-400 transition-all duration-300 hover:shadow-[0_0_50px_rgba(59,130,246,0.5)] hover:scale-[1.02]">
                  <div className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="flex-shrink-0">
                        <div className="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-lg shadow-[0_0_30px_rgba(37,99,235,0.7)] hover:shadow-[0_0_45px_rgba(37,99,235,1)] transition-all duration-300" style={{ textShadow: '0 0 10px rgba(255,255,255,0.5)' }}>
                          {skill.year}
                        </div>
                      </div>
                      
                      <div className="flex-1">
                        <h3 className="text-xl font-bold text-blue-300 mb-2" style={{ textShadow: '0 0 20px_rgba(147,197,253,0.6)' }}>
                          {skill.technology}
                        </h3>
                        <p className="text-slate-300">
                          {skill.description}
                        </p>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <Separator className="bg-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.4)]" />

          <section id="projects" className="space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-300" style={{ textShadow: '0 0 35px_rgba(59,130,246,0.8)' }}>
              <span className="text-blue-400" style={{ textShadow: '0 0 30px_rgba(59,130,246,1)' }}>{'//'}</span> Projects
            </h2>
            
            <div className="grid gap-6 md:grid-cols-2">
              {projects.map((project) => (
                <Card key={project.id} className="bg-slate-900/50 border-blue-500/40 hover:border-blue-400 transition-all duration-300 hover:shadow-[0_0_60px_rgba(59,130,246,0.6)] hover:scale-[1.03]">
                  <div className="p-6 space-y-4">
                    <div className="flex items-start justify-between">
                      <h3 className="text-xl font-bold text-blue-300" style={{ textShadow: '0 0 20px_rgba(147,197,253,0.6)' }}>
                        {project.name}
                      </h3>
                      <span className="text-sm text-slate-400 bg-slate-800 px-2 py-1 rounded shadow-[0_0_20px_rgba(100,116,139,0.4)]">
                        {project.year}
                      </span>
                    </div>
                    <p className="text-slate-300">
                      {project.description}
                    </p>
                    <Button 
                      className="w-full bg-blue-600 hover:bg-blue-500 text-white shadow-[0_0_35px_rgba(37,99,235,0.7)] hover:shadow-[0_0_50px_rgba(37,99,235,1)] transition-all duration-300 hover:scale-105"
                      onClick={() => window.open(`https://github.com/jaynatusvincere`, '_blank')}
                      style={{ textShadow: '0 0 10px rgba(255,255,255,0.5)' }}
                    >
                      View Project
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          </section>

          <Separator className="bg-blue-500/30 shadow-[0_0_30px_rgba(59,130,246,0.4)]" />

          <section id="contact" className="space-y-6 pb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-center text-blue-300" style={{ textShadow: '0 0 35px_rgba(59,130,246,0.8)' }}>
              <span className="text-blue-400" style={{ textShadow: '0 0 30px_rgba(59,130,246,1)' }}>{'//'}</span> Contact
            </h2>
            
            <div className="grid gap-4 md:grid-cols-2">
              {contacts.map((contact, index) => {
                const Icon = contact.icon
                return (
                  <a
                    key={index}
                    href={contact.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group"
                  >
                    <Card className="bg-slate-900/50 border-blue-500/40 hover:border-blue-400 transition-all duration-300 hover:shadow-[0_0_55px_rgba(59,130,246,0.5)] hover:scale-[1.02]">
                      <div className="p-4 flex items-center gap-4">
                        <div className={`p-3 rounded-lg ${contact.color} group-hover:scale-110 transition-transform duration-300 shadow-[0_0_25px_rgba(59,130,246,0.5)] hover:shadow-[0_0_40px_rgba(59,130,246,0.7)]`}>
                          <Icon className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-lg font-medium text-slate-200 group-hover:text-white transition-colors" style={{ textShadow: '0 0 15px_rgba(255,255,255,0.4)' }}>
                          {contact.name}
                        </span>
                      </div>
                    </Card>
                  </a>
                )
              })}
            </div>
          </section>

        </div>
      </main>

      <footer className="mt-auto border-t border-blue-500/30 bg-slate-900/50 shadow-[0_0_40px_rgba(59,130,246,0.3)] relative z-10">
        <div className="px-4 py-6 text-center">
          <p className="text-slate-400" style={{ textShadow: '0 0 15px_rgba(148,163,184,0.4)' }}>
            © Jay Portfolio - 2025
          </p>
        </div>
      </footer>
    </div>
  )
}

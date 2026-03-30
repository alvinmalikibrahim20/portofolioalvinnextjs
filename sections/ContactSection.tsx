'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const contactInfo = [
  {
    icon: '📧',
    label: 'Email',
    value: 'alvin.malik@email.com',
    href: 'mailto:alvin.malik@email.com',
    color: 'from-indigo-500 to-purple-600',
  },
  {
    icon: '💼',
    label: 'LinkedIn',
    value: 'linkedin.com/in/alvinmalik',
    href: 'https://linkedin.com/in/alvinmalik',
    color: 'from-blue-500 to-cyan-500',
  },
  {
    icon: '🐙',
    label: 'GitHub',
    value: 'github.com/alvinmalik',
    href: 'https://github.com/alvinmalik',
    color: 'from-gray-600 to-gray-800',
  },
]

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  })
  const [sending, setSending] = useState(false)
  const [sent, setSent] = useState(false)

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setSending(true)
    
    // Simulate sending
    await new Promise(resolve => setTimeout(resolve, 1500))
    
    setSending(false)
    setSent(true)
    setFormData({ name: '', email: '', message: '' })
    
    setTimeout(() => setSent(false), 5000)
  }

  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      {/* Background */}
      <div className="absolute bottom-0 left-1/4 w-96 h-96 dark:bg-indigo-600/15 bg-indigo-400/25 rounded-full blur-3xl" />
      <div className="absolute top-1/4 right-0 w-80 h-80 dark:bg-purple-600/12 bg-purple-400/20 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full dark:bg-indigo-500/10 bg-indigo-50 dark:border-indigo-500/25 border border-indigo-200 dark:text-indigo-400 text-indigo-600 text-sm font-mono mb-6">
            {'<Contact />'}
          </div>
          <h2 className="section-title dark:text-white text-slate-800 mb-4">
            Let&apos;s <span className="gradient-text">Connect</span>
          </h2>
          <p className="dark:text-slate-400 text-slate-600 max-w-2xl mx-auto text-lg">
            Let&apos;s build something great together
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Left: Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="space-y-8"
          >
            <div className="dark:bg-white/5 bg-white/80 backdrop-blur-xl rounded-3xl p-8 dark:border-white/5 border border-indigo-100 dark:shadow-none shadow-xl shadow-indigo-500/5">
              <h3 className="text-2xl font-bold dark:text-white text-slate-800 mb-6">Get in Touch</h3>
              <p className="dark:text-slate-400 text-slate-600 mb-8 leading-relaxed">
                I&apos;m currently available for freelance work and full-time opportunities. 
                Whether you have a project in mind or just want to chat, feel free to reach out!
              </p>

              <div className="space-y-4">
                {contactInfo.map((info) => (
                  <a
                    key={info.label}
                    href={info.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="float-card flex items-center gap-4 p-4 rounded-xl dark:bg-white/5 bg-white/60 dark:border-white/5 border border-indigo-100 dark:hover:border-indigo-500/30 hover:border-indigo-300 hover:shadow-lg hover:shadow-indigo-500/10 transition-all duration-300 group"
                  >
                    <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${info.color} flex items-center justify-center text-xl group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                      {info.icon}
                    </div>
                    <div>
                      <p className="dark:text-slate-500 text-slate-500 text-xs">{info.label}</p>
                      <p className="dark:text-white text-slate-800 font-medium dark:group-hover:text-indigo-400 group-hover:text-indigo-600 transition-all duration-300">
                        {info.value}
                      </p>
                    </div>
                    <svg className="w-5 h-5 dark:text-slate-700 text-slate-400 ml-auto group-hover:text-indigo-500 group-hover:translate-x-1 transition-all duration-300" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            {/* Availability Card */}
            <div className="rounded-2xl p-6 dark:bg-emerald-500/10 bg-emerald-50 dark:border-emerald-500/25 border border-emerald-200">
              <div className="flex items-center gap-3 mb-3">
                <span className="w-3 h-3 rounded-full bg-emerald-500 animate-pulse" />
                <span className="dark:text-emerald-400 text-emerald-700 font-semibold">Available for Work</span>
              </div>
              <p className="dark:text-emerald-500/80 text-emerald-600 text-sm">
                Currently accepting new projects. Response time: within 24 hours.
              </p>
            </div>
          </motion.div>

          {/* Right: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <form onSubmit={handleSubmit} className="dark:bg-white/5 bg-white/80 backdrop-blur-xl rounded-3xl p-8 dark:border-white/5 border border-indigo-100 dark:shadow-none shadow-xl shadow-indigo-500/5">
              <h3 className="text-2xl font-bold dark:text-white text-slate-800 mb-6">Send a Message</h3>
              
              <div className="space-y-5">
                <div>
                  <label className="block dark:text-slate-400 text-slate-600 text-sm mb-2">Your Name</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl dark:bg-white/5 bg-white dark:border-white/10 border border-slate-200 dark:text-white text-slate-800 dark:placeholder-slate-600 placeholder-slate-400 focus:outline-none dark:focus:border-indigo-500/50 focus:border-indigo-400 dark:focus:ring-0 focus:ring-2 focus:ring-indigo-100 transition-all duration-300"
                    placeholder="John Doe"
                  />
                </div>

                <div>
                  <label className="block dark:text-slate-400 text-slate-600 text-sm mb-2">Email Address</label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl dark:bg-white/5 bg-white dark:border-white/10 border border-slate-200 dark:text-white text-slate-800 dark:placeholder-slate-600 placeholder-slate-400 focus:outline-none dark:focus:border-indigo-500/50 focus:border-indigo-400 dark:focus:ring-0 focus:ring-2 focus:ring-indigo-100 transition-all duration-300"
                    placeholder="john@example.com"
                  />
                </div>

                <div>
                  <label className="block dark:text-slate-400 text-slate-600 text-sm mb-2">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl dark:bg-white/5 bg-white dark:border-white/10 border border-slate-200 dark:text-white text-slate-800 dark:placeholder-slate-600 placeholder-slate-400 focus:outline-none dark:focus:border-indigo-500/50 focus:border-indigo-400 dark:focus:ring-0 focus:ring-2 focus:ring-indigo-100 transition-all duration-300 resize-none"
                    placeholder="Tell me about your project..."
                  />
                </div>

                <button
                  type="submit"
                  disabled={sending || sent}
                  className={`w-full btn-glow py-4 text-center font-semibold transition-all duration-300 ${
                    sent ? 'bg-emerald-500' : ''
                  } disabled:opacity-70 disabled:cursor-not-allowed`}
                >
                  {sent ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                      Message Sent!
                    </span>
                  ) : sending ? (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5 animate-spin" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                      </svg>
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                      </svg>
                      Send Message
                    </span>
                  )}
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

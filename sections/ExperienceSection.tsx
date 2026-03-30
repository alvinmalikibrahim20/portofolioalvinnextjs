'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const experiences = [
  {
    id: 1,
    title: 'WordPress & Digital Experience',
    icon: '🌐',
    color: 'from-blue-500 to-indigo-600',
    description: 'Building SEO-optimized websites and digital platforms',
    achievements: [
      'Built SEO-optimized websites with high search visibility',
      'Implemented digital marketing strategies',
      'Developed Learning Management System (LMS)',
      'Improved performance & search rankings',
    ],
    tags: ['WordPress', 'SEO', 'LMS', 'Digital Marketing'],
  },
  {
    id: 2,
    title: 'Backend Development (Go)',
    icon: '⚡',
    color: 'from-cyan-400 to-cyan-600',
    description: 'Building scalable REST APIs with clean architecture',
    achievements: [
      'Built RESTful APIs using Go',
      'Structured clean API architecture',
      'Documented APIs using Swagger',
      'Focus on performance & scalability',
    ],
    tags: ['Go', 'REST API', 'Swagger', 'PostgreSQL'],
  },
  {
    id: 3,
    title: 'Fullstack Development',
    icon: '💻',
    color: 'from-purple-500 to-pink-600',
    description: 'End-to-end development of modern web applications',
    achievements: [
      'Built admin dashboards & management systems',
      'Integrated frontend with backend APIs',
      'Developed real-world business systems',
      'Implemented responsive & modern UI',
    ],
    tags: ['Vue.js', 'Nuxt', 'Laravel', 'MySQL'],
  },
]

export default function ExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger)
    }

    const ctx = gsap.context(() => {
      gsap.fromTo('.exp-card',
        { opacity: 0, y: 80, rotateX: -15 },
        {
          opacity: 1,
          y: 0,
          rotateX: 0,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.2,
          scrollTrigger: {
            trigger: '.exp-grid',
            start: 'top 80%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-1/4 left-0 w-96 h-96 dark:bg-indigo-600/12 bg-indigo-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-80 h-80 dark:bg-cyan-600/10 bg-cyan-400/20 rounded-full blur-3xl" />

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
            {'<Experience />'}
          </div>
          <h2 className="section-title dark:text-white text-slate-800 mb-4">
            Professional <span className="gradient-text">Experience</span>
          </h2>
          <p className="dark:text-slate-400 text-slate-600 max-w-2xl mx-auto">
            Real-world experience building digital solutions across multiple domains
          </p>
        </motion.div>

        {/* Experience Grid */}
        <div className="exp-grid grid md:grid-cols-3 gap-6">
          {experiences.map((exp) => (
            <motion.div
              key={exp.id}
              className="exp-card float-card dark:bg-white/5 bg-white/80 backdrop-blur-xl rounded-3xl p-8 dark:border-white/5 border border-indigo-100 dark:shadow-none shadow-xl shadow-indigo-500/5 relative overflow-hidden group"
              whileHover={{ y: -10 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Gradient Overlay */}
              <div className={`absolute inset-0 bg-gradient-to-br ${exp.color} opacity-0 group-hover:opacity-10 transition-opacity duration-500`} />

              {/* Icon */}
              <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${exp.color} flex items-center justify-center text-3xl mb-6 group-hover:scale-110 transition-transform duration-300 shadow-lg`}>
                {exp.icon}
              </div>

              {/* Title */}
              <h3 className="text-xl font-bold dark:text-white text-slate-800 mb-2">{exp.title}</h3>
              <p className="dark:text-slate-500 text-slate-500 text-sm mb-6">{exp.description}</p>

              {/* Achievements */}
              <ul className="space-y-3 mb-6">
                {exp.achievements.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3 text-sm dark:text-slate-400 text-slate-600">
                    <svg className="w-4 h-4 dark:text-indigo-400 text-indigo-500 mt-0.5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>

              {/* Tags */}
              <div className="flex flex-wrap gap-2">
                {exp.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-3 py-1 rounded-lg text-xs font-medium dark:bg-white/5 bg-indigo-50 dark:text-slate-400 text-indigo-600 dark:border-white/5 border border-indigo-100"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

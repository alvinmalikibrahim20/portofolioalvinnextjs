'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const skillCategories = [
  {
    title: 'Frontend',
    icon: '🎨',
    color: 'from-indigo-500 to-purple-600',
    skills: [
      { name: 'Next.js', level: 90 },
      { name: 'Vue.js', level: 95 },
      { name: 'Nuxt.js', level: 90 },
      { name: 'Tailwind CSS', level: 95 },
    ],
  },
  {
    title: 'Mobile',
    icon: '📱',
    color: 'from-cyan-400 to-blue-600',
    skills: [
      { name: 'Flutter', level: 85 },
      { name: 'Dart', level: 85 },
    ],
  },
  {
    title: 'Backend',
    icon: '⚙️',
    color: 'from-emerald-400 to-green-600',
    skills: [
      { name: 'Laravel', level: 90 },
      { name: 'Go (REST API)', level: 80 },
      { name: 'MySQL', level: 88 },
    ],
  },
  {
    title: 'CMS & Marketing',
    icon: '🌐',
    color: 'from-orange-400 to-red-500',
    skills: [
      { name: 'WordPress', level: 92 },
      { name: 'SEO Optimization', level: 88 },
      { name: 'Digital Marketing', level: 80 },
      { name: 'LMS Development', level: 85 },
    ],
  },
]

export default function SkillsSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger)
    }

    const ctx = gsap.context(() => {
      gsap.fromTo('.skill-category',
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          ease: 'back.out(1.4)',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 80%',
          }
        }
      )

      gsap.fromTo('.skill-bar-fill',
        { width: 0 },
        {
          width: 'var(--skill-level)',
          duration: 1.2,
          ease: 'power3.out',
          stagger: 0.05,
          scrollTrigger: {
            trigger: '.skills-grid',
            start: 'top 70%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-0 left-1/4 w-96 h-96 dark:bg-purple-600/12 bg-purple-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 right-0 w-80 h-80 dark:bg-indigo-600/12 bg-indigo-400/20 rounded-full blur-3xl" />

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
            {'<Skills />'}
          </div>
          <h2 className="section-title dark:text-white text-slate-800 mb-4">
            Technical <span className="gradient-text">Skills</span>
          </h2>
          <p className="dark:text-slate-400 text-slate-600 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life
          </p>
        </motion.div>

        {/* Skills Grid */}
        <div className="skills-grid grid md:grid-cols-2 gap-6">
          {skillCategories.map((category) => (
            <motion.div
              key={category.title}
              className="skill-category float-card dark:bg-white/5 bg-white/80 backdrop-blur-xl rounded-3xl p-8 dark:border-white/5 border border-indigo-100 dark:shadow-none shadow-xl shadow-indigo-500/5"
              whileHover={{ y: -5 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              {/* Category Header */}
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${category.color} flex items-center justify-center text-xl shadow-lg`}>
                  {category.icon}
                </div>
                <h3 className="text-xl font-bold dark:text-white text-slate-800">{category.title}</h3>
              </div>

              {/* Skills */}
              <div className="space-y-4">
                {category.skills.map((skill) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="dark:text-slate-300 text-slate-700 text-sm font-medium">{skill.name}</span>
                      <span className="dark:text-slate-500 text-slate-500 text-xs">{skill.level}%</span>
                    </div>
                    <div className="h-2 dark:bg-white/5 bg-slate-100 rounded-full overflow-hidden">
                      <div
                        className="skill-bar-fill h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-500"
                        style={{ '--skill-level': `${skill.level}%` } as React.CSSProperties}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

const highlights = [
  { icon: '🌐', label: 'WordPress & SEO', desc: 'SEO, Digital Marketing, LMS' },
  { icon: '⚡', label: 'Go Backend', desc: 'REST API + Swagger' },
  { icon: '💻', label: 'Vue / Nuxt', desc: 'Modern Web Apps' },
  { icon: '📱', label: 'Flutter', desc: 'Cross-platform Mobile' },
  { icon: '🔧', label: 'Laravel', desc: 'PHP Backend' },
]

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger)
    }

    const ctx = gsap.context(() => {
      gsap.fromTo('.about-content',
        { opacity: 0, x: -60 },
        {
          opacity: 1,
          x: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.about-content',
            start: 'top 80%',
          }
        }
      )

      gsap.fromTo('.about-highlight',
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.7)',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.about-highlights',
            start: 'top 85%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="about"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-96 h-96 dark:bg-indigo-600/15 bg-indigo-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-80 h-80 dark:bg-purple-600/12 bg-purple-400/20 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full dark:bg-indigo-500/10 bg-indigo-50 dark:border-indigo-500/25 border border-indigo-200 dark:text-indigo-400 text-indigo-600 text-sm font-mono mb-6">
            {'<About />'}
          </div>
          <h2 className="section-title dark:text-white text-slate-800 mb-4">
            About <span className="gradient-text">Me</span>
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Content */}
          <div className="about-content">
            <div className="dark:bg-white/5 bg-white/80 backdrop-blur-xl rounded-3xl p-8 dark:border-white/5 border border-indigo-100 dark:shadow-none shadow-xl shadow-indigo-500/5">
              <h3 className="text-2xl font-bold dark:text-white text-slate-800 mb-6">
                Professional Summary
              </h3>
              <p className="dark:text-slate-400 text-slate-600 leading-relaxed mb-6">
                Fullstack and Mobile Developer with experience in building modern web applications, 
                mobile apps, and digital platforms. Experienced in developing SEO-optimized websites 
                and Learning Management Systems using WordPress, as well as building RESTful APIs 
                using Go with Swagger documentation.
              </p>
              <p className="dark:text-slate-400 text-slate-600 leading-relaxed mb-8">
                Passionate about creating scalable, high-performance, and user-friendly applications. 
                I combine technical expertise with a strong focus on delivering business value through 
                clean code and modern development practices.
              </p>

              {/* Stats */}
              <div className="grid grid-cols-3 gap-4">
                <div className="text-center p-4 rounded-xl dark:bg-indigo-500/10 bg-indigo-50">
                  <div className="text-3xl font-bold gradient-text mb-1">3+</div>
                  <div className="dark:text-slate-500 text-slate-500 text-sm">Years Exp</div>
                </div>
                <div className="text-center p-4 rounded-xl dark:bg-purple-500/10 bg-purple-50">
                  <div className="text-3xl font-bold gradient-text mb-1">20+</div>
                  <div className="dark:text-slate-500 text-slate-500 text-sm">Projects</div>
                </div>
                <div className="text-center p-4 rounded-xl dark:bg-pink-500/10 bg-pink-50">
                  <div className="text-3xl font-bold gradient-text mb-1">10+</div>
                  <div className="dark:text-slate-500 text-slate-500 text-sm">Clients</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Highlights */}
          <div className="about-highlights">
            <div className="grid gap-4">
              {highlights.map((item, index) => (
                <motion.div
                  key={item.label}
                  className="about-highlight float-card dark:bg-white/5 bg-white/80 backdrop-blur-sm rounded-2xl p-5 dark:border-white/5 border border-indigo-100 dark:shadow-none shadow-lg shadow-indigo-500/5 flex items-center gap-5"
                  whileHover={{ x: 10 }}
                  transition={{ type: 'spring', stiffness: 400, damping: 17 }}
                >
                  <div className="w-14 h-14 rounded-xl dark:bg-gradient-to-br dark:from-indigo-500/20 dark:to-purple-500/20 bg-gradient-to-br from-indigo-100 to-purple-100 flex items-center justify-center text-2xl flex-shrink-0">
                    {item.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold dark:text-white text-slate-800 mb-1">{item.label}</h4>
                    <p className="dark:text-slate-500 text-slate-500 text-sm">{item.desc}</p>
                  </div>
                  <svg className="w-5 h-5 dark:text-slate-600 text-indigo-400 ml-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

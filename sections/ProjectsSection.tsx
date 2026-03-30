'use client'

import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

type ProjectCategory = 'all' | 'web' | 'mobile' | 'backend'

interface Project {
  id: number
  title: string
  description: string
  category: 'web' | 'mobile' | 'backend'
  stack: string[]
  role: string
  image: string
  demo?: string
  github?: string
}

const projects: Project[] = [
  {
    id: 1,
    title: 'Vehicle Auction System',
    description: 'Full-featured auction platform for vehicle bidding with real-time updates, user management, and payment integration.',
    category: 'web',
    stack: ['Vue.js', 'Laravel', 'MySQL', 'WebSocket'],
    role: 'Fullstack Developer',
    image: '/projects/auction-web.jpg',
    demo: '#',
    github: '#',
  },
  {
    id: 2,
    title: 'Admin Dashboard',
    description: 'Comprehensive admin panel with analytics, user management, reporting, and role-based access control.',
    category: 'web',
    stack: ['Nuxt.js', 'Tailwind CSS', 'Chart.js', 'REST API'],
    role: 'Frontend Developer',
    image: '/projects/dashboard.jpg',
    demo: '#',
  },
  {
    id: 3,
    title: 'SEO Company Website',
    description: 'High-performance, SEO-optimized corporate website with blog, contact forms, and analytics integration.',
    category: 'web',
    stack: ['WordPress', 'PHP', 'MySQL', 'SEO'],
    role: 'WordPress Developer',
    image: '/projects/seo-site.jpg',
    demo: '#',
  },
  {
    id: 4,
    title: 'LMS Platform',
    description: 'Learning Management System with course management, student progress tracking, and certificate generation.',
    category: 'web',
    stack: ['WordPress', 'LearnDash', 'PHP', 'MySQL'],
    role: 'LMS Developer',
    image: '/projects/lms.jpg',
    demo: '#',
  },
  {
    id: 5,
    title: 'Auction Mobile App',
    description: 'Cross-platform mobile app for vehicle auctions with real-time bidding, notifications, and secure payments.',
    category: 'mobile',
    stack: ['Flutter', 'Dart', 'Firebase', 'REST API'],
    role: 'Mobile Developer',
    image: '/projects/auction-mobile.jpg',
    demo: '#',
    github: '#',
  },
  {
    id: 6,
    title: 'Marketplace App',
    description: 'E-commerce marketplace app with product listings, cart, checkout, and order tracking features.',
    category: 'mobile',
    stack: ['Flutter', 'Dart', 'Provider', 'REST API'],
    role: 'Mobile Developer',
    image: '/projects/marketplace.jpg',
    demo: '#',
  },
  {
    id: 7,
    title: 'REST API with Swagger',
    description: 'Scalable RESTful API built with Go, featuring clean architecture, authentication, and comprehensive Swagger documentation.',
    category: 'backend',
    stack: ['Go', 'Gin', 'PostgreSQL', 'Swagger'],
    role: 'Backend Developer',
    image: '/projects/api.jpg',
    github: '#',
  },
]

const categories = [
  { id: 'all', label: 'All Projects' },
  { id: 'web', label: 'Web Apps' },
  { id: 'mobile', label: 'Mobile' },
  { id: 'backend', label: 'Backend' },
]

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all')

  const filteredProjects = activeCategory === 'all'
    ? projects
    : projects.filter(p => p.category === activeCategory)

  useEffect(() => {
    if (typeof window !== 'undefined') {
      gsap.registerPlugin(ScrollTrigger)
    }

    const ctx = gsap.context(() => {
      gsap.fromTo('.project-card',
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.projects-grid',
            start: 'top 85%',
          }
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [activeCategory])

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-1/3 right-0 w-96 h-96 dark:bg-indigo-600/12 bg-indigo-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-1/4 w-80 h-80 dark:bg-purple-600/10 bg-purple-400/20 rounded-full blur-3xl" />

      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full dark:bg-indigo-500/10 bg-indigo-50 dark:border-indigo-500/25 border border-indigo-200 dark:text-indigo-400 text-indigo-600 text-sm font-mono mb-6">
            {'<Projects />'}
          </div>
          <h2 className="section-title dark:text-white text-slate-800 mb-4">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="dark:text-slate-400 text-slate-600 max-w-2xl mx-auto">
            Real-world projects showcasing my expertise across web, mobile, and backend development
          </p>
        </motion.div>

        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id as ProjectCategory)}
              className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-indigo-500 to-purple-500 text-white shadow-lg shadow-indigo-500/30'
                  : 'dark:bg-white/5 bg-white/80 dark:text-slate-400 text-slate-600 dark:hover:text-white hover:text-indigo-600 dark:hover:bg-white/10 hover:bg-indigo-50 dark:border-white/10 border border-indigo-100'
              }`}
            >
              {cat.label}
              {cat.id !== 'all' && (
                <span className="ml-2 px-1.5 py-0.5 rounded-md text-xs bg-white/10">
                  {projects.filter(p => p.category === cat.id).length}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="projects-grid grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.4 }}
                className="project-card float-card dark:bg-white/5 bg-white/80 backdrop-blur-xl rounded-2xl overflow-hidden dark:border-white/5 border border-indigo-100 dark:shadow-none shadow-xl shadow-indigo-500/5 group"
              >
                {/* Image Placeholder */}
                <div className="relative h-48 dark:bg-gradient-to-br dark:from-indigo-900/50 dark:to-purple-900/40 bg-gradient-to-br from-indigo-100 to-purple-100 overflow-hidden">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-5xl dark:opacity-25 opacity-50">
                      {project.category === 'web' ? '🌐' : project.category === 'mobile' ? '📱' : '⚙️'}
                    </span>
                  </div>
                  <div className="absolute inset-0 dark:bg-gradient-to-t dark:from-slate-900/80 bg-gradient-to-t from-white via-transparent to-transparent" />
                  
                  {/* Role Badge */}
                  <div className="absolute top-4 left-4">
                    <span className="px-3 py-1 rounded-full text-xs font-medium bg-indigo-500 text-white shadow-lg">
                      {project.role}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-lg font-bold dark:text-white text-slate-800 mb-2 dark:group-hover:text-indigo-400 group-hover:text-indigo-600 transition-all duration-300">
                    {project.title}
                  </h3>
                  <p className="dark:text-slate-500 text-slate-500 text-sm mb-4 line-clamp-2">
                    {project.description}
                  </p>

                  {/* Stack */}
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-1 rounded-md text-xs font-medium dark:bg-white/5 bg-indigo-50 dark:text-slate-400 text-indigo-600 dark:border-white/5 border border-indigo-100"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    {project.demo && (
                      <a
                        href={project.demo}
                        className="flex-1 btn-glow text-center text-sm py-2.5"
                      >
                        Live Demo
                      </a>
                    )}
                    {project.github && (
                      <a
                        href={project.github}
                        className="flex-1 btn-secondary text-center text-sm py-2.5"
                      >
                        GitHub
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

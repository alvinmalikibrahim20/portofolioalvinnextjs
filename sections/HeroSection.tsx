'use client'

import { useEffect, useRef, useState, useCallback } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import Image from 'next/image'
import TypingAnimation from '@/components/TypingAnimation'

const techStack = [
  { name: 'Next.js', color: 'from-slate-400 to-slate-600', icon: '▲' },
  { name: 'Vue / Nuxt', color: 'from-emerald-400 to-green-500', icon: '◆' },
  { name: 'Flutter', color: 'from-cyan-400 to-blue-500', icon: '◈' },
  { name: 'Laravel', color: 'from-red-400 to-orange-500', icon: '◉' },
  { name: 'Go', color: 'from-cyan-300 to-cyan-500', icon: '◎' },
  { name: 'WordPress', color: 'from-blue-400 to-indigo-500', icon: '●' },
  { name: 'TypeScript', color: 'from-blue-500 to-blue-700', icon: '◐' },
]

export default function HeroSection() {
  const containerRef = useRef<HTMLElement>(null)
  const contentRef = useRef<HTMLDivElement>(null)
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 })
  const [isHovering, setIsHovering] = useState(false)

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!containerRef.current) return
    
    const rect = containerRef.current.getBoundingClientRect()
    const x = (e.clientX - rect.left) / rect.width - 0.5
    const y = (e.clientY - rect.top) / rect.height - 0.5
    
    setMousePosition({ x, y })
  }, [])

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [handleMouseMove])

  useEffect(() => {
    if (!contentRef.current || !isHovering) return
    
    const rotateX = mousePosition.y * -5
    const rotateY = mousePosition.x * 5
    
    contentRef.current.style.transform = `
      perspective(1200px)
      rotateX(${rotateX}deg)
      rotateY(${rotateY}deg)
      translateZ(0)
    `
  }, [mousePosition, isHovering])

  useEffect(() => {
    if (!contentRef.current) return
    if (!isHovering) {
      contentRef.current.style.transform = 'perspective(1200px) rotateX(0deg) rotateY(0deg) translateZ(0)'
    }
  }, [isHovering])

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      
      tl.fromTo('.hero-image', 
        { opacity: 0, scale: 0.8, y: 30 },
        { opacity: 1, scale: 1, y: 0, duration: 1 }
      )
      .fromTo('.hero-title', 
        { opacity: 0, y: 40, filter: 'blur(8px)' },
        { opacity: 1, y: 0, filter: 'blur(0px)', duration: 0.8 },
        '-=0.6'
      )
      .fromTo('.hero-role',
        { opacity: 0, scale: 0.95 },
        { opacity: 1, scale: 1, duration: 0.6 },
        '-=0.4'
      )
      .fromTo('.hero-tagline',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.3'
      )
      .fromTo('.hero-cta',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5 },
        '-=0.2'
      )
      .fromTo('.floating-tech',
        { opacity: 0, scale: 0.9, y: 15 },
        { opacity: 1, scale: 1, y: 0, duration: 0.4, stagger: 0.06 },
        '-=0.2'
      )
      .fromTo('.hero-typing',
        { opacity: 0, x: 30 },
        { opacity: 1, x: 0, duration: 0.6 },
        '-=0.4'
      )
    }, containerRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      id="home"
      ref={containerRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-28 pb-20 perspective-container"
      onMouseEnter={() => setIsHovering(true)}
      onMouseLeave={() => setIsHovering(false)}
    >
      {/* Cinematic Parallax Background Blobs */}
      <div
        className="absolute w-[600px] h-[600px] rounded-full blur-3xl pointer-events-none
          dark:bg-gradient-to-br dark:from-indigo-600/25 dark:to-purple-600/15
          bg-gradient-to-br from-indigo-400/35 to-purple-400/25"
        style={{ top: '0%', left: '0%', transform: `translate3d(${mousePosition.x * -35}px, ${mousePosition.y * -35}px, 0)` }}
      />
      <div
        className="absolute w-[450px] h-[450px] rounded-full blur-3xl pointer-events-none
          dark:bg-gradient-to-br dark:from-cyan-500/15 dark:to-blue-600/10
          bg-gradient-to-br from-cyan-400/25 to-blue-400/15"
        style={{ bottom: '10%', right: '5%', transform: `translate3d(${mousePosition.x * 40}px, ${mousePosition.y * 40}px, 0)` }}
      />
      <div
        className="absolute w-[350px] h-[350px] rounded-full blur-3xl pointer-events-none
          dark:bg-gradient-to-br dark:from-pink-500/12 dark:to-rose-600/8
          bg-gradient-to-br from-pink-400/20 to-rose-400/12"
        style={{ top: '45%', left: '60%', transform: `translate3d(${mousePosition.x * 22}px, ${mousePosition.y * 22}px, 0)` }}
      />

      {/* Floating Decorative Elements */}
      {[
        { emoji: '⚡', top: 'top-32', left: 'left-[8%]', size: 'w-14 h-14', dur: 6, delay: 0, mx: -28, border: 'border-indigo-500/30 dark:border-indigo-500/30' },
        { emoji: '🚀', top: 'top-48', left: 'right-[6%]', size: 'w-12 h-12', dur: 8, delay: 1, mx: 32, border: 'border-purple-500/30' },
        { emoji: '💻', top: 'bottom-40', left: 'left-[12%]', size: 'w-11 h-11', dur: 7, delay: 2, mx: -20, border: 'border-cyan-500/30' },
        { emoji: '✨', top: 'bottom-28', left: 'right-[15%]', size: 'w-10 h-10', dur: 9, delay: 0.5, mx: 24, border: 'border-pink-500/30' },
      ].map((el, i) => (
        <motion.div
          key={i}
          animate={{ y: [0, i % 2 === 0 ? -10 : 10, 0], rotate: [0, i % 2 === 0 ? 3 : -3, 0] }}
          transition={{ duration: el.dur, repeat: Infinity, ease: 'easeInOut', delay: el.delay }}
          className={`absolute ${el.top} ${el.left} ${el.size} rounded-2xl backdrop-blur-sm border ${el.border} flex items-center justify-center shadow-lg dark:bg-white/5 bg-white/70`}
          style={{ transform: `translate3d(${mousePosition.x * el.mx}px, ${mousePosition.y * Math.abs(el.mx) * 0.6}px, 0)` }}
        >
          <span className="text-xl">{el.emoji}</span>
        </motion.div>
      ))}

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">

          {/* ── Left Column ── */}
          <div
            ref={contentRef}
            className="text-center lg:text-left perspective-element"
            style={{ transition: 'transform 0.4s cubic-bezier(0.16, 1, 0.3, 1)', transformStyle: 'preserve-3d' }}
          >
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border mb-6
                dark:bg-emerald-500/10 dark:border-emerald-500/25 dark:text-emerald-400
                bg-emerald-50 border-emerald-200 text-emerald-700"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-sm font-medium">Available for Projects</span>
            </motion.div>

            {/* Profile Image - Mobile only */}
            <div className="hero-image lg:hidden flex justify-center mb-8">
              <div className="relative">
                <div className="w-36 h-36 rounded-full overflow-hidden border-4 dark:border-indigo-500/40 border-white shadow-2xl dark:shadow-indigo-500/30 shadow-indigo-500/20">
                  <Image src="/alvin.png" alt="Alvin Malik" width={144} height={144} className="object-cover w-full h-full" priority />
                </div>
                <div className="absolute -bottom-2 -right-2 w-11 h-11 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-lg">
                  <span className="text-lg">👋</span>
                </div>
              </div>
            </div>

            {/* Name */}
            <h1 className="hero-title text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold mb-4 leading-tight">
              <span className="dark:text-white text-slate-800">Hi, I&apos;m </span>
              <span className="gradient-text">Alvin Malik</span>
            </h1>

            {/* Role Badge */}
            <div className="hero-role mb-5">
              <span className="inline-block px-5 py-2.5 rounded-xl text-lg md:text-xl font-semibold
                dark:bg-gradient-to-r dark:from-indigo-500/15 dark:to-purple-500/15 dark:border-indigo-500/25 dark:text-slate-200
                bg-gradient-to-r from-indigo-100 to-purple-100 border border-indigo-200/60 text-slate-700 border">
                Fullstack &amp; Mobile Developer
              </span>
            </div>

            {/* Tagline */}
            <p className="hero-tagline text-base md:text-lg dark:text-slate-400 text-slate-600 max-w-lg mx-auto lg:mx-0 mb-8 leading-relaxed">
              Building scalable web, mobile, and digital experiences with modern technologies. Let&apos;s create something amazing together.
            </p>

            {/* CTA Buttons */}
            <div className="hero-cta flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-10">
              <a href="#projects" className="btn-glow flex items-center gap-2 text-base">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 012-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10" />
                </svg>
                View Projects
              </a>
              <a href="#contact" className="btn-secondary flex items-center gap-2 text-base">
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                </svg>
                Get in Touch
              </a>
            </div>

            {/* Tech Stack Badges */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2">
              {techStack.map((tech) => (
                <motion.div
                  key={tech.name}
                  className="floating-tech tech-badge"
                  whileHover={{ scale: 1.06, y: -4 }}
                  transition={{ type: 'spring', stiffness: 350, damping: 18 }}
                >
                  <span className={`w-2 h-2 rounded-full bg-gradient-to-r ${tech.color} flex-shrink-0`} />
                  <span className="text-xs font-medium">{tech.name}</span>
                </motion.div>
              ))}
            </div>
          </div>

          {/* ── Right Column ── */}
          <div className="hidden lg:flex flex-col items-center gap-8">
            {/* Profile Image Desktop */}
            <div className="hero-image relative">
              <motion.div
                animate={{ y: [0, -12, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
                className="relative"
              >
                {/* Glow ring */}
                <div className="absolute -inset-4 rounded-full bg-gradient-to-br from-indigo-500/30 to-purple-500/20 blur-2xl" />
                <div className="relative w-64 h-64 xl:w-72 xl:h-72 rounded-full overflow-hidden
                  border-4 dark:border-indigo-500/40 border-white
                  shadow-2xl dark:shadow-indigo-500/30 shadow-indigo-500/20">
                  <Image src="/alvin.png" alt="Alvin Malik" width={288} height={288} className="object-cover w-full h-full" priority />
                </div>
                {/* Spinning dashed ring */}
                <div
                  className="absolute inset-0 rounded-full border-2 border-dashed dark:border-indigo-500/30 border-indigo-300/50 animate-spin"
                  style={{ animationDuration: '22s' }}
                />
                {/* Wave */}
                <motion.div
                  animate={{ rotate: [0, 18, 0, -18, 0] }}
                  transition={{ duration: 1.5, repeat: Infinity, repeatDelay: 2.5 }}
                  className="absolute -bottom-1 -right-1 w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-xl"
                >
                  <span className="text-2xl">👋</span>
                </motion.div>
              </motion.div>
            </div>

            {/* Typing Animation */}
            <div className="hero-typing w-full max-w-md">
              <TypingAnimation />
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2, duration: 1 }}
        className="absolute bottom-6 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          className="flex flex-col items-center gap-2 dark:text-slate-600 text-slate-400"
        >
          <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </motion.div>
    </section>
  )
}

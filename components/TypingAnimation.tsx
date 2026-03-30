'use client'

import { useEffect, useState, useRef } from 'react'
import { motion } from 'framer-motion'

const codeLines = [
  { text: 'const developer = {', color: 'dark:text-purple-400 text-purple-600' },
  { text: '  name: "Alvin Malik",', color: 'dark:text-slate-300 text-slate-700' },
  { text: '  role: "Fullstack & Mobile Dev",', color: 'dark:text-slate-300 text-slate-700' },
  { text: '  skills: ["Next.js", "Vue", "Flutter", "Go"],', color: 'dark:text-emerald-400 text-emerald-600' },
  { text: '  location: "Indonesia 🇮🇩",', color: 'dark:text-cyan-400 text-cyan-600' },
  { text: '  passion: "Building amazing apps",', color: 'dark:text-amber-400 text-amber-600' },
  { text: '};', color: 'dark:text-purple-400 text-purple-600' },
  { text: '', color: '' },
  { text: 'developer.createAwesome();', color: 'dark:text-indigo-400 text-indigo-600' },
]

export default function TypingAnimation() {
  const [displayedLines, setDisplayedLines] = useState<{ text: string; color: string }[]>([])
  const [currentLineIndex, setCurrentLineIndex] = useState(0)
  const [currentCharIndex, setCurrentCharIndex] = useState(0)
  const [isComplete, setIsComplete] = useState(false)
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (isComplete) return

    const currentLine = codeLines[currentLineIndex]
    if (!currentLine) {
      setIsComplete(true)
      return
    }

    if (currentCharIndex < currentLine.text.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev]
          if (!newLines[currentLineIndex]) {
            newLines[currentLineIndex] = { text: '', color: currentLine.color }
          }
          newLines[currentLineIndex] = {
            text: currentLine.text.slice(0, currentCharIndex + 1),
            color: currentLine.color
          }
          return newLines
        })
        setCurrentCharIndex(prev => prev + 1)
      }, 30 + Math.random() * 30)

      return () => clearTimeout(timeout)
    } else {
      const timeout = setTimeout(() => {
        setCurrentLineIndex(prev => prev + 1)
        setCurrentCharIndex(0)
      }, 200)

      return () => clearTimeout(timeout)
    }
  }, [currentLineIndex, currentCharIndex, isComplete])

  // Restart animation after completion
  useEffect(() => {
    if (isComplete) {
      const timeout = setTimeout(() => {
        setDisplayedLines([])
        setCurrentLineIndex(0)
        setCurrentCharIndex(0)
        setIsComplete(false)
      }, 4000)

      return () => clearTimeout(timeout)
    }
  }, [isComplete])

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.5 }}
      className="relative w-full max-w-md mx-auto"
    >
      {/* Code Editor Window */}
      <div className="dark:bg-slate-900/90 bg-white/85 backdrop-blur-xl rounded-2xl dark:border-white/8 border border-slate-200/70 dark:shadow-indigo-500/20 shadow-xl shadow-indigo-500/5 overflow-hidden">
        {/* Title Bar */}
        <div className="flex items-center gap-2 px-4 py-3 dark:bg-slate-800/60 bg-slate-50/80 dark:border-white/5 border-b border-slate-200/60">
          <div className="flex gap-1.5">
            <div className="w-3 h-3 rounded-full bg-red-400" />
            <div className="w-3 h-3 rounded-full bg-yellow-400" />
            <div className="w-3 h-3 rounded-full bg-green-400" />
          </div>
          <span className="dark:text-slate-500 text-slate-400 text-xs font-mono ml-2">developer.ts</span>
        </div>

        {/* Code Content */}
        <div className="p-4 font-mono text-sm leading-relaxed min-h-[220px] dark:bg-slate-900/50">
          {displayedLines.filter(line => line).map((line, index) => (
            <div key={index} className={`${line.color} whitespace-pre`}>
              {line.text}
              {index === currentLineIndex && !isComplete && (
                <motion.span
                  animate={{ opacity: [1, 0] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-indigo-500 ml-0.5 -mb-0.5"
                />
              )}
            </div>
          ))}
          {displayedLines.length === 0 && (
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="inline-block w-2 h-4 bg-indigo-500"
            />
          )}
        </div>
      </div>

      {/* Floating Badge */}
      <motion.div
        animate={{ y: [0, -5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-3 -right-3 px-3 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 rounded-full text-white text-xs font-semibold shadow-lg"
      >
        Live Coding
      </motion.div>
    </motion.div>
  )
}

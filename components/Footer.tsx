'use client'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="dark:border-white/5 border-t border-indigo-100 py-10 dark:bg-transparent bg-white/50 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center font-bold text-white text-xs shadow-lg shadow-indigo-500/25">
              AM
            </div>
            <span className="dark:text-slate-500 text-slate-500 text-sm">
              <span className="dark:text-white text-slate-800 font-medium">Alvin Malik</span> — Fullstack &amp; Mobile Developer
            </span>
          </div>

          <div className="flex items-center gap-6">
            <a href="https://github.com/alvinmalik" target="_blank" rel="noopener noreferrer"
              className="dark:text-slate-600 text-slate-500 dark:hover:text-white hover:text-indigo-600 transition-colors duration-200 text-sm">
              GitHub
            </a>
            <a href="https://linkedin.com/in/alvinmalik" target="_blank" rel="noopener noreferrer"
              className="dark:text-slate-600 text-slate-500 dark:hover:text-white hover:text-indigo-600 transition-colors duration-200 text-sm">
              LinkedIn
            </a>
            <a href="mailto:alvin.malik@email.com"
              className="dark:text-slate-600 text-slate-500 dark:hover:text-white hover:text-indigo-600 transition-colors duration-200 text-sm">
              Email
            </a>
          </div>

          <p className="dark:text-slate-700 text-slate-400 text-xs font-mono">
            © {currentYear} · Built with Next.js + Tailwind
          </p>
        </div>
      </div>
    </footer>
  )
}

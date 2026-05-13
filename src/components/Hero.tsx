import { motion } from 'framer-motion'
import { ArrowRight, MapPin } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { personal } from '../data/resume'

export default function Hero() {
  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Ambient glow blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden" aria-hidden="true">
        <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-indigo-500/10 dark:bg-indigo-500/15 rounded-full blur-[100px]" />
        <div className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-violet-500/8 dark:bg-violet-500/12 rounded-full blur-[90px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-indigo-400/5 dark:bg-indigo-400/8 rounded-full blur-[120px]" />
      </div>

      {/* Dot grid */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, #6366f1 1px, transparent 1px)',
          backgroundSize: '32px 32px',
          opacity: 0.035,
        }}
        aria-hidden="true"
      />

      <div className="relative w-full max-w-5xl mx-auto px-6 lg:px-8 pt-28 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: "easeOut" }}
          className="max-w-3xl"
        >
          {/* Available badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full mb-10
              bg-emerald-500/10 dark:bg-emerald-500/15 border border-emerald-500/25 dark:border-emerald-500/30
              text-emerald-700 dark:text-emerald-400 text-xs font-medium tracking-wide"
          >
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
            </span>
            Available for opportunities
          </motion.div>

          {/* Name */}
          <h1 className="font-heading font-extrabold leading-[0.92] tracking-tight mb-6">
            <span className="block text-5xl sm:text-6xl lg:text-[80px] text-zinc-900 dark:text-zinc-100">
              {personal.firstName}
            </span>
            <span
              className="block text-5xl sm:text-6xl lg:text-[80px]
                text-transparent bg-clip-text
                bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-400
                dark:from-indigo-400 dark:via-violet-400 dark:to-indigo-300"
            >
              {personal.lastName}<span className="text-zinc-400 dark:text-zinc-600">.</span>
            </span>
          </h1>

          {/* Role */}
          <p className="text-lg sm:text-xl text-zinc-500 dark:text-zinc-400 font-medium mb-5 flex items-center gap-2.5">
            <span className="w-6 h-px bg-indigo-500/60 shrink-0" />
            {personal.title}
          </p>

          {/* Bio */}
          <p className="text-base sm:text-lg text-zinc-500 dark:text-zinc-400 max-w-lg leading-relaxed mb-4">
            {personal.bio}
          </p>

          {/* Location */}
          <p className="flex items-center gap-1.5 text-zinc-400 dark:text-zinc-600 text-sm mb-10">
            <MapPin size={13} strokeWidth={2} />
            {personal.location}
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                border border-zinc-300 dark:border-zinc-700
                bg-white dark:bg-zinc-900
                hover:border-zinc-400 dark:hover:border-zinc-600
                hover:bg-zinc-50 dark:hover:bg-zinc-800
                text-zinc-800 dark:text-zinc-200 text-sm font-medium
                shadow-sm transition-all duration-200"
            >
              <GithubIcon size={15} />
              GitHub
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                bg-indigo-600 hover:bg-indigo-500
                text-white text-sm font-medium
                shadow-lg shadow-indigo-600/30 hover:shadow-indigo-500/40
                transition-all duration-200"
            >
              <LinkedinIcon size={15} />
              LinkedIn
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl
                text-zinc-500 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100
                text-sm font-medium transition-colors duration-200 group"
            >
              Get in touch
              <ArrowRight size={14} className="group-hover:translate-x-0.5 transition-transform" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

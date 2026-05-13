import { useState } from 'react'
import { motion } from 'framer-motion'
import { Copy, Check, ArrowUpRight } from 'lucide-react'
import { GithubIcon, LinkedinIcon } from './Icons'
import { personal } from '../data/resume'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyEmail = async () => {
    await navigator.clipboard.writeText(personal.email)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className="py-28 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <p className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-[0.18em] mb-3">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-zinc-900 dark:text-zinc-100 mb-5">
            Let's build something together
          </h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-base leading-relaxed mb-10">
            I'm actively looking for internships and junior developer roles in full-stack or AI
            application development. If you have an opportunity or just want to chat about tech,
            my inbox is always open.
          </p>

          {/* Email row */}
          <div className="flex items-center gap-2 mb-8">
            <div className="flex items-center gap-3 flex-1 min-w-0 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 px-4 py-3">
              <span className="text-zinc-800 dark:text-zinc-200 text-sm font-mono truncate">
                {personal.email}
              </span>
            </div>
            <button
              onClick={copyEmail}
              className="shrink-0 flex items-center gap-2 px-4 py-3 rounded-xl
                border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60
                hover:border-zinc-300 dark:hover:border-zinc-700
                hover:bg-zinc-50 dark:hover:bg-zinc-800
                text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100
                text-sm font-medium transition-all duration-200"
              aria-label="Copy email address"
            >
              {copied
                ? <><Check size={14} className="text-emerald-500" /><span className="text-emerald-600 dark:text-emerald-400">Copied!</span></>
                : <><Copy size={14} /><span>Copy</span></>
              }
            </button>
          </div>

          {/* Social links */}
          <div className="flex flex-wrap gap-3">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60
                hover:border-zinc-300 dark:hover:border-zinc-700 hover:bg-zinc-50 dark:hover:bg-zinc-800
                text-zinc-700 dark:text-zinc-300 text-sm font-medium
                shadow-sm transition-all duration-200 group"
            >
              <GithubIcon size={15} />
              GitHub
              <ArrowUpRight size={13} className="text-zinc-400 group-hover:text-zinc-600 dark:group-hover:text-zinc-300 transition-colors" />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl
                bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium
                shadow-lg shadow-indigo-600/25 hover:shadow-indigo-500/35
                transition-all duration-200 group"
            >
              <LinkedinIcon size={15} />
              LinkedIn
              <ArrowUpRight size={13} className="opacity-70 group-hover:opacity-100 transition-opacity" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

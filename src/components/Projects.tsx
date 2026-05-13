import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { GithubIcon } from './Icons'
import { projects } from '../data/resume'
import { staggerChild } from '../lib/animations'

export default function Projects() {
  const featured = projects.find(p => p.featured)
  const rest = projects.filter(p => !p.featured)

  return (
    <section id="projects" className="py-28 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mb-14"
        >
          <p className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-[0.18em] mb-3">
            Projects
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-zinc-900 dark:text-zinc-100">
            Things I've built
          </h2>
        </motion.div>

        <div className="space-y-5">
          {/* Featured project — full width */}
          {featured && (
            <motion.article
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.55, ease: "easeOut" }}
              className="group relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-8
                hover:border-indigo-200 dark:hover:border-indigo-800/60
                hover:shadow-xl hover:shadow-indigo-500/8 dark:hover:shadow-indigo-500/10
                transition-all duration-300 overflow-hidden"
            >
              {/* Gradient top accent */}
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="flex items-start justify-between gap-4 mb-4">
                <div className="flex items-center gap-2.5">
                  <span className="px-2 py-0.5 rounded text-[10px] font-semibold uppercase tracking-wider
                    bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400
                    border border-indigo-200 dark:border-indigo-800">
                    Featured
                  </span>
                  <h3 className="font-heading font-bold text-zinc-900 dark:text-zinc-100 text-lg">
                    {featured.name}
                  </h3>
                </div>
                <a
                  href={featured.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 p-2 rounded-lg text-zinc-400 dark:text-zinc-500
                    hover:text-zinc-900 dark:hover:text-zinc-100
                    hover:bg-zinc-100 dark:hover:bg-zinc-800
                    transition-all"
                  aria-label="GitHub"
                >
                  <GithubIcon size={16} />
                </a>
              </div>

              <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed mb-6 max-w-2xl">
                {featured.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {featured.stack.map(t => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium
                      bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400
                      border border-zinc-200 dark:border-zinc-700/80"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </motion.article>
          )}

          {/* Rest — 2-col grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {rest.map((project, i) => (
              <motion.article
                key={project.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-50px' }}
                variants={staggerChild}
                className="group relative flex flex-col rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6
                  hover:border-indigo-200 dark:hover:border-indigo-800/60
                  hover:shadow-lg hover:shadow-indigo-500/6 dark:hover:shadow-indigo-500/8
                  transition-all duration-300 overflow-hidden"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-indigo-500/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                <div className="flex items-start justify-between gap-3 mb-3">
                  <h3 className="font-heading font-bold text-zinc-900 dark:text-zinc-100 text-base leading-snug">
                    {project.name}
                  </h3>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.live && (
                      <a
                        href={project.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="p-1.5 rounded-lg text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
                        aria-label="Live demo"
                      >
                        <ArrowUpRight size={14} />
                      </a>
                    )}
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-1.5 rounded-lg text-zinc-400 dark:text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-all"
                      aria-label="GitHub"
                    >
                      <GithubIcon size={14} />
                    </a>
                  </div>
                </div>

                <p className="text-zinc-600 dark:text-zinc-400 text-sm leading-relaxed flex-1 mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5 mt-auto">
                  {project.stack.map(t => (
                    <span
                      key={t}
                      className="px-2.5 py-0.5 rounded-md text-xs font-medium
                        bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400
                        border border-zinc-200 dark:border-zinc-700/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

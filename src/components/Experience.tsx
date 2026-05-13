import { motion } from 'framer-motion'
import { experiences } from '../data/resume'
import { fadeUp } from '../lib/animations'

export default function Experience() {
  return (
    <section id="experience" className="py-28 px-6 lg:px-8 bg-zinc-50/80 dark:bg-zinc-900/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="mb-14"
        >
          <p className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-[0.18em] mb-3">
            Experience
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-zinc-900 dark:text-zinc-100">
            Where I've worked
          </h2>
        </motion.div>

        <div className="space-y-6">
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={fadeUp}
              className="group relative rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-7
                hover:border-indigo-200 dark:hover:border-indigo-900 hover:shadow-md hover:shadow-indigo-500/5
                transition-all duration-300 overflow-hidden"
            >
              {/* Left accent bar */}
              <div className="absolute left-0 top-0 bottom-0 w-[3px] bg-gradient-to-b from-indigo-500 to-violet-500 rounded-l-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 mb-5">
                <div>
                  <h3 className="font-heading font-bold text-zinc-900 dark:text-zinc-100 text-lg leading-tight mb-1">
                    {exp.role}
                  </h3>
                  <p className="text-indigo-600 dark:text-indigo-400 text-sm font-medium">
                    {exp.company}
                  </p>
                </div>
                <div className="flex sm:flex-col sm:items-end gap-2 sm:gap-1 flex-wrap">
                  <span className="inline-flex items-center px-2.5 py-1 rounded-lg text-xs font-medium
                    bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-400
                    border border-zinc-200 dark:border-zinc-700 whitespace-nowrap">
                    {exp.startDate} — {exp.endDate}
                  </span>
                  <span className="text-xs text-zinc-400 dark:text-zinc-600">{exp.location}</span>
                </div>
              </div>

              <ul className="space-y-2.5 mb-6">
                {exp.bullets.map((bullet, j) => (
                  <li key={j} className="flex gap-3 text-sm text-zinc-600 dark:text-zinc-400 leading-relaxed">
                    <span className="text-indigo-500 shrink-0 mt-[3px] text-[10px]">◆</span>
                    {bullet}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap gap-2">
                {exp.stack.map(t => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-lg text-xs font-medium
                      bg-indigo-50 dark:bg-indigo-950/50 text-indigo-600 dark:text-indigo-400
                      border border-indigo-100 dark:border-indigo-900/80"
                  >
                    {t}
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

import { motion } from 'framer-motion'
import { GraduationCap } from 'lucide-react'
import { education, certifications } from '../data/resume'
import { staggerChild } from '../lib/animations'

export default function Education() {
  return (
    <section id="education" className="py-28 px-6 lg:px-8 bg-zinc-50/80 dark:bg-zinc-900/30">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
          className="mb-14"
        >
          <p className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-[0.18em] mb-3">
            Education & Certifications
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-zinc-900 dark:text-zinc-100">
            Academic background
          </h2>
        </motion.div>

        {/* Education cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-14">
          {education.map((edu, i) => (
            <motion.div
              key={edu.institution}
              custom={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-60px' }}
              variants={staggerChild}
              className="group rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/60 p-6
                hover:border-indigo-200 dark:hover:border-indigo-800/60 hover:shadow-md hover:shadow-black/5
                transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-5">
                <div className="p-2 rounded-xl bg-indigo-50 dark:bg-indigo-950/60 border border-indigo-100 dark:border-indigo-900/80">
                  <GraduationCap size={16} className="text-indigo-500 dark:text-indigo-400" />
                </div>
                <span className="text-xs text-zinc-400 dark:text-zinc-600 font-medium">
                  {edu.startYear}–{edu.endYear}
                </span>
              </div>

              <div className="mb-3">
                <p className="text-3xl font-heading font-extrabold text-zinc-900 dark:text-zinc-100 leading-none mb-0.5">
                  {edu.grade}
                </p>
                <p className="text-xs text-zinc-400 dark:text-zinc-500">{edu.gradeLabel}</p>
              </div>

              <div>
                <p className="text-sm font-semibold text-zinc-800 dark:text-zinc-200 leading-snug mb-0.5">
                  {edu.institution}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-500 leading-snug">{edu.degree}</p>
                <p className="text-xs text-zinc-400 dark:text-zinc-600 mt-1">{edu.location}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.55, ease: 'easeOut' }}
        >
          <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.15em] mb-5">
            Certifications
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {certifications.map((cert, i) => (
              <motion.div
                key={cert.name}
                custom={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: '-40px' }}
                variants={staggerChild}
                className="flex items-center gap-3 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/40 px-4 py-3.5
                  hover:border-zinc-300 dark:hover:border-zinc-700 transition-colors duration-200"
              >
                <span className="w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-zinc-800 dark:text-zinc-200 truncate">
                    {cert.name}
                  </p>
                  <p className="text-xs text-zinc-400 dark:text-zinc-600 mt-0.5">{cert.issuer}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

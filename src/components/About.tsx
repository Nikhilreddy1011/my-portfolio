import { motion } from 'framer-motion'
import { skillGroups, stats } from '../data/resume'
import { cn } from '../lib/utils'
import { fadeUp, fadeUpDelayed } from '../lib/animations'

const CHIP_STYLES: Record<string, string> = {
  Backend:
    'bg-indigo-50 dark:bg-indigo-950/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/60',
  Frontend:
    'bg-sky-50 dark:bg-sky-950/60 text-sky-700 dark:text-sky-300 border border-sky-200 dark:border-sky-800/60',
  'AI & Data':
    'bg-violet-50 dark:bg-violet-950/60 text-violet-700 dark:text-violet-300 border border-violet-200 dark:border-violet-800/60',
  Databases:
    'bg-emerald-50 dark:bg-emerald-950/60 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60',
  'DevOps & Tools':
    'bg-zinc-100 dark:bg-zinc-800/60 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700/60',
}

export default function About() {
  return (
    <section id="about" className="py-28 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          variants={fadeUp}
          className="mb-14"
        >
          <p className="text-xs font-semibold text-indigo-500 dark:text-indigo-400 uppercase tracking-[0.18em] mb-3">
            About
          </p>
          <h2 className="text-3xl sm:text-4xl font-heading font-bold text-zinc-900 dark:text-zinc-100">
            Building things that matter
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left — text + skills */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUp}
            className="lg:col-span-3 space-y-8"
          >
            <div className="space-y-4 text-zinc-600 dark:text-zinc-400 text-base leading-relaxed">
              <p>
                I'm a Computer Science undergraduate at GITAM University with a strong focus on
                full-stack development and AI-powered applications. I enjoy the full journey — from
                designing clean APIs to wiring up LLM pipelines that deliver real value to users.
              </p>
              <p>
                My work centres on shipping production-ready software: JWT-secured backends,
                real-time AI content generation with LangChain, and responsive React frontends.
                I'm currently{' '}
                <span className="text-zinc-900 dark:text-zinc-200 font-medium">
                  looking for internships and junior developer roles
                </span>{' '}
                where I can contribute, learn fast, and grow alongside a strong team.
              </p>
            </div>

            {/* Skills */}
            <div className="pt-2 space-y-4">
              <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.15em]">
                Tech stack
              </p>
              {skillGroups.map(group => (
                <div key={group.category} className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                  <span className="text-xs font-medium text-zinc-400 dark:text-zinc-500 w-24 shrink-0 pt-0.5">
                    {group.category}
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {group.skills.map(skill => (
                      <span
                        key={skill}
                        className={cn(
                          'px-2.5 py-0.5 rounded-md text-xs font-medium',
                          CHIP_STYLES[group.category] ??
                            'bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-700'
                        )}
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right — stats card */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: '-60px' }}
            variants={fadeUpDelayed(0.12)}
            className="lg:col-span-2"
          >
            <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900/70 p-6 shadow-sm">
              <p className="text-xs font-semibold text-zinc-400 dark:text-zinc-500 uppercase tracking-[0.15em] mb-6">
                At a glance
              </p>
              <div className="grid grid-cols-2 gap-5">
                {stats.map(stat => (
                  <div key={stat.label} className="space-y-1">
                    <p className="text-3xl font-heading font-bold text-zinc-900 dark:text-zinc-100 leading-none">
                      {stat.value}
                    </p>
                    <p className="text-xs text-zinc-500 dark:text-zinc-500 leading-snug">{stat.label}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-zinc-100 dark:border-zinc-800">
                <p className="text-xs text-zinc-400 dark:text-zinc-600 leading-relaxed">
                  Currently pursuing B.Tech CSE at GITAM University. Open to remote and on-site roles.
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

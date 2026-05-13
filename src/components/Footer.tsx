import { personal } from '../data/resume'

export default function Footer() {
  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800/80 py-8 px-6 lg:px-8">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2">
        <p className="text-sm text-zinc-400 dark:text-zinc-600">
          © {new Date().getFullYear()}{' '}
          <span className="text-zinc-600 dark:text-zinc-500">{personal.name}</span>
        </p>
        <p className="text-xs text-zinc-300 dark:text-zinc-700">
          React · Vite · Tailwind CSS · Framer Motion
        </p>
      </div>
    </footer>
  )
}

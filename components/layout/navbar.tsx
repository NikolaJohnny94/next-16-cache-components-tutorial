//Components
import { DarkModeToggle } from './dark-mode-toggle'

//Components
export const Navbar = () => {
  return (
    <header className='border-b border-slate-200 bg-white/80 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60'>
      <div className='mx-auto flex w-full max-w-5xl items-center justify-between px-6 py-4'>
        <div className='flex items-center gap-3'>
          <span className='flex h-10 w-10 items-center justify-center rounded-full bg-slate-900 text-lg font-semibold text-white dark:bg-slate-100 dark:text-slate-900'>
            NT
          </span>
          <div>
            <p className='text-sm uppercase tracking-[0.2em] text-slate-500 dark:text-slate-400'>
              Next.js Tutorial
            </p>
            <p className='text-base font-medium text-slate-900 dark:text-slate-100'>
              Caching & UI Patterns
            </p>
          </div>
        </div>
        <DarkModeToggle />
      </div>
    </header>
  )
}

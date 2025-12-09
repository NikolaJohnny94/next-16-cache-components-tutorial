import React from 'react'

export const Footer = () => {
  return (
    <footer className='border-t border-slate-200 bg-white/80 py-6 text-sm text-slate-500 backdrop-blur dark:border-slate-800 dark:bg-slate-900/60 dark:text-slate-400'>
      <div className='mx-auto flex w-full max-w-5xl flex-col gap-2 px-6 sm:flex-row sm:items-center sm:justify-between'>
        <span className='text-slate-700 dark:text-slate-300'>
          © 2025 Next.js Tutorial Series
        </span>
        <span className='text-slate-500 dark:text-slate-400'>
          Guiding you through data caching with real-world patterns.
        </span>
      </div>
    </footer>
  )
}

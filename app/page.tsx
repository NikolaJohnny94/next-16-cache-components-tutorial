import Image from 'next/image'
import Link from 'next/link'
import {
  Database,
  Clock,
  Network,
  Boxes,
  RefreshCcw,
  TrendingUp,
  Code,
  Layers,
} from 'lucide-react'

export default function Home() {
  return (
    <main className='flex-1 px-6 py-12'>
      <div className='mx-auto w-full max-w-5xl'>
        <div className='space-y-16'>
          <section className='relative overflow-hidden rounded-3xl border border-slate-200 bg-white/90 p-10 shadow-xl shadow-slate-200/30 backdrop-blur-xl dark:border-slate-700/40 dark:bg-white/10 dark:shadow-slate-950/40'>
            <div className='absolute -right-20 top-10 hidden h-64 w-64 rounded-full bg-slate-100 blur-3xl dark:block dark:bg-slate-700/50 lg:block' />
            <div className='relative z-10 flex flex-col gap-10 lg:flex-row lg:items-center lg:justify-between'>
              <div className='max-w-xl space-y-6'>
                <span className='inline-flex items-center rounded-full border border-slate-300 bg-slate-100/60 px-4 py-1 text-xs font-medium uppercase tracking-[0.3em] text-slate-500 dark:border-slate-700/50 dark:bg-white/10 dark:text-slate-300'>
                  Next.js 16 Caching
                </span>
                <h1 className='text-4xl font-semibold tracking-tight text-slate-900 dark:text-white sm:text-5xl'>
                  Master Next.js 16 Caching Patterns
                </h1>
                <p className='text-lg leading-8 text-slate-600 dark:text-slate-300'>
                  Learn advanced caching strategies architecture, and how to
                  build scalable applications with Next.js 16's explicit cache
                  control, cache tags, and on-demand revalidation.
                </p>
                <div className='flex flex-col gap-3 sm:flex-row'>
                  <Link
                    prefetch={true}
                    href='/example'
                    className='inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200'
                  >
                    Explore the demo
                  </Link>
                </div>
              </div>
              <div className='flex flex-col items-center gap-6 text-center lg:text-left'>
                <Image
                  src='/next.svg'
                  alt='Next.js logo'
                  width={128}
                  height={28}
                  className='dark:invert'
                  priority
                />
                <p className='max-w-sm text-sm text-slate-500 dark:text-slate-300'>
                  "Understanding cache boundaries, tags, and revalidation is key
                  to building performant applications."
                </p>
                <div className='flex items-center gap-3'>
                  <Image
                    src='https://avatars.githubusercontent.com/u/51336477?v=4'
                    alt='Nikola Ivanović'
                    width={40}
                    height={40}
                    className='rounded-full'
                    priority
                  />
                  <div className='text-left'>
                    <p className='text-sm font-semibold text-slate-900 dark:text-white'>
                      Nikola Ivanović
                    </p>
                    <p className='text-xs text-slate-500 dark:text-slate-400'>
                      Software Engineer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className='grid gap-8 md:grid-cols-3'>
            {[
              {
                icon: Database,
                title: 'Explicit Caching',
                description:
                  'Learn Next.js 16\'s "use cache" directive for explicit cache control. Understand component-level vs function-level caching, cache tags, and how to properly isolate cache boundaries for optimal performance.',
              },
              {
                icon: Clock,
                title: 'Cache Lifecycle',
                description:
                  'Master cacheLife with stale and expire options. Discover when to use updateTag vs revalidateTag, understand cache initialization quirks, and learn how to properly invalidate caches on-demand.',
              },
              {
                icon: Network,
                title: 'Architecture Patterns',
                description:
                  'Implement repository pattern for data access and service pattern for business logic. Learn when to use each, how to structure your codebase, and maintain clean separation of concerns.',
              },
              {
                icon: Boxes,
                title: 'Cache Types',
                description:
                  "Explore different cache types: public caches, private caches (user-specific), and remote caches. Understand when each is appropriate and how they affect your application's performance and user experience.",
              },
              {
                icon: RefreshCcw,
                title: 'On-Demand Revalidation',
                description:
                  'Master cache invalidation strategies. Learn how updateTag marks data as stale, how revalidateTag forces immediate revalidation, and when to use each approach for optimal data freshness.',
              },
              {
                icon: TrendingUp,
                title: 'Progressive UX',
                description:
                  'Design smooth loading states using React Suspense and Next.js 16 cache components. Learn how to provide fast initial shells and progressively load dynamic content while keeping users informed.',
              },
            ].map((feature) => {
              const Icon = feature.icon
              return (
                <div
                  key={feature.title}
                  className='rounded-2xl border border-slate-200 bg-white/80 p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-lg dark:border-slate-700/40 dark:bg-white/5 dark:hover:shadow-slate-950/40'
                >
                  <div className='mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800'>
                    <Icon className='h-6 w-6 text-slate-700 dark:text-slate-300' />
                  </div>
                  <h2 className='text-lg font-semibold text-slate-900 dark:text-white'>
                    {feature.title}
                  </h2>
                  <p className='mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300'>
                    {feature.description}
                  </p>
                </div>
              )
            })}
          </section>

          <section className='rounded-3xl border border-dashed border-slate-300 bg-white/60 p-8 shadow-inner shadow-slate-200/40 dark:border-slate-700/40 dark:bg-white/5 dark:shadow-slate-950/40'>
            <h2 className='text-2xl font-semibold text-slate-900 dark:text-white'>
              What You'll Learn
            </h2>
            <div className='mt-6 grid gap-4 md:grid-cols-2'>
              <div className='space-y-3'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800'>
                    <Layers className='h-5 w-5 text-slate-700 dark:text-slate-300' />
                  </div>
                  <h3 className='font-semibold text-slate-900 dark:text-white'>
                    Caching Concepts
                  </h3>
                </div>
                <ul className='space-y-2 text-sm text-slate-600 dark:text-slate-300'>
                  <li>• Component-level vs function-level caching</li>
                  <li>• Cache tags and cache boundaries</li>
                  <li>• cacheLife with stale and expire options</li>
                  <li>• Private, public, and remote cache types</li>
                </ul>
              </div>
              <div className='space-y-3'>
                <div className='flex items-center gap-3'>
                  <div className='flex h-10 w-10 items-center justify-center rounded-lg bg-slate-100 dark:bg-slate-800'>
                    <Code className='h-5 w-5 text-slate-700 dark:text-slate-300' />
                  </div>
                  <h3 className='font-semibold text-slate-900 dark:text-white'>
                    Architecture Patterns
                  </h3>
                </div>
                <ul className='space-y-2 text-sm text-slate-600 dark:text-slate-300'>
                  <li>• Repository pattern for data access</li>
                  <li>• Service pattern for business logic</li>
                  <li>• Server actions and cache invalidation</li>
                  <li>• Clean code organization</li>
                </ul>
              </div>
            </div>
            <div className='mt-8'>
              <Link
                href='/example'
                className='inline-flex items-center justify-center rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white transition hover:bg-slate-700 dark:bg-white dark:text-slate-900 dark:hover:bg-slate-200'
              >
                Start the tutorial →
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  )
}

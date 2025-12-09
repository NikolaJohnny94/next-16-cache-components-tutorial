'use cache'
//Core
import { Suspense } from 'react'
import Link from 'next/link'
//Lucide React
import { ArrowLeft } from 'lucide-react'
//Components
import { Items, ItemSkeleton } from '@/components/items'
import { CacheControlButtons } from '@/components/cache-control-buttons/cache-control-buttons'
import { cacheTag } from 'next/cache'

export default async function AboutPage() {
  // 'use cache'
  // cacheTag('about-page')
  // console.log('About page component level cache!')
  return (
    <div className='relative flex flex-col min-h-screen items-center bg-zinc-50 font-sans dark:bg-slate-950'>
      <div className='absolute left-6 top-6'>
        {/* Link to home page */}
        <Link
          href='/'
          className='inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground'
        >
          <ArrowLeft className='h-4 w-4' />
          Back home
        </Link>
      </div>

      {/* Title */}
      <h1 className='mt-32 text-3xl font-bold xl:mt-48'>About</h1>

      {/* Dynamic Data */}
      <div className='flex flex-col items-center '>
        <Suspense fallback={<ItemSkeleton numberOfItems={4} />}>
          <Items />
        </Suspense>

        {/* Client Components */}
        <CacheControlButtons />
      </div>
    </div>
  )
}

export async function helperExample() {
  console.log('Helper about example!')
}

//Core
import Link from 'next/link'
import { cacheTag } from 'next/cache'
import { Suspense } from 'react'
//Lucide React
import { ArrowLeft } from 'lucide-react'
//Components
import {
  Items,
  CachedItems,
  RecommendationItems,
  ItemSkeleton,
} from '@/components/items'
import { CacheControlButtons } from '@/components/cache-control-buttons'
//Helpers
import { helperExample } from '../about/page'

export default async function ExamplePage() {
  // 'use cache'
  // cacheTag('example-page')
  // console.log('Example page component level cache!')

  // await helperExample()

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
      <h1 className='mt-32 text-3xl font-bold xl:mt-48'>
        This will be pre-rendered
      </h1>

      <Suspense fallback={<ItemSkeleton type='cached' numberOfItems={4} />}>
        <CachedItems />
      </Suspense>

      {/* Dynamic Data */}
      <div className='flex flex-col items-center '>
        <Suspense fallback={<ItemSkeleton numberOfItems={4} />}>
          <Items />
        </Suspense>

        <div className='flex flex-col items-center justify-center mt-8'>
          <h2 className='text-2xl font-bold'>Recommended for you</h2>
          <Suspense
            fallback={<ItemSkeleton type='recommendation' numberOfItems={4} />}
          >
            <RecommendationItems />
          </Suspense>
        </div>

        {/* Client Components */}
        <CacheControlButtons />
      </div>
    </div>
  )
}

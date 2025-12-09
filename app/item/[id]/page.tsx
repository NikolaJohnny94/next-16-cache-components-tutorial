//Core
import { Suspense } from 'react'
import Link from 'next/link'
//Lucide React
import { ArrowLeft } from 'lucide-react'
//Components
import {
  ItemDetails,
  ItemSkeleton,
  RecommendationBasedOnCategory,
} from '@/components/items'

type Props = {
  params: Promise<{
    id: string
  }>
}

export default function ItemDetailsPage({ params }: Props) {
  return (
    <div className='relative flex flex-col items-center justify-center h-screen'>
      <div className='absolute left-6 top-6'>
        <Link
          // prefetch={true}
          href='/example'
          className='inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground'
        >
          <ArrowLeft className='h-4 w-4' />
          Back to items list
        </Link>
      </div>
      <h1 className='mt-32 text-3xl font-bold'>Item details page</h1>
      <div className='flex flex-col items-center h-screen mt-16'>
        {/* Item details */}
        <Suspense fallback={<ItemSkeleton numberOfItems={1} type='details' />}>
          <ItemDetails itemId={params.then((params) => params.id)} />
        </Suspense>

        {/* Recommendations from category */}
        <div className='flex flex-col items-center justify-center mt-8'>
          <h2 className='text-2xl font-bold'>Recomended for you</h2>
          <Suspense
            fallback={<ItemSkeleton numberOfItems={4} type='recommendation' />}
          >
            <RecommendationBasedOnCategory
              itemId={params.then((params) => params.id)}
            />
          </Suspense>
        </div>
      </div>
    </div>
  )
}

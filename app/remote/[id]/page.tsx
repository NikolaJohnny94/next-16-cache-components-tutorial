//Core
import { Suspense } from 'react'
import Link from 'next/link'
//Lucide React
import { ArrowLeft } from 'lucide-react'
//Components
import { ItemSkeleton, RemoteItemDetails } from '@/components/items'

type Props = {
  params: Promise<{ id: string }>
}

export default async function ProductPage({ params }: Props) {
  return (
    <div className='relative flex flex-col items-center justify-center h-screen'>
      <div className='absolute left-6 top-6'>
        <Link
          href='/example'
          className='inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground'
        >
          <ArrowLeft className='h-4 w-4' />
          Back to items list
        </Link>
      </div>
      <h1 className='mt-32 text-3xl font-bold'>Remote item details page</h1>
      <div className='flex flex-col items-center h-screen mt-16'>
        {/* Item details */}
        <Suspense fallback={<ItemSkeleton numberOfItems={1} type='details' />}>
          <RemoteItemDetails itemId={params.then((params) => params.id)} />
        </Suspense>
      </div>
    </div>
  )
}

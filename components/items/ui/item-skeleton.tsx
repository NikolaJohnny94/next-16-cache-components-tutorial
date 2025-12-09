//Components
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card'
import { Skeleton } from '@/components/ui/skeleton'
import { cn } from '@/lib/utils/tailwind/tailwind.util'

type Props = {
  numberOfItems: number
  type?: 'item' | 'details' | 'cached' | 'recommendation'
}

export const ItemSkeleton = ({ numberOfItems, type = 'item' }: Props) => {
  return (
    <div className='flex flex-col xl:flex-row justify-center items-center gap-6 mt-8'>
      {Array.from({ length: numberOfItems }).map((_, index) => (
        <Card
          className={cn(
            'relative w-[300px] dark:bg-slate-900 shadow-lg dark:shadow-slate-800 ',
            type === 'cached' && 'bg-slate-700 dark:bg-slate-700',
            type === 'recommendation' && 'bg-green-700 dark:bg-green-700'
          )}
          key={index}
        >
          {type === 'item' && (
            <Skeleton className='absolute top-3 right-3  h-7 w-7 rounded-full' />
          )}
          <CardHeader>
            <Skeleton className='h-5 w-48' />
            <Skeleton className='h-4 w-20' />
          </CardHeader>
          {(type === 'item' || type === 'details') && (
            <CardContent>
              <Skeleton className='h-3 w-[250px] mb-2' />
              <Skeleton className='h-3 w-[250px] mb-2' />
            </CardContent>
          )}
          {type === 'item' && (
            <CardFooter>
              <Skeleton className='h-5 w-24 mb-1' />
            </CardFooter>
          )}
        </Card>
      ))}
    </div>
  )
}

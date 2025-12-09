//Components
import { Skeleton } from '@/components/ui/skeleton'

type Props = {
  numberOfButtons: number
}

export const CacheControlButtonSkeleton = ({ numberOfButtons }: Props) => {
  return (
    <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 justify-center pt-6 mt-4 mb-8'>
      {Array.from({ length: numberOfButtons }).map((_, index) => (
        <div
          key={index}
          className='w-[160px] h-8 flex gap-3 items-center justify-center shadow-lg dark:shadow-slate-800 dark:bg-slate-900 rounded-md px-2'
        >
          <Skeleton className='h-6 w-6 rounded-full ' />
          <Skeleton className='h-4 w-21' />
        </div>
      ))}
    </div>
  )
}

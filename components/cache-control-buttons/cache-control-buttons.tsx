'use client'

//Core
import { useEffect, useTransition } from 'react'
//Lucide React
import {
  RefreshCw,
  RotateCcw,
  Globe,
  RefreshCcwDot,
  RefreshCcwIcon,
  Cookie,
} from 'lucide-react'
//Components
import { Button } from '@/components/ui/button'
import { CacheControlButtonSkeleton } from './cache-control-buttons-skeleton'
import { toast } from 'sonner'
//Actions
import {
  hasDeletedItems,
  restoreDeletedItems,
  updateItemsCache,
  canUpdateItemsCache,
  canUpdateCookieCheck,
  revalidateItemsCache,
  revaldateExamplePath,
  updateCookie,
  updateAlreadyCachedItems,
} from '@/lib/actions/items/items.actions'
//Stores
import { useItemsStore } from '@/stores/items.store'

export const CacheControlButtons = () => {
  const [isPending, startTransition] = useTransition()
  const {
    canRestore,
    setCanRestore,
    canUpdate,
    setCanUpdate,
    canUpdateCookie,
    setCanUpdateCookie,
  } = useItemsStore()

  const syncCacheState = async () => {
    try {
      const [hasDeleted, canUpdateItems, canUpdateCookie] = await Promise.all([
        hasDeletedItems(),
        canUpdateItemsCache(),
        canUpdateCookieCheck(),
      ])

      setCanRestore(hasDeleted)
      setCanUpdate(hasDeleted && canUpdateItems)
      setCanUpdateCookie(canUpdateCookie)
    } catch (error) {
      console.error('Cache state sync failed:', error)
      toast.error('Failed to sync cache state.')
    }
  }

  useEffect(() => {
    syncCacheState()
  }, [])

  const updateCookieHandle = async () => {
    startTransition(async () => {
      await updateCookie('alice')
      setCanUpdateCookie(false)
      toast.success('Cookie cleared successfully')
    })
  }

  const updateCache = async () => {
    startTransition(async () => {
      await updateItemsCache()
      toast.success('Cache updated successfully')
      setCanUpdate(false)
      setCanRestore(true)
    })
  }

  const handleUpdateAlreadyCachedItems = async () => {
    startTransition(async () => {
      await updateAlreadyCachedItems()
      toast.success('Cache updated successfully')
      setCanUpdate(false)
      setCanRestore(true)
    })
  }

  const revalidateItems = async () => {
    startTransition(async () => {
      await revalidateItemsCache()
      toast.success('Cache updated successfully')
      setCanUpdate(false)
      setCanRestore(true)
    })
  }

  const revalidateExamplePage = async () => {
    startTransition(async () => {
      await revaldateExamplePath()
      toast.success('Revalidated path successfully')
      setCanUpdate(false)
      setCanRestore(true)
      setCanUpdateCookie(true)
    })
  }

  const restoreAllDeletedItems = async () => {
    startTransition(async () => {
      await restoreDeletedItems()
      toast.success('Deleted items restored successfully')
      setCanRestore(false)
      setCanUpdate(false)
      setCanUpdateCookie(true)
    })
  }

  if (canRestore === null || canUpdate === null || canUpdateCookie === null)
    return <CacheControlButtonSkeleton numberOfButtons={6} />

  return (
    <div className='grid grid-cols-2 md:grid-cols-3 xl:grid-cols-6 gap-3 justify-center pt-6 mt-4 mb-8'>
      <Button
        onClick={updateCookieHandle}
        variant='outline'
        size='sm'
        disabled={isPending || canUpdateCookie === false}
        className='w-[160px] gap-2 bg-transparent shadow-lg dark:shadow-slate-800 dark:bg-slate-900'
      >
        <Cookie className='w-4 h-4' />
        Update Cookie
      </Button>
      <Button
        onClick={updateCache}
        variant='outline'
        size='sm'
        disabled={isPending || canUpdate === false}
        className='w-[160px] gap-2 bg-transparent shadow-lg dark:shadow-slate-800 dark:bg-slate-900'
      >
        <RefreshCw className='w-4 h-4' />
        Update Cache
      </Button>

      <Button
        onClick={handleUpdateAlreadyCachedItems}
        variant='outline'
        size='sm'
        disabled={isPending}
        className='w-[160px] gap-2 bg-transparent shadow-lg dark:shadow-slate-800 dark:bg-slate-900'
      >
        <RefreshCcwIcon className='w-4 h-4' />
        Update Cache II
      </Button>

      <Button
        onClick={revalidateItems}
        variant='outline'
        size='sm'
        disabled={isPending || canUpdate === false}
        className='w-[160px] gap-2 bg-transparent shadow-lg dark:shadow-slate-800 dark:bg-slate-900'
      >
        <RefreshCcwDot className='w-4 h-4' />
        Revalidate Cache
      </Button>
      <Button
        onClick={revalidateExamplePage}
        variant='outline'
        size='sm'
        disabled={isPending}
        className='w-[160px] gap-2 bg-transparent shadow-lg dark:shadow-slate-800 dark:bg-slate-900'
      >
        <Globe className='w-4 h-4' />
        Revalidate Path
      </Button>

      <Button
        onClick={restoreAllDeletedItems}
        variant='outline'
        size='sm'
        className='gap-2 w-[160px] shadow-lg dark:shadow-slate-800 dark:bg-slate-900'
        disabled={isPending || canRestore === false}
      >
        <RotateCcw className='w-4 h-4' />
        Restore
      </Button>
    </div>
  )
}

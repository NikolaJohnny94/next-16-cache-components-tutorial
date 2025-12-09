'use client'
//Core
import { useTransition } from 'react'
//Components
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog'
import { Spinner } from '@/components/ui/spinner'
//Actions
import { deleteItem } from '@/lib/actions/items/items.actions'
//Stores
import { useItemsStore } from '@/stores/items.store'
//Soner
import { toast } from 'sonner'

export function DeleteItemDialog() {
  const [isPending, startTransition] = useTransition()

  const {
    itemToDelete,
    openDeleteItemDialog,
    setOpenDeleteItemDialog,
    setCanRestore,
    setCanUpdate,
  } = useItemsStore()

  const handleDelete = (id: number) => {
    startTransition(async () => {
      try {
        await deleteItem(id)
        toast.success('Item deleted successfully')
        setCanRestore(true)
        setCanUpdate(true)
        setOpenDeleteItemDialog(false)
      } catch (e) {
        toast.error(
          'This item has already been deleted! You are using stale data.'
        )
        setOpenDeleteItemDialog(false)
      }
    })
  }

  return (
    <AlertDialog
      open={openDeleteItemDialog}
      onOpenChange={(open) => {
        if (!isPending) {
          setOpenDeleteItemDialog(open)
        }
      }}
    >
      <AlertDialogContent className='dark:bg-slate-900'>
        <AlertDialogHeader>
          <AlertDialogTitle>
            Are you sure you want to delete {itemToDelete?.title}?
          </AlertDialogTitle>
          <AlertDialogDescription>
            This will delete item in memory and can be restored with 'Restore'
            button.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogAction
            aria-label='Confirm deletion'
            className='bg-red-500 text-white hover:bg-red-500/90'
            disabled={isPending}
            onClick={(event) => {
              event.preventDefault()
              handleDelete(itemToDelete?.id as number)
            }}
          >
            {isPending ? (
              <span className='flex items-center gap-[2px]'>
                Deleting... <Spinner />
              </span>
            ) : (
              'Confirm'
            )}
          </AlertDialogAction>
          <AlertDialogCancel aria-label='Cancel deletion' disabled={isPending}>
            Cancel
          </AlertDialogCancel>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}

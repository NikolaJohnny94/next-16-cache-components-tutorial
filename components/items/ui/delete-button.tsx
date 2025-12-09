'use client'

//Lucide React
import { X } from 'lucide-react'
//Stores
import { useItemsStore } from '@/stores/items.store'
//Types
import type { Item } from '@/lib/types/items/items.type'

type ItemInfoForDeleteDialog = Pick<Item, 'id' | 'title'>

type Props = { item: ItemInfoForDeleteDialog }

export const DeleteButton = ({ item }: Props) => {
  const { setItemToDelete, setOpenDeleteItemDialog } = useItemsStore()

  const openDeleteItemDialog = () => {
    setItemToDelete({ id: item.id, title: item.title })
    setOpenDeleteItemDialog(true)
  }

  return (
    <button
      onClick={openDeleteItemDialog}
      className='absolute top-3 right-3 p-1.5 rounded-full bg-destructive-500/10 hover:bg-destructive/20  text-destructive transition-all duration-200 cursor-pointer'
    >
      <X className='w-4 h-4' />
    </button>
  )
}

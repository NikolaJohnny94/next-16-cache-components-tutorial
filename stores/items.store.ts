//Zustand
import { create } from 'zustand'
//Types
import type { Item } from '@/lib/types/items/items.type'

type ItemsState = {
  canRestore: boolean | null
  canUpdate: boolean | null
  canUpdateCookie: boolean | null
  openDeleteItemDialog: boolean
  itemToDelete: Pick<Item, 'id' | 'title'> | null
  setItemToDelete: (value: Pick<Item, 'id' | 'title'> | null) => void
  setCanRestore: (value: boolean) => void
  setCanUpdate: (value: boolean) => void
  setCanUpdateCookie: (value: boolean) => void
  setOpenDeleteItemDialog: (value: boolean) => void
}

export const useItemsStore = create<ItemsState>((set) => ({
  canRestore: null,
  canUpdate: null,
  canUpdateCookie: null,
  itemToDelete: null,
  openDeleteItemDialog: false,
  setCanRestore: (value) => set({ canRestore: value }),
  setCanUpdate: (value) => set({ canUpdate: value }),
  setCanUpdateCookie: (value) => set({ canUpdateCookie: value }),
  setItemToDelete: (value) => set({ itemToDelete: value }),
  setOpenDeleteItemDialog: (value) => set({ openDeleteItemDialog: value }),
}))

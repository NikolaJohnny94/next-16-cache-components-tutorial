//Data
import { items } from '@/lib/data/items/items.data'
//Utils
import { simulateDelay } from '@/lib/utils/common/common.util'
//Types
import type { Item } from '@/lib/types/items/items.type'

export const itemsRepository = {
  async getItemById(itemId: string | number): Promise<Item | null> {
    await simulateDelay(500)

    const id = typeof itemId === 'string' ? Number(itemId) : itemId

    return items.find((item) => item.id === id) || null
  },

  async getItemsByCategory(category: string): Promise<Item[]> {
    await simulateDelay(500)

    return items.filter((item) => item.category === category)
  },
}

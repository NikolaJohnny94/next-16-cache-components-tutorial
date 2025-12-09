// Components
import { ItemList } from '@/components/items/item-list'
// Actions
import { getCachedItems } from '@/lib/actions/items/items.actions'

export async function CachedItems() {
  const cachedItems = await getCachedItems()

  return <ItemList items={cachedItems} type='cached' />
}

//Core
import { cacheLife, cacheTag } from 'next/cache'
//Components
import { ItemList } from '@/components/items/item-list'
// Actions
import { getItems } from '@/lib/actions/items/items.actions'

export async function Items() {
  'use cache'
  cacheTag('items')

  console.log('Items component level cache!')

  const items = await getItems()

  return <ItemList items={items} type='item' />
}

// export async function ComponentWithShorterRevalidation() {
//   'use cache'
//   cacheTag('component-with-shorter-revalidation')
//   cacheLife('itemsInnerScope')
//   return <div>Component with shorter revalidation!</div>
// }

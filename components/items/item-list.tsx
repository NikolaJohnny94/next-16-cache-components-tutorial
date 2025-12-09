//Components
import { ItemCard } from './Item'
//Types
import type { Item } from '@/lib/types/items/items.type'

type Props = {
  items: Item[]
  type?: 'item' | 'cached' | 'recommendation' | 'details'
}

export function ItemList({ items, type = 'item' }: Props) {
  return (
    <div className='flex flex-col xl:flex-row justify-center items-center gap-6 mt-8'>
      {items.map((item: Item) => (
        <ItemCard item={item} key={item.id} type={type} />
      ))}
    </div>
  )
}

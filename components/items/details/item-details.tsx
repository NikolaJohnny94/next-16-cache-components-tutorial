//Core
import { notFound } from 'next/navigation'
//Components
import { ItemCard } from '@/components/items/Item'
//Actions
import { getItem } from '@/lib/actions/items/items.actions'

type Props = {
  itemId: Promise<string>
}

export async function ItemDetails({ itemId }: Props) {
  const id = await itemId

  const item = await getItem(Number(id))

  if (!item) return notFound()

  return <ItemCard type='details' item={item} />
}

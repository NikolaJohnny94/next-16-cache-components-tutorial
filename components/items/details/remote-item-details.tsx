//Core

import { connection } from 'next/server'
import { notFound } from 'next/navigation'
//Components
import { ItemCard } from '@/components/items/Item'
//Actions
import { getRemoteItem } from '@/lib/actions/items/items.actions'

type Props = {
  itemId: Promise<string>
}

export async function RemoteItemDetails({ itemId }: Props) {
  await connection()

  const id = await itemId

  const remoteItem = await getRemoteItem(id)

  if (!remoteItem) return notFound()

  return <ItemCard type='details' item={remoteItem} />
}

//Components
import { ItemList } from '@/components/items/item-list'
// Actions
import { getRecommendationsBasedOnCategory } from '@/lib/actions/items/items.actions'

type Props = {
  itemId: Promise<string>
}

export async function RecommendationBasedOnCategory({ itemId }: Props) {
  const id = await itemId

  const personalizedItems = await getRecommendationsBasedOnCategory(id)

  return <ItemList items={personalizedItems} type='recommendation' />
}

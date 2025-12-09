//Components
import { ItemList } from '@/components/items/item-list'
// Actions
import { getRecomendations } from '@/lib/actions/items/items.actions'

export async function RecommendationItems() {
  const personalizedItems = await getRecomendations()

  return <ItemList items={personalizedItems} type='recommendation' />
}

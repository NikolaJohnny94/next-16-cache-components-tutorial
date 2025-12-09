//Data
import { items } from '@/lib/data/items/items.data'
//Repositories
import { usersRepository } from '@/lib/repositories/users/users.repository'
import { itemsRepository } from '@/lib/repositories/items/items.repository'
//Types
import type { Item } from '@/lib/types/items/items.type'

export const recommendationsService = {
  async getRecommendationsBasedOnCategory(sessionId: string, itemId: string) {
    // Find the user by session ID.
    const user = await usersRepository.getUserBySessionId(sessionId)

    // Fetch the item by its ID.
    const item = await itemsRepository.getItemById(itemId)

    // If the item doesn't exist, return empty array.
    if (!item) return []

    // Get the category of the current item.
    const itemCategory = item.category

    // If user is not found (maybe a guest), return 4 random items.
    if (!user) {
      console.log('Guest user, returning random items')
      const shuffled = [...items].sort(() => Math.random() - 0.5)
      return shuffled.slice(0, 4)
    }

    // Get the user's favorite category (preference).
    const userFavoriteCategory = user.preference

    // If the user's favorite category matches the item's category,
    // return other items from the same category (excluding the current item).
    if (userFavoriteCategory === itemCategory) {
      const sameCategoryItems = (
        await itemsRepository.getItemsByCategory(itemCategory)
      ).filter((categoryItem: Item) => categoryItem.id !== item.id)
      return sameCategoryItems
    }

    // Otherwise, recommend items from both the item's category and the user's favorite category.
    const recommendations: Item[] = []

    // Add up to 2 other items from the current item's category (excluding the current item).
    const categoryItems = (
      await itemsRepository.getItemsByCategory(itemCategory)
    )
      .filter((categoryItem: Item) => categoryItem.id !== item.id)
      .slice(0, 2)

    recommendations.push(...categoryItems)

    // Add up to 2 items from the user's favorite category (excluding the current item).
    const favoriteItems = (
      await itemsRepository.getItemsByCategory(userFavoriteCategory)
    )
      .filter((categoryItem: Item) => categoryItem.id !== item.id)
      .slice(0, 2)

    recommendations.push(...favoriteItems)

    // Return the combined recommendations.
    return recommendations
  },

  // Returns recommendations tailored to the user's preference,
  // or random items if user is not logged in.
  async getRecommendations(sessionId: string) {
    // Find user by session ID.
    const user = await usersRepository.getUserBySessionId(sessionId)

    // If user is not found, return 4 random items for guests.
    if (!user) {
      console.log('Guest user, returning random items')
      const shuffled = [...items].sort(() => Math.random() - 0.5)
      return shuffled.slice(0, 4)
    }

    // Filter items by user's favorite category.
    const recommendations = items.filter(
      (item) => item.category === user.preference
    )

    console.log('Number of personalized items:', recommendations.length)

    // Return all matching recommendations.
    return recommendations
  },
}

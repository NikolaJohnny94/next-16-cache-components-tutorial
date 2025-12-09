'use server'

//Core
import {
  cacheLife,
  cacheTag,
  revalidatePath,
  revalidateTag,
  updateTag,
} from 'next/cache'
import { cookies } from 'next/headers'

//Utils
import { simulateDelay } from '@/lib/utils/common/common.util'
//Data
import { items } from '@/lib/data/items/items.data'
//Types
import { Item } from '@/lib/types/items/items.type'
//Services
import { recommendationsService } from '@/lib/services/recommendations/recommendations.service'
import { externalItemsService } from '@/lib/services/items/external-items.service'
//Repositories
import { itemsRepository } from '@/lib/repositories/items/items.repository'
import { authRepository } from '@/lib/repositories/auth/auth.repository'

let mutableData: Item[] = [...items.slice(0, 4)]
let deletedData: Item[] = []
let canUpdateItems: boolean = false
let canUpdateCookie: boolean = true

export async function getItems(): Promise<Item[]> {
  console.log('Getting items...')

  await simulateDelay()

  return mutableData
}

export async function getCachedItems(): Promise<Item[]> {
  'use cache'
  cacheTag('cached-items')

  console.log('Getting already cached items...')

  return externalItemsService.getTodoItems()
}

export async function getItem(id: number): Promise<Item | null> {
  'use cache'
  cacheTag(`item-${id}`)

  console.log(`Getting item with id: ${id}`)

  await simulateDelay()

  const item = mutableData.find((item) => item.id === id)

  if (!item) return null

  return item
}

export async function updateItemsCache() {
  updateTag('items')
  canUpdateItems = false
}
export async function updateAlreadyCachedItems() {
  updateTag('cached-items')
  canUpdateItems = false
}

export async function revalidateItemsCache() {
  revalidateTag('items', 'max')
  canUpdateItems = false
}

export async function revaldateExamplePath() {
  revalidatePath('/example')
  canUpdateItems = false
}

export async function updateCookie(name: string) {
  const cookie = await cookies()
  cookie.set('session', `session_${name}`)
  canUpdateCookie = false
}

export async function deleteItem(id: number) {
  const alreadyDeleted = deletedData.find((item) => item.id === id)

  if (alreadyDeleted) {
    throw new Error('Item already deleted! You are using stale data!')
  }

  const item = mutableData.find((item) => item.id === id)

  if (item) {
    await simulateDelay()
    deletedData.push(item)
    mutableData = mutableData.filter((item) => item.id !== id)
    // updateTag('items')
    // updateTag(`item-${id}`)
    console.log('Item successfully deleted!')
    canUpdateItems = true
    return
  }
}

export async function restoreDeletedItems() {
  const itemsToRestore = [...deletedData]
  mutableData = [...mutableData, ...deletedData]
  deletedData = []
  console.log('Deleted items restored successfully')
  updateTag('items')
  updateTag('cached-items')
  itemsToRestore.forEach((item) => {
    updateTag(`item-${item.id}`)
  })
  await updateCookie('bob')
  canUpdateItems = false
  canUpdateCookie = true
}

export async function hasDeletedItems() {
  return deletedData.length > 0
}

export async function canUpdateItemsCache() {
  return canUpdateItems
}

export async function canUpdateCookieCheck() {
  return canUpdateCookie
}

export async function getRecomendations() {
  'use cache: private'
  cacheTag('recommendations')
  cacheLife({ stale: 60 })

  const sessionId = await authRepository.getSessionCookie()

  return recommendationsService.getRecommendations(sessionId)
}

export async function getRecommendationsBasedOnCategory(itemId: string) {
  'use cache: private'
  cacheTag(`recommendations-${itemId}`)
  cacheLife({ stale: 60 })

  const sessionId = await authRepository.getSessionCookie()
  console.log('Recommendations Based On Category component level cache!')

  return recommendationsService.getRecommendationsBasedOnCategory(
    sessionId,
    itemId
  )
}

export async function getRemoteItem(itemId: string) {
  'use cache: remote'
  cacheTag(`item-remote-${itemId}`)
  cacheLife({ expire: 3600 })

  console.log(`Getting remote item with id: ${itemId}`)

  const item = await itemsRepository.getItemById(itemId)

  return item
}

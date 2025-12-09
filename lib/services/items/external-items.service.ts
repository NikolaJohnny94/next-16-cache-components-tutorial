//Repositories
import { externalItemsRepository } from '@/lib/repositories/items/external-items.repository'
//Types
import type { Item } from '@/lib/types/items/items.type'

type JsonPlaceholderTodo = {
  userId: number
  id: number
  title: string
  completed: boolean
}

export const externalItemsService = {
  async getTodoItems(): Promise<Item[]> {
    const data = await externalItemsRepository.fetchTodoItems()

    return data.slice(0, 4).map((item: JsonPlaceholderTodo) => ({
      id: item.id,
      title: item.title,
      category: 'todo',
    })) as Item[]
  },
}

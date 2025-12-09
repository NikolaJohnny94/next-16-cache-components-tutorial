export const externalItemsRepository = {
  async fetchTodoItems() {
    const response = await fetch('https://jsonplaceholder.typicode.com/todos/')
    return response.json()
  },
}

import { useMutation, useQueryClient } from '@tanstack/react-query'
import { CreateItemInput, Item, Status, cacheKeys } from '../types/task'

export const useAddItem = () => {
  const client = useQueryClient()

  return useMutation({
    mutationFn: async (input: CreateItemInput): Promise<Item> => {
      const cached = client.getQueryData<Item[]>(cacheKeys.all) ?? []
      const maxIdx = cached.reduce((m, i) => Math.max(m, i.id), 0)

      return {
        id: maxIdx + 1,
        title: input.title,
        description: input.description,
        createdAt: new Date(),
        status: Status.ToDo,
      }
    },
    onSuccess: (newItem) => {
      client.setQueryData<Item[]>(cacheKeys.all, (prev = []) => [...prev, newItem])
    },
  })
}

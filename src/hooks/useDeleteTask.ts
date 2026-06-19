import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Item, cacheKeys } from '../types/task'

export const useRemoveItem = () => {
  const client = useQueryClient()

  return useMutation({
    mutationFn: async (id: number) => id,
    onSuccess: (id) => {
      client.setQueryData<Item[]>(cacheKeys.all, (cached = []) =>
        cached.filter((item) => item.id !== id),
      )
    },
  })
}

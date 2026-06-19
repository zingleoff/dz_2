import { useMutation, useQueryClient } from '@tanstack/react-query'
import { Item, Status, cacheKeys } from '../types/task'

interface StatusChange {
  id: number
  status: Status
}

export const useChangeStatus = () => {
  const client = useQueryClient()

  return useMutation({
    mutationFn: async (change: StatusChange) => change,
    onSuccess: ({ id, status }) => {
      client.setQueryData<Item[]>(cacheKeys.all, (cached = []) =>
        cached.map((item) => (item.id === id ? { ...item, status } : item)),
      )
    },
  })
}

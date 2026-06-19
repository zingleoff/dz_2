import { useQuery } from '@tanstack/react-query'
import { getItems } from '../api/tasks'
import { cacheKeys, Item } from '../types/task'

export const useItems = () => {
  return useQuery({
    queryKey: cacheKeys.all,
    queryFn: getItems,
    staleTime: Infinity,
  })
}

export const useItem = (id: number | undefined) => {
  const { data: items, ...rest } = useItems()
  const item: Item | undefined = items?.find((elem) => elem.id === id)
  return { item, items, ...rest }
}

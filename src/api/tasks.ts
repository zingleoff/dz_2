import { apiClient } from './client'
import { Item, Status } from '../types/task'

interface ExternalTodo {
  id: number
  title: string
  completed: boolean
  userId: number
}

const transformToItem = (todo: ExternalTodo, idx: number): Item => {
  const ts = new Date()
  ts.setMinutes(ts.getMinutes() - idx)
  return {
    id: todo.id,
    title: todo.title,
    description: '',
    createdAt: ts,
    status: todo.completed ? Status.Done : Status.ToDo,
  }
}

export const getItems = async (): Promise<Item[]> => {
  const { data } = await apiClient.get<ExternalTodo[]>('/todos', {
    params: { _limit: 15 },
  })
  return data.map(transformToItem)
}

export enum Status {
  ToDo = 0,
  InProgress = 1,
  Done = 2,
}

export interface Item {
  id: number
  title: string
  description?: string
  createdAt: Date
  status: Status
}

export interface CreateItemInput {
  title: string
  description?: string
}

export const STATUS_LABELS: Record<Status, string> = {
  [Status.ToDo]: 'К выполнению',
  [Status.InProgress]: 'В работе',
  [Status.Done]: 'Выполнено',
}

export const STATUS_ORDER: Status[] = [
  Status.ToDo,
  Status.InProgress,
  Status.Done,
]

// Query cache keys
export const cacheKeys = {
  all: ['items'] as const,
}

# Kanban Board

Реализация Kanban-доски на React + TypeScript + Vite + MUI + React Router +
Tanstack Query.

## Установка и запуск

```bash
npm install
npm run dev
```

Приложение поднимется по адресу, который выведет Vite (обычно
`http://localhost:5173`).

## Структура проекта

- `src/pages` — страницы-маршруты (`TaskBoard`, `TaskCreate`, `TaskView`)
- `src/components` — компоненты, используемые страницами
- `src/hooks` — хуки на базе Tanstack Query (`useTasks`, `useTask`,
  `useCreateTask`, `useUpdateTaskStatus`, `useDeleteTask`)
- `src/api` — запросы к JSONPlaceholder (`/todos`) и маппинг в модель `Task`
- `src/types` — описание модели `Task` и статусов

## Хранение данных

Список задач изначально загружается с JSONPlaceholder (`/todos`) и хранится
исключительно в кеше Tanstack Query (`queryClient`). Создание, изменение
статуса и удаление задачи реализованы как мутации, обновляющие этот кеш
через `queryClient.setQueryData`, без отдельного state-менеджера.

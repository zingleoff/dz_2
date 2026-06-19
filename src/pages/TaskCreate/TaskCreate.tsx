import { Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Form } from '../../components/TaskForm/TaskForm'
import { useAddItem } from '../../hooks/useCreateTask'
import { CreateItemInput } from '../../types/task'

export const Create = () => {
  const nav = useNavigate()
  const { mutate, isPending } = useAddItem()

  const handleSubmit = (data: CreateItemInput) => {
    mutate(data, {
      onSuccess: (item) => nav(`/items/${item.id}`),
    })
  }

  return (
    <>
      <Typography variant="h5" gutterBottom>
        Создание задачи
      </Typography>
      <Form onSubmit={handleSubmit} isSubmitting={isPending} />
    </>
  )
}

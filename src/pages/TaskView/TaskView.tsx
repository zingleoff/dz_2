import {
  Typography,
  Stack,
  Button,
  Alert,
  CircularProgress,
  Box,
  Paper,
  Chip,
} from '@mui/material'
import DeleteIcon from '@mui/icons-material/Delete'
import { useNavigate, useParams } from 'react-router-dom'
import { Actions } from '../../components/StatusButtons/StatusButtons'
import { useItem } from '../../hooks/useTasks'
import { useChangeStatus } from '../../hooks/useUpdateTaskStatus'
import { useRemoveItem } from '../../hooks/useDeleteTask'
import { STATUS_LABELS, Status } from '../../types/task'

export const View = () => {
  const { id } = useParams<{ id: string }>()
  const nav = useNavigate()
  const itemId = Number(id)

  const { item, isLoading, isError } = useItem(itemId)
  const { mutate: changeStatus } = useChangeStatus()
  const { mutate: removeItem } = useRemoveItem()

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (isError || !item) {
    return <Alert severity="error">Задача не найдена</Alert>
  }

  const handleStatusChange = (status: Status) => {
    changeStatus({ id: item.id, status })
  }

  const handleRemove = () => {
    removeItem(item.id, {
      onSuccess: () => nav('/'),
    })
  }

  return (
    <Paper variant="outlined" sx={{ p: 3, maxWidth: 600 }}>
      <Stack spacing={2}>
        <Typography variant="overline" color="text.secondary">
          Задача №{item.id}
        </Typography>
        <Typography variant="h5">{item.title}</Typography>
        <Typography variant="body1" color="text.secondary">
          {item.description || 'Описание отсутствует'}
        </Typography>
        <Typography variant="body2">
          Дата создания: {item.createdAt.toLocaleString('ru-RU')}
        </Typography>
        <Box>
          <Chip label={STATUS_LABELS[item.status]} color="primary" />
        </Box>
        <Actions currentStatus={item.status} onChangeStatus={handleStatusChange} />
        <Button
          color="error"
          variant="outlined"
          startIcon={<DeleteIcon />}
          onClick={handleRemove}
          sx={{ alignSelf: 'flex-start' }}
        >
          Удалить
        </Button>
      </Stack>
    </Paper>
  )
}

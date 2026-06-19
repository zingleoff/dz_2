import { Stack, CircularProgress, Alert, Box } from '@mui/material'
import { Column } from '../../components/TaskColumn/TaskColumn'
import { useItems } from '../../hooks/useTasks'
import { STATUS_ORDER } from '../../types/task'

export const Board = () => {
  const { data: items, isLoading, isError } = useItems()

  if (isLoading) {
    return (
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: 6 }}>
        <CircularProgress />
      </Box>
    )
  }

  if (isError || !items) {
    return <Alert severity="error">Не удалось загрузить список задач</Alert>
  }

  return (
    <Stack direction="row" spacing={2}>
      {STATUS_ORDER.map((st) => (
        <Column
          key={st}
          status={st}
          items={items.filter((item) => item.status === st)}
        />
      ))}
    </Stack>
  )
}

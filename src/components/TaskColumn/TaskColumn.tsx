import { Paper, Typography, Stack } from '@mui/material'
import { Item, Status, STATUS_LABELS } from '../../types/task'
import { Card } from '../TaskCard/TaskCard'

interface ColumnProps {
  status: Status
  items: Item[]
}

export const Column = ({ status, items }: ColumnProps) => {
  return (
    <Paper variant="outlined" sx={{ p: 2, flex: 1, minHeight: 400, bgcolor: 'grey.50' }}>
      <Typography variant="h6" gutterBottom>
        {STATUS_LABELS[status]}
      </Typography>
      <Stack spacing={1.5}>
        {items.map((item) => (
          <Card key={item.id} item={item} />
        ))}
        {items.length === 0 && (
          <Typography variant="body2" color="text.secondary">
            Нет задач
          </Typography>
        )}
      </Stack>
    </Paper>
  )
}

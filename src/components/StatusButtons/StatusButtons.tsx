import { Stack, Button } from '@mui/material'
import { Status, STATUS_LABELS, STATUS_ORDER } from '../../types/task'

interface ActionsProps {
  currentStatus: Status
  onChangeStatus: (status: Status) => void
}

export const Actions = ({ currentStatus, onChangeStatus }: ActionsProps) => {
  const available = STATUS_ORDER.filter((s) => s !== currentStatus)

  return (
    <Stack direction="row" spacing={1.5}>
      {available.map((s) => (
        <Button key={s} variant="outlined" onClick={() => onChangeStatus(s)}>
          Перевести в «{STATUS_LABELS[s]}»
        </Button>
      ))}
    </Stack>
  )
}

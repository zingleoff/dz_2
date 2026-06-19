import { Card as MuiCard, CardContent, Typography } from '@mui/material'
import { useNavigate } from 'react-router-dom'
import { Item } from '../../types/task'

interface CardProps {
  item: Item
}

export const Card = ({ item }: CardProps) => {
  const nav = useNavigate()

  return (
    <MuiCard
      variant="outlined"
      sx={{ cursor: 'pointer', '&:hover': { boxShadow: 3 } }}
      onClick={() => nav(`/items/${item.id}`)}
    >
      <CardContent>
        <Typography variant="caption" color="text.secondary">
          №{item.id}
        </Typography>
        <Typography variant="body1">{item.title}</Typography>
      </CardContent>
    </MuiCard>
  )
}

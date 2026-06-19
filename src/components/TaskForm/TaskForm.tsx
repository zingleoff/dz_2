import { Stack, TextField, Button } from '@mui/material'
import { useState, FormEvent } from 'react'
import { CreateItemInput } from '../../types/task'

interface FormProps {
  onSubmit: (data: CreateItemInput) => void
  isSubmitting?: boolean
}

export const Form = ({ onSubmit, isSubmitting }: FormProps) => {
  const [name, setName] = useState('')
  const [text, setText] = useState('')

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) return
    onSubmit({ title: name.trim(), description: text.trim() })
  }

  return (
    <Stack component="form" spacing={2.5} onSubmit={handleSubmit} sx={{ maxWidth: 480 }}>
      <TextField
        label="Название"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
        fullWidth
      />
      <TextField
        label="Описание"
        value={text}
        onChange={(e) => setText(e.target.value)}
        multiline
        minRows={3}
        fullWidth
      />
      <Button type="submit" variant="contained" disabled={isSubmitting || !name.trim()}>
        Создать
      </Button>
    </Stack>
  )
}

import { createBrowserRouter } from 'react-router-dom'
import { Layout } from './components/Layout/Layout'
import { Board } from './pages/TaskBoard/TaskBoard'
import { Create } from './pages/TaskCreate/TaskCreate'
import { View } from './pages/TaskView/TaskView'

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <Board /> },
      { path: 'items/new', element: <Create /> },
      { path: 'items/:id', element: <View /> },
    ],
  },
])

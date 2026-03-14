import { createBrowserRouter, Navigate } from 'react-router-dom'
import { LoginPage } from '@/modules/auth/pages/LoginPage'
import { RegisterPage } from '@/modules/auth/pages/RegisterPage'
import { AgendaPage } from '@/modules/agenda/pages/AgendaPage'
import { AtendimentoPage } from '@/modules/atendimento/pages/AtendimentoPage'
import { PacientePage } from '@/modules/paciente/pages/PacientePage'
import { PrivateRoute } from '@/modules/auth/components/PrivateRoute'
import { AppLayout } from './AppLayout'

export const router = createBrowserRouter([
  { path: '/login', element: <LoginPage /> },
  { path: '/register', element: <RegisterPage /> },
  {
    path: '/',
    element: (
      <PrivateRoute>
        <AppLayout />
      </PrivateRoute>
    ),
    children: [
      { index: true, element: <AgendaPage /> },
      { path: 'atendimento/:id', element: <AtendimentoPage /> },
      { path: 'paciente/:id', element: <PacientePage /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

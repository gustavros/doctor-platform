import { createBrowserRouter, Navigate } from 'react-router-dom'
import { LoginPage } from '@/modules/auth/pages/login-page'
import { RegisterPage } from '@/modules/auth/pages/register-page'
import { AgendaPage } from '@/modules/agenda/pages/agenda-page'
import { AppointmentPage } from '@/modules/atendimento/pages/appointment-page'
import { PatientPage } from '@/modules/paciente/pages/patient-page'
import { PrivateRoute } from '@/modules/auth/components/private-route'
import { AppLayout } from './app-layout'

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
      { path: 'atendimento/:id', element: <AppointmentPage /> },
      { path: 'paciente/:id', element: <PatientPage /> },
    ],
  },
  { path: '*', element: <Navigate to="/" replace /> },
])

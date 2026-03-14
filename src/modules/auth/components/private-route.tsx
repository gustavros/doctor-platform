import { Navigate } from 'react-router-dom'
import { useAuth } from '../hooks/use-auth'

interface Props {
  children: React.ReactNode
}

export function PrivateRoute({ children }: Props) {
  const { isAuthenticated } = useAuth()
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

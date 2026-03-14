import { useState } from 'react'
import { Outlet, NavLink, useNavigate, useLocation } from 'react-router-dom'
import { useAuth } from '@/modules/auth/hooks/use-auth'
import { Calendar, LogOut, Menu } from 'lucide-react'
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar'
import { Separator } from '@/components/ui/separator'
import { TooltipProvider, Tooltip, TooltipTrigger, TooltipContent } from '@/components/ui/tooltip'
import { Sheet, SheetTrigger, SheetContent } from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'

const navItems = [
  { to: '/', label: 'Agenda', icon: Calendar },
]

function getPageTitle(pathname: string): string {
  if (pathname === '/') return 'Agenda'
  if (pathname.startsWith('/atendimento')) return 'Atendimento'
  if (pathname.startsWith('/paciente')) return 'Paciente'
  return 'MedFlow'
}

function SidebarContent({ onNavClick }: { onNavClick?: () => void }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/login')
  }

  const initials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).slice(0, 2).join('')
    : 'M'

  return (
    <div className="flex flex-col h-full bg-slate-900">
      {/* Logo */}
      <div className="flex items-center gap-3 px-6 py-5 border-b border-white/10">
        <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center flex-shrink-0">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <path d="M22 12h-4l-3 9L9 3l-3 9H2" />
          </svg>
        </div>
        <span className="text-xl font-semibold text-emerald-400" style={{ fontFamily: 'var(--font-display)' }}>
          MedFlow
        </span>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-1">
        <TooltipProvider>
          {navItems.map(({ to, label, icon: Icon }) => (
            <Tooltip key={to}>
              <TooltipTrigger
                render={
                  <NavLink
                    to={to}
                    end
                    onClick={onNavClick}
                    className={({ isActive }: { isActive: boolean }) =>
                      `flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors
                      ${isActive
                        ? 'bg-white/10 text-white'
                        : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
                      }`
                    }
                  >
                    <Icon size={18} />
                    {label}
                  </NavLink>
                }
              />
              <TooltipContent side="right">
                <p>{label}</p>
              </TooltipContent>
            </Tooltip>
          ))}
        </TooltipProvider>
      </nav>

      <Separator className="bg-white/10" />

      {/* Doctor profile + logout */}
      <div className="px-4 py-4">
        <div className="flex items-center gap-3 mb-3">
          <Avatar className="h-9 w-9 border-2 border-white/20">
            <AvatarImage src={user?.photo ?? 'https://i.pravatar.cc/150?img=12'} alt={user?.name} />
            <AvatarFallback className="bg-emerald-600 text-white text-sm">{initials}</AvatarFallback>
          </Avatar>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user?.name}</p>
            <p className="text-xs text-slate-400 truncate">{user?.crm}</p>
          </div>
        </div>
        <Button
          variant="ghost"
          onClick={handleLogout}
          className="flex items-center gap-2 w-full justify-start px-3 py-2 text-sm text-slate-400 hover:bg-white/5 hover:text-red-400 h-auto"
        >
          <LogOut size={16} />
          Sair
        </Button>
      </div>
    </div>
  )
}

export function AppLayout() {
  const { user } = useAuth()
  const location = useLocation()
  const [sheetOpen, setSheetOpen] = useState(false)

  const pageTitle = getPageTitle(location.pathname)

  const today = new Date().toLocaleDateString('pt-BR', {
    weekday: 'short',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  const initials = user?.name
    ? user.name.split(' ').map((n: string) => n[0]).slice(0, 2).join('')
    : 'M'

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar (desktop) */}
      <aside className="hidden md:flex w-60 flex-col flex-shrink-0">
        <SidebarContent />
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Header */}
        <header className="sticky top-0 z-10 flex items-center justify-between px-4 md:px-6 h-14 bg-white border-b border-gray-200 flex-shrink-0">
          <div className="flex items-center gap-3">
            {/* Mobile hamburger using Sheet */}
            <Sheet open={sheetOpen} onOpenChange={setSheetOpen}>
              <SheetTrigger
                render={
                  <button className="md:hidden p-1.5 rounded-lg text-gray-500 hover:bg-gray-100 transition-colors">
                    <Menu size={20} />
                  </button>
                }
              />
              <SheetContent side="left" className="p-0 w-60 border-0" showCloseButton={false}>
                <SidebarContent onNavClick={() => setSheetOpen(false)} />
              </SheetContent>
            </Sheet>

            <h1 className="text-base font-semibold text-slate-900" style={{ fontFamily: 'var(--font-display)' }}>
              {pageTitle}
            </h1>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden sm:block text-xs text-gray-400 capitalize">{today}</span>
            <TooltipProvider>
              <Tooltip>
                <TooltipTrigger
                  render={
                    <div className="cursor-pointer">
                      <Avatar className="h-8 w-8 border border-gray-200">
                        <AvatarImage src={user?.photo ?? 'https://i.pravatar.cc/150?img=12'} alt={user?.name} />
                        <AvatarFallback className="bg-emerald-600 text-white text-xs">{initials}</AvatarFallback>
                      </Avatar>
                    </div>
                  }
                />
                <TooltipContent>
                  <p>{user?.name}</p>
                </TooltipContent>
              </Tooltip>
            </TooltipProvider>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 overflow-auto">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

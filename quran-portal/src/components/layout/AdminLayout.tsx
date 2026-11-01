import { Link, Outlet } from 'react-router-dom'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/features/auth/hooks/useAuth'

const navItems = [
  { to: '/admin', label: 'Dashboard' },
  { to: '/admin/users', label: 'Users' },
  { to: '/admin/ayahs', label: 'Ayahs' },
  { to: '/admin/review', label: 'Review' },
]

export default function AdminLayout() {
  const { user, logout } = useAuth()

  return (
    <div className="flex min-h-screen">
      <aside className="flex w-56 flex-col gap-1 border-r bg-sidebar p-4">
        <Link to="/" className="mb-4 font-semibold">
          Quran Portal
        </Link>
        {navItems.map((item) => (
          <Button
            key={item.to}
            variant="ghost"
            className="justify-start"
            render={<Link to={item.to} />}
          >
            {item.label}
          </Button>
        ))}
      </aside>
      <div className="flex flex-1 flex-col">
        <header className="flex items-center justify-end gap-3 border-b px-6 py-3 text-sm">
          <span className="text-muted-foreground">{user?.email}</span>
          <Button variant="outline" onClick={logout}>
            Sign out
          </Button>
        </header>
        <main className="flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

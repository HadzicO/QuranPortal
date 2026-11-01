import type { ReactNode } from 'react'
import { AuthProvider } from '@/features/auth/components/AuthProvider'

export function Providers({ children }: { children: ReactNode }) {
  return <AuthProvider>{children}</AuthProvider>
}

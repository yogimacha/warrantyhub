import { redirect } from 'next/navigation'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import Sidebar from '@/components/dashboard/Sidebar'

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) redirect('/login')

  const { data: profile } = await supabase
    .from('users')
    .select('full_name, mobile, email')
    .eq('id', user.id)
    .single()

  const initials = profile?.full_name
    ?.split(' ')
    .map((n: string) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2) || 'U'

  return (
    <div style={{ display: 'flex', minHeight: '100vh', background: '#f3f4f6' }}>

      {/* Sidebar — client component, handles hover + active states */}
      <Sidebar
        fullName={profile?.full_name || 'User'}
        mobile={profile?.mobile || ''}
        initials={initials}
      />

      {/* Main content area */}
      <div style={{ flex: 1, overflow: 'auto' }}>
        {children}
      </div>

    </div>
  )
}
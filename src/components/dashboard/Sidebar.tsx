'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { logoutUser } from '@/lib/auth-actions'

interface SidebarProps {
  fullName: string
  mobile: string
  initials: string
}

const navItems = [
  { href: '/dashboard',          label: 'Dashboard',   icon: '📊' },
  { href: '/dashboard/products', label: 'My Products', icon: '📦' },
  { href: '/dashboard/claims',   label: 'Claims',      icon: '📋' },
]

export default function Sidebar({ fullName, mobile, initials }: SidebarProps) {
  const pathname = usePathname()

  return (
    <div style={{
      width: '220px', background: '#ffffff',
      borderRight: '1px solid #e5e7eb',
      display: 'flex', flexDirection: 'column',
      padding: '1.25rem 0', flexShrink: 0,
      minHeight: '100vh'
    }}>

      {/* Logo */}
      <div style={{
        padding: '0 1.25rem 1.25rem',
        borderBottom: '1px solid #e5e7eb',
        marginBottom: '0.75rem'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
          <div style={{
            width: '34px', height: '34px', background: '#0F6E56',
            borderRadius: '8px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '18px'
          }}>🛡️</div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: '700', color: '#111827' }}>
              WarrantyHub
            </div>
            <div style={{ fontSize: '11px', color: '#6b7280' }}>
              Warranty manager
            </div>
          </div>
        </div>
      </div>

      {/* Nav section label */}
      <div style={{
        fontSize: '10px', fontWeight: '600', color: '#9ca3af',
        textTransform: 'uppercase', letterSpacing: '0.08em',
        padding: '0 1.25rem', marginBottom: '4px'
      }}>
        Menu
      </div>

      {/* Nav links */}
      {navItems.map(item => {
        const isActive = pathname === item.href
        return (
          <Link key={item.href} href={item.href} style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            padding: '9px 1.25rem', fontSize: '13.5px',
            color: isActive ? '#0F6E56' : '#4b5563',
            textDecoration: 'none', fontWeight: isActive ? '600' : '400',
            background: isActive ? '#E1F5EE' : 'transparent',
            borderLeft: isActive ? '3px solid #0F6E56' : '3px solid transparent',
            transition: 'all 0.15s',
          }}>
            <span style={{ fontSize: '16px' }}>{item.icon}</span>
            {item.label}
          </Link>
        )
      })}

      {/* User profile at bottom */}
      <div style={{
        marginTop: 'auto',
        padding: '1rem 1.25rem',
        borderTop: '1px solid #e5e7eb'
      }}>
        <div style={{
          display: 'flex', alignItems: 'center',
          gap: '8px', marginBottom: '10px'
        }}>
          <div style={{
            width: '34px', height: '34px', borderRadius: '50%',
            background: '#E1F5EE', display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '12px',
            fontWeight: '700', color: '#085041', flexShrink: 0
          }}>
            {initials}
          </div>
          <div style={{ overflow: 'hidden' }}>
            <div style={{
              fontSize: '12px', fontWeight: '600',
              color: '#111827', whiteSpace: 'nowrap',
              overflow: 'hidden', textOverflow: 'ellipsis'
            }}>
              {fullName}
            </div>
            <div style={{ fontSize: '11px', color: '#9ca3af' }}>
              {mobile}
            </div>
          </div>
        </div>

        {/* Sign out */}
        <form action={logoutUser}>
          <button type="submit" style={{
            width: '100%', padding: '7px 0',
            background: '#FEF2F2', color: '#DC2626',
            border: '1px solid #FECACA', borderRadius: '7px',
            fontSize: '12px', fontWeight: '500', cursor: 'pointer'
          }}>
            Sign out
          </button>
        </form>
      </div>
    </div>
  )
}
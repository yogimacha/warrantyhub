import Link from 'next/link'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import { getWarrantyStatus } from '@/lib/warranty-utils'
import type { Product } from '@/types'

export default async function DashboardPage() {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: profile } = await supabase
    .from('users').select('full_name').eq('id', user!.id).single()

  const { data: products } = await supabase
    .from('products').select('*').eq('user_id', user!.id)

  const { data: claims } = await supabase
    .from('claims').select('id, status').eq('user_id', user!.id)

  const list = (products || []) as Product[]
  const active   = list.filter(p => getWarrantyStatus(p.purchase_date, p.warranty_months) === 'active').length
  const expiring = list.filter(p => getWarrantyStatus(p.purchase_date, p.warranty_months) === 'expiring').length
  const expired  = list.filter(p => getWarrantyStatus(p.purchase_date, p.warranty_months) === 'expired').length
  const openClaims = (claims || []).filter(c => c.status !== 'Resolved').length

  const firstName = profile?.full_name?.split(' ')[0] || 'there'

  return (
    <div style={{ padding: '1.5rem' }}>
      <div style={{ marginBottom: '1.5rem' }}>
        <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#111827' }}>
          Welcome back, {firstName} 👋
        </h1>
        <p style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>
          Here&apos;s a summary of your warranties
        </p>
      </div>

      {/* Stats */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: '12px', marginBottom: '1.5rem' }}>
        {[
          { label: 'Active warranties', value: active,     color: '#0F6E56', bg: '#E1F5EE' },
          { label: 'Expiring soon',     value: expiring,   color: '#854F0B', bg: '#FAEEDA' },
          { label: 'Expired',           value: expired,    color: '#A32D2D', bg: '#FCEBEB' },
          { label: 'Open claims',       value: openClaims, color: '#185FA5', bg: '#E6F1FB' },
        ].map(s => (
          <div key={s.label} style={{
            background: '#ffffff', border: '1px solid #e5e7eb',
            borderRadius: '12px', padding: '1rem 1.25rem',
          }}>
            <div style={{ fontSize: '12px', color: '#6b7280', marginBottom: '6px' }}>{s.label}</div>
            <div style={{ fontSize: '28px', fontWeight: '700', color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* CTA */}
      {list.length === 0 ? (
        <div style={{
          background: '#ffffff', border: '1px solid #e5e7eb',
          borderRadius: '12px', padding: '3rem', textAlign: 'center',
        }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>📦</div>
          <div style={{ fontSize: '15px', fontWeight: '600', marginBottom: '6px', color: '#111827' }}>
            No products yet
          </div>
          <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '1.25rem' }}>
            Add your first product to start tracking warranties
          </div>
          <Link href="/dashboard/products" style={{
            display: 'inline-flex', alignItems: 'center', gap: '6px',
            padding: '9px 20px', background: '#0F6E56', color: 'white',
            borderRadius: '8px', textDecoration: 'none',
            fontSize: '13px', fontWeight: '600',
          }}>+ Add your first product</Link>
        </div>
      ) : (
        <div style={{
          background: '#ffffff', border: '1px solid #e5e7eb',
          borderRadius: '12px', padding: '1.25rem',
        }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
              Recent products
            </div>
            <Link href="/dashboard/products" style={{ fontSize: '12px', color: '#0F6E56', textDecoration: 'none' }}>
              View all →
            </Link>
          </div>
          {list.slice(0, 3).map(p => {
            const st = getWarrantyStatus(p.purchase_date, p.warranty_months)
            const stStyle = st === 'active' ? { bg:'#E1F5EE',color:'#085041',label:'Active'} : st === 'expiring' ? {bg:'#FAEEDA',color:'#633806',label:'Expiring'} : {bg:'#FCEBEB',color:'#791F1F',label:'Expired'}
            return (
              <Link key={p.id} href={`/dashboard/products/${p.id}`} style={{
                display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                padding: '10px 0', borderBottom: '1px solid #f3f4f6', textDecoration: 'none',
              }}>
                <div>
                  <div style={{ fontSize: '13.5px', fontWeight: '500', color: '#111827' }}>{p.name}</div>
                  <div style={{ fontSize: '12px', color: '#6b7280' }}>{p.brand}</div>
                </div>
                <span style={{
                  fontSize: '11px', padding: '3px 8px', borderRadius: '20px',
                  background: stStyle.bg, color: stStyle.color, fontWeight: '500',
                }}>{stStyle.label}</span>
              </Link>
            )
          })}
        </div>
      )}
    </div>
  )
}
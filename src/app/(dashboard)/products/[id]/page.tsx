import { notFound } from 'next/navigation'
import Link from 'next/link'
import { createSupabaseServerClient } from '@/lib/supabase-server'
import {
  getWarrantyStatus, getDaysRemaining,
  formatExpiryDate, formatPurchaseDate, getProgressPercent,
} from '@/lib/warranty-utils'

const ICONS: Record<string, string>  = { Electronics:'📱', Appliances:'🍳', Furniture:'🛋️', Other:'📦' }
const STATUS_STYLES = {
  active:   { bg:'#E1F5EE', color:'#085041', label:'Active'        },
  expiring: { bg:'#FAEEDA', color:'#633806', label:'Expiring soon' },
  expired:  { bg:'#FCEBEB', color:'#791F1F', label:'Expired'       },
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()

  const { data: product } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .eq('user_id', user!.id)
    .single()

  if (!product) notFound()

  const status  = getWarrantyStatus(product.purchase_date, product.warranty_months)
  const days    = getDaysRemaining(product.purchase_date, product.warranty_months)
  const pct     = getProgressPercent(product.purchase_date, product.warranty_months)
  const style   = STATUS_STYLES[status]
  const progClr = status==='active' ? '#0F6E56' : status==='expiring' ? '#EF9F27' : '#E24B4A'

  // Fetch claims for this product
  const { data: claims } = await supabase
    .from('claims')
    .select('*')
    .eq('product_id', id)
    .order('created_at', { ascending: false })

  return (
    <div style={{ padding: '1.5rem', maxWidth: '640px' }}>

      {/* Back */}
      <Link href="/dashboard/products" style={{
        display: 'inline-flex', alignItems: 'center', gap: '6px',
        fontSize: '13px', color: '#6b7280', textDecoration: 'none',
        marginBottom: '1.25rem',
      }}>
        ← Back to products
      </Link>

      {/* Product card */}
      <div style={{
        background: '#ffffff', border: '1px solid #e5e7eb',
        borderRadius: '16px', padding: '1.5rem', marginBottom: '1rem',
      }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '1rem' }}>
          <div style={{ display: 'flex', gap: '12px', alignItems: 'center' }}>
            <div style={{
              width: '52px', height: '52px', borderRadius: '12px',
              background: '#f3f4f6', display: 'flex', alignItems: 'center',
              justifyContent: 'center', fontSize: '26px',
            }}>
              {ICONS[product.category] || '📦'}
            </div>
            <div>
              <div style={{ fontSize: '18px', fontWeight: '700', color: '#111827' }}>
                {product.name}
              </div>
              <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '2px' }}>
                {product.brand} · {product.category}
              </div>
            </div>
          </div>
          <span style={{
            fontSize: '12px', fontWeight: '500', padding: '4px 10px',
            borderRadius: '20px', background: style.bg, color: style.color,
          }}>{style.label}</span>
        </div>

        {/* Progress bar */}
        <div style={{ marginBottom: '1rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '12px', color: '#6b7280', marginBottom: '6px' }}>
            <span>Warranty used</span>
            <span style={{ fontWeight: '600', color: days < 0 ? '#A32D2D' : days <= 60 ? '#854F0B' : '#0F6E56' }}>
              {days < 0 ? `Expired ${Math.abs(days)} days ago` : `${days} days remaining`}
            </span>
          </div>
          <div style={{ height: '8px', background: '#f3f4f6', borderRadius: '4px', overflow: 'hidden' }}>
            <div style={{ height: '100%', width: `${pct}%`, background: progClr, borderRadius: '4px' }} />
          </div>
        </div>

        {/* Details grid */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px', marginBottom: '1rem' }}>
          {[
            ['Purchased',      formatPurchaseDate(product.purchase_date)],
            ['Expires',        formatExpiryDate(product.purchase_date, product.warranty_months)],
            ['Warranty',       `${product.warranty_months} months`],
            ['Serial / Model', product.serial_number || '—'],
            ['Store',          product.store_name    || '—'],
            ['Invoice no.',    product.invoice_number|| '—'],
            ['Price',          product.price         || '—'],
          ].map(([label, value]) => (
            <div key={label}>
              <div style={{ fontSize: '11px', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                {label}
              </div>
              <div style={{ fontSize: '13px', fontWeight: '500', color: '#374151', marginTop: '3px' }}>
                {value}
              </div>
            </div>
          ))}
        </div>

        {/* Actions */}
        {status !== 'expired' && (
          <Link href={`/dashboard/claims/new?product=${product.id}`} style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            gap: '6px', padding: '10px', background: '#0F6E56', color: 'white',
            borderRadius: '8px', textDecoration: 'none', fontSize: '14px', fontWeight: '600',
          }}>
            📋 File a warranty claim
          </Link>
        )}
      </div>

      {/* Claims history */}
      <div style={{
        background: '#ffffff', border: '1px solid #e5e7eb',
        borderRadius: '16px', padding: '1.25rem',
      }}>
        <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827', marginBottom: '12px' }}>
          Claim history
        </div>
        {!claims || claims.length === 0 ? (
          <div style={{ fontSize: '13px', color: '#9ca3af', textAlign: 'center', padding: '1rem 0' }}>
            No claims filed for this product yet.
          </div>
        ) : (
          claims.map(c => (
            <div key={c.id} style={{
              border: '1px solid #e5e7eb', borderRadius: '8px',
              padding: '10px 14px', marginBottom: '8px',
            }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '4px' }}>
                <span style={{ fontSize: '13px', fontWeight: '500', color: '#111827' }}>{c.issue_type}</span>
                <span style={{
                  fontSize: '11px', padding: '2px 8px', borderRadius: '10px',
                  background: '#E6F1FB', color: '#0C447C', fontWeight: '500',
                }}>{c.status}</span>
              </div>
              <div style={{ fontSize: '12px', color: '#6b7280' }}>{c.description}</div>
              <div style={{ fontSize: '11px', color: '#9ca3af', marginTop: '4px', fontFamily: 'monospace' }}>
                {c.tracking_id}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  )
}
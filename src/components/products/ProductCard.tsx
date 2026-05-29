'use client'

import Link from 'next/link'
import type { Product } from '@/types'
import {
  getWarrantyStatus,
  getDaysRemaining,
  formatExpiryDate,
  formatPurchaseDate,
  getProgressPercent,
} from '@/lib/warranty-utils'

const CATEGORY_ICONS: Record<string, string> = {
  Electronics: '📱',
  Appliances:  '🍳',
  Furniture:   '🛋️',
  Other:       '📦',
}
const CATEGORY_COLORS: Record<string, string> = {
  Electronics: '#E6F1FB',
  Appliances:  '#FAEEDA',
  Furniture:   '#EAF3DE',
  Other:       '#F3F4F6',
}
const STATUS_STYLES = {
  active:   { bg: '#E1F5EE', color: '#085041', label: 'Active' },
  expiring: { bg: '#FAEEDA', color: '#633806', label: 'Expiring soon' },
  expired:  { bg: '#FCEBEB', color: '#791F1F', label: 'Expired' },
}

interface ProductCardProps {
  product: Product
  onDelete: (id: string) => void
}

export default function ProductCard({ product, onDelete }: ProductCardProps) {
  const status   = getWarrantyStatus(product.purchase_date, product.warranty_months)
  const days     = getDaysRemaining(product.purchase_date, product.warranty_months)
  const pct      = getProgressPercent(product.purchase_date, product.warranty_months)
  const style    = STATUS_STYLES[status]
  const icon     = CATEGORY_ICONS[product.category] || '📦'
  const catColor = CATEGORY_COLORS[product.category] || '#F3F4F6'
  const progressColor = status === 'active' ? '#0F6E56' : status === 'expiring' ? '#EF9F27' : '#E24B4A'

  return (
    <div style={{
      background: '#ffffff', border: '1px solid #e5e7eb',
      borderRadius: '12px', padding: '1rem 1.25rem',
      transition: 'box-shadow 0.15s', cursor: 'pointer',
    }}
      onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)')}
      onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}
    >
      {/* Top row */}
      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '10px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '10px', flex: 1 }}>
          <div style={{
            width: '40px', height: '40px', borderRadius: '10px',
            background: catColor, display: 'flex', alignItems: 'center',
            justifyContent: 'center', fontSize: '20px', flexShrink: 0,
          }}>{icon}</div>
          <div>
            <div style={{ fontSize: '14px', fontWeight: '600', color: '#111827' }}>
              {product.name}
            </div>
            <div style={{ fontSize: '12px', color: '#6b7280', marginTop: '2px' }}>
              {product.brand} · {product.category}
            </div>
          </div>
        </div>
        <span style={{
          fontSize: '11px', fontWeight: '500', padding: '3px 8px',
          borderRadius: '20px', background: style.bg, color: style.color,
          flexShrink: 0,
        }}>{style.label}</span>
      </div>

      {/* Meta info */}
      <div style={{
        display: 'grid', gridTemplateColumns: '1fr 1fr',
        gap: '6px', borderTop: '1px solid #f3f4f6',
        paddingTop: '10px', marginBottom: '10px',
      }}>
        <div>
          <div style={{ fontSize: '10px', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            Purchased
          </div>
          <div style={{ fontSize: '12px', fontWeight: '500', color: '#374151', marginTop: '2px' }}>
            {formatPurchaseDate(product.purchase_date)}
          </div>
        </div>
        <div>
          <div style={{ fontSize: '10px', color: '#9ca3af', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
            {days < 0 ? 'Expired' : 'Expires'}
          </div>
          <div style={{ fontSize: '12px', fontWeight: '500', color: days <= 30 && days >= 0 ? '#854F0B' : '#374151', marginTop: '2px' }}>
            {days < 0
              ? `${Math.abs(days)} days ago`
              : days <= 60
              ? `${days} days left`
              : formatExpiryDate(product.purchase_date, product.warranty_months)}
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div style={{ height: '4px', background: '#f3f4f6', borderRadius: '2px', marginBottom: '12px', overflow: 'hidden' }}>
        <div style={{ height: '100%', width: `${pct}%`, background: progressColor, borderRadius: '2px', transition: 'width 0.3s' }} />
      </div>

      {/* Actions */}
      <div style={{ display: 'flex', gap: '6px' }}>
        <Link href={`/dashboard/products/${product.id}`} style={{
          flex: 1, padding: '7px 0', textAlign: 'center',
          border: '1px solid #e5e7eb', borderRadius: '7px',
          fontSize: '12px', color: '#374151', textDecoration: 'none',
          fontWeight: '500', background: '#f9fafb',
        }}>
          View details
        </Link>
        {status !== 'expired' && (
          <Link href={`/dashboard/claims/new?product=${product.id}`} style={{
            flex: 1, padding: '7px 0', textAlign: 'center',
            background: '#0F6E56', borderRadius: '7px',
            fontSize: '12px', color: 'white', textDecoration: 'none',
            fontWeight: '500', border: 'none',
          }}>
            File claim
          </Link>
        )}
        <button
          onClick={() => onDelete(product.id)}
          style={{
            padding: '7px 10px', border: '1px solid #FECACA',
            borderRadius: '7px', background: '#FEF2F2',
            color: '#DC2626', fontSize: '12px', cursor: 'pointer',
          }}
        >🗑</button>
      </div>
    </div>
  )
}
'use client'

import { useState, useEffect, useCallback } from 'react'
import type { Product, WarrantyStatus } from '@/types'
import ProductCard from '@/components/products/ProductCard'
import AddProductForm from '@/components/products/AddProductForm'
import { getWarrantyStatus } from '@/lib/warranty-utils'

const FILTERS: { label: string; value: string }[] = [
  { label: 'All products',  value: 'all'         },
  { label: 'Active',        value: 'active'       },
  { label: 'Expiring soon', value: 'expiring'     },
  { label: 'Expired',       value: 'expired'      },
  { label: 'Electronics',   value: 'Electronics'  },
  { label: 'Appliances',    value: 'Appliances'   },
  { label: 'Furniture',     value: 'Furniture'    },
]

export default function ProductsPage() {
  const [products, setProducts]     = useState<Product[]>([])
  const [loading, setLoading]       = useState(true)
  const [showForm, setShowForm]     = useState(false)
  const [activeFilter, setFilter]   = useState('all')
  const [search, setSearch]         = useState('')

  const fetchProducts = useCallback(async () => {
    setLoading(true)
    const res  = await fetch('/api/products')
    const json = await res.json()
    setProducts(json.data || [])
    setLoading(false)
  }, [])

  useEffect(() => { fetchProducts() }, [fetchProducts])

  async function handleDelete(id: string) {
    if (!confirm('Remove this product?')) return
    await fetch(`/api/products/${id}`, { method: 'DELETE' })
    setProducts(prev => prev.filter(p => p.id !== id))
  }

  // Filter + search
  const filtered = products.filter(p => {
    const status: WarrantyStatus = getWarrantyStatus(p.purchase_date, p.warranty_months)
    const matchFilter =
      activeFilter === 'all'          ? true :
      activeFilter === 'active'       ? status === 'active' :
      activeFilter === 'expiring'     ? status === 'expiring' :
      activeFilter === 'expired'      ? status === 'expired' :
      p.category === activeFilter
    const matchSearch =
      search === '' ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.brand.toLowerCase().includes(search.toLowerCase())
    return matchFilter && matchSearch
  })

  // Stats
  const stats = {
    active:   products.filter(p => getWarrantyStatus(p.purchase_date, p.warranty_months) === 'active').length,
    expiring: products.filter(p => getWarrantyStatus(p.purchase_date, p.warranty_months) === 'expiring').length,
    expired:  products.filter(p => getWarrantyStatus(p.purchase_date, p.warranty_months) === 'expired').length,
  }

  return (
    <div style={{ padding: '1.5rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1.25rem' }}>
        <div>
          <h1 style={{ fontSize: '20px', fontWeight: '700', color: '#111827' }}>My Products</h1>
          <p style={{ fontSize: '13px', color: '#6b7280', marginTop: '2px' }}>
            {products.length} product{products.length !== 1 ? 's' : ''} registered
          </p>
        </div>
        <button onClick={() => setShowForm(true)} style={{
          display: 'flex', alignItems: 'center', gap: '6px',
          padding: '9px 16px', background: '#0F6E56', color: 'white',
          border: 'none', borderRadius: '8px', fontSize: '13px',
          fontWeight: '600', cursor: 'pointer',
        }}>
          + Add Product
        </button>
      </div>

      {/* Stats row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: '10px', marginBottom: '1.25rem' }}>
        {[
          { label: 'Active',        value: stats.active,   color: '#0F6E56', bg: '#E1F5EE' },
          { label: 'Expiring soon', value: stats.expiring, color: '#854F0B', bg: '#FAEEDA' },
          { label: 'Expired',       value: stats.expired,  color: '#A32D2D', bg: '#FCEBEB' },
        ].map(s => (
          <div key={s.label} style={{
            background: '#ffffff', border: '1px solid #e5e7eb',
            borderRadius: '10px', padding: '12px 16px',
          }}>
            <div style={{ fontSize: '11px', color: '#6b7280', marginBottom: '4px' }}>{s.label}</div>
            <div style={{ fontSize: '24px', fontWeight: '700', color: s.color }}>{s.value}</div>
          </div>
        ))}
      </div>

      {/* Search */}
      <input
        value={search} onChange={e => setSearch(e.target.value)}
        placeholder="🔍  Search by product name or brand..."
        style={{
          width: '100%', padding: '10px 14px',
          border: '1px solid #e5e7eb', borderRadius: '8px',
          fontSize: '13.5px', color: '#111827', background: '#ffffff',
          outline: 'none', marginBottom: '12px', boxSizing: 'border-box',
        }}
      />

      {/* Filter chips */}
      <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginBottom: '1.25rem' }}>
        {FILTERS.map(f => (
          <button key={f.value} onClick={() => setFilter(f.value)} style={{
            padding: '5px 12px', borderRadius: '20px', fontSize: '12px',
            fontWeight: '500', cursor: 'pointer', transition: 'all 0.15s',
            border: activeFilter === f.value ? '1px solid #0F6E56' : '1px solid #e5e7eb',
            background: activeFilter === f.value ? '#E1F5EE' : '#ffffff',
            color: activeFilter === f.value ? '#085041' : '#6b7280',
          }}>
            {f.label}
          </button>
        ))}
      </div>

      {/* Products grid */}
      {loading ? (
        <div style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
          Loading your products...
        </div>
      ) : filtered.length === 0 ? (
        <div style={{
          textAlign: 'center', padding: '3rem',
          background: '#ffffff', border: '1px solid #e5e7eb', borderRadius: '12px',
        }}>
          <div style={{ fontSize: '40px', marginBottom: '12px' }}>📦</div>
          <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827', marginBottom: '6px' }}>
            {search || activeFilter !== 'all' ? 'No products match your filter' : 'No products yet'}
          </div>
          <div style={{ fontSize: '13px', color: '#6b7280', marginBottom: '1.25rem' }}>
            {search || activeFilter !== 'all'
              ? 'Try a different filter or search term'
              : 'Add your first product to start tracking warranties'}
          </div>
          {activeFilter === 'all' && !search && (
            <button onClick={() => setShowForm(true)} style={{
              padding: '9px 20px', background: '#0F6E56', color: 'white',
              border: 'none', borderRadius: '8px', fontSize: '13px',
              fontWeight: '600', cursor: 'pointer',
            }}>+ Add your first product</button>
          )}
        </div>
      ) : (
        <div style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))',
          gap: '12px',
        }}>
          {filtered.map(p => (
            <ProductCard key={p.id} product={p} onDelete={handleDelete} />
          ))}
        </div>
      )}

      {/* Add product modal */}
      {showForm && (
        <AddProductForm
          onSuccess={() => { setShowForm(false); fetchProducts() }}
          onCancel={() => setShowForm(false)}
        />
      )}
    </div>
  )
}
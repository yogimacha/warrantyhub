'use client'

import { useState } from 'react'
import type { AddProductFormData, ProductCategory } from '@/types'

interface Props {
  onSuccess: () => void
  onCancel: () => void
}

export default function AddProductForm({ onSuccess, onCancel }: Props) {
  const [loading, setLoading] = useState(false)
  const [error, setError]     = useState('')
  const [form, setForm]       = useState<AddProductFormData>({
    name: '', brand: '', category: 'Electronics',
    serial_number: '', purchase_date: new Date().toISOString().split('T')[0],
    warranty_months: 12, store_name: '', invoice_number: '', price: '',
  })

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const res = await fetch('/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })

    const json = await res.json()

    if (!res.ok) {
      setError(json.error || 'Failed to save product')
      setLoading(false)
      return
    }

    onSuccess()
  }

  const inputStyle: React.CSSProperties = {
    width: '100%', padding: '9px 12px',
    border: '1px solid #d1d5db', borderRadius: '8px',
    fontSize: '13.5px', color: '#111827', background: '#ffffff',
    outline: 'none', boxSizing: 'border-box',
  }
  const labelStyle: React.CSSProperties = {
    fontSize: '12px', fontWeight: '500',
    color: '#374151', display: 'block', marginBottom: '5px',
  }

  return (
    <div style={{
      position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.4)',
      zIndex: 50, display: 'flex', alignItems: 'center',
      justifyContent: 'center', padding: '1rem',
    }}>
      <div style={{
        background: '#ffffff', borderRadius: '16px',
        border: '1px solid #e5e7eb', width: '100%',
        maxWidth: '520px', maxHeight: '90vh', overflow: 'auto',
        boxShadow: '0 20px 40px rgba(0,0,0,0.15)',
      }}>
        {/* Header */}
        <div style={{
          padding: '1.25rem 1.5rem',
          borderBottom: '1px solid #e5e7eb',
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between',
          position: 'sticky', top: 0,
          background: '#ffffff', zIndex: 1,
        }}>
          <div style={{ fontSize: '15px', fontWeight: '600', color: '#111827' }}>
            Register a product
          </div>
          <button onClick={onCancel} style={{
            background: '#f3f4f6', border: 'none',
            borderRadius: '6px', padding: '5px 10px',
            cursor: 'pointer', fontSize: '13px', color: '#374151',
          }}>✕ Close</button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '14px' }}>
          {error && (
            <div style={{
              background: '#FEF2F2', border: '1px solid #FECACA',
              borderRadius: '8px', padding: '10px 14px',
              fontSize: '13px', color: '#DC2626',
            }}>⚠ {error}</div>
          )}

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Product name *</label>
              <input name="name" required value={form.name}
                onChange={handleChange} placeholder="e.g. Galaxy S24"
                style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Brand *</label>
              <input name="brand" required value={form.brand}
                onChange={handleChange} placeholder="e.g. Samsung"
                style={inputStyle} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Category</label>
              <select name="category" value={form.category}
                onChange={handleChange} style={inputStyle}>
                {(['Electronics','Appliances','Furniture','Other'] as ProductCategory[]).map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
            <div>
              <label style={labelStyle}>Serial / Model number</label>
              <input name="serial_number" value={form.serial_number}
                onChange={handleChange} placeholder="e.g. SM-S928B"
                style={inputStyle} />
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Purchase date *</label>
              <input name="purchase_date" type="date" required
                value={form.purchase_date} onChange={handleChange}
                style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Warranty period</label>
              <select name="warranty_months" value={form.warranty_months}
                onChange={handleChange} style={inputStyle}>
                <option value={6}>6 months</option>
                <option value={12}>1 year</option>
                <option value={24}>2 years</option>
                <option value={36}>3 years</option>
                <option value={60}>5 years</option>
              </select>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Store / Purchase location</label>
              <input name="store_name" value={form.store_name}
                onChange={handleChange} placeholder="e.g. Croma, Hyderabad"
                style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Invoice number</label>
              <input name="invoice_number" value={form.invoice_number}
                onChange={handleChange} placeholder="Optional"
                style={inputStyle} />
            </div>
          </div>

          <div>
            <label style={labelStyle}>Price (₹)</label>
            <input name="price" value={form.price}
              onChange={handleChange} placeholder="e.g. ₹42,990"
              style={inputStyle} />
          </div>

          {/* Footer */}
          <div style={{ display: 'flex', gap: '8px', justifyContent: 'flex-end', marginTop: '4px' }}>
            <button type="button" onClick={onCancel} style={{
              padding: '9px 18px', border: '1px solid #e5e7eb',
              borderRadius: '8px', background: '#f9fafb',
              color: '#374151', fontSize: '13px', cursor: 'pointer',
            }}>Cancel</button>
            <button type="submit" disabled={loading} style={{
              padding: '9px 18px', background: loading ? '#6ee7b7' : '#0F6E56',
              border: 'none', borderRadius: '8px', color: 'white',
              fontSize: '13px', fontWeight: '600',
              cursor: loading ? 'not-allowed' : 'pointer',
            }}>
              {loading ? 'Saving...' : '🛡️ Register product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
'use client'

import { useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { registerUser } from '@/lib/auth-actions'

export default function RegisterPage() {
  const router = useRouter()
  const [form, setForm] = useState({
    full_name: '', email: '', mobile: '', password: '', confirm: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  function handleChange(e: React.ChangeEvent<HTMLInputElement>) {
    setForm(prev => ({ ...prev, [e.target.name]: e.target.value }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')

    if (form.password !== form.confirm) {
      setError('Passwords do not match')
      return
    }
    if (form.password.length < 6) {
      setError('Password must be at least 6 characters')
      return
    }
    if (!/^\+?[0-9]{10,13}$/.test(form.mobile.replace(/\s/g, ''))) {
      setError('Please enter a valid mobile number')
      return
    }

    setLoading(true)
    const result = await registerUser({
      full_name: form.full_name,
      email: form.email,
      mobile: form.mobile,
      password: form.password,
    })

    if (result?.error) {
      setError(result.error)
      setLoading(false)
    } else {
      router.push('/login?registered=true')
    }
  }

  const inputStyle = {
    width: '100%', padding: '9px 12px',
    border: '0.5px solid #d1d5db', borderRadius: '8px',
    fontSize: '14px', outline: 'none', color: '#111827',
    background: '#ffffff',boxSizing: 'border-box' as const
  }
  const labelStyle = {
    fontSize: '12px', fontWeight: '500' as const,
    color: '#374151', display: 'block' as const, marginBottom: '5px'
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: '#f9fafb', padding: '1rem'
    }}>
      <div style={{
        width: '100%', maxWidth: '420px', background: 'white',
        borderRadius: '16px', border: '0.5px solid #e5e7eb',
        padding: '2rem', boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: '48px', height: '48px', background: '#0F6E56',
            borderRadius: '12px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', margin: '0 auto 12px', fontSize: '22px'
          }}>🛡️</div>
          <div style={{ fontSize: '20px', fontWeight: '600' }}>Create your account</div>
          <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>
            Manage all your product warranties in one place
          </div>
        </div>

        {/* Error */}
        {error && (
          <div style={{
            background: '#FEF2F2', border: '0.5px solid #FECACA',
            borderRadius: '8px', padding: '10px 14px',
            fontSize: '13px', color: '#DC2626', marginBottom: '1rem'
          }}>
            ⚠ {error}
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={labelStyle}>Full name *</label>
            <input name="full_name" required value={form.full_name}
              onChange={handleChange} placeholder="Yogesh Kumar"
              style={inputStyle} />
          </div>

          <div>
            <label style={labelStyle}>Email address *</label>
            <input name="email" type="email" required value={form.email}
              onChange={handleChange} placeholder="you@email.com"
              style={inputStyle} />
          </div>

          {/* Mobile — KEY field for warranty claims */}
          <div>
            <label style={labelStyle}>
              Mobile number *
              <span style={{
                fontSize: '10px', background: '#E1F5EE', color: '#085041',
                padding: '1px 6px', borderRadius: '10px', marginLeft: '6px', fontWeight: '400'
              }}>
                Used for claim notifications
              </span>
            </label>
            <input name="mobile" type="tel" required value={form.mobile}
              onChange={handleChange} placeholder="+91 98765 43210"
              style={inputStyle} />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '12px' }}>
            <div>
              <label style={labelStyle}>Password *</label>
              <input name="password" type="password" required value={form.password}
                onChange={handleChange} placeholder="Min 6 chars"
                style={inputStyle} />
            </div>
            <div>
              <label style={labelStyle}>Confirm password *</label>
              <input name="confirm" type="password" required value={form.confirm}
                onChange={handleChange} placeholder="Repeat password"
                style={inputStyle} />
            </div>
          </div>

          <button type="submit" disabled={loading} style={{
            width: '100%', padding: '10px',
            background: loading ? '#6ee7b7' : '#0F6E56',
            color: 'white', border: 'none', borderRadius: '8px',
            fontSize: '14px', fontWeight: '500',
            cursor: loading ? 'not-allowed' : 'pointer', marginTop: '4px'
          }}>
            {loading ? 'Creating account...' : 'Create account'}
          </button>
        </form>

        <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '13px', color: '#6b7280' }}>
          Already have an account?{' '}
          <Link href="/login" style={{ color: '#0F6E56', fontWeight: '500', textDecoration: 'none' }}>
            Sign in
          </Link>
        </div>
      </div>
    </div>
  )
}
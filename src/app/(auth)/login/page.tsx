'use client'

import { useState } from 'react'
import Link from 'next/link'
import { loginUser } from '@/lib/auth-actions'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    setLoading(true)

    const result = await loginUser({ email, password })

    if (result?.error) {
      setError(result.error)
      setLoading(false)
    }
  }

  return (
    <div style={{
      minHeight: '100vh', display: 'flex',
      alignItems: 'center', justifyContent: 'center',
      background: '#f9fafb', padding: '1rem'
    }}>
      <div style={{
        width: '100%', maxWidth: '400px',
        background: 'white', borderRadius: '16px',
        border: '0.5px solid #e5e7eb', padding: '2rem',
        boxShadow: '0 1px 4px rgba(0,0,0,0.06)'
      }}>
        {/* Logo */}
        <div style={{ textAlign: 'center', marginBottom: '1.5rem' }}>
          <div style={{
            width: '48px', height: '48px', background: '#0F6E56',
            borderRadius: '12px', display: 'flex', alignItems: 'center',
            justifyContent: 'center', margin: '0 auto 12px', fontSize: '22px'
          }}>🛡️</div>
          <div style={{ fontSize: '20px', fontWeight: '600' }}>Welcome back</div>
          <div style={{ fontSize: '13px', color: '#6b7280', marginTop: '4px' }}>
            Sign in to your WarrantyHub account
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

        {/* Form */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>
          <div>
            <label style={{ fontSize: '12px', fontWeight: '500', color: '#374151', display: 'block', marginBottom: '5px' }}>
              Email address
            </label>
            <input
              type="email" required value={email}
              onChange={e => setEmail(e.target.value)}
              placeholder="you@email.com"
              style={{
                width: '100%', padding: '9px 12px',
                border: '0.5px solid #d1d5db', borderRadius: '8px',
                fontSize: '14px',color: '#111827',background: '#ffffff', outline: 'none', boxSizing: 'border-box'
              }}
            />
          </div>

          <div>
            <label style={{ fontSize: '12px', fontWeight: '500', color: '#374151', display: 'block', marginBottom: '5px' }}>
              Password
            </label>
            <input
              type="password" required value={password}
              onChange={e => setPassword(e.target.value)}
              placeholder="••••••••"
              style={{
                width: '100%', padding: '9px 12px',
                border: '0.5px solid #d1d5db', borderRadius: '8px',
                fontSize: '14px', outline: 'none', boxSizing: 'border-box'
              }}
            />
          </div>

          <button
            type="submit" disabled={loading}
            style={{
              width: '100%', padding: '10px',
              background: loading ? '#6ee7b7' : '#0F6E56',
              color: 'white', border: 'none', borderRadius: '8px',
              fontSize: '14px', fontWeight: '500', cursor: loading ? 'not-allowed' : 'pointer',
              marginTop: '4px'
            }}
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        {/* Register link */}
        <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '13px', color: '#6b7280' }}>
          Don&apos;t have an account?{' '}
          <Link href="/register" style={{ color: '#0F6E56', fontWeight: '500', textDecoration: 'none' }}>
            Create account
          </Link>
        </div>
      </div>
    </div>
  )
}
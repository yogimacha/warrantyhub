'use server'

import { createSupabaseServerClient } from './supabase-server'
import { redirect } from 'next/navigation'
import type { RegisterFormData, LoginFormData } from '@/types'

// ── REGISTER ──────────────────────────────────────────────────────
export async function registerUser(formData: RegisterFormData) {
  const supabase = await createSupabaseServerClient()

  // 1. Create auth user
  const { data, error } = await supabase.auth.signUp({
    email: formData.email,
    password: formData.password,
    options: {
      data: {
        full_name: formData.full_name,
        mobile: formData.mobile,
      },
    },
  })

  if (error) {
    return { error: error.message }
  }

  // 2. Save extra profile info to public.users table
  if (data.user) {
    const { error: profileError } = await supabase
      .from('users')
      .insert({
        id: data.user.id,
        full_name: formData.full_name,
        mobile: formData.mobile,
        email: formData.email,
      })

    if (profileError) {
      return { error: profileError.message }
    }
  }

  return { success: true }
}

// ── LOGIN ─────────────────────────────────────────────────────────
export async function loginUser(formData: LoginFormData) {
  const supabase = await createSupabaseServerClient()

  const { error } = await supabase.auth.signInWithPassword({
    email: formData.email,
    password: formData.password,
  })

  if (error) {
    return { error: error.message }
  }

  redirect('/dashboard')
}

// ── LOGOUT ────────────────────────────────────────────────────────
export async function logoutUser() {
  const supabase = await createSupabaseServerClient()
  await supabase.auth.signOut()
  redirect('/login')
}

// ── GET CURRENT USER ──────────────────────────────────────────────
export async function getCurrentUser() {
  const supabase = await createSupabaseServerClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data: profile } = await supabase
    .from('users')
    .select('*')
    .eq('id', user.id)
    .single()

  return profile
}
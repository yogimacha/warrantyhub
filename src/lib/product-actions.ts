'use server'

import { createSupabaseServerClient } from './supabase-server'
import { revalidatePath } from 'next/cache'
import type { AddProductFormData } from '@/types'

// ── GET ALL PRODUCTS FOR CURRENT USER ────────────────────────────
export async function getProducts() {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return []

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) { console.error(error); return [] }
  return data
}

// ── GET SINGLE PRODUCT ────────────────────────────────────────────
export async function getProductById(id: string) {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('id', id)
    .eq('user_id', user.id)   // security: only owner can view
    .single()

  if (error) { console.error(error); return null }
  return data
}

// ── ADD PRODUCT ───────────────────────────────────────────────────
export async function addProduct(formData: AddProductFormData) {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('products')
    .insert({
      user_id:          user.id,
      name:             formData.name,
      brand:            formData.brand,
      category:         formData.category,
      serial_number:    formData.serial_number,
      purchase_date:    formData.purchase_date,
      warranty_months:  Number(formData.warranty_months),
      store_name:       formData.store_name,
      invoice_number:   formData.invoice_number,
      price:            formData.price,
    })

  if (error) return { error: error.message }

  revalidatePath('/dashboard/products')
  revalidatePath('/dashboard')
  return { success: true }
}

// ── DELETE PRODUCT ────────────────────────────────────────────────
export async function deleteProduct(id: string) {
  const supabase = await createSupabaseServerClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase
    .from('products')
    .delete()
    .eq('id', id)
    .eq('user_id', user.id)

  if (error) return { error: error.message }

  revalidatePath('/dashboard/products')
  revalidatePath('/dashboard')
  return { success: true }
}

// ── GET DASHBOARD STATS ───────────────────────────────────────────
export async function getDashboardStats() {
  const products = await getProducts()
  const { getWarrantyStatus } = await import('./warranty-utils')

  const stats = { active: 0, expiring: 0, expired: 0, total: products.length }

  products.forEach(p => {
    const status = getWarrantyStatus(p.purchase_date, p.warranty_months)
    if (status === 'active')   stats.active++
    if (status === 'expiring') stats.expiring++
    if (status === 'expired')  stats.expired++
  })

  return stats
}
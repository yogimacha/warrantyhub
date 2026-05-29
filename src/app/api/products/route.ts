import { createSupabaseServerClient } from '@/lib/supabase-server'
import { NextRequest, NextResponse } from 'next/server'
import type { AddProductFormData } from '@/types'

// GET /api/products — fetch all products for logged-in user
export async function GET() {
  const supabase = await createSupabaseServerClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const { data, error } = await supabase
    .from('products')
    .select('*')
    .eq('user_id', user.id)
    .order('created_at', { ascending: false })

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ data })
}

// POST /api/products — add a new product
export async function POST(request: NextRequest) {
  const supabase = await createSupabaseServerClient()

  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })

  const body: AddProductFormData = await request.json()

  const { data, error } = await supabase
    .from('products')
    .insert({
      user_id:         user.id,
      name:            body.name,
      brand:           body.brand,
      category:        body.category,
      serial_number:   body.serial_number,
      purchase_date:   body.purchase_date,
      warranty_months: Number(body.warranty_months),
      store_name:      body.store_name,
      invoice_number:  body.invoice_number,
      price:           body.price,
    })
    .select()
    .single()

  if (error) return NextResponse.json({ error: error.message }, { status: 500 })

  return NextResponse.json({ data }, { status: 201 })
}
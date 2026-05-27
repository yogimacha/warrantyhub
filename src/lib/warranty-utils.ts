import { differenceInDays, addMonths, format } from 'date-fns'
import type { WarrantyStatus } from '@/types'

export function getExpiryDate(purchaseDate: string, warrantyMonths: number): Date {
  return addMonths(new Date(purchaseDate), warrantyMonths)
}

export function getDaysRemaining(purchaseDate: string, warrantyMonths: number): number {
  const expiry = getExpiryDate(purchaseDate, warrantyMonths)
  return differenceInDays(expiry, new Date())
}

export function getWarrantyStatus(purchaseDate: string, warrantyMonths: number): WarrantyStatus {
  const days = getDaysRemaining(purchaseDate, warrantyMonths)
  if (days < 0)   return 'expired'
  if (days <= 60) return 'expiring'
  return 'active'
}

export function formatExpiryDate(purchaseDate: string, warrantyMonths: number): string {
  const expiry = getExpiryDate(purchaseDate, warrantyMonths)
  return format(expiry, 'd MMM yyyy')           // e.g.  15 Jan 2026
}

export function formatPurchaseDate(purchaseDate: string): string {
  return format(new Date(purchaseDate), 'd MMM yyyy')
}

export function getProgressPercent(purchaseDate: string, warrantyMonths: number): number {
  const totalDays = warrantyMonths * 30
  const daysLeft  = getDaysRemaining(purchaseDate, warrantyMonths)
  const elapsed   = totalDays - Math.max(0, daysLeft)
  return Math.min(100, Math.round((elapsed / totalDays) * 100))
}

export function generateTrackingId(): string {
  return 'WHB-' + Math.floor(100000 + Math.random() * 900000)
}
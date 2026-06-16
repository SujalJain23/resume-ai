import { createClient } from '@/lib/supabase/server'

export interface PaymentRecord {
  id?: string
  user_id: string
  plan: string
  amount: number
  currency: string
  status: 'pending' | 'success' | 'failed'
  razorpay_order_id?: string
  razorpay_payment_id?: string
  razorpay_signature?: string
  credits_added?: number
}

export async function createPaymentRecord(record: PaymentRecord) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('payments')
    .insert(record)
    .select()
    .single()

  return { data, error }
}

export async function updatePaymentStatus(
  orderId: string,
  updates: Partial<PaymentRecord>
) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('payments')
    .update(updates)
    .eq('razorpay_order_id', orderId)
    .select()
    .single()

  return { data, error }
}

export async function getUserPayments(userId: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('payments')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  return { data, error }
}
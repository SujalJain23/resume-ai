import { createClient } from '@/lib/supabase/server'

export interface Subscription {
  id: string
  user_id: string
  plan: 'free' | 'starter' | 'pro'
  status: 'active' | 'expired' | 'cancelled'
  credits: number
  starts_at: string | null
  ends_at: string | null
  created_at: string
}

export async function getCurrentSubscription(userId: string): Promise<Subscription | null> {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()

  if (error || !data) return null
  return data as Subscription
}

export async function createFreeSubscription(userId: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('subscriptions')
    .insert({
      user_id: userId,
      plan: 'free',
      status: 'active',
      credits: 1,
    })

  return { error }
}

export async function addStarterCredits(userId: string, credits: number = 5) {
  const supabase = await createClient()
  
  // Get current subscription
  const current = await getCurrentSubscription(userId)
  const newCredits = (current?.credits || 0) + credits
  
  const { data, error } = await supabase
    .from('subscriptions')
    .upsert({
      id: current?.id,
      user_id: userId,
      plan: 'starter',
      status: 'active',
      credits: newCredits,
      starts_at: current?.starts_at || new Date().toISOString(),
      ends_at: null,
      updated_at: new Date().toISOString(),
    })
    .select()
    .single()

  return { data, error }
}

export async function activateProSubscription(userId: string) {
  const supabase = await createClient()
  
  const now = new Date()
  const endsAt = new Date(now)
  endsAt.setMonth(endsAt.getMonth() + 1)
  
  const current = await getCurrentSubscription(userId)
  
  const { data, error } = await supabase
    .from('subscriptions')
    .upsert({
      id: current?.id,
      user_id: userId,
      plan: 'pro',
      status: 'active',
      credits: 999999, // unlimited marker
      starts_at: now.toISOString(),
      ends_at: endsAt.toISOString(),
      updated_at: now.toISOString(),
    })
    .select()
    .single()

  return { data, error, endsAt }
}

export async function decrementCredit(userId: string) {
  const supabase = await createClient()
  
  const current = await getCurrentSubscription(userId)
  if (!current || current.credits <= 0) return { error: new Error('No credits available') }
  
  // Pro users don't consume credits
  if (current.plan === 'pro' && current.status === 'active' && new Date(current.ends_at || '') > new Date()) {
    return { data: current, error: null }
  }
  
  const newCredits = current.credits - 1
  
  const { data, error } = await supabase
    .from('subscriptions')
    .update({ credits: newCredits, updated_at: new Date().toISOString() })
    .eq('id', current.id)
    .select()
    .single()

  return { data, error }
}

export async function canGenerateResume(userId: string): Promise<{ allowed: boolean; plan: string; credits: number; reason?: string }> {
  const supabase = await createClient()
  const { data: sub, error } = await supabase
    .from('subscriptions')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })
    .limit(1)
    .single()
  
  if (error || !sub) {
    return { allowed: false, plan: 'free', credits: 0, reason: 'No subscription found' }
  }
  
  if (!sub) {
    return { allowed: false, plan: 'free', credits: 0, reason: 'No subscription found' }
  }
  
  // Check pro subscription expiry
  if (sub.plan === 'pro') {
    if (sub.status === 'active' && sub.ends_at && new Date(sub.ends_at) > new Date()) {
      return { allowed: true, plan: 'pro', credits: 999999 }
    }
    // Pro expired, treat as free
    if (sub.credits > 0) {
      return { allowed: true, plan: 'expired-pro', credits: sub.credits }
    }
    return { allowed: false, plan: 'expired', credits: 0, reason: 'Pro subscription expired. Please renew.' }
  }
  
  // Starter or free plan - check credits
  if (sub.credits > 0) {
    return { allowed: true, plan: sub.plan, credits: sub.credits }
  }
  
  return { allowed: false, plan: sub.plan, credits: 0, reason: 'No credits left. Buy ₹99 starter pack or ₹499/month pro plan.' }
}
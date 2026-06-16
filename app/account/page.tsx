import { createClient } from '@/lib/supabase/server'
import { redirect } from 'next/navigation'
import AccountPage from '@/components/AccountPage'
import { getCurrentSubscription } from '@/lib/db/subscriptions'
import { getUserPayments } from '@/lib/db/payments'
import { getUserResumes } from '@/lib/db/resumes'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'My Account - Resume AI',
}

export default async function Account() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const [subscription, paymentsResult, resumesResult] = await Promise.all([
    getCurrentSubscription(user.id),
    getUserPayments(user.id),
    getUserResumes(user.id),
  ])

  const payments = paymentsResult?.data || []
  const resumes = resumesResult?.data || []

  return (
    <AccountPage
      user={user}
      subscription={subscription}
      payments={payments || []}
      resumes={resumes || []}
    />
  )
}
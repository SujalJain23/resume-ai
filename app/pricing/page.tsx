import Header from '@/components/Header'
import Footer from '@/components/Footer'
import PricingSection from '@/components/PricingSection'
import { createClient } from '@/lib/supabase/server'

export const dynamic = 'force-dynamic'

export const metadata = {
  title: 'Pricing - Resume AI',
}

export default async function PricingPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  return (
    <div className="min-h-screen bg-dark-primary">
      <Header />
      <main className="pt-24 px-4 sm:px-6 lg:px-8">
        <PricingSection isLoggedIn={!!user} />
      </main>
      <Footer />
    </div>
  )
}
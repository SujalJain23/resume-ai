import Header from '@/components/Header'
import Footer from '@/components/Footer'
import DashboardClient from '@/components/DashboardClient'

export const metadata = {
  title: 'Dashboard - Resume AI',
}

export const dynamic = 'force-dynamic'

export default function DashboardPage() {
  return (
    <div className="min-h-screen bg-dark-primary">
      <Header />
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <DashboardClient />
        </div>
      </main>
      <Footer />
    </div>
  )
}
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { getUserJobs } from '@/lib/db/jobs'
import Header from '@/components/Header'
import Footer from '@/components/Footer'
import JobTracker from '@/components/JobTracker'

export const metadata = {
  title: 'Job Tracker - Resume AI',
}

export const dynamic = 'force-dynamic'

export default async function JobTrackerPage() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()

  if (!user) {
    redirect('/auth/login')
  }

  const { data: jobs } = await getUserJobs(user.id)

  return (
    <div className="min-h-screen bg-dark-primary">
      <Header />
      <main className="pt-24 pb-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <JobTracker initialJobs={jobs || []} />
        </div>
      </main>
      <Footer />
    </div>
  )
}
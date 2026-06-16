import { createClient } from '@/lib/supabase/server'

export type JobStatus = 'wishlist' | 'applied' | 'interview' | 'offer' | 'rejected'

export interface JobApplication {
  id?: string
  user_id: string
  company_name: string
  job_title: string
  job_url?: string
  job_description?: string
  location?: string
  salary?: string
  status: JobStatus
  resume_id?: string | null
  cover_letter_id?: string | null
  applied_date?: string
  follow_up_date?: string
  notes?: string
  created_at?: string
  updated_at?: string
}

export async function getUserJobs(userId: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('job_applications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  return { data, error }
}

export async function createJob(job: JobApplication) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('job_applications')
    .insert(job)
    .select()
    .single()

  return { data, error }
}

export async function updateJob(id: string, updates: Partial<JobApplication>) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('job_applications')
    .update({ ...updates, updated_at: new Date().toISOString() })
    .eq('id', id)
    .select()
    .single()

  return { data, error }
}

export async function deleteJob(id: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('job_applications')
    .delete()
    .eq('id', id)

  return { error }
}
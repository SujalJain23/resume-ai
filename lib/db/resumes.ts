import { createClient } from '@/lib/supabase/server'

export interface ResumeRecord {
  id?: string
  user_id: string
  company_id: string
  company_name: string
  job_description?: string
  original_resume?: string
  generated_resume: string
  ats_score?: number
  ats_analysis?: any
}

export async function saveResume(record: ResumeRecord) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('resumes')
    .insert(record)
    .select()
    .single()

  return { data, error }
}

export async function getUserResumes(userId: string) {
  const supabase = await createClient()
  
  const { data, error } = await supabase
    .from('resumes')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  return { data, error }
}

export async function deleteResume(id: string, userId: string) {
  const supabase = await createClient()
  
  const { error } = await supabase
    .from('resumes')
    .delete()
    .eq('id', id)
    .eq('user_id', userId)

  return { error }
}
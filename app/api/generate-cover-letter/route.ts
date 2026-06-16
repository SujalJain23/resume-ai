import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { createClient } from '@/lib/supabase/server'
import { getCompanyById } from '@/lib/companies'
import { buildCoverLetterPrompt } from '@/lib/prompts'
import { canGenerateResume, decrementCredit } from '@/lib/db/subscriptions'
import { cleanGeneratedResume } from '@/lib/utils'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Please sign in to generate cover letters' }, { status: 401 })
    }

    const { jd, resume, companyId } = await req.json()

    if (!jd || !resume || !companyId) {
      return NextResponse.json(
        { error: 'Missing required fields: jd, resume, companyId' },
        { status: 400 }
      )
    }

    const company = getCompanyById(companyId)
    if (!company) {
      return NextResponse.json({ error: 'Invalid company selected' }, { status: 400 })
    }

    // Check subscription/credits
    const permission = await canGenerateResume(user.id)
    if (!permission.allowed) {
      return NextResponse.json(
        { error: permission.reason || 'No credits left', code: 'NO_CREDITS' },
        { status: 403 }
      )
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      )
    }

    // Decrement credit for non-pro users
    const { error: decrementError } = await decrementCredit(user.id)
    if (decrementError) {
      return NextResponse.json(
        { error: 'Failed to process credit' },
        { status: 500 }
      )
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an expert cover letter writer for Indian job market.',
        },
        {
          role: 'user',
          content: buildCoverLetterPrompt(jd, resume, company.name),
        },
      ],
      temperature: 0.7,
      max_tokens: 1500,
    })

    const coverLetter = cleanGeneratedResume(completion.choices[0].message.content || '')

    return NextResponse.json({
      coverLetter,
      company,
      remainingCredits: permission.credits - (permission.plan === 'pro' ? 0 : 1),
      plan: permission.plan,
    })
  } catch (error) {
    console.error('Generate cover letter error:', error)
    return NextResponse.json(
      { error: 'Failed to generate cover letter' },
      { status: 500 }
    )
  }
}
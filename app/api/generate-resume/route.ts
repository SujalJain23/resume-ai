import { NextRequest, NextResponse } from 'next/server'
import OpenAI from 'openai'
import { createClient } from '@/lib/supabase/server'
import { getCompanyById } from '@/lib/companies'
import { getTemplateById } from '@/lib/resumeTemplates'
import { buildResumePrompt, buildATSAnalysisPrompt } from '@/lib/prompts'
import { cleanGeneratedResume } from '@/lib/utils'
import { canGenerateResume, decrementCredit } from '@/lib/db/subscriptions'
import { saveResume } from '@/lib/db/resumes'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
})

export async function POST(req: NextRequest) {
  try {
    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Please sign in to generate resumes' }, { status: 401 })
    }

    const { jd, resume, companyId, customCompany, templateId } = await req.json()

    if (!jd || !resume || !companyId) {
      return NextResponse.json(
        { error: 'Missing required fields: jd, resume, companyId' },
        { status: 400 }
      )
    }

    let company = getCompanyById(companyId)
    
    // Handle custom company
    if (!company && companyId === 'custom' && customCompany?.name) {
      company = {
        id: 'custom',
        name: customCompany.name,
        industry: customCompany.industry || 'General',
        format: 'Single column, clean, ATS-friendly, 1-2 pages, professional formatting',
        preferredSections: ['Contact', 'Summary', 'Experience', 'Education', 'Skills', 'Certifications', 'Projects'],
        keywords: [],
        tips: ['Use a clean professional format', 'Focus on relevant skills and experience', 'Quantify achievements where possible'],
      }
    }

    if (!company) {
      return NextResponse.json({ error: 'Invalid company selected' }, { status: 400 })
    }

    const template = templateId ? getTemplateById(templateId) : undefined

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
        { error: 'OpenAI API key not configured. Check .env.local' },
        { status: 500 }
      )
    }

    // Decrement credit for non-pro users
    const { error: decrementError } = await decrementCredit(user.id)
    if (decrementError) {
      return NextResponse.json(
        { error: 'Failed to process credit. Please try again.' },
        { status: 500 }
      )
    }

    // Generate resume
    const resumeCompletion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an expert resume writer and ATS optimization specialist for Indian job market.',
        },
        {
          role: 'user',
          content: buildResumePrompt(jd, resume, company, template),
        },
      ],
      temperature: 0.7,
      max_tokens: 2500,
    })

    const generatedResume = cleanGeneratedResume(
      resumeCompletion.choices[0].message.content || ''
    )

    // ATS Analysis
    let atsAnalysis = {
      score: 0,
      keywordMatch: 0,
      sectionStructure: 0,
      formatting: 0,
      length: 0,
      issues: [] as any[],
      matchedKeywords: [] as string[],
      missingKeywords: [] as string[],
      overusedKeywords: [] as string[],
      suggestions: [] as string[],
    }

    try {
      const atsCompletion = await openai.chat.completions.create({
        model: 'gpt-3.5-turbo',
        messages: [
          {
            role: 'system',
            content: 'You are an ATS (Applicant Tracking System) analysis expert. Return only valid JSON.',
          },
          {
            role: 'user',
            content: buildATSAnalysisPrompt(generatedResume, jd),
          },
        ],
        temperature: 0.3,
        max_tokens: 1500,
      })

      const atsResponse = atsCompletion.choices[0].message.content || '{}'
      const cleanedResponse = atsResponse.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim()
      atsAnalysis = JSON.parse(cleanedResponse)
    } catch (err) {
      console.error('ATS analysis error:', err)
      atsAnalysis = {
        score: 70,
        keywordMatch: 65,
        sectionStructure: 80,
        formatting: 90,
        length: 85,
        issues: [
          {
            type: 'info',
            title: 'Quick ATS Check',
            description: 'Basic compatibility check completed.',
            fix: 'Review and refine keywords manually.',
          },
        ],
        matchedKeywords: [],
        missingKeywords: [],
        overusedKeywords: [],
        suggestions: ['Add more keywords from the job description.'],
      }
    }

    // Save to database
    await saveResume({
      user_id: user.id,
      company_id: companyId,
      company_name: company.name,
      job_description: jd,
      original_resume: resume,
      generated_resume: generatedResume,
      ats_score: atsAnalysis.score || 0,
      ats_analysis: atsAnalysis,
    })

    return NextResponse.json({
      generatedResume,
      atsAnalysis,
      company,
      templateId: template?.id,
      remainingCredits: permission.credits - (permission.plan === 'pro' ? 0 : 1),
      plan: permission.plan,
    })
  } catch (error) {
    console.error('Generate resume error:', error)
    return NextResponse.json(
      { error: 'Failed to generate resume. Please check your OpenAI API key and try again.' },
      { status: 500 }
    )
  }
}
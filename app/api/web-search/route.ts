import { NextRequest, NextResponse } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function POST(req: NextRequest) {
  try {
    const { companyId, companyName } = await req.json()

    if (!companyId || !companyName) {
      return NextResponse.json({ error: 'Company details required' }, { status: 400 })
    }

    const supabase = await createClient()
    const { data: { user } } = await supabase.auth.getUser()

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const serperKey = process.env.SERPER_API_KEY
    if (!serperKey) {
      return NextResponse.json({ error: 'Web search not configured' }, { status: 500 })
    }

    const response = await fetch('https://google.serper.dev/search', {
      method: 'POST',
      headers: {
        'X-API-KEY': serperKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        q: `${companyName} resume format preferred ATS tips India`,
        num: 5,
      }),
    })

    if (!response.ok) {
      throw new Error('Failed to fetch search results')
    }

    const searchData = await response.json()

    return NextResponse.json({
      companyId,
      companyName,
      searchResults: searchData,
    })
  } catch (error: any) {
    console.error('Web search error:', error)
    return NextResponse.json(
      { error: error.message || 'Failed to search company templates' },
      { status: 500 }
    )
  }
}
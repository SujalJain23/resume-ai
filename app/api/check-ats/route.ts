import { NextRequest, NextResponse } from 'next/server';
import OpenAI from 'openai';
import { buildATSAnalysisPrompt } from '@/lib/prompts';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || '',
});

export async function POST(req: NextRequest) {
  try {
    const { resume, jd } = await req.json();

    if (!resume) {
      return NextResponse.json({ error: 'Resume text is required' }, { status: 400 });
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json(
        { error: 'OpenAI API key not configured' },
        { status: 500 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: 'You are an ATS analysis expert. Return only valid JSON.',
        },
        {
          role: 'user',
          content: buildATSAnalysisPrompt(resume, jd || ''),
        },
      ],
      temperature: 0.3,
      max_tokens: 1500,
    });

    const response = completion.choices[0].message.content || '{}';
    const cleanedResponse = response.replace(/```json\n?/g, '').replace(/```\n?/g, '').trim();
    const analysis = JSON.parse(cleanedResponse);

    return NextResponse.json({ analysis });
  } catch (error) {
    console.error('ATS check error:', error);
    return NextResponse.json(
      { error: 'Failed to analyze ATS compatibility' },
      { status: 500 }
    );
  }
}
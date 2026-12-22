import { NextRequest, NextResponse } from 'next/server';
import { parseAndAnalyzeResume } from '@/lib/ai/resume';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { text, fileName, targetJob } = body;

    if (!text || !targetJob) {
      return NextResponse.json(
        { error: 'Missing text or targetJob' },
        { status: 400 }
      );
    }

    const result = parseAndAnalyzeResume(text, fileName || 'resume.pdf', targetJob);
    return NextResponse.json(result);
  } catch (error: any) {
    console.error('API /api/ai/resume error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to analyze resume' },
      { status: 500 }
    );
  }
}

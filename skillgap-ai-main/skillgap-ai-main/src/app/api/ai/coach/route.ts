import { NextRequest, NextResponse } from 'next/server';
import { generateCoachResponse } from '@/lib/ai/coach';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { query, context } = body;

    if (!query) {
      return NextResponse.json({ error: 'Query is required' }, { status: 400 });
    }

    const response = generateCoachResponse(query, context || {});
    return NextResponse.json(response);
  } catch (error: any) {
    console.error('API /api/ai/coach error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to process coach query' },
      { status: 500 }
    );
  }
}

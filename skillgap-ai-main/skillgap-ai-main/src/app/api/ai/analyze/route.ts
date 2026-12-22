import { NextRequest, NextResponse } from 'next/server';
import { analyzeSkillGapWithAI } from '@/lib/ai/service';

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { userProfile, currentSkills, experienceYears, targetCareer, careerRequirements } = body;

    if (!userProfile || !targetCareer || !careerRequirements) {
      return NextResponse.json(
        { error: 'Missing required parameters: userProfile, targetCareer, careerRequirements' },
        { status: 400 }
      );
    }

    const result = await analyzeSkillGapWithAI({
      userProfile,
      currentSkills: currentSkills || [],
      experienceYears: Number(experienceYears) || 0,
      targetCareer,
      careerRequirements
    });

    return NextResponse.json(result);
  } catch (error: any) {
    console.error('API /api/ai/analyze error:', error);
    return NextResponse.json(
      { error: error?.message || 'Failed to analyze skill gap' },
      { status: 500 }
    );
  }
}

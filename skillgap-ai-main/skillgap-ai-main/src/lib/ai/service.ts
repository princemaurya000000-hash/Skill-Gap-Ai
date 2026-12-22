import {
  UserProfile,
  SkillItem,
  Career,
  CareerSkillRequirement,
  SkillGapReport,
  SkillGapAnalysisItem,
  CategoryScore,
  LearningRoadmap,
  RoadmapPhase,
  ProficiencyLevel,
  GapSeverity,
  PriorityLevel
} from '@/types';

const LEVEL_SCORES: Record<ProficiencyLevel, number> = {
  None: 0,
  Beginner: 1,
  Intermediate: 2,
  Advanced: 3,
  Expert: 4,
};

interface AIAnalysisInput {
  userProfile: UserProfile;
  currentSkills: SkillItem[];
  experienceYears: number;
  targetCareer: Career;
  careerRequirements: CareerSkillRequirement[];
}

export async function analyzeSkillGapWithAI(input: AIAnalysisInput): Promise<{
  report: SkillGapReport;
  roadmap: LearningRoadmap;
}> {
  const { userProfile, currentSkills, experienceYears, targetCareer, careerRequirements } = input;

  // Check if Gemini or OpenAI API keys are configured on the server
  const geminiKey = process.env.GEMINI_API_KEY;
  const openaiKey = process.env.OPENAI_API_KEY;

  if (geminiKey) {
    try {
      const result = await callGeminiAPI(input, geminiKey);
      if (result) return result;
    } catch (err) {
      console.warn('Gemini API call failed, falling back to intelligent heuristic engine:', err);
    }
  }

  if (openaiKey) {
    try {
      const result = await callOpenAIAPI(input, openaiKey);
      if (result) return result;
    } catch (err) {
      console.warn('OpenAI API call failed, falling back to intelligent heuristic engine:', err);
    }
  }

  // Fallback to high-fidelity mathematical heuristic AI engine
  return generateDeterministicAnalysis(input);
}

function calculateSkillGapItem(
  req: CareerSkillRequirement,
  currentSkills: SkillItem[]
): SkillGapAnalysisItem {
  const userSkill = currentSkills.find(
    s => s.name.toLowerCase().trim() === req.skillName.toLowerCase().trim()
  );

  const currentLevel: ProficiencyLevel = userSkill ? userSkill.proficiency : 'None';
  const requiredLevel: ProficiencyLevel = req.requiredLevel;

  const currentVal = LEVEL_SCORES[currentLevel];
  const requiredVal = LEVEL_SCORES[requiredLevel];
  const diff = requiredVal - currentVal;

  let gap: 'None' | 'Small' | 'Medium' | 'Large' = 'None';
  let gapSeverity: GapSeverity = 'Strong';
  let priority: PriorityLevel = req.priority;
  let estimatedHours = 0;

  if (diff <= 0) {
    gap = 'None';
    gapSeverity = 'Strong';
    priority = 'Low';
    estimatedHours = 0;
  } else if (diff === 1) {
    gap = 'Small';
    gapSeverity = 'Moderate Gap';
    estimatedHours = 20;
  } else if (diff === 2) {
    gap = 'Medium';
    gapSeverity = 'Major Gap';
    estimatedHours = 45;
  } else {
    gap = 'Large';
    gapSeverity = 'Critical Gap';
    estimatedHours = 75;
  }

  return {
    skill: req.skillName,
    category: req.category,
    currentLevel,
    requiredLevel,
    gap,
    gapSeverity,
    priority,
    estimatedHours,
    importanceScore: req.importanceWeight,
    reason: req.description || `Required for ${req.priority} tier workflows in this role.`
  };
}

export function generateDeterministicAnalysis(input: AIAnalysisInput): {
  report: SkillGapReport;
  roadmap: LearningRoadmap;
} {
  const { userProfile, currentSkills, targetCareer, careerRequirements } = input;

  const breakdown: SkillGapAnalysisItem[] = careerRequirements.map(req =>
    calculateSkillGapItem(req, currentSkills)
  );

  // Compute category scores
  const categories = Array.from(new Set(careerRequirements.map(r => r.category)));
  const categoryScores: CategoryScore[] = categories.map(cat => {
    const items = breakdown.filter(i => i.category === cat);
    const maxScore = items.reduce((acc, curr) => acc + LEVEL_SCORES[curr.requiredLevel] * curr.importanceScore, 0);
    const userScore = items.reduce((acc, curr) => acc + Math.min(LEVEL_SCORES[curr.currentLevel], LEVEL_SCORES[curr.requiredLevel]) * curr.importanceScore, 0);
    const pct = maxScore > 0 ? Math.round((userScore / maxScore) * 100) : 100;
    return {
      category: cat,
      userScore,
      requiredScore: maxScore,
      matchPercentage: Math.max(10, Math.min(100, pct))
    };
  });

  // Calculate weighted overall match score
  const totalMax = breakdown.reduce((acc, curr) => acc + LEVEL_SCORES[curr.requiredLevel] * curr.importanceScore, 0);
  const totalUser = breakdown.reduce((acc, curr) => acc + Math.min(LEVEL_SCORES[curr.currentLevel], LEVEL_SCORES[curr.requiredLevel]) * curr.importanceScore, 0);
  
  // Factor in experience bonus if relevant
  let matchScore = totalMax > 0 ? Math.round((totalUser / totalMax) * 100) : 70;
  if (input.experienceYears >= 3 && matchScore < 90) {
    matchScore = Math.min(95, matchScore + 5);
  }
  matchScore = Math.max(15, Math.min(98, matchScore));
  const skillGapPercentage = 100 - matchScore;

  const strengths = breakdown
    .filter(b => b.gapSeverity === 'Strong')
    .map(b => b.skill);

  const criticalGaps = breakdown
    .filter(b => b.gapSeverity === 'Critical Gap' || b.gapSeverity === 'Major Gap')
    .sort((a, b) => b.importanceScore - a.importanceScore)
    .map(b => b.skill);

  const recommendedNextSkill = criticalGaps.length > 0 ? criticalGaps[0] : (breakdown[0]?.skill || 'SQL');

  const executiveSummary = `Based on our AI analysis against industry requirements for a ${targetCareer.title}, your skills demonstrate a ${matchScore}% readiness match. You have strong foundations in ${strengths.slice(0, 3).join(', ') || 'foundational problem-solving'}, with the primary growth opportunity concentrated in ${criticalGaps.slice(0, 2).join(' and ') || 'advanced domain mastery'}. Closing these gaps will position you in the top candidate percentile.`;

  // Generate Personalized 4-Phase Learning Roadmap
  const needsLearning = breakdown
    .filter(b => b.gap !== 'None')
    .sort((a, b) => {
      // Sort by importance, then by gap
      const priorityOrder: Record<PriorityLevel, number> = { Critical: 4, High: 3, Medium: 2, Low: 1 };
      return priorityOrder[b.priority] - priorityOrder[a.priority];
    });

  const phase1Items = needsLearning.filter(s => s.category === 'Technical Skills' || s.currentLevel === 'None').slice(0, 2);
  const phase2Items = needsLearning.filter(s => !phase1Items.includes(s) && (s.category === 'Tools & Technologies' || s.priority === 'High' || s.priority === 'Critical')).slice(0, 3);
  const phase3Skills = needsLearning.filter(s => !phase1Items.includes(s) && !phase2Items.includes(s));

  const phases: RoadmapPhase[] = [
    {
      phaseNumber: 1,
      title: 'Phase 1 — Foundations',
      durationWeeks: 2,
      description: 'Establish rock-solid mastery of the core syntax, data models, and fundamental query patterns required day-to-day.',
      milestones: [
        {
          id: 'm1-1',
          phaseId: 1,
          title: `${phase1Items[0]?.skill || 'Core Fundamentals'} Essentials`,
          skill: phase1Items[0]?.skill || 'SQL',
          description: `Learn syntax, syntax standards, and core logic patterns for ${phase1Items[0]?.skill || 'SQL'}.`,
          durationWeeks: 1,
          completed: false,
          resources: [
            { title: 'Interactive Fundamentals Sandbox', url: 'https://mode.com/sql-tutorial', type: 'practice' },
            { title: 'Comprehensive Architecture Overview', url: 'https://devdocs.io', type: 'doc' }
          ]
        },
        {
          id: 'm1-2',
          phaseId: 1,
          title: `${phase1Items[1]?.skill || 'Data Analysis Basics'} Core Drills`,
          skill: phase1Items[1]?.skill || 'Python',
          description: `Hands-on application and practical exercises solving standard problems with ${phase1Items[1]?.skill || 'Python'}.`,
          durationWeeks: 1,
          completed: false,
          resources: [
            { title: 'Guided Video Walkthrough', url: 'https://youtube.com', type: 'video' },
            { title: 'Foundational Practice Lab', url: 'https://github.com', type: 'practice' }
          ]
        }
      ]
    },
    {
      phaseNumber: 2,
      title: 'Phase 2 — Core Skills',
      durationWeeks: 4,
      description: 'Advance to professional-grade tools, advanced operations, business logic, and automated workflows.',
      milestones: [
        {
          id: 'm2-1',
          phaseId: 2,
          title: `Advanced ${phase2Items[0]?.skill || 'Database Querying'} & Optimization`,
          skill: phase2Items[0]?.skill || 'SQL',
          description: 'Window functions, Common Table Expressions (CTEs), indexing, and performance tuning.',
          durationWeeks: 2,
          completed: false,
          resources: [
            { title: 'Advanced Production Patterns', url: 'https://udemy.com', type: 'course' },
            { title: 'Performance Optimization Guide', url: 'https://use-the-index-luke.com', type: 'doc' }
          ]
        },
        {
          id: 'm2-2',
          phaseId: 2,
          title: `${phase2Items[1]?.skill || 'BI Dashboard'} Modeling & DAX`,
          skill: phase2Items[1]?.skill || 'Power BI',
          description: 'Data relationships, calculated measures, time intelligence, and KPI visualization.',
          durationWeeks: 2,
          completed: false,
          resources: [
            { title: 'Enterprise BI Certification Path', url: 'https://learn.microsoft.com', type: 'course' }
          ]
        }
      ]
    },
    {
      phaseNumber: 3,
      title: 'Phase 3 — Projects',
      durationWeeks: 3,
      description: 'Build real-world end-to-end portfolio artifacts that prove your competency to hiring managers.',
      milestones: [
        {
          id: 'm3-1',
          phaseId: 3,
          title: 'Executive Sales & Churn Analytics Dashboard',
          skill: targetCareer.skills?.[0]?.skillName || 'SQL',
          description: 'End-to-end pipeline: data ingestion, cleaning, transformation, and executive visual dashboard.',
          durationWeeks: 2,
          completed: false,
          resources: [
            { title: 'Portfolio Project Specification', url: 'https://github.com', type: 'practice' }
          ]
        },
        {
          id: 'm3-2',
          phaseId: 3,
          title: 'Customer Cohort Retention & Lifetime Value Analysis',
          skill: targetCareer.skills?.[1]?.skillName || 'Python',
          description: 'Exploratory data analysis identifying revenue churn patterns with statistical significance testing.',
          durationWeeks: 1,
          completed: false,
          resources: [
            { title: 'Kaggle Dataset & Reference Implementation', url: 'https://kaggle.com', type: 'practice' }
          ]
        }
      ]
    },
    {
      phaseNumber: 4,
      title: 'Phase 4 — Job Preparation',
      durationWeeks: 2,
      description: 'Refine your personal brand, target company interview preparation, and technical case study defense.',
      milestones: [
        {
          id: 'm4-1',
          phaseId: 4,
          title: 'Technical Whiteboard & Take-Home Defense',
          skill: 'Interview Prep',
          description: 'Simulate live coding, query optimization drills, and behavioral STAR stories.',
          durationWeeks: 1,
          completed: false,
          resources: [
            { title: 'Top 50 Industry Technical Questions', url: 'https://leetcode.com', type: 'practice' }
          ]
        },
        {
          id: 'm4-2',
          phaseId: 4,
          title: 'Resume & Portfolio Value Demonstration',
          skill: 'Career Presentation',
          description: 'Optimize resume bullet points with quantifiable impact metrics and host live demo links.',
          durationWeeks: 1,
          completed: false,
          resources: [
            { title: 'SkillGap AI Resume ATS Optimizer', url: '/resume', type: 'doc' }
          ]
        }
      ]
    }
  ];

  const totalWeeks = phases.reduce((acc, curr) => acc + curr.durationWeeks, 0);

  const report: SkillGapReport = {
    targetRole: targetCareer.title,
    overallMatchScore: matchScore,
    skillGapPercentage,
    analysisDate: new Date().toISOString().split('T')[0],
    categoryScores,
    skillsBreakdown: breakdown,
    executiveSummary,
    topStrengths: strengths,
    criticalGaps,
    recommendedNextSkill
  };

  const roadmap: LearningRoadmap = {
    id: `road-${Date.now()}`,
    targetRole: targetCareer.title,
    totalWeeks,
    progressPercentage: 15,
    phases
  };

  return { report, roadmap };
}

async function callGeminiAPI(input: AIAnalysisInput, apiKey: string) {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${apiKey}`;
  const prompt = `You are the lead AI career architect for SkillGap AI.
Analyze this user profile against the target career requirements:
Target Career: ${input.targetCareer.title}
User Current Role: ${input.userProfile.currentRole}
Experience: ${input.experienceYears} years
Education: ${input.userProfile.education}
User Skills: ${JSON.stringify(input.currentSkills)}
Career Requirements: ${JSON.stringify(input.careerRequirements)}

Return ONLY valid JSON matching this structure:
{
  "overallMatchScore": number between 20 and 95,
  "skillGapPercentage": number (100 - matchScore),
  "executiveSummary": "string",
  "recommendedNextSkill": "string",
  "skillsBreakdown": [
    {
      "skill": "string",
      "category": "string",
      "currentLevel": "None"|"Beginner"|"Intermediate"|"Advanced"|"Expert",
      "requiredLevel": "Beginner"|"Intermediate"|"Advanced"|"Expert",
      "gap": "None"|"Small"|"Medium"|"Large",
      "gapSeverity": "Strong"|"Moderate Gap"|"Major Gap"|"Critical Gap",
      "priority": "Low"|"Medium"|"High"|"Critical",
      "estimatedHours": number,
      "importanceScore": number,
      "reason": "string"
    }
  ]
}`;

  const res = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: 'application/json' }
    })
  });

  if (!res.ok) throw new Error(`Gemini error: ${res.statusText}`);
  const data = await res.json();
  const rawText = data.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!rawText) throw new Error('No candidate content from Gemini');

  const parsed = JSON.parse(rawText);
  const fallback = generateDeterministicAnalysis(input);

  return {
    report: {
      ...fallback.report,
      overallMatchScore: parsed.overallMatchScore ?? fallback.report.overallMatchScore,
      skillGapPercentage: parsed.skillGapPercentage ?? fallback.report.skillGapPercentage,
      executiveSummary: parsed.executiveSummary || fallback.report.executiveSummary,
      recommendedNextSkill: parsed.recommendedNextSkill || fallback.report.recommendedNextSkill,
      skillsBreakdown: parsed.skillsBreakdown || fallback.report.skillsBreakdown
    },
    roadmap: fallback.roadmap
  };
}

async function callOpenAIAPI(input: AIAnalysisInput, apiKey: string) {
  const res = await fetch('https://api.openai.com/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model: 'gpt-4o-mini',
      response_format: { type: 'json_object' },
      messages: [
        {
          role: 'system',
          content: 'You are an expert AI Career Strategist. Return JSON analyzing skill gaps.'
        },
        {
          role: 'user',
          content: `Analyze user profile: Role: ${input.userProfile.currentRole}, Exp: ${input.experienceYears}y, Career: ${input.targetCareer.title}, Skills: ${JSON.stringify(input.currentSkills)}, Req: ${JSON.stringify(input.careerRequirements)}`
        }
      ]
    })
  });

  if (!res.ok) throw new Error(`OpenAI error: ${res.statusText}`);
  const data = await res.json();
  const raw = data.choices?.[0]?.message?.content;
  if (!raw) throw new Error('No OpenAI output');
  const parsed = JSON.parse(raw);
  const fallback = generateDeterministicAnalysis(input);

  return {
    report: {
      ...fallback.report,
      overallMatchScore: parsed.overallMatchScore ?? fallback.report.overallMatchScore,
      skillGapPercentage: parsed.skillGapPercentage ?? fallback.report.skillGapPercentage,
      executiveSummary: parsed.executiveSummary || fallback.report.executiveSummary,
      skillsBreakdown: parsed.skillsBreakdown || fallback.report.skillsBreakdown
    },
    roadmap: fallback.roadmap
  };
}

export type ProficiencyLevel = 'None' | 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type GapSeverity = 'Strong' | 'Moderate Gap' | 'Major Gap' | 'Critical Gap';

export type PriorityLevel = 'Low' | 'Medium' | 'High' | 'Critical';

export type ProjectStatus = 'Not Started' | 'In Progress' | 'Completed';

export interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  role: 'user' | 'admin';
  plan: 'free' | 'pro';
}

export interface UserProfile {
  fullName: string;
  currentRole: string;
  yearsExperience: number;
  education: string;
  targetJob: string;
  weeklyHours: number;
  learningStreak: number;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Technical Skills' | 'Tools & Technologies' | 'Domain Knowledge' | 'Soft Skills' | 'Certifications';
  proficiency: ProficiencyLevel;
  years?: number;
}

export interface CareerSkillRequirement {
  skillName: string;
  category: 'Technical Skills' | 'Tools & Technologies' | 'Domain Knowledge' | 'Soft Skills' | 'Certifications';
  requiredLevel: ProficiencyLevel;
  priority: PriorityLevel;
  importanceWeight: number; // 1 to 5
  description?: string;
}

export interface Career {
  id: string;
  slug: string;
  title: string;
  category: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  avgLearningTimeMonths: number;
  avgSalary: string;
  jobGrowthRate: string;
  skills: CareerSkillRequirement[];
  roadmapOverview: string[];
}

export interface SkillGapAnalysisItem {
  skill: string;
  category: 'Technical Skills' | 'Tools & Technologies' | 'Domain Knowledge' | 'Soft Skills' | 'Certifications';
  currentLevel: ProficiencyLevel;
  requiredLevel: ProficiencyLevel;
  gap: 'None' | 'Small' | 'Medium' | 'Large';
  gapSeverity: GapSeverity;
  priority: PriorityLevel;
  estimatedHours: number;
  importanceScore: number;
  reason?: string;
}

export interface CategoryScore {
  category: string;
  userScore: number;
  requiredScore: number;
  matchPercentage: number;
}

export interface SkillGapReport {
  targetRole: string;
  overallMatchScore: number;
  skillGapPercentage: number;
  analysisDate: string;
  categoryScores: CategoryScore[];
  skillsBreakdown: SkillGapAnalysisItem[];
  executiveSummary: string;
  topStrengths: string[];
  criticalGaps: string[];
  recommendedNextSkill: string;
}

export interface RoadmapMilestone {
  id: string;
  phaseId: number;
  title: string;
  skill: string;
  description: string;
  durationWeeks: number;
  completed: boolean;
  resources: {
    title: string;
    url: string;
    type: 'course' | 'doc' | 'video' | 'practice';
  }[];
}

export interface RoadmapPhase {
  phaseNumber: number;
  title: string;
  durationWeeks: number;
  description: string;
  milestones: RoadmapMilestone[];
}

export interface LearningRoadmap {
  id: string;
  targetRole: string;
  totalWeeks: number;
  progressPercentage: number;
  phases: RoadmapPhase[];
}

export interface SkillDetailInfo {
  name: string;
  category: string;
  whyItMatters: string;
  currentLevel: ProficiencyLevel;
  targetLevel: ProficiencyLevel;
  prerequisites: string[];
  estimatedLearningTime: string;
  recommendedResources: {
    title: string;
    type: string;
    url: string;
    provider: string;
    level: string;
  }[];
  practiceExercises: {
    title: string;
    description: string;
    timeEstimate: string;
  }[];
  projectIdeas: {
    title: string;
    difficulty: string;
    description: string;
  }[];
  interviewQuestions: {
    question: string;
    hint: string;
    sampleAnswer: string;
  }[];
}

export interface ProjectRecommendation {
  id: string;
  title: string;
  careerSlug: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  skillsPracticed: string[];
  estimatedDuration: string;
  description: string;
  expectedOutcome: string;
  technologies: string[];
  portfolioValue: 'High' | 'Very High' | 'Exceptional';
  status: ProjectStatus;
  githubUrl?: string;
  liveUrl?: string;
}

export interface ResumeAnalysisResult {
  fileName: string;
  targetJob: string;
  resumeMatchScore: number;
  extractedSkills: string[];
  extractedExperience: string[];
  extractedEducation: string[];
  extractedCertifications: string[];
  extractedTools: string[];
  matchingSkills: string[];
  missingSkills: string[];
  suggestedImprovements: string[];
  missingKeywords: string[];
  recommendedProjects: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  content: string;
  timestamp: string;
  suggestedActions?: string[];
  quiz?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

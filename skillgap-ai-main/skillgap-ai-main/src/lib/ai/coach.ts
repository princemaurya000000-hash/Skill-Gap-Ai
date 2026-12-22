import { ChatMessage, SkillGapReport, LearningRoadmap, UserProfile } from '@/types';

interface CoachContext {
  userProfile?: UserProfile;
  report?: SkillGapReport | null;
  roadmap?: LearningRoadmap | null;
}

export function generateCoachResponse(
  userQuery: string,
  context: CoachContext
): ChatMessage {
  const query = userQuery.toLowerCase().trim();
  const targetRole = context.report?.targetRole || context.userProfile?.targetJob || 'Data Analyst';
  const matchScore = context.report?.overallMatchScore || 68;
  const nextSkill = context.report?.recommendedNextSkill || 'SQL';
  const criticalGaps = context.report?.criticalGaps || ['Advanced SQL', 'Power BI'];

  let replyText = '';
  let suggestedActions: string[] = [];
  let quiz: ChatMessage['quiz'] | undefined = undefined;

  // 1. "What should I learn next?"
  if (query.includes('what should i learn next') || query.includes('learn next') || query.includes('next skill')) {
    replyText = `Based on your current **${matchScore}% skill match** for **${targetRole}**, your highest-ROI priority right now is **${nextSkill}**.\n\nClosing this gap eliminates your most significant barrier to passing technical screens. It is currently scheduled in Phase 1/2 of your roadmap with an estimated commitment of ~10 hours per week.\n\nWould you like me to generate a 7-day study plan, recommend top practice labs, or quiz you on core concepts?`;
    suggestedActions = [
      `Give me a 7-day plan for ${nextSkill}`,
      `Test my knowledge of ${nextSkill}`,
      `Show recommended projects for ${targetRole}`
    ];
  }
  // 2. "How long will it take me to become job-ready?"
  else if (query.includes('how long') || query.includes('job-ready') || query.includes('timeline') || query.includes('weeks')) {
    const totalWeeks = context.roadmap?.totalWeeks || 11;
    const weeklyHours = context.userProfile?.weeklyHours || 12;
    replyText = `At your target pace of **${weeklyHours} hours/week**, your personalized roadmap spans **${totalWeeks} weeks** (approximately ${Math.round(totalWeeks / 4.3)} months) to reach the 85%+ readiness benchmark for **${targetRole}**.\n\n**Milestone breakdown:**\n• **Weeks 1–2:** Core Foundations (${criticalGaps[0] || 'SQL'})\n• **Weeks 3–6:** Advanced Core Skills & Data Modeling\n• **Weeks 7–9:** 2 Portfolio Projects with verifiable GitHub repositories\n• **Weeks 10–11:** Technical Mock Interviews & ATS Resume Tuning.\n\nConsistency matters more than intensity: maintaining your daily streak will keep you on track for job applications by month end!`;
    suggestedActions = [
      'What should I learn next?',
      'Create interview questions for my target job',
      'Check my roadmap'
    ];
  }
  // 3. "Why is SQL important for my target role?" or "Why is [skill] important..."
  else if (query.includes('why is') || query.includes('why should i learn') || query.includes('importance of')) {
    let skillMentioned = 'SQL';
    if (query.includes('python')) skillMentioned = 'Python';
    else if (query.includes('excel')) skillMentioned = 'Excel';
    else if (query.includes('power bi')) skillMentioned = 'Power BI';
    else if (query.includes('react')) skillMentioned = 'React';
    else if (query.includes('figma')) skillMentioned = 'Figma';
    else if (query.includes('aws')) skillMentioned = 'AWS';

    replyText = `**${skillMentioned}** is crucial for **${targetRole}** because it is tested in over **87% of technical interviews** for this position.\n\nIn daily operations, hiring managers look for candidates who can autonomously query production data, build self-healing pipelines, and extract insights without depending on engineering handoffs. Mastering it converts your profile from a "theoretical candidate" into an immediate high-contributor on day one.`;
    suggestedActions = [
      `Give me a project to practice ${skillMentioned}`,
      `Test my knowledge of ${skillMentioned}`,
      'What should I learn next?'
    ];
  }
  // 4. "Give me a project to practice [Python/SQL/etc.]"
  else if (query.includes('give me a project') || query.includes('project to practice') || query.includes('project idea')) {
    let skill = 'Python';
    if (query.includes('sql')) skill = 'SQL';
    else if (query.includes('excel')) skill = 'Excel';
    else if (query.includes('power bi')) skill = 'Power BI';

    replyText = `Here is a standout portfolio project tailored for **${skill}** in your **${targetRole}** roadmap:\n\n### 🚀 Project: "Automated Customer Cohort & Churn Analyzer"\n• **Objective:** Ingest 50,000 transaction rows and identify high-risk churn signals.\n• **Tech Stack:** ${skill}, SQLite/PostgreSQL, Matplotlib/Seaborn\n• **Key Deliverable:** A Jupyter Notebook + clean script calculating 30/60/90-day retention matrices with an executive summary markdown.\n• **Portfolio Value:** High — hiring managers love seeing unit economics and retention cohort analysis!`;
    suggestedActions = [
      'Show full projects list',
      `Test my knowledge of ${skill}`,
      'How long will it take me to become job-ready?'
    ];
  }
  // 5. "Test my knowledge of Excel" or "Test my knowledge..."
  else if (query.includes('test my knowledge') || query.includes('quiz') || query.includes('trivia') || query.includes('test me')) {
    if (query.includes('excel')) {
      replyText = `Let's test your Excel mastery! Here is a challenge commonly asked in data and business analyst technical screenings:`;
      quiz = {
        question: 'Which Excel formula combination is most resilient to column insertion/deletion and defaults to exact match search?',
        options: [
          'VLOOKUP(lookup_value, table_array, 2, FALSE)',
          'XLOOKUP(lookup_value, lookup_array, return_array)',
          'HLOOKUP(lookup_value, table_array, 2, TRUE)',
          'INDEX(array, MATCH(lookup_value, lookup_array, -1))'
        ],
        correctIndex: 1,
        explanation: 'XLOOKUP separates the lookup and return ranges, so inserting or deleting columns between them does not break the formula, and it defaults to an exact match without needing a 4th argument.'
      };
    } else if (query.includes('sql')) {
      replyText = `Let's test your SQL fundamentals! Here is a classic question from mid-level technical assessments:`;
      quiz = {
        question: 'Which SQL clause is used to filter records AFTER an aggregation with GROUP BY has been computed?',
        options: [
          'WHERE',
          'ORDER BY',
          'HAVING',
          'QUALIFY'
        ],
        correctIndex: 2,
        explanation: 'HAVING filters aggregated groups, whereas WHERE filters individual rows before any grouping or aggregation takes place.'
      };
    } else {
      replyText = `Here is a quick quiz to test your readiness for **${targetRole}**:`;
      quiz = {
        question: 'In statistical analysis and A/B testing, what does a p-value of less than 0.05 typically signify?',
        options: [
          'The experiment has an 80% statistical power',
          'Statistically significant evidence to reject the null hypothesis',
          'The sample size was too small to draw conclusions',
          'There is a 95% chance the alternative hypothesis is false'
        ],
        correctIndex: 1,
        explanation: 'A p-value < 0.05 indicates that the observed effect is unlikely to be due to random chance under the null hypothesis, meeting the standard threshold for statistical significance.'
      };
    }
    suggestedActions = [
      'Give me another question',
      'What should I learn next?',
      'Explain this concept in detail'
    ];
  }
  // 6. "Create interview questions for my target job"
  else if (query.includes('interview questions') || query.includes('mock interview') || query.includes('interview prep')) {
    replyText = `Here are 3 top interview questions frequently asked for **${targetRole}** positions, along with what interviewers look for:\n\n**1. Technical:** "How would you handle a production dataset with 20% missing values in critical numeric columns?"\n*Goal:* Looking for understanding of imputation (median vs mean), domain-specific flags, or model-based imputation.\n\n**2. System & Architecture:** "Walk me through the pipeline you would build to calculate daily active users (DAU) and stickiness (DAU/MAU)."\n*Goal:* Looking for event deduplication, window functions, and time-zone normalization.\n\n**3. Behavioral (STAR):** "Tell me about a time your data analysis contradicted a senior stakeholder’s hypothesis."\n*Goal:* Empathy, data diplomacy, clear visualizations, and objective business impact.`;
    suggestedActions = [
      'Help me practice answering question 1',
      'What should I learn next?',
      'Give me a project to practice'
    ];
  }
  // General / Fallback personalized response
  else {
    replyText = `I'm here as your dedicated **SkillGap AI Coach** for **${targetRole}**! Your current match is **${matchScore}%** with **${context.roadmap?.totalWeeks || 11} weeks** to target readiness.\n\nI can help you build custom study schedules, explain complex topics, test your knowledge with interactive mini-quizzes, or review your resume bullet points. What would you like to focus on today?`;
    suggestedActions = [
      'What should I learn next?',
      'How long will it take me to become job-ready?',
      'Test my knowledge of SQL',
      'Create interview questions for my target job'
    ];
  }

  return {
    id: `msg-${Date.now()}`,
    sender: 'assistant',
    content: replyText,
    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    suggestedActions,
    quiz
  };
}

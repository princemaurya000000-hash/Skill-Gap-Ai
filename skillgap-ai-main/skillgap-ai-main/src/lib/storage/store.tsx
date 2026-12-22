'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import {
  User,
  UserProfile,
  Career,
  SkillGapReport,
  LearningRoadmap,
  ProjectRecommendation,
  ResumeAnalysisResult,
  ChatMessage,
  ProjectStatus
} from '@/types';
import { INITIAL_CAREERS } from '@/lib/data/careers';
import { INITIAL_PROJECTS } from '@/lib/data/projects';
import { generateDeterministicAnalysis } from '@/lib/ai/service';

interface AppContextType {
  user: User | null;
  profile: UserProfile;
  careers: Career[];
  currentReport: SkillGapReport | null;
  currentRoadmap: LearningRoadmap | null;
  projects: ProjectRecommendation[];
  resumes: ResumeAnalysisResult[];
  chatMessages: ChatMessage[];
  login: (email: string, name?: string) => void;
  logout: () => void;
  updateProfile: (profile: Partial<UserProfile>) => void;
  setReportAndRoadmap: (report: SkillGapReport, roadmap: LearningRoadmap) => void;
  toggleMilestone: (phaseNumber: number, milestoneId: string) => void;
  updateProjectStatus: (projectId: string, status: ProjectStatus) => void;
  addResumeAnalysis: (analysis: ResumeAnalysisResult) => void;
  addChatMessage: (message: ChatMessage) => void;
  addCareer: (career: Career) => void;
  updateCareer: (career: Career) => void;
  resetToDemo: () => void;
}

const DEFAULT_USER: User = {
  id: 'usr-1',
  name: 'Ankit yadav',
  email: 'ankityadav@gmail.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  role: 'user',
  plan: 'pro'
};

const DEFAULT_PROFILE: UserProfile = {
  fullName: 'Ankit yadav',
  currentRole: 'Junior Business Analyst',
  yearsExperience: 2,
  education: 'Bachelor of Science, Information Systems',
  targetJob: 'Data Analyst',
  weeklyHours: 12,
  learningStreak: 5
};

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(DEFAULT_USER);
  const [profile, setProfile] = useState<UserProfile>(DEFAULT_PROFILE);
  const [careers, setCareers] = useState<Career[]>(INITIAL_CAREERS);
  const [projects, setProjects] = useState<ProjectRecommendation[]>(INITIAL_PROJECTS);
  const [currentReport, setCurrentReport] = useState<SkillGapReport | null>(null);
  const [currentRoadmap, setCurrentRoadmap] = useState<LearningRoadmap | null>(null);
  const [resumes, setResumes] = useState<ResumeAnalysisResult[]>([]);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([]);
  const [isInitialized, setIsInitialized] = useState(false);

  // Initialize from LocalStorage or seed with a realistic baseline assessment
  useEffect(() => {
    try {
      const savedUser = localStorage.getItem('skillgap_user');
      const savedProfile = localStorage.getItem('skillgap_profile');
      const savedReport = localStorage.getItem('skillgap_report');
      const savedRoadmap = localStorage.getItem('skillgap_roadmap');
      const savedProjects = localStorage.getItem('skillgap_projects');
      const savedCareers = localStorage.getItem('skillgap_careers');
      const savedResumes = localStorage.getItem('skillgap_resumes');
      const savedChat = localStorage.getItem('skillgap_chat');

      if (savedUser) setUser(JSON.parse(savedUser));
      if (savedProfile) setProfile(JSON.parse(savedProfile));
      if (savedCareers) setCareers(JSON.parse(savedCareers));
      if (savedProjects) setProjects(JSON.parse(savedProjects));
      if (savedResumes) setResumes(JSON.parse(savedResumes));
      if (savedChat) setChatMessages(JSON.parse(savedChat));

      if (savedReport && savedRoadmap) {
        setCurrentReport(JSON.parse(savedReport));
        setCurrentRoadmap(JSON.parse(savedRoadmap));
      } else {
        // Seed default realistic assessment for "Data Analyst" target
        const targetCareer = INITIAL_CAREERS[0];
        const seedAnalysis = generateDeterministicAnalysis({
          userProfile: DEFAULT_PROFILE,
          currentSkills: [
            { id: '1', name: 'Excel', category: 'Tools & Technologies', proficiency: 'Advanced' },
            { id: '2', name: 'SQL', category: 'Technical Skills', proficiency: 'Beginner' },
            { id: '3', name: 'Python', category: 'Technical Skills', proficiency: 'Intermediate' },
            { id: '4', name: 'Power BI', category: 'Tools & Technologies', proficiency: 'Beginner' },
            { id: '5', name: 'Data Storytelling', category: 'Soft Skills', proficiency: 'Intermediate' }
          ],
          experienceYears: 2,
          targetCareer,
          careerRequirements: targetCareer.skills
        });
        setCurrentReport(seedAnalysis.report);
        setCurrentRoadmap(seedAnalysis.roadmap);
      }
    } catch (e) {
      console.warn('Error reading from localStorage:', e);
    } finally {
      setIsInitialized(true);
    }
  }, []);

  // Save to localStorage when state changes
  useEffect(() => {
    if (!isInitialized) return;
    try {
      if (user) localStorage.setItem('skillgap_user', JSON.stringify(user));
      localStorage.setItem('skillgap_profile', JSON.stringify(profile));
      localStorage.setItem('skillgap_careers', JSON.stringify(careers));
      localStorage.setItem('skillgap_projects', JSON.stringify(projects));
      if (currentReport) localStorage.setItem('skillgap_report', JSON.stringify(currentReport));
      if (currentRoadmap) localStorage.setItem('skillgap_roadmap', JSON.stringify(currentRoadmap));
      localStorage.setItem('skillgap_resumes', JSON.stringify(resumes));
      localStorage.setItem('skillgap_chat', JSON.stringify(chatMessages));
    } catch (e) {
      console.warn('Error saving to localStorage:', e);
    }
  }, [user, profile, careers, projects, currentReport, currentRoadmap, resumes, chatMessages, isInitialized]);

  const login = (email: string, name?: string) => {
    const newUser: User = {
      id: `usr-${Date.now()}`,
      name: name || email.split('@')[0],
      email,
      role: email.includes('admin') ? 'admin' : 'user',
      plan: 'pro'
    };
    setUser(newUser);
  };

  const logout = () => {
    setUser(null);
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    setProfile(prev => ({ ...prev, ...updated }));
  };

  const setReportAndRoadmap = (report: SkillGapReport, roadmap: LearningRoadmap) => {
    setCurrentReport(report);
    setCurrentRoadmap(roadmap);
  };

  const toggleMilestone = (phaseNumber: number, milestoneId: string) => {
    if (!currentRoadmap) return;
    const updatedPhases = currentRoadmap.phases.map(phase => {
      if (phase.phaseNumber !== phaseNumber) return phase;
      return {
        ...phase,
        milestones: phase.milestones.map(m => {
          if (m.id !== milestoneId) return m;
          return { ...m, completed: !m.completed };
        })
      };
    });

    // Calculate total progress
    let total = 0;
    let completed = 0;
    updatedPhases.forEach(p => {
      p.milestones.forEach(m => {
        total++;
        if (m.completed) completed++;
      });
    });
    const progressPercentage = total > 0 ? Math.round((completed / total) * 100) : 0;

    setCurrentRoadmap({
      ...currentRoadmap,
      phases: updatedPhases,
      progressPercentage
    });
  };

  const updateProjectStatus = (projectId: string, status: ProjectStatus) => {
    setProjects(prev =>
      prev.map(p => (p.id === projectId ? { ...p, status } : p))
    );
  };

  const addResumeAnalysis = (analysis: ResumeAnalysisResult) => {
    setResumes(prev => [analysis, ...prev]);
  };

  const addChatMessage = (message: ChatMessage) => {
    setChatMessages(prev => [...prev, message]);
  };

  const addCareer = (career: Career) => {
    setCareers(prev => [...prev, career]);
  };

  const updateCareer = (career: Career) => {
    setCareers(prev => prev.map(c => (c.id === career.id ? career : c)));
  };

  const resetToDemo = () => {
    localStorage.clear();
    setUser(DEFAULT_USER);
    setProfile(DEFAULT_PROFILE);
    setCareers(INITIAL_CAREERS);
    setProjects(INITIAL_PROJECTS);
    setResumes([]);
    setChatMessages([]);
    const targetCareer = INITIAL_CAREERS[0];
    const seedAnalysis = generateDeterministicAnalysis({
      userProfile: DEFAULT_PROFILE,
      currentSkills: [
        { id: '1', name: 'Excel', category: 'Tools & Technologies', proficiency: 'Advanced' },
        { id: '2', name: 'SQL', category: 'Technical Skills', proficiency: 'Beginner' },
        { id: '3', name: 'Python', category: 'Technical Skills', proficiency: 'Intermediate' },
        { id: '4', name: 'Power BI', category: 'Tools & Technologies', proficiency: 'Beginner' },
        { id: '5', name: 'Data Storytelling', category: 'Soft Skills', proficiency: 'Intermediate' }
      ],
      experienceYears: 2,
      targetCareer,
      careerRequirements: targetCareer.skills
    });
    setCurrentReport(seedAnalysis.report);
    setCurrentRoadmap(seedAnalysis.roadmap);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        profile,
        careers,
        currentReport,
        currentRoadmap,
        projects,
        resumes,
        chatMessages,
        login,
        logout,
        updateProfile,
        setReportAndRoadmap,
        toggleMilestone,
        updateProjectStatus,
        addResumeAnalysis,
        addChatMessage,
        addCareer,
        updateCareer,
        resetToDemo
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}

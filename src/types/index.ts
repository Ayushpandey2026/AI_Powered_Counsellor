export interface UserProfile {
  id?: string;
  user_id: string;
  full_name?: string;
  email?: string;
  current_education?: string;
  degree_major?: string;
  graduation_year?: number;
  gpa?: number;
  tenth_marks?: number;
  twelfth_marks?: number;
  intended_degree?: string;
  field_of_study?: string;
  target_intake_year?: number;
  preferred_countries?: string[];
  budget_min?: number;
  budget_max?: number;
  funding_plan?: string;
  ielts_status?: string;
  ielts_score?: number;
  toefl_status?: string;
  toefl_score?: number;
  gre_status?: string;
  gre_score?: number;
  gmat_status?: string;
  gmat_score?: number;
  sop_status?: string;
  onboarding_completed?: boolean;
  current_stage?: number;
  created_at?: string;
  updated_at?: string;
}

export interface ShortlistedUniversity {
  id?: string;
  user_id: string;
  university_name: string;
  country: string;
  program?: string;
  tuition_per_year?: number;
  category: 'dream' | 'target' | 'safe';
  acceptance_likelihood: 'low' | 'medium' | 'high';
  risk_level: 'low' | 'medium' | 'high';
  is_locked: boolean;
  locked_at?: string;
  fit_reasons?: string[];
  risk_reasons?: string[];
  image_url?: string;
  created_at?: string;
}

export interface Task {
  id?: string;
  user_id: string;
  university_id?: string;
  title: string;
  description?: string;
  category?: string;
  deadline?: string;
  priority: 'low' | 'medium' | 'high';
  is_completed: boolean;
  completed_at?: string;
  ai_tips?: string;
  created_at?: string;
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  actions?: any[];
  timestamp: Date;
}

export type Stage = 1 | 2 | 3 | 4;

export const STAGES = {
  1: { name: 'Building Profile', description: 'Complete your profile to get started' },
  2: { name: 'Discovering Universities', description: 'Explore and shortlist universities' },
  3: { name: 'Finalizing Universities', description: 'Lock your target universities' },
  4: { name: 'Preparing Applications', description: 'Complete tasks and prepare documents' }
};

export const COUNTRIES = [
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Germany',
  'Netherlands',
  'Ireland',
  'France',
  'Singapore',
  'New Zealand'
];

export const DEGREES = [
  "Bachelor's",
  "Master's",
  'MBA',
  'PhD'
];

export const FIELDS_OF_STUDY = [
  'Computer Science',
  'Data Science',
  'Business Administration',
  'Engineering',
  'Finance',
  'Marketing',
  'Healthcare',
  'Law',
  'Arts & Design',
  'Education',
  'Psychology',
  'Economics',
  'Biology',
  'Chemistry',
  'Physics',
  'Mathematics'
];

export const EDUCATION_LEVELS = [
  'High School',
  "Bachelor's Degree",
  "Master's Degree",
  'Working Professional'
];

export const EXAM_STATUSES = [
  'Not Started',
  'Preparing',
  'Scheduled',
  'Completed'
];

export const SOP_STATUSES = [
  'Not Started',
  'Draft in Progress',
  'Ready for Review',
  'Finalized'
];

export const FUNDING_PLANS = [
  'Self-funded',
  'Scholarship-dependent',
  'Loan-dependent',
  'Mixed (Self + Loan)',
  'Employer-sponsored'
];

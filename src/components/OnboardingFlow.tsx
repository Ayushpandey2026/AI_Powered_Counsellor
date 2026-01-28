import React, { useState } from 'react';
import { 
  ArrowRight, ArrowLeft, GraduationCap, Target, DollarSign, 
  FileText, Check, Loader2, BookOpen, Globe, Calculator
} from 'lucide-react';
import { 
  UserProfile, COUNTRIES, DEGREES, FIELDS_OF_STUDY, 
  EDUCATION_LEVELS, EXAM_STATUSES, SOP_STATUSES, FUNDING_PLANS 
} from '@/types';

interface OnboardingFlowProps {
  userId: string;
  fullName: string;
  email: string;
  onComplete: (profile: UserProfile) => void;
}

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ userId, fullName, email, onComplete }) => {
  const [currentStep, setCurrentStep] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [profile, setProfile] = useState<Partial<UserProfile>>({
    user_id: userId,
    full_name: fullName,
    email: email,
    current_education: '',
    degree_major: '',
    graduation_year: new Date().getFullYear(),
    gpa: undefined,
    tenth_marks: undefined,
    twelfth_marks: undefined,
    intended_degree: '',
    field_of_study: '',
    target_intake_year: new Date().getFullYear() + 1,
    preferred_countries: [],
    budget_min: 20000,
    budget_max: 50000,
    funding_plan: '',
    ielts_status: 'Not Started',
    ielts_score: undefined,
    toefl_status: 'Not Started',
    toefl_score: undefined,
    gre_status: 'Not Started',
    gre_score: undefined,
    gmat_status: 'Not Started',
    gmat_score: undefined,
    sop_status: 'Not Started'
  });

  const steps = [
    { title: 'Academic Background', icon: <GraduationCap className="w-5 h-5" />, description: 'Tell us about your education' },
    { title: 'Study Goals', icon: <Target className="w-5 h-5" />, description: 'What do you want to achieve?' },
    { title: 'Budget', icon: <DollarSign className="w-5 h-5" />, description: 'Your financial planning' },
    { title: 'Exam Readiness', icon: <FileText className="w-5 h-5" />, description: 'Test scores and preparation' }
  ];

  const updateProfile = (field: string, value: any) => {
    setProfile(prev => ({ ...prev, [field]: value }));
  };

  const toggleCountry = (country: string) => {
    const current = profile.preferred_countries || [];
    if (current.includes(country)) {
      updateProfile('preferred_countries', current.filter(c => c !== country));
    } else if (current.length < 5) {
      updateProfile('preferred_countries', [...current, country]);
    }
  };

  const canProceed = () => {
    switch (currentStep) {
      case 0:
        return profile.current_education && profile.intended_degree;
      case 1:
        return profile.field_of_study && (profile.preferred_countries?.length || 0) > 0;
      case 2:
        return profile.budget_max && profile.funding_plan;
      case 3:
        return true;
      default:
        return false;
    }
  };

  const handleComplete = async () => {
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1000));
    onComplete({
      ...profile,
      onboarding_completed: true,
      current_stage: 2
    } as UserProfile);
  };

  const renderStep = () => {
    switch (currentStep) {
      case 0:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Current Education Level *</label>
              <div className="grid grid-cols-2 gap-3">
                {EDUCATION_LEVELS.map(level => (
                  <button
                    key={level}
                    type="button"
                    onClick={() => updateProfile('current_education', level)}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      profile.current_education === level
                        ? 'border-blue-500 bg-blue-500/10 text-white'
                        : 'border-slate-700 bg-slate-800 text-gray-300 hover:border-slate-600'
                    }`}
                  >
                    {level}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Degree/Major (if applicable)</label>
              <input
                type="text"
                value={profile.degree_major || ''}
                onChange={(e) => updateProfile('degree_major', e.target.value)}
                placeholder="e.g., Computer Science, Business"
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">10th Grade Marks (%)</label>
                <input
                  type="number"
                  value={profile.tenth_marks || ''}
                  onChange={(e) => updateProfile('tenth_marks', parseFloat(e.target.value))}
                  placeholder="e.g., 85"
                  min="0"
                  max="100"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">12th Grade Marks (%)</label>
                <input
                  type="number"
                  value={profile.twelfth_marks || ''}
                  onChange={(e) => updateProfile('twelfth_marks', parseFloat(e.target.value))}
                  placeholder="e.g., 88"
                  min="0"
                  max="100"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">GPA (if applicable)</label>
                <input
                  type="number"
                  value={profile.gpa || ''}
                  onChange={(e) => updateProfile('gpa', parseFloat(e.target.value))}
                  placeholder="e.g., 3.5"
                  min="0"
                  max="4"
                  step="0.1"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Graduation Year</label>
                <input
                  type="number"
                  value={profile.graduation_year || ''}
                  onChange={(e) => updateProfile('graduation_year', parseInt(e.target.value))}
                  min="2000"
                  max="2030"
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Intended Degree *</label>
              <div className="grid grid-cols-2 gap-3">
                {DEGREES.map(degree => (
                  <button
                    key={degree}
                    type="button"
                    onClick={() => updateProfile('intended_degree', degree)}
                    className={`p-3 rounded-lg border text-left transition-all ${
                      profile.intended_degree === degree
                        ? 'border-blue-500 bg-blue-500/10 text-white'
                        : 'border-slate-700 bg-slate-800 text-gray-300 hover:border-slate-600'
                    }`}
                  >
                    {degree}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Field of Study *</label>
              <select
                value={profile.field_of_study || ''}
                onChange={(e) => updateProfile('field_of_study', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="">Select your field</option>
                {FIELDS_OF_STUDY.map(field => (
                  <option key={field} value={field}>{field}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Target Intake Year</label>
              <select
                value={profile.target_intake_year || ''}
                onChange={(e) => updateProfile('target_intake_year', parseInt(e.target.value))}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
              >
                {[2026, 2027, 2028, 2029].map(year => (
                  <option key={year} value={year}>{year}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-3">
                Preferred Countries * <span className="text-gray-500">(Select up to 5)</span>
              </label>
              <div className="grid grid-cols-2 gap-3">
                {COUNTRIES.map(country => (
                  <button
                    key={country}
                    type="button"
                    onClick={() => toggleCountry(country)}
                    className={`p-3 rounded-lg border text-left transition-all flex items-center gap-2 ${
                      profile.preferred_countries?.includes(country)
                        ? 'border-blue-500 bg-blue-500/10 text-white'
                        : 'border-slate-700 bg-slate-800 text-gray-300 hover:border-slate-600'
                    }`}
                  >
                    <Globe className="w-4 h-4" />
                    {country}
                    {profile.preferred_countries?.includes(country) && (
                      <Check className="w-4 h-4 ml-auto text-blue-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">
                Annual Budget Range (USD) *
              </label>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Minimum</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="number"
                      value={profile.budget_min || ''}
                      onChange={(e) => updateProfile('budget_min', parseInt(e.target.value))}
                      placeholder="20000"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs text-gray-500 mb-1 block">Maximum</label>
                  <div className="relative">
                    <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      type="number"
                      value={profile.budget_max || ''}
                      onChange={(e) => updateProfile('budget_max', parseInt(e.target.value))}
                      placeholder="50000"
                      className="w-full bg-slate-800 border border-slate-700 rounded-lg pl-9 pr-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
                    />
                  </div>
                </div>
              </div>
              <p className="text-sm text-gray-500 mt-2">
                Include tuition and living expenses per year
              </p>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">Funding Plan *</label>
              <div className="space-y-3">
                {FUNDING_PLANS.map(plan => (
                  <button
                    key={plan}
                    type="button"
                    onClick={() => updateProfile('funding_plan', plan)}
                    className={`w-full p-4 rounded-lg border text-left transition-all flex items-center gap-3 ${
                      profile.funding_plan === plan
                        ? 'border-blue-500 bg-blue-500/10 text-white'
                        : 'border-slate-700 bg-slate-800 text-gray-300 hover:border-slate-600'
                    }`}
                  >
                    <Calculator className="w-5 h-5" />
                    <span>{plan}</span>
                    {profile.funding_plan === plan && (
                      <Check className="w-5 h-5 ml-auto text-blue-400" />
                    )}
                  </button>
                ))}
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* IELTS */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-blue-400" />
                  IELTS
                </h4>
                <select
                  value={profile.ielts_status || 'Not Started'}
                  onChange={(e) => updateProfile('ielts_status', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 mb-2"
                >
                  {EXAM_STATUSES.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                {profile.ielts_status === 'Completed' && (
                  <input
                    type="number"
                    value={profile.ielts_score || ''}
                    onChange={(e) => updateProfile('ielts_score', parseFloat(e.target.value))}
                    placeholder="Score (e.g., 7.5)"
                    step="0.5"
                    min="0"
                    max="9"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                )}
              </div>

              {/* TOEFL */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-green-400" />
                  TOEFL
                </h4>
                <select
                  value={profile.toefl_status || 'Not Started'}
                  onChange={(e) => updateProfile('toefl_status', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 mb-2"
                >
                  {EXAM_STATUSES.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                {profile.toefl_status === 'Completed' && (
                  <input
                    type="number"
                    value={profile.toefl_score || ''}
                    onChange={(e) => updateProfile('toefl_score', parseInt(e.target.value))}
                    placeholder="Score (e.g., 100)"
                    min="0"
                    max="120"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                )}
              </div>

              {/* GRE */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-purple-400" />
                  GRE
                </h4>
                <select
                  value={profile.gre_status || 'Not Started'}
                  onChange={(e) => updateProfile('gre_status', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 mb-2"
                >
                  {EXAM_STATUSES.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                {profile.gre_status === 'Completed' && (
                  <input
                    type="number"
                    value={profile.gre_score || ''}
                    onChange={(e) => updateProfile('gre_score', parseInt(e.target.value))}
                    placeholder="Score (e.g., 320)"
                    min="260"
                    max="340"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                )}
              </div>

              {/* GMAT */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h4 className="font-medium text-white mb-3 flex items-center gap-2">
                  <BookOpen className="w-4 h-4 text-orange-400" />
                  GMAT
                </h4>
                <select
                  value={profile.gmat_status || 'Not Started'}
                  onChange={(e) => updateProfile('gmat_status', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm focus:outline-none focus:border-blue-500 mb-2"
                >
                  {EXAM_STATUSES.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
                {profile.gmat_status === 'Completed' && (
                  <input
                    type="number"
                    value={profile.gmat_score || ''}
                    onChange={(e) => updateProfile('gmat_score', parseInt(e.target.value))}
                    placeholder="Score (e.g., 700)"
                    min="200"
                    max="800"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-blue-500"
                  />
                )}
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-300 mb-2">SOP (Statement of Purpose) Status</label>
              <select
                value={profile.sop_status || 'Not Started'}
                onChange={(e) => updateProfile('sop_status', e.target.value)}
                className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
              >
                {SOP_STATUSES.map(status => (
                  <option key={status} value={status}>{status}</option>
                ))}
              </select>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
      <div className="w-full max-w-3xl">
        {/* Progress Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            {steps.map((step, index) => (
              <React.Fragment key={index}>
                <div className="flex flex-col items-center">
                  <div
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                      index < currentStep
                        ? 'bg-green-500 text-white'
                        : index === currentStep
                        ? 'bg-blue-500 text-white'
                        : 'bg-slate-800 text-gray-500'
                    }`}
                  >
                    {index < currentStep ? <Check className="w-6 h-6" /> : step.icon}
                  </div>
                  <span className={`text-xs mt-2 hidden sm:block ${
                    index <= currentStep ? 'text-white' : 'text-gray-500'
                  }`}>
                    {step.title}
                  </span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`flex-1 h-1 mx-2 rounded ${
                    index < currentStep ? 'bg-green-500' : 'bg-slate-700'
                  }`} />
                )}
              </React.Fragment>
            ))}
          </div>
        </div>

        {/* Form Card */}
        <div className="bg-slate-900/80 backdrop-blur-xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
          <div className="p-6 border-b border-slate-700">
            <h2 className="text-2xl font-bold text-white">{steps[currentStep].title}</h2>
            <p className="text-gray-400 mt-1">{steps[currentStep].description}</p>
          </div>

          <div className="p-6 max-h-[60vh] overflow-y-auto">
            {renderStep()}
          </div>

          <div className="p-6 border-t border-slate-700 flex items-center justify-between">
            <button
              onClick={() => setCurrentStep(prev => prev - 1)}
              disabled={currentStep === 0}
              className="flex items-center gap-2 px-4 py-2 text-gray-400 hover:text-white disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              <ArrowLeft className="w-5 h-5" />
              Back
            </button>

            {currentStep < steps.length - 1 ? (
              <button
                onClick={() => setCurrentStep(prev => prev + 1)}
                disabled={!canProceed()}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-3 rounded-lg font-medium hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                Continue
                <ArrowRight className="w-5 h-5" />
              </button>
            ) : (
              <button
                onClick={handleComplete}
                disabled={isSubmitting}
                className="flex items-center gap-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-medium hover:from-green-600 hover:to-emerald-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    Complete Profile
                    <Check className="w-5 h-5" />
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;

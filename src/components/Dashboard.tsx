import React from 'react';
import { 
  GraduationCap, Target, Lock, FileText, CheckCircle, 
  AlertCircle, Clock, ArrowRight, MessageSquare, Globe,
  DollarSign, BookOpen, Sparkles, TrendingUp
} from 'lucide-react';
import { UserProfile, ShortlistedUniversity, Task, STAGES } from '@/types';

interface DashboardProps {
  profile: UserProfile;
  shortlistedUniversities: ShortlistedUniversity[];
  tasks: Task[];
  onNavigate: (view: 'counsellor' | 'universities' | 'tasks') => void;
  onEditProfile: () => void;
}

const Dashboard: React.FC<DashboardProps> = ({ 
  profile, 
  shortlistedUniversities, 
  tasks, 
  onNavigate,
  onEditProfile 
}) => {
  const lockedCount = shortlistedUniversities.filter(u => u.is_locked).length;
  const pendingTasks = tasks.filter(t => !t.is_completed).length;
  const completedTasks = tasks.filter(t => t.is_completed).length;

  // Calculate profile strength
  const calculateStrength = () => {
    let score = 0;
    let total = 0;

    // Academics (30 points)
    total += 30;
    if (profile.gpa && profile.gpa >= 3.5) score += 30;
    else if (profile.gpa && profile.gpa >= 3.0) score += 20;
    else if (profile.tenth_marks && profile.twelfth_marks) score += 15;

    // Exams (40 points)
    total += 40;
    if (profile.ielts_status === 'Completed' || profile.toefl_status === 'Completed') score += 20;
    else if (profile.ielts_status === 'Scheduled' || profile.toefl_status === 'Scheduled') score += 10;
    
    if (profile.gre_status === 'Completed' || profile.gmat_status === 'Completed') score += 20;
    else if (profile.gre_status === 'Scheduled' || profile.gmat_status === 'Scheduled') score += 10;

    // SOP (20 points)
    total += 20;
    if (profile.sop_status === 'Finalized') score += 20;
    else if (profile.sop_status === 'Ready for Review') score += 15;
    else if (profile.sop_status === 'Draft in Progress') score += 10;

    // Profile completeness (10 points)
    total += 10;
    if (profile.preferred_countries?.length && profile.field_of_study && profile.budget_max) score += 10;

    return Math.round((score / total) * 100);
  };

  const profileStrength = calculateStrength();

  const getStrengthColor = (strength: number) => {
    if (strength >= 70) return 'text-green-400';
    if (strength >= 40) return 'text-yellow-400';
    return 'text-red-400';
  };

  const getStrengthBg = (strength: number) => {
    if (strength >= 70) return 'bg-green-500';
    if (strength >= 40) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  const stages = [
    { id: 1, name: 'Profile', icon: <GraduationCap className="w-5 h-5" />, completed: true },
    { id: 2, name: 'Discover', icon: <Target className="w-5 h-5" />, completed: shortlistedUniversities.length > 0 },
    { id: 3, name: 'Lock', icon: <Lock className="w-5 h-5" />, completed: lockedCount > 0 },
    { id: 4, name: 'Apply', icon: <FileText className="w-5 h-5" />, completed: completedTasks > 0 && lockedCount > 0 }
  ];

  return (
    <div className="space-y-6">
      {/* Stage Progress */}
      <div className="bg-gradient-to-r from-slate-800/50 to-slate-900/50 rounded-2xl p-6 border border-white/10">
        <h3 className="text-lg font-semibold text-white mb-4">Your Journey Progress</h3>
        <div className="flex items-center justify-between">
          {stages.map((stage, index) => (
            <React.Fragment key={stage.id}>
              <div className="flex flex-col items-center">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                  stage.completed
                    ? 'bg-green-500/20 text-green-400 border border-green-500/30'
                    : profile.current_stage === stage.id
                    ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                    : 'bg-slate-800 text-gray-500 border border-slate-700'
                }`}>
                  {stage.completed ? <CheckCircle className="w-6 h-6" /> : stage.icon}
                </div>
                <span className={`text-xs mt-2 font-medium ${
                  stage.completed ? 'text-green-400' : profile.current_stage === stage.id ? 'text-blue-400' : 'text-gray-500'
                }`}>
                  {stage.name}
                </span>
              </div>
              {index < stages.length - 1 && (
                <div className={`flex-1 h-1 mx-3 rounded ${
                  stage.completed ? 'bg-green-500/50' : 'bg-slate-700'
                }`} />
              )}
            </React.Fragment>
          ))}
        </div>
        <div className="mt-4 p-3 bg-slate-800/50 rounded-lg">
          <p className="text-sm text-gray-300">
            <span className="text-blue-400 font-medium">Current Stage:</span>{' '}
            {STAGES[profile.current_stage as keyof typeof STAGES]?.name || 'Building Profile'} -{' '}
            {STAGES[profile.current_stage as keyof typeof STAGES]?.description || 'Complete your profile'}
          </p>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-gradient-to-br from-blue-500/10 to-blue-600/10 rounded-xl p-4 border border-blue-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
              <Target className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{shortlistedUniversities.length}</p>
              <p className="text-xs text-gray-400">Shortlisted</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-green-500/10 to-green-600/10 rounded-xl p-4 border border-green-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
              <Lock className="w-5 h-5 text-green-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{lockedCount}</p>
              <p className="text-xs text-gray-400">Locked</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-orange-500/10 to-orange-600/10 rounded-xl p-4 border border-orange-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-orange-500/20 flex items-center justify-center">
              <Clock className="w-5 h-5 text-orange-400" />
            </div>
            <div>
              <p className="text-2xl font-bold text-white">{pendingTasks}</p>
              <p className="text-xs text-gray-400">Pending Tasks</p>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-br from-purple-500/10 to-purple-600/10 rounded-xl p-4 border border-purple-500/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-purple-500/20 flex items-center justify-center">
              <TrendingUp className="w-5 h-5 text-purple-400" />
            </div>
            <div>
              <p className={`text-2xl font-bold ${getStrengthColor(profileStrength)}`}>{profileStrength}%</p>
              <p className="text-xs text-gray-400">Profile Strength</p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Profile Summary */}
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-white/10">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-white">Profile Summary</h3>
            <button 
              onClick={onEditProfile}
              className="text-sm text-blue-400 hover:text-blue-300 transition-colors"
            >
              Edit Profile
            </button>
          </div>

          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <GraduationCap className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-400">Education</p>
                <p className="text-white">{profile.current_education || 'Not specified'}</p>
                {profile.degree_major && <p className="text-sm text-gray-400">{profile.degree_major}</p>}
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Target className="w-5 h-5 text-green-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-400">Target</p>
                <p className="text-white">{profile.intended_degree} in {profile.field_of_study}</p>
                <p className="text-sm text-gray-400">Intake: {profile.target_intake_year}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Globe className="w-5 h-5 text-purple-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-400">Countries</p>
                <p className="text-white">{profile.preferred_countries?.join(', ') || 'Not specified'}</p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <DollarSign className="w-5 h-5 text-yellow-400 mt-0.5" />
              <div>
                <p className="text-sm text-gray-400">Budget</p>
                <p className="text-white">
                  ${profile.budget_min?.toLocaleString()} - ${profile.budget_max?.toLocaleString()}/year
                </p>
                <p className="text-sm text-gray-400">{profile.funding_plan}</p>
              </div>
            </div>
          </div>

          {/* Profile Strength Bar */}
          <div className="mt-6 pt-4 border-t border-slate-700">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-400">Profile Strength</span>
              <span className={`text-sm font-medium ${getStrengthColor(profileStrength)}`}>
                {profileStrength}%
              </span>
            </div>
            <div className="h-2 bg-slate-700 rounded-full overflow-hidden">
              <div 
                className={`h-full ${getStrengthBg(profileStrength)} transition-all duration-500`}
                style={{ width: `${profileStrength}%` }}
              />
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="bg-slate-800/50 rounded-2xl p-6 border border-white/10">
          <h3 className="text-lg font-semibold text-white mb-4">Quick Actions</h3>
          
          <div className="space-y-3">
            <button
              onClick={() => onNavigate('counsellor')}
              className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-blue-500/10 to-indigo-500/10 rounded-xl border border-blue-500/20 hover:border-blue-500/40 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-blue-500/20 flex items-center justify-center">
                  <MessageSquare className="w-5 h-5 text-blue-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-white">Talk to AI Counsellor</p>
                  <p className="text-sm text-gray-400">Get personalized guidance</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-blue-400 group-hover:translate-x-1 transition-all" />
            </button>

            <button
              onClick={() => onNavigate('universities')}
              className="w-full flex items-center justify-between p-4 bg-gradient-to-r from-green-500/10 to-emerald-500/10 rounded-xl border border-green-500/20 hover:border-green-500/40 transition-all group"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <Target className="w-5 h-5 text-green-400" />
                </div>
                <div className="text-left">
                  <p className="font-medium text-white">Explore Universities</p>
                  <p className="text-sm text-gray-400">Discover and shortlist</p>
                </div>
              </div>
              <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-green-400 group-hover:translate-x-1 transition-all" />
            </button>

            <button
              onClick={() => onNavigate('tasks')}
              disabled={lockedCount === 0}
              className={`w-full flex items-center justify-between p-4 rounded-xl border transition-all group ${
                lockedCount > 0
                  ? 'bg-gradient-to-r from-purple-500/10 to-pink-500/10 border-purple-500/20 hover:border-purple-500/40'
                  : 'bg-slate-800/50 border-slate-700 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center gap-3">
                <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  lockedCount > 0 ? 'bg-purple-500/20' : 'bg-slate-700'
                }`}>
                  <FileText className={`w-5 h-5 ${lockedCount > 0 ? 'text-purple-400' : 'text-gray-500'}`} />
                </div>
                <div className="text-left">
                  <p className={`font-medium ${lockedCount > 0 ? 'text-white' : 'text-gray-500'}`}>
                    Application Tasks
                  </p>
                  <p className="text-sm text-gray-400">
                    {lockedCount > 0 ? `${pendingTasks} tasks pending` : 'Lock a university first'}
                  </p>
                </div>
              </div>
              {lockedCount > 0 ? (
                <ArrowRight className="w-5 h-5 text-gray-500 group-hover:text-purple-400 group-hover:translate-x-1 transition-all" />
              ) : (
                <Lock className="w-5 h-5 text-gray-500" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* AI Insights */}
      <div className="bg-gradient-to-r from-blue-600/20 to-indigo-600/20 rounded-2xl p-6 border border-blue-500/20">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-blue-500/20 flex items-center justify-center flex-shrink-0">
            <Sparkles className="w-6 h-6 text-blue-400" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white mb-2">AI Counsellor Insight</h3>
            <p className="text-gray-300">
              {profileStrength < 50 ? (
                "Your profile needs attention. Consider completing your exam preparations and working on your SOP to strengthen your applications."
              ) : profileStrength < 70 ? (
                "You're making good progress! Focus on improving your test scores and finalizing your SOP to boost your chances."
              ) : shortlistedUniversities.length === 0 ? (
                "Great profile strength! You're ready to start exploring universities. Let me help you find the perfect matches."
              ) : lockedCount === 0 ? (
                `You've shortlisted ${shortlistedUniversities.length} universities. Time to lock your top choices and start preparing applications!`
              ) : (
                `Excellent progress! You have ${lockedCount} locked universities. Focus on completing your ${pendingTasks} pending tasks.`
              )}
            </p>
            <button
              onClick={() => onNavigate('counsellor')}
              className="mt-3 text-blue-400 hover:text-blue-300 text-sm font-medium flex items-center gap-1 transition-colors"
            >
              Get detailed guidance
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

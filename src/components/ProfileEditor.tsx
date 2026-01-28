import React, { useState } from 'react';
import { 
  X, Save, GraduationCap, Target, DollarSign, BookOpen, 
  Globe, Check, Loader2
} from 'lucide-react';
import { 
  UserProfile, COUNTRIES, DEGREES, FIELDS_OF_STUDY, 
  EDUCATION_LEVELS, EXAM_STATUSES, SOP_STATUSES, FUNDING_PLANS 
} from '@/types';

interface ProfileEditorProps {
  profile: UserProfile;
  onSave: (profile: UserProfile) => void;
  onClose: () => void;
}

const ProfileEditor: React.FC<ProfileEditorProps> = ({ profile, onSave, onClose }) => {
  const [editedProfile, setEditedProfile] = useState<UserProfile>({ ...profile });
  const [isSaving, setIsSaving] = useState(false);
  const [activeTab, setActiveTab] = useState('academic');

  const updateField = (field: string, value: any) => {
    setEditedProfile(prev => ({ ...prev, [field]: value }));
  };

  const toggleCountry = (country: string) => {
    const current = editedProfile.preferred_countries || [];
    if (current.includes(country)) {
      updateField('preferred_countries', current.filter(c => c !== country));
    } else if (current.length < 5) {
      updateField('preferred_countries', [...current, country]);
    }
  };

  const handleSave = async () => {
    setIsSaving(true);
    await new Promise(resolve => setTimeout(resolve, 500));
    onSave(editedProfile);
    setIsSaving(false);
  };

  const tabs = [
    { id: 'academic', label: 'Academic', icon: <GraduationCap className="w-4 h-4" /> },
    { id: 'goals', label: 'Goals', icon: <Target className="w-4 h-4" /> },
    { id: 'budget', label: 'Budget', icon: <DollarSign className="w-4 h-4" /> },
    { id: 'exams', label: 'Exams', icon: <BookOpen className="w-4 h-4" /> }
  ];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-slate-900 rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] border border-white/10 overflow-hidden flex flex-col">
        {/* Header */}
        <div className="p-4 border-b border-slate-700 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Edit Profile</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-slate-700">
          {tabs.map(tab => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 text-sm font-medium transition-colors ${
                activeTab === tab.id
                  ? 'text-blue-400 border-b-2 border-blue-400 bg-blue-500/5'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {tab.icon}
              {tab.label}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          {activeTab === 'academic' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
                <input
                  type="text"
                  value={editedProfile.full_name || ''}
                  onChange={(e) => updateField('full_name', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Current Education Level</label>
                <select
                  value={editedProfile.current_education || ''}
                  onChange={(e) => updateField('current_education', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select level</option>
                  {EDUCATION_LEVELS.map(level => (
                    <option key={level} value={level}>{level}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Degree/Major</label>
                <input
                  type="text"
                  value={editedProfile.degree_major || ''}
                  onChange={(e) => updateField('degree_major', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">10th Marks (%)</label>
                  <input
                    type="number"
                    value={editedProfile.tenth_marks || ''}
                    onChange={(e) => updateField('tenth_marks', parseFloat(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">12th Marks (%)</label>
                  <input
                    type="number"
                    value={editedProfile.twelfth_marks || ''}
                    onChange={(e) => updateField('twelfth_marks', parseFloat(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">GPA</label>
                  <input
                    type="number"
                    value={editedProfile.gpa || ''}
                    onChange={(e) => updateField('gpa', parseFloat(e.target.value))}
                    step="0.1"
                    min="0"
                    max="4"
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Graduation Year</label>
                  <input
                    type="number"
                    value={editedProfile.graduation_year || ''}
                    onChange={(e) => updateField('graduation_year', parseInt(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'goals' && (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Intended Degree</label>
                <div className="grid grid-cols-2 gap-3">
                  {DEGREES.map(degree => (
                    <button
                      key={degree}
                      type="button"
                      onClick={() => updateField('intended_degree', degree)}
                      className={`p-3 rounded-lg border text-left transition-all ${
                        editedProfile.intended_degree === degree
                          ? 'border-blue-500 bg-blue-500/10 text-white'
                          : 'border-slate-700 bg-slate-800 text-gray-300 hover:border-slate-600'
                      }`}
                    >
                      {degree}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Field of Study</label>
                <select
                  value={editedProfile.field_of_study || ''}
                  onChange={(e) => updateField('field_of_study', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                >
                  <option value="">Select field</option>
                  {FIELDS_OF_STUDY.map(field => (
                    <option key={field} value={field}>{field}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Target Intake Year</label>
                <select
                  value={editedProfile.target_intake_year || ''}
                  onChange={(e) => updateField('target_intake_year', parseInt(e.target.value))}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                >
                  {[2026, 2027, 2028, 2029].map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-3">
                  Preferred Countries <span className="text-gray-500">(up to 5)</span>
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {COUNTRIES.map(country => (
                    <button
                      key={country}
                      type="button"
                      onClick={() => toggleCountry(country)}
                      className={`p-2 rounded-lg border text-sm text-left transition-all flex items-center gap-2 ${
                        editedProfile.preferred_countries?.includes(country)
                          ? 'border-blue-500 bg-blue-500/10 text-white'
                          : 'border-slate-700 bg-slate-800 text-gray-300 hover:border-slate-600'
                      }`}
                    >
                      <Globe className="w-4 h-4" />
                      {country}
                      {editedProfile.preferred_countries?.includes(country) && (
                        <Check className="w-4 h-4 ml-auto text-blue-400" />
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'budget' && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Minimum Budget (USD/year)</label>
                  <input
                    type="number"
                    value={editedProfile.budget_min || ''}
                    onChange={(e) => updateField('budget_min', parseInt(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-300 mb-2">Maximum Budget (USD/year)</label>
                  <input
                    type="number"
                    value={editedProfile.budget_max || ''}
                    onChange={(e) => updateField('budget_max', parseInt(e.target.value))}
                    className="w-full bg-slate-800 border border-slate-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-300 mb-2">Funding Plan</label>
                <div className="space-y-2">
                  {FUNDING_PLANS.map(plan => (
                    <button
                      key={plan}
                      type="button"
                      onClick={() => updateField('funding_plan', plan)}
                      className={`w-full p-3 rounded-lg border text-left transition-all ${
                        editedProfile.funding_plan === plan
                          ? 'border-blue-500 bg-blue-500/10 text-white'
                          : 'border-slate-700 bg-slate-800 text-gray-300 hover:border-slate-600'
                      }`}
                    >
                      {plan}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'exams' && (
            <div className="space-y-4">
              {/* IELTS */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h4 className="font-medium text-white mb-3">IELTS</h4>
                <div className="grid grid-cols-2 gap-4">
                  <select
                    value={editedProfile.ielts_status || 'Not Started'}
                    onChange={(e) => updateField('ielts_status', e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    {EXAM_STATUSES.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                  {editedProfile.ielts_status === 'Completed' && (
                    <input
                      type="number"
                      value={editedProfile.ielts_score || ''}
                      onChange={(e) => updateField('ielts_score', parseFloat(e.target.value))}
                      placeholder="Score"
                      step="0.5"
                      className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                    />
                  )}
                </div>
              </div>

              {/* GRE */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h4 className="font-medium text-white mb-3">GRE</h4>
                <div className="grid grid-cols-2 gap-4">
                  <select
                    value={editedProfile.gre_status || 'Not Started'}
                    onChange={(e) => updateField('gre_status', e.target.value)}
                    className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                  >
                    {EXAM_STATUSES.map(status => (
                      <option key={status} value={status}>{status}</option>
                    ))}
                  </select>
                  {editedProfile.gre_status === 'Completed' && (
                    <input
                      type="number"
                      value={editedProfile.gre_score || ''}
                      onChange={(e) => updateField('gre_score', parseInt(e.target.value))}
                      placeholder="Score"
                      className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                    />
                  )}
                </div>
              </div>

              {/* SOP */}
              <div className="bg-slate-800/50 rounded-xl p-4 border border-slate-700">
                <h4 className="font-medium text-white mb-3">Statement of Purpose</h4>
                <select
                  value={editedProfile.sop_status || 'Not Started'}
                  onChange={(e) => updateField('sop_status', e.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-blue-500"
                >
                  {SOP_STATUSES.map(status => (
                    <option key={status} value={status}>{status}</option>
                  ))}
                </select>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-slate-700 flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-gray-400 hover:text-white transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="flex items-center gap-2 bg-gradient-to-r from-blue-500 to-indigo-600 text-white px-6 py-2 rounded-lg hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 transition-all"
          >
            {isSaving ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                Saving...
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                Save Changes
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProfileEditor;

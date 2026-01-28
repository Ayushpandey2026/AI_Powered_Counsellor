import React, { useState, useEffect } from 'react';
import { 
  GraduationCap, LayoutDashboard, MessageSquare, Target, 
  FileText, User, LogOut, Menu, X, ChevronRight
} from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { UserProfile, ShortlistedUniversity, Task } from '@/types';
import Dashboard from './Dashboard';
import AICounsellor from './AICounsellor';
import UniversityDiscovery from './UniversityDiscovery';
import ApplicationGuidance from './ApplicationGuidance';
import ProfileEditor from './ProfileEditor';

interface MainAppProps {
  profile: UserProfile;
  onLogout: () => void;
  onUpdateProfile: (profile: UserProfile) => void;
}

const MainApp: React.FC<MainAppProps> = ({ profile, onLogout, onUpdateProfile }) => {
  const [activeView, setActiveView] = useState<'dashboard' | 'counsellor' | 'universities' | 'tasks'>('dashboard');
  const [shortlistedUniversities, setShortlistedUniversities] = useState<ShortlistedUniversity[]>([]);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [showProfileEditor, setShowProfileEditor] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Load data from Supabase
  useEffect(() => {
    loadShortlistedUniversities();
    loadTasks();
  }, [profile.user_id]);

  const loadShortlistedUniversities = async () => {
    try {
      const { data, error } = await supabase
        .from('shortlisted_universities')
        .select('*')
        .eq('user_id', profile.user_id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setShortlistedUniversities(data || []);
    } catch (error) {
      console.error('Error loading universities:', error);
    }
  };

  const loadTasks = async () => {
    try {
      const { data, error } = await supabase
        .from('tasks')
        .select('*')
        .eq('user_id', profile.user_id)
        .order('created_at', { ascending: false });

      if (error) throw error;
      setTasks(data || []);
    } catch (error) {
      console.error('Error loading tasks:', error);
    }
  };

  const handleShortlist = async (university: Partial<ShortlistedUniversity>) => {
    try {
      const newUni = {
        ...university,
        user_id: profile.user_id,
        is_locked: false
      };

      const { data, error } = await supabase
        .from('shortlisted_universities')
        .insert([newUni])
        .select()
        .single();

      if (error) throw error;
      setShortlistedUniversities(prev => [data, ...prev]);
      
      // Update stage if needed
      if (profile.current_stage === 1) {
        handleUpdateStage(2);
      }
    } catch (error) {
      console.error('Error shortlisting:', error);
    }
  };

  const handleLock = async (universityId: string) => {
    try {
      const { error } = await supabase
        .from('shortlisted_universities')
        .update({ is_locked: true, locked_at: new Date().toISOString() })
        .eq('id', universityId);

      if (error) throw error;
      
      setShortlistedUniversities(prev => 
        prev.map(u => u.id === universityId ? { ...u, is_locked: true } : u)
      );

      // Update stage
      if (profile.current_stage < 3) {
        handleUpdateStage(3);
      }

      // Create default tasks for the locked university
      const uni = shortlistedUniversities.find(u => u.id === universityId);
      if (uni) {
        createDefaultTasks(uni);
      }
    } catch (error) {
      console.error('Error locking:', error);
    }
  };

  const handleUnlock = async (universityId: string) => {
    try {
      const { error } = await supabase
        .from('shortlisted_universities')
        .update({ is_locked: false, locked_at: null })
        .eq('id', universityId);

      if (error) throw error;
      
      setShortlistedUniversities(prev => 
        prev.map(u => u.id === universityId ? { ...u, is_locked: false } : u)
      );
    } catch (error) {
      console.error('Error unlocking:', error);
    }
  };

  const createDefaultTasks = async (university: ShortlistedUniversity) => {
    const defaultTasks = [
      {
        user_id: profile.user_id,
        university_id: university.id,
        title: `Complete SOP for ${university.university_name}`,
        description: 'Write and finalize your Statement of Purpose',
        category: 'sop',
        priority: 'high',
        ai_tips: 'Focus on your unique experiences and why this specific program aligns with your goals.'
      },
      {
        user_id: profile.user_id,
        university_id: university.id,
        title: 'Gather transcripts and academic documents',
        description: 'Request official transcripts from your institution',
        category: 'documents',
        priority: 'high',
        ai_tips: 'Start early as official transcripts can take 2-4 weeks to process.'
      },
      {
        user_id: profile.user_id,
        university_id: university.id,
        title: 'Prepare Letters of Recommendation',
        description: 'Request LORs from professors or employers',
        category: 'documents',
        priority: 'medium',
        ai_tips: 'Give your recommenders at least 3-4 weeks notice and provide them with your resume.'
      },
      {
        user_id: profile.user_id,
        university_id: university.id,
        title: `Research ${university.university_name} application requirements`,
        description: 'Review all specific requirements and deadlines',
        category: 'applications',
        priority: 'high',
        ai_tips: 'Check for any supplementary essays or portfolio requirements specific to this program.'
      }
    ];

    try {
      const { data, error } = await supabase
        .from('tasks')
        .insert(defaultTasks)
        .select();

      if (error) throw error;
      setTasks(prev => [...(data || []), ...prev]);
    } catch (error) {
      console.error('Error creating tasks:', error);
    }
  };

  const handleToggleTask = async (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    if (!task) return;

    try {
      const { error } = await supabase
        .from('tasks')
        .update({ 
          is_completed: !task.is_completed,
          completed_at: !task.is_completed ? new Date().toISOString() : null
        })
        .eq('id', taskId);

      if (error) throw error;
      
      setTasks(prev => 
        prev.map(t => t.id === taskId ? { ...t, is_completed: !t.is_completed } : t)
      );

      // Update stage if all tasks are completed
      const updatedTasks = tasks.map(t => t.id === taskId ? { ...t, is_completed: !t.is_completed } : t);
      const allCompleted = updatedTasks.every(t => t.is_completed);
      if (allCompleted && profile.current_stage < 4) {
        handleUpdateStage(4);
      }
    } catch (error) {
      console.error('Error toggling task:', error);
    }
  };

  const handleDeleteTask = async (taskId: string) => {
    try {
      const { error } = await supabase
        .from('tasks')
        .delete()
        .eq('id', taskId);

      if (error) throw error;
      setTasks(prev => prev.filter(t => t.id !== taskId));
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  const handleAddTask = async (task: Partial<Task>) => {
    try {
      const newTask = {
        ...task,
        user_id: profile.user_id,
        is_completed: false
      };

      const { data, error } = await supabase
        .from('tasks')
        .insert([newTask])
        .select()
        .single();

      if (error) throw error;
      setTasks(prev => [data, ...prev]);
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  const handleUpdateStage = async (stage: number) => {
    try {
      const { error } = await supabase
        .from('user_profiles')
        .update({ current_stage: stage })
        .eq('user_id', profile.user_id);

      if (error) throw error;
      onUpdateProfile({ ...profile, current_stage: stage });
    } catch (error) {
      console.error('Error updating stage:', error);
    }
  };

  const handleSaveProfile = async (updatedProfile: UserProfile) => {
    try {
      const { error } = await supabase
        .from('user_profiles')
        .update(updatedProfile)
        .eq('user_id', profile.user_id);

      if (error) throw error;
      onUpdateProfile(updatedProfile);
      setShowProfileEditor(false);
    } catch (error) {
      console.error('Error saving profile:', error);
    }
  };

  const lockedUniversities = shortlistedUniversities.filter(u => u.is_locked);

  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: <LayoutDashboard className="w-5 h-5" /> },
    { id: 'counsellor', label: 'AI Counsellor', icon: <MessageSquare className="w-5 h-5" /> },
    { id: 'universities', label: 'Universities', icon: <Target className="w-5 h-5" /> },
    { id: 'tasks', label: 'Application Tasks', icon: <FileText className="w-5 h-5" />, locked: lockedUniversities.length === 0 }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-900 to-slate-800">
      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-b border-white/10">
        <div className="flex items-center justify-between px-4 h-16">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
              <GraduationCap className="w-5 h-5 text-white" />
            </div>
            <span className="font-semibold text-white">AI Counsellor</span>
          </div>
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="text-gray-400 hover:text-white"
          >
            {sidebarOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 bottom-0 w-64 bg-slate-900 border-r border-white/10 z-50 transform transition-transform lg:translate-x-0 ${
        sidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center">
                <GraduationCap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="font-bold text-white">AI Counsellor</h1>
                <p className="text-xs text-gray-500">Study Abroad Guide</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  if (!item.locked) {
                    setActiveView(item.id as any);
                    setSidebarOpen(false);
                  }
                }}
                disabled={item.locked}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeView === item.id
                    ? 'bg-blue-500/10 text-blue-400 border border-blue-500/30'
                    : item.locked
                    ? 'text-gray-600 cursor-not-allowed'
                    : 'text-gray-400 hover:text-white hover:bg-slate-800'
                }`}
              >
                {item.icon}
                <span className="font-medium">{item.label}</span>
                {item.locked && (
                  <span className="ml-auto text-xs bg-slate-800 px-2 py-0.5 rounded">Locked</span>
                )}
              </button>
            ))}
          </nav>

          {/* User Section */}
          <div className="p-4 border-t border-white/10">
            <button
              onClick={() => setShowProfileEditor(true)}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-white hover:bg-slate-800 transition-all mb-2"
            >
              <User className="w-5 h-5" />
              <div className="text-left flex-1">
                <p className="font-medium text-sm">{profile.full_name}</p>
                <p className="text-xs text-gray-500">{profile.email}</p>
              </div>
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              onClick={onLogout}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black/50 z-40"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main Content */}
      <main className="lg:ml-64 pt-16 lg:pt-0 min-h-screen">
        <div className="p-4 lg:p-8">
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white">
              {activeView === 'dashboard' && 'Dashboard'}
              {activeView === 'counsellor' && 'AI Counsellor'}
              {activeView === 'universities' && 'University Discovery'}
              {activeView === 'tasks' && 'Application Guidance'}
            </h1>
            <p className="text-gray-400 mt-1">
              {activeView === 'dashboard' && 'Track your progress and next steps'}
              {activeView === 'counsellor' && 'Get personalized guidance for your journey'}
              {activeView === 'universities' && 'Explore and shortlist universities'}
              {activeView === 'tasks' && 'Manage your application tasks'}
            </p>
          </div>

          {/* Content */}
          {activeView === 'dashboard' && (
            <Dashboard
              profile={profile}
              shortlistedUniversities={shortlistedUniversities}
              tasks={tasks}
              onNavigate={setActiveView}
              onEditProfile={() => setShowProfileEditor(true)}
            />
          )}

          {activeView === 'counsellor' && (
            <AICounsellor
              profile={profile}
              shortlistedUniversities={shortlistedUniversities}
              tasks={tasks}
              onShortlist={handleShortlist}
              onLock={(name) => {
                const uni = shortlistedUniversities.find(u => u.university_name === name);
                if (uni?.id) handleLock(uni.id);
              }}
              onCreateTask={handleAddTask}
              onUpdateStage={handleUpdateStage}
            />
          )}

          {activeView === 'universities' && (
            <UniversityDiscovery
              profile={profile}
              shortlistedUniversities={shortlistedUniversities}
              onShortlist={handleShortlist}
              onLock={handleLock}
              onUnlock={handleUnlock}
            />
          )}

          {activeView === 'tasks' && (
            <ApplicationGuidance
              lockedUniversities={lockedUniversities}
              tasks={tasks}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onAddTask={handleAddTask}
            />
          )}
        </div>
      </main>

      {/* Profile Editor Modal */}
      {showProfileEditor && (
        <ProfileEditor
          profile={profile}
          onSave={handleSaveProfile}
          onClose={() => setShowProfileEditor(false)}
        />
      )}
    </div>
  );
};

export default MainApp;

import React, { useState, useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { UserProfile } from '@/types';
import LandingPage from './LandingPage';
import AuthModal from './AuthModal';
import OnboardingFlow from './OnboardingFlow';
import MainApp from './MainApp';

type AppState = 'landing' | 'onboarding' | 'app';

const AppLayout: React.FC = () => {
  const [appState, setAppState] = useState<AppState>('landing');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('signup');
  const [currentUser, setCurrentUser] = useState<{ email: string; fullName: string; userId: string } | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for existing session on mount
  useEffect(() => {
    checkExistingSession();
  }, []);

  const checkExistingSession = async () => {
    try {
      // Check localStorage for existing user
      const savedUser = localStorage.getItem('ai_counsellor_user');
      if (savedUser) {
        const user = JSON.parse(savedUser);
        setCurrentUser(user);
        
        // Load profile from Supabase
        const { data: profileData, error } = await supabase
          .from('user_profiles')
          .select('*')
          .eq('user_id', user.userId)
          .single();

        if (profileData && !error) {
          setProfile(profileData);
          if (profileData.onboarding_completed) {
            setAppState('app');
          } else {
            setAppState('onboarding');
          }
        } else {
          // Profile doesn't exist, go to onboarding
          setAppState('onboarding');
        }
      }
    } catch (error) {
      console.error('Error checking session:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleGetStarted = () => {
    setAuthMode('signup');
    setShowAuthModal(true);
  };

  const handleLogin = () => {
    setAuthMode('login');
    setShowAuthModal(true);
  };

  const handleAuth = async (userData: { email: string; fullName: string; userId: string }) => {
    setCurrentUser(userData);
    localStorage.setItem('ai_counsellor_user', JSON.stringify(userData));
    setShowAuthModal(false);

    // Check if profile exists
    try {
      const { data: existingProfile, error } = await supabase
        .from('user_profiles')
        .select('*')
        .eq('user_id', userData.userId)
        .single();

      if (existingProfile && !error) {
        setProfile(existingProfile);
        if (existingProfile.onboarding_completed) {
          setAppState('app');
        } else {
          setAppState('onboarding');
        }
      } else {
        // For login, check by email
        if (authMode === 'login') {
          const { data: profileByEmail } = await supabase
            .from('user_profiles')
            .select('*')
            .eq('email', userData.email)
            .single();

          if (profileByEmail) {
            // Update the user_id to match
            await supabase
              .from('user_profiles')
              .update({ user_id: userData.userId })
              .eq('email', userData.email);
            
            setProfile({ ...profileByEmail, user_id: userData.userId });
            localStorage.setItem('ai_counsellor_user', JSON.stringify({ ...userData, userId: userData.userId }));
            
            if (profileByEmail.onboarding_completed) {
              setAppState('app');
            } else {
              setAppState('onboarding');
            }
            return;
          }
        }
        // New user, go to onboarding
        setAppState('onboarding');
      }
    } catch (error) {
      console.error('Error checking profile:', error);
      setAppState('onboarding');
    }
  };

  const handleOnboardingComplete = async (completedProfile: UserProfile) => {
    try {
      // Save profile to Supabase
      const { data, error } = await supabase
        .from('user_profiles')
        .upsert([completedProfile], { onConflict: 'user_id' })
        .select()
        .single();

      if (error) throw error;

      setProfile(data);
      setAppState('app');
    } catch (error) {
      console.error('Error saving profile:', error);
      // Still proceed to app with local profile
      setProfile(completedProfile);
      setAppState('app');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('ai_counsellor_user');
    setCurrentUser(null);
    setProfile(null);
    setAppState('landing');
  };

  const handleUpdateProfile = (updatedProfile: UserProfile) => {
    setProfile(updatedProfile);
  };

  // Loading state
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center mx-auto mb-4 animate-pulse">
            <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
            </svg>
          </div>
          <p className="text-gray-400">Loading AI Counsellor...</p>
        </div>
      </div>
    );
  }

  // Render based on app state
  if (appState === 'landing') {
    return (
      <>
        <LandingPage onGetStarted={handleGetStarted} onLogin={handleLogin} />
        <AuthModal
          isOpen={showAuthModal}
          onClose={() => setShowAuthModal(false)}
          onAuth={handleAuth}
          initialMode={authMode}
        />
      </>
    );
  }

  if (appState === 'onboarding' && currentUser) {
    return (
      <OnboardingFlow
        userId={currentUser.userId}
        fullName={currentUser.fullName}
        email={currentUser.email}
        onComplete={handleOnboardingComplete}
      />
    );
  }

  if (appState === 'app' && profile) {
    return (
      <MainApp
        profile={profile}
        onLogout={handleLogout}
        onUpdateProfile={handleUpdateProfile}
      />
    );
  }

  // Fallback to landing
  return (
    <>
      <LandingPage onGetStarted={handleGetStarted} onLogin={handleLogin} />
      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onAuth={handleAuth}
        initialMode={authMode}
      />
    </>
  );
};

export default AppLayout;

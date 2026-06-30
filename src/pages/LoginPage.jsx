import React, { useState, useContext, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { AppContext } from '../context/AppContext';
import { ShieldCheck, User, Sparkles, Mail, Lock, AlertCircle } from 'lucide-react';

export default function LoginPage() {
  const { login, currentUser, hasOnboarded } = useContext(AppContext);
  const [activeTab, setActiveTab] = useState('Student'); // 'Student' | 'Officer' | 'Admin'
  const [email, setEmail] = useState('student@demo.com');
  const [password, setPassword] = useState('student123');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  // Autofill credentials based on active tab for demo ease
  useEffect(() => {
    if (activeTab === 'Student') {
      setEmail('student@demo.com');
      setPassword('student123');
    } else if (activeTab === 'Officer') {
      setEmail('officer@demo.com');
      setPassword('officer123');
    } else if (activeTab === 'Admin') {
      setEmail('admin@demo.com');
      setPassword('admin123');
    }
    setError('');
  }, [activeTab]);

  // If already logged in, redirect accordingly
  useEffect(() => {
    if (currentUser) {
      redirectUser(currentUser.role);
    }
  }, [currentUser]);

  const redirectUser = (role) => {
    if (role === 'Student') {
      if (!hasOnboarded) {
        navigate('/student/onboarding');
      } else {
        navigate('/student/dashboard');
      }
    } else if (role === 'Officer') {
      navigate('/officer/dashboard');
    } else if (role === 'Admin') {
      navigate('/admin/dashboard');
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    // Simulate network delay
    setTimeout(() => {
      const result = login(email, password, activeTab);
      setLoading(false);
      if (result.success) {
        redirectUser(activeTab);
      } else {
        setError(result.error);
      }
    }, 600);
  };

  return (
    <div className="min-h-screen bg-darkBg text-textPrimary flex flex-col items-center justify-center p-4 relative overflow-hidden">
      {/* Background neon glows */}
      <div className="absolute top-[20%] left-[20%] w-[350px] h-[350px] bg-primaryAccent/5 rounded-full blur-[80px] pointer-events-none" />
      <div className="absolute bottom-[20%] right-[20%] w-[350px] h-[350px] bg-secondaryAccent/5 rounded-full blur-[80px] pointer-events-none" />

      {/* Main card */}
      <div className="w-full max-w-md bg-darkSurface border border-darkBorder rounded-2xl p-6 sm:p-8 shadow-2xl relative glow-primary">
        {/* Logo/Header */}
        <div className="text-center mb-8">
          <div 
            onClick={() => navigate('/')}
            className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-primaryAccent to-secondaryAccent flex items-center justify-center text-darkBg font-bold text-xl mx-auto shadow-lg shadow-primaryAccent/20 cursor-pointer hover:scale-105 transition-transform"
          >
            PP
          </div>
          <h2 className="text-2xl font-extrabold text-textPrimary mt-4">Welcome to PlacePrep</h2>
          <p className="text-sm text-textMuted mt-1">Access your recruitment dashboard</p>
        </div>

        {/* Role Tabs */}
        <div className="grid grid-cols-3 gap-1.5 p-1 bg-darkBg border border-darkBorder rounded-xl mb-6">
          {['Student', 'Officer', 'Admin'].map((role) => (
            <button
              key={role}
              onClick={() => setActiveTab(role)}
              className={`py-2 text-xs font-semibold rounded-lg transition-all ${
                activeTab === role
                  ? 'bg-gradient-to-r from-primaryAccent to-secondaryAccent text-darkBg shadow-md font-bold'
                  : 'text-textMuted hover:text-textPrimary'
              }`}
            >
              {role}
            </button>
          ))}
        </div>

        {/* Error alert */}
        {error && (
          <div className="mb-5 flex items-center gap-2 p-3.5 bg-customDanger/10 border border-customDanger/20 rounded-xl text-sm text-customDanger text-left">
            <AlertCircle className="w-4 h-4 flex-shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {/* Login Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
              Email Address
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-textMuted pointer-events-none">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl pl-10 pr-4 py-3 text-sm text-textPrimary focus:outline-none transition-colors"
                placeholder="name@university.edu"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
              Password
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-textMuted pointer-events-none">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl pl-10 pr-4 py-3 text-sm text-textPrimary focus:outline-none transition-colors"
                placeholder="••••••••"
              />
            </div>
          </div>

          <div className="pt-2">
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary py-3.5 font-bold shadow-xl shadow-primaryAccent/10 flex items-center justify-center gap-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-darkBg border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  Sign In as {activeTab}
                  <Sparkles className="w-4 h-4" />
                </>
              )}
            </button>
          </div>
        </form>

        {/* Demo Helper Banner */}
        <div className="mt-8 border-t border-darkBorder/60 pt-4 text-center">
          <p className="text-xs text-textMuted flex items-center justify-center gap-1.5 bg-darkBg/60 p-2 rounded-lg border border-darkBorder/30">
            <ShieldCheck className="w-4 h-4 text-secondaryAccent" />
            Demo credentials preloaded for testing.
          </p>
        </div>
      </div>
    </div>
  );
}

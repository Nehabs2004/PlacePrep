import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { LogOut, Settings, Key, User, Shield } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export default function Navbar() {
  const { currentUser, logout, apiKey, setApiKey } = useContext(AppContext);
  const [showSettings, setShowSettings] = useState(false);
  const [tempKey, setTempKey] = useState(apiKey);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const saveApiKey = (e) => {
    e.preventDefault();
    setApiKey(tempKey);
    setShowSettings(false);
  };

  if (!currentUser) return null;

  return (
    <header className="sticky top-0 z-40 w-full border-b border-darkBorder bg-darkBg/80 backdrop-blur-md px-4 lg:px-6 py-4 flex items-center justify-between">
      {/* Logo */}
      <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigate('/')}>
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-primaryAccent to-secondaryAccent flex items-center justify-center text-darkBg font-bold text-lg shadow-lg shadow-primaryAccent/20">
          PP
        </div>
        <span className="font-extrabold text-xl tracking-wider text-textPrimary hidden sm:inline-block">
          Place<span className="text-secondaryAccent font-semibold">Prep</span>
        </span>
      </div>

      {/* Actions & Profile */}
      <div className="flex items-center gap-4">
        {/* API Key Configure Button */}
        <button
          onClick={() => { setTempKey(apiKey); setShowSettings(true); }}
          className="p-2 text-textMuted hover:text-primaryAccent bg-darkSurface border border-darkBorder hover:border-primaryAccent/30 rounded-xl transition-all duration-200"
          title="Configure Claude API Key"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* User Badge */}
        <div className="flex items-center gap-3 bg-darkSurface border border-darkBorder rounded-xl px-3 py-1.5">
          <div className="w-7 h-7 rounded-lg bg-primaryAccent/10 text-primaryAccent flex items-center justify-center font-bold text-sm">
            {currentUser.name.charAt(0)}
          </div>
          <div className="hidden md:flex flex-col text-left">
            <span className="text-sm font-semibold text-textPrimary leading-none">{currentUser.name}</span>
            <span className="text-xs text-textMuted mt-0.5 flex items-center gap-1">
              {currentUser.role === 'Admin' ? <Shield className="w-3 h-3 text-secondaryAccent" /> : <User className="w-3 h-3" />}
              {currentUser.role}
            </span>
          </div>
          <span className="md:hidden text-xs font-bold text-secondaryAccent bg-secondaryAccent/10 px-1.5 py-0.5 rounded">
            {currentUser.role.charAt(0)}
          </span>
        </div>

        {/* Logout */}
        <button
          onClick={handleLogout}
          className="flex items-center justify-center p-2.5 rounded-xl border border-transparent bg-customDanger/10 hover:bg-customDanger/20 text-customDanger transition-all duration-200 hover:scale-105"
          title="Sign Out"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-darkSurface border border-darkBorder rounded-2xl p-6 relative shadow-2xl glow-primary">
            <h3 className="text-lg font-bold text-textPrimary flex items-center gap-2 mb-2">
              <Key className="w-5 h-5 text-secondaryAccent" />
              Configure AI Settings
            </h3>
            <p className="text-sm text-textMuted mb-6">
              Enter your Anthropic Claude API Key below to enable real-time dynamic AI assistance. Leave it blank to run in simulated mock mode (recommended for demo).
            </p>
            <form onSubmit={saveApiKey} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-textMuted uppercase tracking-wider mb-2">
                  Anthropic API Key
                </label>
                <input
                  type="password"
                  value={tempKey}
                  onChange={(e) => setTempKey(e.target.value)}
                  placeholder="sk-ant-..."
                  className="w-full bg-darkBg border border-darkBorder focus:border-primaryAccent rounded-xl px-4 py-3 text-sm text-textPrimary focus:outline-none transition-colors"
                />
              </div>
              <div className="flex items-center justify-end gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSettings(false)}
                  className="px-4 py-2.5 text-sm font-semibold border border-darkBorder rounded-xl text-textPrimary hover:bg-darkBg transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2.5 text-sm font-semibold bg-gradient-to-r from-primaryAccent to-secondaryAccent text-darkBg rounded-xl transition-all font-bold"
                >
                  Save Settings
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}

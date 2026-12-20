import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Calendar, 
  ShieldCheck, 
  LogOut, 
  Sparkles, 
  Edit3, 
  Check, 
  ArrowLeft, 
  Heart, 
  Sliders, 
  CloudCheck, 
  Loader2,
  LogIn,
  UserPlus
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useSettings } from '../context/SettingsContext';
import { useFavorites } from '../hooks/useFavorites';
import Header from '../components/Header';
import SEO from '../components/SEO';
import { motion } from 'framer-motion';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80'
];

export default function Profile() {
  const navigate = useNavigate();
  const { user, profile, signOutUser, updateUserProfileData, authActionLoading } = useAuth();
  const { showToast, playSound, theme, units } = useSettings();
  const { favorites } = useFavorites();

  const [isEditing, setIsEditing] = useState(false);
  const [nameInput, setNameInput] = useState(profile?.displayName || user?.displayName || '');
  const [selectedAvatar, setSelectedAvatar] = useState(profile?.photoURL || user?.photoURL || '');
  const [saveLoading, setSaveLoading] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!nameInput.trim()) return;

    setSaveLoading(true);
    try {
      playSound('tap');
      await updateUserProfileData(nameInput.trim(), selectedAvatar || undefined);
      playSound('success');
      showToast('Profile updated successfully!');
      setIsEditing(false);
    } catch (err: any) {
      showToast(err?.message || 'Failed to update profile');
    } finally {
      setSaveLoading(false);
    }
  };

  const handleSignOut = async () => {
    try {
      playSound('tap');
      await signOutUser();
      showToast('Signed out of your account');
      navigate('/');
    } catch (err: any) {
      showToast(err?.message || 'Sign out failed');
    }
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-slate-50/50 dark:bg-zinc-950 pb-20">
        <SEO title="User Profile" description="Sign in or create an account to view and manage your Toolixa profile." />
        <Header title="Account Profile" showBack />

        <div className="max-w-md mx-auto p-4 pt-10 text-center">
          <div className="w-16 h-16 rounded-3xl bg-slate-100 dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-zinc-400 flex items-center justify-center mx-auto mb-4">
            <User size={32} />
          </div>
          <h2 className="text-xl font-bold text-zinc-900 dark:text-zinc-100">
            Guest Mode
          </h2>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-xs mx-auto mb-6">
            You are currently using Toolixa offline / locally. Sign in to synchronize your favorites, history, and custom settings across devices.
          </p>

          <div className="space-y-3">
            <Link
              to="/login"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs shadow-md active:scale-[0.99] transition-all"
            >
              <LogIn size={16} />
              <span>Sign In with Existing Account</span>
            </Link>

            <Link
              to="/signup"
              className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-2xl bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 font-bold text-xs hover:bg-slate-50 dark:hover:bg-zinc-800/50 transition-all"
            >
              <UserPlus size={16} />
              <span>Create Free Account</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const displayName = profile?.displayName || user.displayName || user.email?.split('@')[0] || 'User';
  const email = profile?.email || user.email || 'No email associated';
  const photoURL = profile?.photoURL || user.photoURL;

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-zinc-950 pb-24">
      <SEO title="User Profile" description="Manage your Toolixa profile and connected account settings." />
      <Header 
        title="My Account" 
        showBack
        rightElement={
          <button
            onClick={handleSignOut}
            disabled={authActionLoading}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-600 dark:text-rose-400 border border-rose-100 dark:border-rose-900/50 text-xs font-bold hover:bg-rose-100 transition-colors"
          >
            <LogOut size={13} />
            <span>Sign Out</span>
          </button>
        }
      />

      <main className="max-w-xl mx-auto p-4 sm:p-6 space-y-6">
        
        {/* User Card */}
        <div className="bg-white dark:bg-zinc-900/90 rounded-3xl p-5 sm:p-6 shadow-xs border border-slate-100 dark:border-zinc-800/80 relative overflow-hidden">
          <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-emerald-500/10 to-teal-500/0 rounded-full blur-2xl pointer-events-none" />

          <div className="flex items-start justify-between gap-4 relative z-10">
            <div className="flex items-center gap-4">
              <div className="relative">
                {photoURL ? (
                  <img
                    src={photoURL}
                    alt={displayName}
                    referrerPolicy="no-referrer"
                    className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500/30 shadow-2xs"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-emerald-600 to-teal-500 text-white flex items-center justify-center font-black text-2xl shadow-2xs">
                    {displayName.charAt(0).toUpperCase()}
                  </div>
                )}
                <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-500 border-2 border-white dark:border-zinc-900 flex items-center justify-center text-white" title="Verified Account">
                  <Check size={10} strokeWidth={3} />
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h2 className="text-lg font-black text-zinc-900 dark:text-zinc-100">
                    {displayName}
                  </h2>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400 border border-emerald-200/50 dark:border-emerald-800/50">
                    Active
                  </span>
                </div>
                <div className="flex items-center gap-1.5 text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                  <Mail size={12} className="shrink-0" />
                  <span className="truncate max-w-[200px] sm:max-w-none">{email}</span>
                </div>
              </div>
            </div>

            <button
              onClick={() => {
                setNameInput(displayName);
                setSelectedAvatar(photoURL || '');
                setIsEditing(!isEditing);
              }}
              className="p-2 rounded-xl bg-slate-100 dark:bg-zinc-800 hover:bg-slate-200 text-zinc-600 dark:text-zinc-300 transition-colors"
              title="Edit Profile"
            >
              <Edit3 size={16} />
            </button>
          </div>

          {/* Edit Form Drawer */}
          {isEditing && (
            <motion.form 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              onSubmit={handleSaveProfile} 
              className="mt-5 pt-4 border-t border-slate-100 dark:border-zinc-800 space-y-4"
            >
              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1">
                  Display Name
                </label>
                <input
                  type="text"
                  required
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="block w-full px-3.5 py-2 text-xs bg-slate-50 dark:bg-zinc-800 border border-slate-200 dark:border-zinc-700 rounded-xl text-zinc-900 dark:text-zinc-100 focus:outline-hidden focus:ring-2 focus:ring-emerald-500"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-zinc-700 dark:text-zinc-300 mb-1.5">
                  Choose Avatar Preset
                </label>
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  {AVATAR_PRESETS.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setSelectedAvatar(preset)}
                      className={`relative w-10 h-10 rounded-xl overflow-hidden shrink-0 border-2 transition-all ${
                        selectedAvatar === preset
                          ? 'border-emerald-500 ring-2 ring-emerald-500/30'
                          : 'border-transparent opacity-70 hover:opacity-100'
                      }`}
                    >
                      <img src={preset} alt="preset" className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsEditing(false)}
                  className="px-3 py-1.5 rounded-xl text-xs font-bold text-zinc-500 hover:bg-slate-100 dark:hover:bg-zinc-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={saveLoading}
                  className="px-4 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold shadow-xs disabled:opacity-60 flex items-center gap-1.5"
                >
                  {saveLoading && <Loader2 size={13} className="animate-spin" />}
                  <span>Save Changes</span>
                </button>
              </div>
            </motion.form>
          )}
        </div>

        {/* Sync & Stats Cards */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl p-4 border border-slate-100 dark:border-zinc-800/80 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-rose-50 dark:bg-rose-950/40 text-rose-500 flex items-center justify-center shrink-0">
              <Heart size={18} />
            </div>
            <div>
              <div className="text-base font-black text-zinc-900 dark:text-zinc-100">
                {favorites.length}
              </div>
              <div className="text-[11px] text-zinc-400 font-medium">
                Favorite Tools
              </div>
            </div>
          </div>

          <div className="bg-white dark:bg-zinc-900/90 rounded-2xl p-4 border border-slate-100 dark:border-zinc-800/80 flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
              <CloudCheck size={18} />
            </div>
            <div>
              <div className="text-base font-black text-emerald-600 dark:text-emerald-400">
                Connected
              </div>
              <div className="text-[11px] text-zinc-400 font-medium">
                Cloud Synced
              </div>
            </div>
          </div>
        </div>

        {/* Account Details & Security Section */}
        <div className="bg-white dark:bg-zinc-900/90 rounded-2xl shadow-xs border border-slate-100 dark:border-zinc-800/80 overflow-hidden divide-y divide-slate-100 dark:divide-zinc-800/80">
          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-zinc-800 text-zinc-500 flex items-center justify-center">
                <ShieldCheck size={16} />
              </div>
              <div>
                <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 block">
                  User ID (UID)
                </span>
                <span className="text-[10px] text-zinc-400 font-mono">
                  {user.uid}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-zinc-800 text-zinc-500 flex items-center justify-center">
                <Calendar size={16} />
              </div>
              <div>
                <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 block">
                  Member Since
                </span>
                <span className="text-[10px] text-zinc-400">
                  {user.metadata?.creationTime ? new Date(user.metadata.creationTime).toLocaleDateString() : 'Active Member'}
                </span>
              </div>
            </div>
          </div>

          <div className="p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-slate-100 dark:bg-zinc-800 text-zinc-500 flex items-center justify-center">
                <Sliders size={16} />
              </div>
              <div>
                <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 block">
                  Current Settings
                </span>
                <span className="text-[10px] text-zinc-400">
                  Theme: {theme} • Units: {units}
                </span>
              </div>
            </div>
            <Link
              to="/settings"
              className="text-xs font-bold text-emerald-600 dark:text-emerald-400 hover:underline"
            >
              Configure
            </Link>
          </div>
        </div>

      </main>
    </div>
  );
}

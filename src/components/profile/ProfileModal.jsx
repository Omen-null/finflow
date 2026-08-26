import React, { useState, useRef } from 'react';
import {
  X,
  User,
  Camera,
  Lock,
  Mail,
  CheckCircle2,
  AlertCircle,
  Eye,
  EyeOff,
  Sparkles,
  Trash2,
} from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useFinance } from '../../context/FinanceContext';

const AVATAR_PRESETS = [
  'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&auto=format&fit=crop&q=80',
  'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80',
];

export const ProfileModal = ({ isOpen, onClose }) => {
  const { user, updateProfile } = useAuth();
  const { showToast } = useFinance();

  const [name, setName] = useState(user?.name || '');
  const [avatar, setAvatar] = useState(user?.avatar || '');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const fileInputRef = useRef(null);

  if (!isOpen || !user) return null;

  // Handle local image upload via FileReader
  const handleImageUpload = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setError('Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }

    if (file.size > 2 * 1024 * 1024) {
      setError('Image must be under 2MB.');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      setAvatar(reader.result);
      setError('');
    };
    reader.readAsDataURL(file);
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setError('');

    if (!name.trim()) {
      setError('Name cannot be empty.');
      return;
    }

    if (newPassword) {
      if (newPassword.length < 6) {
        setError('New password must be at least 6 characters.');
        return;
      }
      if (newPassword !== confirmPassword) {
        setError('New passwords do not match.');
        return;
      }
      if (!currentPassword) {
        setError('Please enter your current password to change password.');
        return;
      }
    }

    setLoading(true);
    try {
      await updateProfile({
        name: name.trim(),
        avatar,
        currentPassword: newPassword ? currentPassword : undefined,
        newPassword: newPassword ? newPassword : undefined,
      });

      showToast('Profile updated successfully!', 'success');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      onClose();
    } catch (err) {
      setError(err.message || 'Failed to update profile.');
    } finally {
      setLoading(false);
    }
  };

  const initials = (name || user.name || 'U')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .slice(0, 2)
    .toUpperCase();

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0F0E0D]/60 backdrop-blur-sm animate-fade-in">
      <div
        className="w-full max-w-lg bg-white dark:bg-[#181818] rounded-3xl border border-[#E8E2DA] dark:border-white/10 shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E8E2DA] dark:border-white/10">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-[#F5F0EA] dark:bg-[#252525] text-[#0F0E0D] dark:text-[#FBF9F6]">
              <User className="w-5 h-5" strokeWidth={2} />
            </div>
            <div>
              <p className="label-xs mb-0.5">Account Settings</p>
              <h3 className="text-base font-extrabold text-[#0F0E0D] dark:text-[#FBF9F6]">
                Personal Profile
              </h3>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-xl text-[#9B9289] hover:bg-[#F5F0EA] dark:hover:bg-[#252525] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <form onSubmit={handleSave} className="p-6 space-y-5 max-h-[75vh] overflow-y-auto">
          {error && (
            <div className="p-3.5 rounded-2xl bg-rose-50 dark:bg-rose-950/40 border border-rose-100 dark:border-rose-900/40 flex items-center gap-2.5 text-xs font-semibold text-rose-700 dark:text-rose-400">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Avatar Section */}
          <div className="p-4 rounded-2xl bg-[#F5F0EA] dark:bg-[#222222] border border-[#E8E2DA] dark:border-white/10 space-y-3">
            <label className="label-xs block">Profile Picture / Avatar</label>
            <div className="flex items-center gap-4">
              {/* Avatar Preview */}
              <div className="relative group">
                <div className="w-16 h-16 rounded-2xl bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] font-extrabold text-lg flex items-center justify-center overflow-hidden shadow-card border-2 border-white dark:border-white/20">
                  {avatar ? (
                    <img src={avatar} alt="Profile Avatar" className="w-full h-full object-cover" />
                  ) : (
                    <span>{initials}</span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="absolute -bottom-1.5 -right-1.5 p-1.5 bg-[#0F0E0D] dark:bg-[#FBF9F6] text-[#FBF9F6] dark:text-[#0F0E0D] rounded-xl shadow-md hover:scale-105 transition-all"
                  title="Upload image"
                >
                  <Camera className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Upload actions */}
              <div className="flex-1 space-y-1.5">
                <div className="flex items-center gap-2">
                  <input
                    type="file"
                    ref={fileInputRef}
                    onChange={handleImageUpload}
                    accept="image/*"
                    className="hidden"
                  />
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="btn-ghost text-xs py-1.5 px-3"
                  >
                    Upload Image
                  </button>
                  {avatar && (
                    <button
                      type="button"
                      onClick={() => setAvatar('')}
                      className="p-1.5 text-[#9B9289] hover:text-rose-500 hover:bg-rose-50 dark:hover:bg-rose-950/40 rounded-xl transition-colors"
                      title="Remove photo"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <p className="text-[10px] text-[#9B9289]">JPG, PNG or WEBP up to 2MB</p>
              </div>
            </div>

            {/* Avatar presets */}
            <div className="pt-2 border-t border-[#E8E2DA]/60 dark:border-white/10">
              <span className="text-[10px] text-[#9B9289] font-bold block mb-2">Or choose a preset:</span>
              <div className="flex items-center gap-2 overflow-x-auto pb-1">
                {AVATAR_PRESETS.map((presetUrl, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setAvatar(presetUrl)}
                    className={`w-9 h-9 rounded-xl overflow-hidden flex-shrink-0 border-2 transition-all hover:scale-105 ${
                      avatar === presetUrl
                        ? 'border-[#0F0E0D] dark:border-[#FBF9F6] shadow-sm'
                        : 'border-transparent opacity-75 hover:opacity-100'
                    }`}
                  >
                    <img src={presetUrl} alt="Preset avatar" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Name & Email Field */}
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                Full Name
              </label>
              <div className="relative flex items-center">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9B9289]">
                  <User className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Your Full Name"
                  required
                  className="w-full pl-10 pr-4 py-2.5 bg-[#FBF9F6] dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-extrabold text-[#3A3630] dark:text-[#A39B92] mb-1.5">
                Email Address (Account ID)
              </label>
              <div className="relative flex items-center">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9B9289]">
                  <Mail className="w-4 h-4" />
                </div>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="w-full pl-10 pr-4 py-2.5 bg-[#F5F0EA]/60 dark:bg-[#1A1A1A] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-medium text-[#9B9289] cursor-not-allowed"
                />
              </div>
            </div>
          </div>

          {/* Change Password Section */}
          <div className="p-4 rounded-2xl bg-[#F5F0EA] dark:bg-[#222222] border border-[#E8E2DA] dark:border-white/10 space-y-3">
            <div className="flex items-center justify-between">
              <label className="label-xs block">Change Password (Optional)</label>
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="text-[11px] font-bold text-[#9B9289] hover:text-[#0F0E0D] dark:hover:text-[#FBF9F6] flex items-center gap-1"
              >
                {showPass ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                <span>{showPass ? 'Hide' : 'Show'}</span>
              </button>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-[#3A3630] dark:text-[#A39B92] mb-1">
                Current Password
              </label>
              <div className="relative flex items-center">
                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[#9B9289]">
                  <Lock className="w-3.5 h-3.5" />
                </div>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={currentPassword}
                  onChange={(e) => setCurrentPassword(e.target.value)}
                  placeholder="Enter current password"
                  className="w-full pl-9 pr-4 py-2 bg-white dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-[#3A3630] dark:text-[#A39B92] mb-1">
                  New Password
                </label>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Min. 6 characters"
                  className="w-full px-3 py-2 bg-white dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-[#3A3630] dark:text-[#A39B92] mb-1">
                  Confirm New Password
                </label>
                <input
                  type={showPass ? 'text' : 'password'}
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Re-enter password"
                  className="w-full px-3 py-2 bg-white dark:bg-[#141414] border border-[#E8E2DA] dark:border-white/10 rounded-xl text-xs font-semibold text-[#0F0E0D] dark:text-[#FBF9F6] focus:outline-none focus:ring-2 focus:ring-[#0F0E0D]/10 dark:focus:ring-white/10"
                />
              </div>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="pt-2 flex items-center justify-end gap-2.5">
            <button
              type="button"
              onClick={onClose}
              className="btn-ghost text-xs px-4 py-2.5"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="btn-primary text-xs px-5 py-2.5 shadow-sidebar-link disabled:opacity-50"
            >
              {loading ? <span>Saving...</span> : <span>Save Changes</span>}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

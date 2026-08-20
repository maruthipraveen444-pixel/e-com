import { useState } from 'react';
import { User, Mail, Lock, Save, Eye, EyeOff } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { updateMe } from '../services/authService';
import toast from 'react-hot-toast';

const Profile = () => {
  const { user, updateUser } = useAuth();
  const [profileForm, setProfileForm] = useState({ name: user?.name || '', email: user?.email || '' });
  const [passwordForm, setPasswordForm] = useState({ currentPassword: '', newPassword: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [passwordLoading, setPasswordLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const handleProfileUpdate = async (e) => {
    e.preventDefault();
    if (!profileForm.name.trim()) return toast.error('Name is required');
    setProfileLoading(true);
    try {
      const updated = await updateMe({ name: profileForm.name, email: profileForm.email });
      updateUser(updated);
      toast.success('Profile updated successfully');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update profile');
    } finally {
      setProfileLoading(false);
    }
  };

  const handlePasswordUpdate = async (e) => {
    e.preventDefault();
    const e2 = {};
    if (!passwordForm.currentPassword) e2.currentPassword = 'Current password is required';
    if (!passwordForm.newPassword) e2.newPassword = 'New password is required';
    else if (passwordForm.newPassword.length < 6) e2.newPassword = 'Password must be at least 6 characters';
    if (passwordForm.newPassword !== passwordForm.confirm) e2.confirm = 'Passwords do not match';
    setErrors(e2);
    if (Object.keys(e2).length > 0) return;

    setPasswordLoading(true);
    try {
      await updateMe({
        currentPassword: passwordForm.currentPassword,
        newPassword: passwordForm.newPassword,
      });
      toast.success('Password updated successfully');
      setPasswordForm({ currentPassword: '', newPassword: '', confirm: '' });
      setErrors({});
    } catch (err) {
      toast.error(err.response?.data?.message || 'Failed to update password');
    } finally {
      setPasswordLoading(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 py-8 animate-fade-in">
      <h1 className="text-2xl font-bold text-white mb-2">Profile Settings</h1>
      <p className="text-slate-500 text-sm mb-8">Manage your account information</p>

      {/* Avatar */}
      <div className="flex items-center gap-4 mb-8">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary-500 to-accent-500 flex items-center justify-center text-2xl font-bold text-white">
          {user?.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <p className="text-white font-semibold">{user?.name}</p>
          <p className="text-slate-500 text-sm">{user?.email}</p>
          <span className="badge bg-primary-500/20 text-primary-400 border border-primary-500/30 text-xs mt-1">
            {user?.role?.charAt(0).toUpperCase() + user?.role?.slice(1)}
          </span>
        </div>
      </div>

      {/* Profile Form */}
      <form onSubmit={handleProfileUpdate} className="card p-6 mb-6">
        <div className="flex items-center gap-2 mb-5">
          <User className="w-4 h-4 text-primary-400" />
          <h2 className="text-white font-semibold">Personal Information</h2>
        </div>

        <div className="space-y-4">
          <div>
            <label htmlFor="profile-name" className="label">Full Name</label>
            <input
              id="profile-name"
              type="text"
              className="input"
              value={profileForm.name}
              onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
            />
          </div>
          <div>
            <label htmlFor="profile-email" className="label">Email Address</label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
              <input
                id="profile-email"
                type="email"
                className="input pl-9"
                value={profileForm.email}
                onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
              />
            </div>
          </div>
        </div>

        <button type="submit" disabled={profileLoading} className="btn-primary mt-5 flex items-center gap-2">
          {profileLoading ? 'Saving...' : <><Save className="w-4 h-4" /> Save Changes</>}
        </button>
      </form>

      {/* Password Form */}
      <form onSubmit={handlePasswordUpdate} className="card p-6">
        <div className="flex items-center gap-2 mb-5">
          <Lock className="w-4 h-4 text-amber-400" />
          <h2 className="text-white font-semibold">Change Password</h2>
        </div>

        <div className="space-y-4">
          {[
            { id: 'current-pass', label: 'Current Password', field: 'currentPassword', autoComplete: 'current-password' },
            { id: 'new-pass', label: 'New Password', field: 'newPassword', autoComplete: 'new-password' },
            { id: 'confirm-pass', label: 'Confirm New Password', field: 'confirm', autoComplete: 'new-password' },
          ].map(({ id, label, field, autoComplete }) => (
            <div key={field}>
              <label htmlFor={id} className="label">{label}</label>
              <div className="relative">
                <input
                  id={id}
                  type={showPass ? 'text' : 'password'}
                  className={`input pr-10 ${errors[field] ? 'border-red-500' : ''}`}
                  value={passwordForm[field]}
                  onChange={(e) => setPasswordForm({ ...passwordForm, [field]: e.target.value })}
                  autoComplete={autoComplete}
                />
                <button type="button" onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
                  {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
              {errors[field] && <p className="text-red-400 text-xs mt-1">{errors[field]}</p>}
            </div>
          ))}
        </div>

        <button type="submit" disabled={passwordLoading} className="btn-secondary mt-5 flex items-center gap-2">
          {passwordLoading ? 'Updating...' : <><Lock className="w-4 h-4" /> Update Password</>}
        </button>
      </form>
    </div>
  );
};

export default Profile;

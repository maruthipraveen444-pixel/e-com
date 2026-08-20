import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Store, Eye, EyeOff, UserPlus } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Register = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', password: '', confirm: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = 'Name is required';
    else if (form.name.trim().length < 2) e.name = 'Name must be at least 2 characters';
    if (!form.email) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email format';
    if (!form.password) e.password = 'Password is required';
    else if (form.password.length < 6) e.password = 'Password must be at least 6 characters';
    if (form.password !== form.confirm) e.confirm = 'Passwords do not match';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await register(form.name.trim(), form.email, form.password);
      toast.success(`Welcome to ShopNest, ${user.name.split(' ')[0]}!`);
      navigate('/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  const Field = ({ id, label, type = 'text', field, placeholder, autoComplete, action }) => (
    <div>
      <label htmlFor={id} className="label">{label}</label>
      <div className="relative">
        <input
          id={id}
          type={type}
          className={`input ${action ? 'pr-10' : ''} ${errors[field] ? 'border-red-500' : ''}`}
          placeholder={placeholder}
          value={form[field]}
          onChange={(e) => setForm({ ...form, [field]: e.target.value })}
          autoComplete={autoComplete}
        />
        {action && (
          <button type="button" onClick={action} className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300">
            {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        )}
      </div>
      {errors[field] && <p className="text-red-400 text-xs mt-1">{errors[field]}</p>}
    </div>
  );

  return (
    <div className="min-h-[85vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-slide-up">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sand-md">
            <Store className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold text-sand-900">Create an account</h1>
          <p className="text-sand-700 text-sm mt-1">Join ShopNest and start shopping today</p>
        </div>

        <form onSubmit={handleSubmit} className="card bg-sand-200 border-sand-400 p-8 space-y-5 shadow-sand-md" noValidate>
          <Field id="reg-name" label="Full Name" field="name" placeholder="Jane Doe" autoComplete="name" />
          <Field id="reg-email" label="Email Address" type="email" field="email" placeholder="you@example.com" autoComplete="email" />
          <Field
            id="reg-password"
            label="Password"
            type={showPass ? 'text' : 'password'}
            field="password"
            placeholder="At least 6 characters"
            autoComplete="new-password"
            action={() => setShowPass(!showPass)}
          />
          <Field
            id="reg-confirm"
            label="Confirm Password"
            type={showPass ? 'text' : 'password'}
            field="confirm"
            placeholder="Repeat your password"
            autoComplete="new-password"
          />

          {/* Password strength */}
          {form.password && (
            <div className="flex gap-1">
              {[...Array(4)].map((_, i) => (
                <div
                  key={i}
                  className={`h-1 flex-1 rounded-full transition-all ${
                    form.password.length >= (i + 1) * 2
                      ? form.password.length >= 8 ? 'bg-accent-500' : 'bg-gold-500'
                      : 'bg-sand-400'
                  }`}
                />
              ))}
              <span className="text-xs text-sand-700 font-medium ml-2 w-14">
                {form.password.length < 4 ? 'Weak' : form.password.length < 8 ? 'Fair' : 'Strong'}
              </span>
            </div>
          )}

          <button
            type="submit"
            id="register-submit"
            disabled={loading}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 shadow-terra"
          >
            {loading ? (
              <svg className="w-5 h-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <><UserPlus className="w-4 h-4" /> Create Account</>
            )}
          </button>

          <p className="text-center text-sand-700 text-sm">
            Already have an account?{' '}
            <Link to="/login" className="text-primary-600 hover:text-primary-700 font-semibold">Sign in</Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;

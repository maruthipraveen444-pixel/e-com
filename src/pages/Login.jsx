import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Store, Eye, EyeOff, LogIn } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

const Login = () => {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const validate = () => {
    const e = {};
    if (!form.email) e.email = 'Email is required';
    else if (!/^\S+@\S+\.\S+$/.test(form.email)) e.email = 'Invalid email format';
    if (!form.password) e.password = 'Password is required';
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    try {
      const user = await login(form.email, form.password);
      toast.success(`Welcome back, ${user.name.split(' ')[0]}!`);
      navigate(user.role === 'admin' ? '/admin' : '/dashboard');
    } catch (err) {
      toast.error(err.response?.data?.message || 'Login failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-md animate-slide-up">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-gradient-to-br from-primary-500 to-accent-500 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-sand-md">
            <Store className="w-6 h-6 text-white" />
          </div>
          <h1 className="text-3xl font-display font-bold text-sand-900">Welcome back</h1>
          <p className="text-sand-700 text-sm mt-1">Sign in to your ShopNest account</p>
        </div>

        {/* Demo credentials */}
        <div className="card p-4 mb-6 bg-sand-300/80 border border-sand-400">
          <p className="text-primary-700 text-xs font-bold mb-1">🧪 Demo Credentials</p>
          <div className="text-xs text-sand-800 space-y-0.5 font-medium">
            <p>Customer: <span className="text-sand-900 font-mono">jane@ecom.dev</span> / <span className="text-sand-900 font-mono">customer123</span></p>
            <p>Admin: <span className="text-sand-900 font-mono">admin@ecom.dev</span> / <span className="text-sand-900 font-mono">admin123</span></p>
          </div>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="card bg-sand-200 border-sand-400 p-8 space-y-5 shadow-sand-md" noValidate>
          <div>
            <label htmlFor="login-email" className="label">Email Address</label>
            <input
              id="login-email"
              type="email"
              className={`input ${errors.email ? 'border-red-500' : ''}`}
              placeholder="you@example.com"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              autoComplete="email"
            />
            {errors.email && <p className="text-red-600 text-xs mt-1 font-medium">{errors.email}</p>}
          </div>

          <div>
            <label htmlFor="login-password" className="label">Password</label>
            <div className="relative">
              <input
                id="login-password"
                type={showPass ? 'text' : 'password'}
                className={`input pr-10 ${errors.password ? 'border-red-500' : ''}`}
                placeholder="Your password"
                value={form.password}
                onChange={(e) => setForm({ ...form, password: e.target.value })}
                autoComplete="current-password"
              />
              <button
                type="button"
                onClick={() => setShowPass(!showPass)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-sand-700 hover:text-sand-900"
              >
                {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {errors.password && <p className="text-red-600 text-xs mt-1 font-medium">{errors.password}</p>}
          </div>

          <button
            type="submit"
            id="login-submit"
            disabled={loading}
            className="btn-primary w-full py-3 flex items-center justify-center gap-2 shadow-terra"
          >
            {loading ? (
              <svg className="w-5 h-5 animate-spin text-white" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
              </svg>
            ) : (
              <><LogIn className="w-4 h-4" /> Sign In</>
            )}
          </button>

          <p className="text-center text-sand-700 text-sm">
            Don't have an account?{' '}
            <Link to="/register" className="text-primary-600 hover:text-primary-700 font-semibold">
              Create one
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;

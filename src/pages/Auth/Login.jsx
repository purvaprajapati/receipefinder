import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiMail, FiLock, FiAlertCircle } from 'react-icons/fi';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setIsSubmitting(true);

    // Validation
    if (!email.trim() || !password.trim()) {
      setError('Please fill in all fields.');
      setIsSubmitting(false);
      return;
    }

    try {
      const success = login(email.trim(), password, rememberMe);
      if (success) {
        navigate('/');
      } else {
        setError('Incorrect email or password.');
      }
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="text-center lg:text-left space-y-1">
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Welcome Back
        </h2>
        <p className="text-sm text-gray-500 dark:text-zinc-400">
          Sign in to access your culinary dashboard.
        </p>
      </div>

      {error && (
        <div className="flex items-center gap-2.5 p-3.5 bg-red-50 text-red-800 border border-red-200 rounded-xl text-sm dark:bg-red-950/20 dark:border-red-900/35 dark:text-red-200">
          <FiAlertCircle className="text-lg shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email Field */}
        <div className="space-y-1.5">
          <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400">
            Email Address
          </label>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
              <FiMail />
            </span>
            <input
              type="email"
              placeholder="chef@recipeforge.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-white dark:focus:ring-orange-500/10"
              required
            />
          </div>
        </div>

        {/* Password Field */}
        <div className="space-y-1.5">
          <div className="flex justify-between items-center">
            <label className="text-xs font-semibold uppercase tracking-wider text-gray-500 dark:text-zinc-400">
              Password
            </label>
            <Link
              to="/forgot-password"
              className="text-xs font-medium text-orange-500 hover:text-orange-600 hover:underline"
            >
              Forgot Password?
            </Link>
          </div>
          <div className="relative">
            <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
              <FiLock />
            </span>
            <input
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-200 bg-white/50 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500/20 focus:border-orange-500 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-white dark:focus:ring-orange-500/10"
              required
            />
          </div>
        </div>

        {/* Remember Me */}
        <div className="flex items-center">
          <input
            id="remember-me"
            type="checkbox"
            checked={rememberMe}
            onChange={(e) => setRememberMe(e.target.checked)}
            className="w-4.5 h-4.5 text-orange-600 border-gray-300 rounded-md focus:ring-orange-500 dark:border-zinc-800 accent-orange-500"
          />
          <label
            htmlFor="remember-me"
            className="ml-2.5 text-sm text-gray-600 dark:text-zinc-400 font-medium cursor-pointer"
          >
            Remember me
          </label>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full py-2.5 rounded-xl bg-orange-500 text-white font-semibold text-sm shadow-md shadow-orange-500/20 hover:bg-orange-600 transition-colors cursor-pointer disabled:opacity-50"
        >
          {isSubmitting ? 'Signing in...' : 'Sign In'}
        </button>
      </form>

      <div className="text-center pt-2">
        <p className="text-sm text-gray-500 dark:text-zinc-450">
          Don't have an account yet?{' '}
          <Link
            to="/signup"
            className="font-semibold text-orange-500 hover:text-orange-600 hover:underline"
          >
            Sign Up
          </Link>
        </p>
      </div>
    </div>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FiMail, FiCheckCircle, FiAlertCircle, FiArrowLeft } from 'react-icons/fi';

export default function ForgotPassword() {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess(false);
    setIsSubmitting(true);

    if (!email.trim()) {
      setError('Please enter your email address.');
      setIsSubmitting(false);
      return;
    }

    try {
      const match = forgotPassword(email.trim());
      if (match) {
        setSuccess(true);
      } else {
        setError('No registered chef account was found with that email.');
      }
    } catch (err) {
      setError('An error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="space-y-1">
        <Link to="/login" className="inline-flex items-center gap-1.5 text-xs font-semibold text-orange-500 hover:text-orange-600 uppercase tracking-wider mb-2">
          <FiArrowLeft /> Back to Sign In
        </Link>
        <h2 className="text-2xl font-bold tracking-tight text-gray-900 dark:text-white">
          Reset Password
        </h2>
        <p className="text-sm text-gray-500 dark:text-zinc-400">
          Enter your email and we'll simulate sending you a password reset link.
        </p>
      </div>

      {success ? (
        <div className="p-5 bg-green-50 border border-green-200 rounded-2xl space-y-3 dark:bg-green-950/20 dark:border-green-900/35">
          <div className="flex gap-2.5 text-green-800 dark:text-green-200">
            <FiCheckCircle className="text-xl shrink-0 mt-0.5" />
            <div>
              <p className="font-semibold text-sm">Reset Link Sent Successfully</p>
              <p className="text-xs mt-1 text-green-700 dark:text-green-300">
                Check your inbox for instructions to reset your password. (This is simulated, you can log in directly using your existing credentials).
              </p>
            </div>
          </div>
        </div>
      ) : (
        <>
          {error && (
            <div className="flex items-center gap-2.5 p-3.5 bg-red-50 text-red-800 border border-red-200 rounded-xl text-sm dark:bg-red-950/20 dark:border-red-900/35 dark:text-red-200">
              <FiAlertCircle className="text-lg shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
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

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-2.5 rounded-xl bg-orange-500 text-white font-semibold text-sm shadow-md shadow-orange-500/20 hover:bg-orange-600 transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'Sending link...' : 'Send Reset Link'}
            </button>
          </form>
        </>
      )}
    </div>
  );
}

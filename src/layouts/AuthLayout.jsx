import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { FiSun, FiMoon } from 'react-icons/fi';

export default function AuthLayout({ children }) {
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex bg-white dark:bg-zinc-950 transition-colors duration-300">
      {/* Theme Toggle Top-Right */}
      <div className="absolute top-5 right-5 z-50">
        <button
          onClick={toggleTheme}
          className="p-2.5 rounded-xl border border-orange-100/50 bg-white/80 dark:border-zinc-800 dark:bg-zinc-900/80 backdrop-blur-md text-gray-500 dark:text-zinc-400 hover:bg-orange-50 dark:hover:bg-zinc-850 cursor-pointer"
        >
          {theme === 'dark' ? <FiSun className="text-lg text-amber-400" /> : <FiMoon className="text-lg" />}
        </button>
      </div>

      {/* Visual Left Section - Hidden on Mobile */}
      <div className="hidden lg:flex lg:w-1/2 relative bg-orange-600 overflow-hidden items-center justify-center">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?auto=format&fit=crop&w=1200&q=80"
            alt="Beautiful Kitchen"
            className="w-full h-full object-cover opacity-35 filter brightness-75 scale-105 transition-transform duration-[10s] hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-orange-950 via-orange-800/40 to-transparent" />
        </div>

        <div className="relative z-10 p-12 text-white max-w-lg space-y-6">
          <div className="flex items-center gap-2">
            <span className="w-10 h-10 rounded-xl bg-white flex items-center justify-center text-orange-600 font-bold text-xl shadow-lg">
              🍳
            </span>
            <span className="text-2xl font-bold tracking-tight text-white">
              RecipeForge
            </span>
          </div>
          
          <h2 className="text-4xl font-extrabold leading-tight tracking-tight">
            Discover. Plan. Create. Feast.
          </h2>
          
          <p className="text-lg text-orange-100 font-medium">
            Unlock the ultimate culinary companion. Create personalized meal plans, design customized shopping lists, and share recipes with a chef community.
          </p>

          <div className="pt-6 border-t border-white/20">
            <p className="italic text-sm text-orange-200">
              "People who love to eat are always the best people."
            </p>
            <p className="text-xs font-semibold text-white/95 mt-2">— Julia Child</p>
          </div>
        </div>
      </div>

      {/* Form Right Section */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 md:p-16 relative">
        <div className="w-full max-w-md space-y-8">
          {/* Logo for mobile */}
          <div className="flex flex-col items-center lg:items-start lg:hidden text-center">
            <div className="w-12 h-12 rounded-2xl bg-orange-500 flex items-center justify-center text-white font-bold text-2xl shadow-md">
              🍳
            </div>
            <h1 className="text-2xl font-bold tracking-tight mt-3 text-gradient">
              RecipeForge
            </h1>
          </div>

          <div className="bg-orange-50/20 border border-orange-100/30 p-6 sm:p-8 rounded-3xl dark:bg-zinc-900/40 dark:border-zinc-850/50">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

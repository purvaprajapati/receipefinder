import { useState } from 'react';
import { Link, NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import { 
  FiHome, FiSearch, FiCalendar, FiShoppingCart, FiPlusSquare, 
  FiUsers, FiTrendingUp, FiSettings, FiLogOut, FiMenu, FiX, 
  FiSun, FiMoon, FiAward
} from 'react-icons/fi';

export default function MainLayout({ children }) {
  const { user, logout } = useAuth();
  const { theme, toggleTheme } = useTheme();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const navItems = [
    { name: 'Dashboard', path: '/', icon: <FiHome /> },
    { name: 'Recipe Finder', path: '/search', icon: <FiSearch /> },
    { name: 'Meal Planner', path: '/planner', icon: <FiCalendar /> },
    { name: 'Shopping List', path: '/shopping-list', icon: <FiShoppingCart /> },
    { name: 'Create Recipe', path: '/create-recipe', icon: <FiPlusSquare /> },
    { name: 'Community Hub', path: '/community', icon: <FiUsers /> },
    { name: 'Reports & Analytics', path: '/analytics', icon: <FiTrendingUp /> },
    { name: 'Admin Panel', path: '/admin', icon: <FiAward /> }
  ];

  return (
    <div className="min-h-screen flex flex-col bg-orange-50/20 text-gray-800 dark:bg-zinc-950 dark:text-zinc-100 transition-colors duration-300">
      {/* Top Navbar */}
      <header className="sticky top-0 z-40 w-full glass-nav shadow-premium dark:shadow-premium-dark flex items-center justify-between px-4 lg:px-8 py-3.5">
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="p-1.5 rounded-lg lg:hidden hover:bg-orange-100/50 dark:hover:bg-zinc-800 cursor-pointer"
          >
            {sidebarOpen ? <FiX className="text-xl" /> : <FiMenu className="text-xl" />}
          </button>
          <Link to="/" className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-xl bg-orange-500 flex items-center justify-center text-white font-bold text-lg shadow-md shadow-orange-500/20">
              🍳
            </span>
            <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-orange-500 to-amber-600 bg-clip-text text-transparent dark:from-orange-400 dark:to-amber-500">
              RecipeForge
            </span>
          </Link>
        </div>

        {/* User Info & Quick Controls */}
        <div className="flex items-center gap-4">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl text-gray-500 dark:text-zinc-400 hover:bg-orange-100/50 dark:hover:bg-zinc-850 transition-colors cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'dark' ? <FiSun className="text-lg text-amber-400" /> : <FiMoon className="text-lg" />}
          </button>

          {user && (
            <div className="flex items-center gap-3 pl-3 border-l border-orange-100 dark:border-zinc-800">
              <Link to="/profile" className="flex items-center gap-2 group">
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-8 h-8 rounded-full object-cover ring-2 ring-orange-400/50 group-hover:ring-orange-500 transition-all"
                />
                <span className="hidden sm:inline text-sm font-semibold hover:text-orange-500 dark:hover:text-orange-400 transition-colors">
                  {user.username}
                </span>
              </Link>
              <button
                onClick={handleLogout}
                className="p-2 rounded-xl text-red-500 hover:bg-red-50 dark:hover:bg-red-950/20 transition-colors cursor-pointer"
                title="Logout"
              >
                <FiLogOut className="text-lg" />
              </button>
            </div>
          )}
        </div>
      </header>

      {/* Main Body */}
      <div className="flex-1 flex relative">
        {/* Sidebar Overlay for Mobile */}
        {sidebarOpen && (
          <div 
            onClick={() => setSidebarOpen(false)}
            className="fixed inset-0 z-20 bg-zinc-900/40 backdrop-blur-xs lg:hidden"
          />
        )}

        {/* Responsive Navigation Sidebar */}
        <aside
          className={`fixed lg:sticky top-[69px] bottom-0 left-0 z-30 w-64 border-r border-orange-100/50 bg-white/95 dark:bg-zinc-900/95 dark:border-zinc-800/50 lg:bg-transparent lg:dark:bg-transparent flex flex-col p-5 gap-1.5 transition-transform duration-300 lg:translate-x-0
            ${sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}`}
          style={{ height: 'calc(100vh - 69px)' }}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) => 
                `flex items-center gap-3.5 px-4 py-3 rounded-xl font-medium transition-all duration-200 cursor-pointer
                ${isActive 
                  ? 'bg-orange-500 text-white shadow-md shadow-orange-500/20' 
                  : 'text-gray-600 dark:text-zinc-400 hover:bg-orange-50 dark:hover:bg-zinc-850 hover:text-orange-500 dark:hover:text-orange-350'
                }`
              }
            >
              <span className="text-lg shrink-0">{item.icon}</span>
              <span className="text-[14px]">{item.name}</span>
            </NavLink>
          ))}

          <div className="mt-auto pt-4 border-t border-orange-100/50 dark:border-zinc-800/50">
            {user ? (
              <Link
                to="/profile"
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2 rounded-xl hover:bg-orange-50 dark:hover:bg-zinc-850 transition-colors
                  ${location.pathname === '/profile' ? 'bg-orange-50/80 dark:bg-zinc-850' : ''}`}
              >
                <img
                  src={user.avatar}
                  alt={user.username}
                  className="w-10 h-10 rounded-full object-cover ring-2 ring-orange-500/30"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold truncate leading-tight">{user.username}</p>
                  <p className="text-xs text-gray-500 dark:text-zinc-400 truncate mt-0.5">{user.email}</p>
                </div>
              </Link>
            ) : (
              <Link
                to="/login"
                className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl border border-orange-500 text-orange-500 font-semibold hover:bg-orange-500 hover:text-white transition-all duration-200"
              >
                Sign In
              </Link>
            )}
          </div>
        </aside>

        {/* Central Content Panel */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 overflow-y-auto">
          <div className="max-w-6xl mx-auto space-y-6">
            {children}
          </div>
        </main>
      </div>

      {/* Footer */}
      <footer className="w-full py-4 text-center border-t border-orange-100/50 dark:border-zinc-850 bg-white/30 dark:bg-zinc-950/30 text-xs text-gray-400 dark:text-zinc-500">
        © {new Date().getFullYear()} RecipeForge Culinary Platform. Happy Cooking.
      </footer>
    </div>
  );
}

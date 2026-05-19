import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Sun, Moon, Sparkles, LayoutDashboard, Calendar, LogOut, User as UserIcon, BookOpen, MessageSquare } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';

const Navbar = ({ darkMode, setDarkMode }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const navLinks = [
    { name: 'Home', path: '/', icon: Sparkles },
    { name: 'Planner', path: '/planner', icon: Calendar },
    { name: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
    { name: 'Learning', path: '/learning', icon: BookOpen },
    { name: 'Community', path: '/community', icon: MessageSquare },
  ];

  return (
    <nav className="sticky top-4 z-50 mx-auto max-w-6xl px-4">
      <div className="glass rounded-2xl px-6 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="bg-primary-600 p-2 rounded-xl group-hover:rotate-12 transition-transform">
            <Sparkles className="text-white w-6 h-6" />
          </div>
          <span className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-primary-600 to-accent">
            SkillBridge AI
          </span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            const Icon = link.icon;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`flex items-center gap-2 font-medium transition-all duration-300 relative ${
                  isActive ? 'text-primary-600' : 'hover:text-primary-500 text-slate-500 dark:text-slate-400'
                }`}
              >
                <Icon size={18} />
                {link.name}
                {isActive && (
                  <motion.div
                    layoutId="nav-underline"
                    className="absolute -bottom-1 left-0 right-0 h-0.5 bg-primary-600 rounded-full"
                  />
                )}
              </Link>
            );
          })}
        </div>

        <div className="flex items-center gap-4">
          <button
            onClick={() => setDarkMode(!darkMode)}
            className="p-2 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
          >
            {darkMode ? <Sun size={20} className="text-yellow-400" /> : <Moon size={20} className="text-primary-600" />}
          </button>

          {user ? (
            <div className="flex items-center gap-3 pl-4 border-l border-slate-200 dark:border-slate-800">
              <div className="hidden sm:block text-right">
                <p className="text-xs font-bold leading-none">{user.name}</p>
                <p className="text-[10px] text-slate-500">Student</p>
              </div>
              <button 
                onClick={handleLogout}
                className="p-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-rose-100 dark:hover:bg-rose-900/30 text-slate-500 hover:text-rose-600 transition-all"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link to="/login" className="text-sm font-bold px-4 py-2 hover:text-primary-600 transition-colors">
                Login
              </Link>
              <Link to="/signup" className="btn-primary text-sm px-4 py-2">
                Sign Up
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

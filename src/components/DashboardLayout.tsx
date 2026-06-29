import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { 
  BookOpen, 
  LayoutDashboard, 
  Book, 
  Users, 
  ClipboardList, 
  Settings, 
  LogOut,
  Bell,
  Moon,
  Sun
} from 'lucide-react';
import { cn } from '../lib/utils';
import { useTheme } from '../contexts/ThemeContext';

export default function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();
  
  // A simple way to determine the current role view based on URL
  const role = location.pathname.includes('/student') 
    ? 'student' 
    : location.pathname.includes('/mentor') 
      ? 'mentor' 
      : 'admin';

  const handleLogout = () => {
    navigate('/login');
  };

  const navLinks = {
    student: [
      { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/student' },
      { icon: Book, label: 'My Courses', path: '/dashboard/student/courses' },
      { icon: ClipboardList, label: 'Assignments', path: '/dashboard/student/assignments' }
    ],
    mentor: [
      { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/mentor' },
      { icon: Book, label: 'Manage Courses', path: '/dashboard/mentor/courses' },
      { icon: ClipboardList, label: 'Review Assignments', path: '/dashboard/mentor/assignments' },
      { icon: Users, label: 'Students', path: '/dashboard/mentor/students' }
    ],
    admin: [
      { icon: LayoutDashboard, label: 'Overview', path: '/dashboard/admin' },
      { icon: Book, label: 'All Courses', path: '/dashboard/admin/courses' },
      { icon: Users, label: 'Users', path: '/dashboard/admin/users' },
      { icon: Settings, label: 'Settings', path: '/dashboard/admin/settings' }
    ]
  };

  const currentLinks = navLinks[role as keyof typeof navLinks];

  return (
    <div className="min-h-screen bg-bg-light dark:bg-[#020617] flex font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white dark:bg-[#0F172A] border-r border-gray-200 dark:border-dark-700 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-gray-200 dark:border-dark-700">
           <Link to="/" className="flex items-center gap-2 text-primary-500">
            <BookOpen className="h-6 w-6" />
            <span className="font-display font-bold text-lg text-dark-900 dark:text-white tracking-tight">
              Batoi SIP Hub
            </span>
          </Link>
        </div>

        <div className="p-4 border-b border-gray-100 dark:border-dark-700">
          <div className="flex items-center gap-3">
            <div className="h-10 w-10 rounded-full bg-primary-100 flex items-center justify-center text-primary-600 font-bold uppercase">
              {role[0]}
            </div>
            <div>
              <p className="text-sm font-semibold text-dark-900 dark:text-white capitalize">{role} User</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 capitalize">{role} Account</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 py-4 px-3 space-y-1">
          {currentLinks.map((link) => {
            const Icon = link.icon;
            const isActive = location.pathname === link.path;
            
            return (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                  isActive 
                    ? "bg-primary-50 dark:bg-primary-900/20 text-primary-600 dark:text-primary-400" 
                    : "text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-dark-800 hover:text-dark-900 dark:hover:text-white"
                )}
              >
                <Icon className={cn("h-5 w-5", isActive ? "text-primary-600" : "text-gray-400")} />
                {link.label}
              </Link>
            )
          })}
        </nav>

        <div className="p-4 border-t border-gray-200 dark:border-dark-700">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 px-3 py-2 w-full rounded-lg text-sm font-medium text-gray-600 dark:text-gray-300 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 dark:hover:text-red-400 transition-colors"
          >
            <LogOut className="h-5 w-5 text-gray-400 dark:text-gray-500 group-hover:text-red-600 dark:group-hover:text-red-400" />
            Log out
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white dark:bg-[#0F172A] border-b border-gray-200 dark:border-dark-700 flex items-center justify-between px-4 sm:px-6 lg:px-8">
          <h1 className="text-xl font-semibold text-dark-900 dark:text-white capitalize">
            {currentLinks.find(l => l.path === location.pathname)?.label || 'Dashboard'}
          </h1>
          <div className="flex items-center gap-4">
            <button 
              onClick={toggleTheme}
              className="p-2 text-gray-400 dark:text-gray-300 hover:text-gray-500 dark:hover:text-white relative"
            >
              {theme === 'dark' ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </button>
            <button className="p-2 text-gray-400 dark:text-gray-300 hover:text-gray-500 dark:hover:text-white relative">
              <Bell className="h-5 w-5" />
              <span className="absolute top-1.5 right-1.5 h-2 w-2 rounded-full bg-red-500 border-2 border-white dark:border-[#0F172A]"></span>
            </button>
          </div>
        </header>

        <main className="flex-1 overflow-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

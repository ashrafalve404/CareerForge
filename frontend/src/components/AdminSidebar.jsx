import { Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, Users, BarChart3, Flame, LogOut, ClipboardCheck, Briefcase, X } from 'lucide-react';

export default function AdminSidebar({ onClose }) {
  const location = useLocation();
  
  const links = [
    { path: '/admin/dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { path: '/admin/users', label: 'Users', icon: Users },
    { path: '/admin/quizzes', label: 'Quizzes', icon: ClipboardCheck },
    { path: '/admin/career-matches', label: 'Career Matches', icon: Briefcase },
    { path: '/admin/analytics', label: 'Analytics', icon: BarChart3 },
  ];

  const handleLogout = () => {
    localStorage.removeItem('token');
    window.location.href = '/login';
  };

  return (
    <aside className="w-64 bg-gray-900 min-h-screen flex flex-col">
      <div className="p-6 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <Flame className="h-8 w-8 text-orange-500" />
          <span className="text-xl font-bold text-white">CareerForge</span>
        </Link>
        <button 
          onClick={onClose}
          className="lg:hidden p-1 rounded hover:bg-gray-800"
        >
          <X className="h-5 w-5 text-gray-400" />
        </button>
      </div>
      <p className="px-6 text-xs text-gray-400 mt-1">Admin Panel</p>

      <nav className="flex-1 px-4 mt-4">
        {links.map((link) => {
          const Icon = link.icon;
          const isActive = location.pathname === link.path;
          return (
            <Link
              key={link.path}
              to={link.path}
              onClick={onClose}
              className={`flex items-center gap-3 px-4 py-3 rounded-lg mb-1 transition-colors ${
                isActive
                  ? 'bg-orange-600 text-white'
                  : 'text-gray-300 hover:bg-gray-800 hover:text-white'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="font-medium">{link.label}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-gray-800">
        <Link
          to="/"
          onClick={onClose}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors"
        >
          <Flame className="h-5 w-5" />
          <span className="font-medium">Back to Home</span>
        </Link>
        <button
          onClick={handleLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-300 hover:bg-gray-800 hover:text-white transition-colors w-full"
        >
          <LogOut className="h-5 w-5" />
          <span className="font-medium">Logout</span>
        </button>
      </div>
    </aside>
  );
}
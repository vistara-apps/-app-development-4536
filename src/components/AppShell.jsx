import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useUser } from '../contexts/UserContext';
import { 
  Home, 
  Palette, 
  Globe, 
  Megaphone, 
  FileText, 
  Settings, 
  LogOut,
  Rocket
} from 'lucide-react';

const navigation = [
  { name: 'Dashboard', href: '/dashboard', icon: Home },
  { name: 'Branding', href: '/branding', icon: Palette },
  { name: 'Website', href: '/website', icon: Globe },
  { name: 'Marketing', href: '/marketing', icon: Megaphone },
  { name: 'Legal', href: '/legal', icon: FileText },
];

export default function AppShell({ children }) {
  const { state, dispatch } = useUser();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: 'LOGOUT' });
    navigate('/');
  };

  return (
    <div className="flex h-screen bg-bg">
      {/* Sidebar */}
      <div className="hidden md:flex md:w-64 md:flex-col">
        <div className="flex flex-col flex-grow pt-5 overflow-y-auto bg-white shadow-card">
          {/* Logo */}
          <div className="flex items-center flex-shrink-0 px-4 pb-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-primary rounded-md flex items-center justify-center">
                <Rocket className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-gray-900">LaunchNest</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="mt-5 flex-1 px-2 space-y-1">
            {navigation.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`${
                    location.pathname === item.href
                      ? 'bg-primary text-white'
                      : 'text-gray-600 hover:bg-surface'
                  } group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors`}
                >
                  <Icon className="mr-3 h-5 w-5" />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* User info & logout */}
          <div className="flex-shrink-0 border-t border-border p-4">
            {state.user && (
              <div className="mb-4">
                <p className="text-sm font-medium text-gray-900">{state.user.email}</p>
                {state.subscriptionTier && (
                  <p className="text-xs text-gray-500 capitalize">{state.subscriptionTier} Plan</p>
                )}
              </div>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center w-full px-2 py-2 text-sm text-gray-600 hover:bg-surface rounded-md transition-colors"
            >
              <LogOut className="mr-3 h-5 w-5" />
              Sign Out
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* Mobile header */}
        <div className="md:hidden bg-white shadow-sm px-4 py-3 flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-6 h-6 bg-primary rounded flex items-center justify-center">
              <Rocket className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-gray-900">LaunchNest</span>
          </div>
          <button
            onClick={handleLogout}
            className="p-2 text-gray-600 hover:bg-surface rounded-md"
          >
            <LogOut className="w-5 h-5" />
          </button>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
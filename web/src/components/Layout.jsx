import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth.jsx';
import NebulaLogo from './NebulaLogo';
import {
  HomeIcon,
  PlusIcon,
  ClockIcon,
  ChartBarIcon,
  CogIcon,
  ArrowRightOnRectangleIcon,
  CreditCardIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const Layout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const navigation = [
    { name: 'Dashboard', href: '/dashboard', icon: HomeIcon },
    { name: 'Nova Tarefa', href: '/tasks/new', icon: PlusIcon },
    { name: 'Minhas Tarefas', href: '/tasks', icon: ClockIcon },
    { name: 'Estatísticas', href: '/stats', icon: ChartBarIcon },
    { name: 'Planos', href: '/plans', icon: CreditCardIcon },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const getPlanBadgeColor = (plan) => {
    switch (plan) {
      case 'nebula_lite':
        return 'bg-gray-100 text-gray-800';
      case 'nebula':
        return 'bg-nebula-100 text-nebula-800';
      case 'nebula_ultra':
        return 'bg-purple-100 text-purple-800';
      default:
        return 'bg-gray-100 text-gray-800';
    }
  };

  const getPlanName = (plan) => {
    switch (plan) {
      case 'nebula_lite':
        return 'Lite';
      case 'nebula':
        return 'Nebula';
      case 'nebula_ultra':
        return 'Ultra';
      default:
        return 'Lite';
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="fixed inset-y-0 left-0 z-50 w-64 bg-white shadow-lg">
        <div className="flex h-full flex-col">
          {/* Logo */}
          <div className="flex h-16 items-center justify-center border-b border-gray-200">
            <Link to="/dashboard" className="flex items-center space-x-3">
              <NebulaLogo size="md" />
              <span className="text-xl font-bold text-gray-900">Nebula AI</span>
            </Link>
          </div>

          {/* User info */}
          <div className="border-b border-gray-200 p-4">
            <div className="flex items-center space-x-3">
              <div className="flex-shrink-0">
                <div className="w-10 h-10 bg-nebula-100 rounded-full flex items-center justify-center">
                  <UserIcon className="w-6 h-6 text-nebula-600" />
                </div>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-gray-900 truncate">
                  {user?.name}
                </p>
                <div className="flex items-center space-x-2">
                  <span className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium ${getPlanBadgeColor(user?.plan)}`}>
                    {getPlanName(user?.plan)}
                  </span>
                  <span className="text-xs text-gray-500">
                    {user?.credits} créditos
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 p-4">
            {navigation.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`group flex items-center px-2 py-2 text-sm font-medium rounded-md transition-colors ${
                    isActive
                      ? 'bg-nebula-100 text-nebula-900'
                      : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                  }`}
                >
                  <item.icon
                    className={`mr-3 h-5 w-5 flex-shrink-0 ${
                      isActive ? 'text-nebula-500' : 'text-gray-400 group-hover:text-gray-500'
                    }`}
                  />
                  {item.name}
                </Link>
              );
            })}
          </nav>

          {/* Bottom actions */}
          <div className="border-t border-gray-200 p-4 space-y-1">
            <Link
              to="/settings"
              className="group flex items-center px-2 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <CogIcon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
              Configurações
            </Link>
            <button
              onClick={handleLogout}
              className="group flex items-center w-full px-2 py-2 text-sm font-medium text-gray-600 rounded-md hover:bg-gray-50 hover:text-gray-900 transition-colors"
            >
              <ArrowRightOnRectangleIcon className="mr-3 h-5 w-5 text-gray-400 group-hover:text-gray-500" />
              Sair
            </button>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="pl-64">
        <main className="py-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
};

export default Layout;
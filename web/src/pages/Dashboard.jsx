import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { useAuth } from '../hooks/useAuth.jsx';
import { taskService } from '../services/api.jsx';
import {
  PlusIcon,
  ClockIcon,
  CheckCircleIcon,
  XCircleIcon,
  CreditCardIcon,
  ChartBarIcon
} from '@heroicons/react/24/outline';

const Dashboard = () => {
  const { user } = useAuth();

  const { data: stats, isLoading: statsLoading } = useQuery(
    'taskStats',
    taskService.getStats,
    {
      select: (response) => response.data.data
    }
  );

  const { data: recentTasks, isLoading: tasksLoading } = useQuery(
    'recentTasks',
    () => taskService.getTasks({ limit: 5 }),
    {
      select: (response) => response.data.data.tasks
    }
  );

  const getPlanName = (plan) => {
    switch (plan) {
      case 'nebula_lite':
        return 'Nebula Lite';
      case 'nebula':
        return 'Nebula';
      case 'nebula_ultra':
        return 'Nebula Ultra';
      default:
        return 'Nebula Lite';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed':
        return <CheckCircleIcon className="w-5 h-5 text-green-500" />;
      case 'failed':
        return <XCircleIcon className="w-5 h-5 text-red-500" />;
      case 'processing':
        return <div className="w-5 h-5 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
      default:
        return <ClockIcon className="w-5 h-5 text-yellow-500" />;
    }
  };

  const getStatusText = (status) => {
    switch (status) {
      case 'pending':
        return 'Pendente';
      case 'processing':
        return 'Processando';
      case 'completed':
        return 'Concluída';
      case 'failed':
        return 'Falhou';
      case 'cancelled':
        return 'Cancelada';
      default:
        return status;
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">
          Bem-vindo, {user?.name}!
        </h1>
        <p className="mt-1 text-sm text-gray-600">
          Gerencie suas tarefas de IA e monitore seu uso
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Link
          to="/tasks/new"
          className="bg-nebula-600 hover:bg-nebula-700 text-white p-6 rounded-lg transition-colors group"
        >
          <div className="flex items-center">
            <PlusIcon className="w-8 h-8 mr-3" />
            <div>
              <h3 className="text-lg font-semibold">Nova Tarefa</h3>
              <p className="text-nebula-100">Criar uma nova tarefa de IA</p>
            </div>
          </div>
        </Link>

        <Link
          to="/tasks"
          className="bg-white hover:bg-gray-50 border border-gray-200 p-6 rounded-lg transition-colors group"
        >
          <div className="flex items-center">
            <ClockIcon className="w-8 h-8 mr-3 text-gray-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Minhas Tarefas</h3>
              <p className="text-gray-600">Ver todas as tarefas</p>
            </div>
          </div>
        </Link>

        <Link
          to="/plans"
          className="bg-white hover:bg-gray-50 border border-gray-200 p-6 rounded-lg transition-colors group"
        >
          <div className="flex items-center">
            <CreditCardIcon className="w-8 h-8 mr-3 text-gray-600" />
            <div>
              <h3 className="text-lg font-semibold text-gray-900">Planos</h3>
              <p className="text-gray-600">Gerenciar assinatura</p>
            </div>
          </div>
        </Link>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-nebula-100 rounded-lg">
              <CreditCardIcon className="w-6 h-6 text-nebula-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Créditos</p>
              <p className="text-2xl font-bold text-gray-900">{user?.credits || 0}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-blue-100 rounded-lg">
              <ChartBarIcon className="w-6 h-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total de Tarefas</p>
              <p className="text-2xl font-bold text-gray-900">
                {statsLoading ? '...' : stats?.overall?.totalTasks || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-green-100 rounded-lg">
              <CheckCircleIcon className="w-6 h-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Concluídas</p>
              <p className="text-2xl font-bold text-gray-900">
                {statsLoading ? '...' : stats?.overall?.completedTasks || 0}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-2 bg-purple-100 rounded-lg">
              <ClockIcon className="w-6 h-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Este Mês</p>
              <p className="text-2xl font-bold text-gray-900">
                {statsLoading ? '...' : stats?.monthly?.monthlyTasks || 0}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Plan Info */}
      <div className="card">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-semibold text-gray-900">Plano Atual</h3>
            <p className="text-sm text-gray-600 mt-1">
              Você está no plano <span className="font-medium">{getPlanName(user?.plan)}</span>
            </p>
          </div>
          <Link
            to="/plans"
            className="btn-outline"
          >
            Gerenciar Plano
          </Link>
        </div>
      </div>

      {/* Recent Tasks */}
      <div className="card">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-gray-900">Tarefas Recentes</h3>
          <Link
            to="/tasks"
            className="text-sm text-nebula-600 hover:text-nebula-500"
          >
            Ver todas
          </Link>
        </div>

        {tasksLoading ? (
          <div className="space-y-3">
            {[...Array(3)].map((_, i) => (
              <div key={i} className="animate-pulse">
                <div className="h-4 bg-gray-200 rounded w-3/4 mb-2"></div>
                <div className="h-3 bg-gray-200 rounded w-1/2"></div>
              </div>
            ))}
          </div>
        ) : recentTasks?.length > 0 ? (
          <div className="space-y-3">
            {recentTasks.map((task) => (
              <div key={task._id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center space-x-3">
                  {getStatusIcon(task.status)}
                  <div>
                    <p className="font-medium text-gray-900">{task.title}</p>
                    <p className="text-sm text-gray-600">
                      {getStatusText(task.status)} • {formatDate(task.createdAt)}
                    </p>
                  </div>
                </div>
                <Link
                  to={`/tasks/${task._id}`}
                  className="text-sm text-nebula-600 hover:text-nebula-500"
                >
                  Ver detalhes
                </Link>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <ClockIcon className="w-12 h-12 text-gray-400 mx-auto mb-4" />
            <p className="text-gray-600">Nenhuma tarefa encontrada</p>
            <Link
              to="/tasks/new"
              className="btn-primary mt-4 inline-flex items-center"
            >
              <PlusIcon className="w-4 h-4 mr-2" />
              Criar primeira tarefa
            </Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default Dashboard;
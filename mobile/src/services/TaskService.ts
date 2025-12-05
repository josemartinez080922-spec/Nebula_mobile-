import ApiService from './ApiService';
import {Task, CreateTaskRequest, TaskResponse} from '../types/Task';

export class TaskService {
  static async createTask(taskData: CreateTaskRequest): Promise<Task> {
    try {
      const response: TaskResponse = await ApiService.post('/api/tasks', taskData);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      throw new Error(response.message || 'Erro ao criar tarefa');
    } catch (error: any) {
      console.error('Erro ao criar tarefa:', error);
      throw new Error(error.response?.data?.message || 'Erro ao criar tarefa');
    }
  }

  static async getTasks(): Promise<Task[]> {
    try {
      const response: {success: boolean; data?: Task[]} = await ApiService.get('/api/tasks');
      
      if (response.success && response.data) {
        return response.data;
      }
      
      return [];
    } catch (error: any) {
      console.error('Erro ao buscar tarefas:', error);
      throw new Error(error.response?.data?.message || 'Erro ao buscar tarefas');
    }
  }

  static async getTask(taskId: string): Promise<Task | null> {
    try {
      const response: TaskResponse = await ApiService.get(`/api/tasks/${taskId}`);
      
      if (response.success && response.data) {
        return response.data;
      }
      
      return null;
    } catch (error: any) {
      console.error('Erro ao buscar tarefa:', error);
      throw new Error(error.response?.data?.message || 'Erro ao buscar tarefa');
    }
  }

  static async deleteTask(taskId: string): Promise<boolean> {
    try {
      const response: {success: boolean} = await ApiService.delete(`/api/tasks/${taskId}`);
      return response.success;
    } catch (error: any) {
      console.error('Erro ao deletar tarefa:', error);
      throw new Error(error.response?.data?.message || 'Erro ao deletar tarefa');
    }
  }
}
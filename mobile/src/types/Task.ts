export interface Task {
  id: string;
  userId: number;
  title: string;
  description: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  result?: string;
  creditsUsed: number;
  createdAt: string;
  completedAt?: string;
}

export interface CreateTaskRequest {
  title: string;
  description: string;
}

export interface TaskResponse {
  success: boolean;
  data?: Task;
  message?: string;
}
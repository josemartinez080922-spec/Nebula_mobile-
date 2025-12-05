export interface User {
  id: number;
  email: string;
  name: string;
  plan: 'nebula_lite' | 'nebula' | 'nebula_ultra';
  credits: number;
  createdAt: string;
}

export interface LoginRequest {
  email: string;
  password: string;
}

export interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  success: boolean;
  data?: {
    user: User;
    token: string;
  };
  message?: string;
}
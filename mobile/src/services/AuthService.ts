import AsyncStorage from '@react-native-async-storage/async-storage';
import ApiService from './ApiService';
import {User, LoginRequest, RegisterRequest, AuthResponse} from '../types/User';

export class AuthService {
  static async login(credentials: LoginRequest): Promise<User | null> {
    try {
      const response: AuthResponse = await ApiService.post('/api/auth/login', credentials);
      
      if (response.success && response.data) {
        await AsyncStorage.setItem('authToken', response.data.token);
        return response.data.user;
      }
      
      throw new Error(response.message || 'Erro no login');
    } catch (error: any) {
      console.error('Erro no login:', error);
      throw new Error(error.response?.data?.message || 'Erro ao fazer login');
    }
  }

  static async register(userData: RegisterRequest): Promise<User | null> {
    try {
      const response: AuthResponse = await ApiService.post('/api/auth/register', userData);
      
      if (response.success && response.data) {
        await AsyncStorage.setItem('authToken', response.data.token);
        return response.data.user;
      }
      
      throw new Error(response.message || 'Erro no registro');
    } catch (error: any) {
      console.error('Erro no registro:', error);
      throw new Error(error.response?.data?.message || 'Erro ao criar conta');
    }
  }

  static async validateToken(token: string): Promise<User | null> {
    try {
      const response: {success: boolean; data?: {user: User}} = await ApiService.get('/api/auth/me');
      
      if (response.success && response.data) {
        return response.data.user;
      }
      
      return null;
    } catch (error) {
      console.error('Erro ao validar token:', error);
      await AsyncStorage.removeItem('authToken');
      return null;
    }
  }

  static async logout(): Promise<void> {
    try {
      await AsyncStorage.removeItem('authToken');
    } catch (error) {
      console.error('Erro ao fazer logout:', error);
    }
  }

  static async getStoredToken(): Promise<string | null> {
    try {
      return await AsyncStorage.getItem('authToken');
    } catch (error) {
      console.error('Erro ao obter token:', error);
      return null;
    }
  }
}
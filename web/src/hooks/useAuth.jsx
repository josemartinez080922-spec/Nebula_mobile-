import { createContext, useContext, useState, useEffect } from 'react';
import { authService } from '../services/api.jsx';
import toast from 'react-hot-toast';

const AuthContext = createContext();

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth deve ser usado dentro de AuthProvider');
  }
  return context;
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    try {
      const token = localStorage.getItem('nebula_token');
      if (!token) {
        setLoading(false);
        return;
      }

      const response = await authService.getProfile();
      setUser(response.data.data.user);
      setIsAuthenticated(true);
    } catch (error) {
      localStorage.removeItem('nebula_token');
      localStorage.removeItem('nebula_user');
    } finally {
      setLoading(false);
    }
  };

  const login = async (credentials) => {
    try {
      const response = await authService.login(credentials);
      const { token, data } = response.data;
      
      localStorage.setItem('nebula_token', token);
      localStorage.setItem('nebula_user', JSON.stringify(data.user));
      
      setUser(data.user);
      setIsAuthenticated(true);
      
      toast.success('Login realizado com sucesso!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao fazer login';
      return { success: false, message };
    }
  };

  const register = async (userData) => {
    try {
      const response = await authService.register(userData);
      const { token, data } = response.data;
      
      localStorage.setItem('nebula_token', token);
      localStorage.setItem('nebula_user', JSON.stringify(data.user));
      
      setUser(data.user);
      setIsAuthenticated(true);
      
      toast.success('Conta criada com sucesso!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao criar conta';
      return { success: false, message };
    }
  };

  const logout = () => {
    localStorage.removeItem('nebula_token');
    localStorage.removeItem('nebula_user');
    setUser(null);
    setIsAuthenticated(false);
    toast.success('Logout realizado com sucesso!');
  };

  const updateProfile = async (profileData) => {
    try {
      const response = await authService.updateProfile(profileData);
      setUser(response.data.data.user);
      localStorage.setItem('nebula_user', JSON.stringify(response.data.data.user));
      toast.success('Perfil atualizado com sucesso!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao atualizar perfil';
      return { success: false, message };
    }
  };

  const updatePassword = async (passwordData) => {
    try {
      await authService.updatePassword(passwordData);
      toast.success('Senha atualizada com sucesso!');
      return { success: true };
    } catch (error) {
      const message = error.response?.data?.message || 'Erro ao atualizar senha';
      return { success: false, message };
    }
  };

  const refreshUser = async () => {
    try {
      const response = await authService.getProfile();
      setUser(response.data.data.user);
      localStorage.setItem('nebula_user', JSON.stringify(response.data.data.user));
    } catch (error) {
      console.error('Erro ao atualizar dados do usuário:', error);
    }
  };

  const value = {
    user,
    loading,
    isAuthenticated,
    login,
    register,
    logout,
    updateProfile,
    updatePassword,
    refreshUser,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};
import React, {useEffect, useState} from 'react';
import {
  SafeAreaView,
  StatusBar,
  StyleSheet,
  View,
  Text,
  Alert,
} from 'react-native';
import {NavigationContainer} from '@react-navigation/native';
import {createStackNavigator} from '@react-navigation/stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Screens
import LoginScreen from './screens/LoginScreen';
import DashboardScreen from './screens/DashboardScreen';
import TaskScreen from './screens/TaskScreen';
import PlansScreen from './screens/PlansScreen';

// Services
import {AuthService} from './services/AuthService';
import {NotificationService} from './services/NotificationService';

// Types
import {User} from './types/User';

const Stack = createStackNavigator();

const App: React.FC = () => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    initializeApp();
  }, []);

  const initializeApp = async () => {
    try {
      // Inicializar notificações
      await NotificationService.initialize();
      
      // Verificar se há token salvo
      const token = await AsyncStorage.getItem('authToken');
      if (token) {
        const userData = await AuthService.validateToken(token);
        if (userData) {
          setUser(userData);
        }
      }
    } catch (error) {
      console.error('Erro ao inicializar app:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleLogin = (userData: User) => {
    setUser(userData);
  };

  const handleLogout = async () => {
    try {
      await AsyncStorage.removeItem('authToken');
      setUser(null);
    } catch (error) {
      Alert.alert('Erro', 'Erro ao fazer logout');
    }
  };

  if (isLoading) {
    return (
      <SafeAreaView style={styles.loadingContainer}>
        <Text style={styles.loadingText}>Carregando Nebula AI...</Text>
      </SafeAreaView>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor="#1a1a2e" />
      <Stack.Navigator
        screenOptions={{
          headerStyle: {
            backgroundColor: '#1a1a2e',
          },
          headerTintColor: '#fff',
          headerTitleStyle: {
            fontWeight: 'bold',
          },
        }}>
        {user ? (
          <>
            <Stack.Screen
              name="Dashboard"
              options={{title: 'Nebula AI'}}
              children={(props) => (
                <DashboardScreen {...props} user={user} onLogout={handleLogout} />
              )}
            />
            <Stack.Screen
              name="Task"
              component={TaskScreen}
              options={{title: 'Nova Tarefa'}}
            />
            <Stack.Screen
              name="Plans"
              component={PlansScreen}
              options={{title: 'Planos'}}
            />
          </>
        ) : (
          <Stack.Screen
            name="Login"
            options={{headerShown: false}}
            children={(props) => (
              <LoginScreen {...props} onLogin={handleLogin} />
            )}
          />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1a1a2e',
  },
  loadingText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default App;
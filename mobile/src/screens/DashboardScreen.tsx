import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  RefreshControl,
  Alert,
  FlatList,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {User} from '../types/User';
import {Task} from '../types/Task';
import {TaskService} from '../services/TaskService';
import NebulaLogo from '../components/NebulaLogo';
import TaskCard from '../components/TaskCard';

interface Props {
  user: User;
  onLogout: () => void;
}

const DashboardScreen: React.FC<Props> = ({user, onLogout}) => {
  const navigation = useNavigation();
  const [tasks, setTasks] = useState<Task[]>([]);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    loadTasks();
  }, []);

  const loadTasks = async () => {
    try {
      const userTasks = await TaskService.getTasks();
      setTasks(userTasks);
    } catch (error: any) {
      console.error('Erro ao carregar tarefas:', error);
    }
  };

  const onRefresh = async () => {
    setRefreshing(true);
    await loadTasks();
    setRefreshing(false);
  };

  const handleLogout = () => {
    Alert.alert(
      'Sair',
      'Tem certeza que deseja sair?',
      [
        {text: 'Cancelar', style: 'cancel'},
        {text: 'Sair', style: 'destructive', onPress: onLogout},
      ]
    );
  };

  const getPlanDisplayName = (plan: string) => {
    switch (plan) {
      case 'nebula_lite':
        return 'Nebula Lite';
      case 'nebula':
        return 'Nebula';
      case 'nebula_ultra':
        return 'Nebula Ultra';
      default:
        return plan;
    }
  };

  const getPlanColor = (plan: string) => {
    switch (plan) {
      case 'nebula_lite':
        return '#888';
      case 'nebula':
        return '#4CAF50';
      case 'nebula_ultra':
        return '#FFD700';
      default:
        return '#888';
    }
  };

  const renderTask = ({item}: {item: Task}) => (
    <TaskCard task={item} onRefresh={loadTasks} />
  );

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerLeft}>
          <NebulaLogo size={40} />
          <View style={styles.userInfo}>
            <Text style={styles.welcomeText}>Olá, {user.name}!</Text>
            <View style={styles.planContainer}>
              <Text style={[styles.planText, {color: getPlanColor(user.plan)}]}>
                {getPlanDisplayName(user.plan)}
              </Text>
            </View>
          </View>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Sair</Text>
        </TouchableOpacity>
      </View>

      {/* Credits Card */}
      <View style={styles.creditsCard}>
        <Text style={styles.creditsTitle}>Créditos Disponíveis</Text>
        <Text style={styles.creditsAmount}>{user.credits}</Text>
        <TouchableOpacity
          style={styles.upgradeButton}
          onPress={() => navigation.navigate('Plans' as never)}>
          <Text style={styles.upgradeText}>Gerenciar Plano</Text>
        </TouchableOpacity>
      </View>

      {/* Quick Actions */}
      <View style={styles.actionsContainer}>
        <TouchableOpacity
          style={styles.actionButton}
          onPress={() => navigation.navigate('Task' as never)}>
          <Text style={styles.actionIcon}>🤖</Text>
          <Text style={styles.actionText}>Nova Tarefa</Text>
        </TouchableOpacity>
      </View>

      {/* Recent Tasks */}
      <View style={styles.tasksContainer}>
        <Text style={styles.sectionTitle}>Tarefas Recentes</Text>
        {tasks.length > 0 ? (
          <FlatList
            data={tasks.slice(0, 5)}
            renderItem={renderTask}
            keyExtractor={(item) => item.id}
            scrollEnabled={false}
          />
        ) : (
          <View style={styles.emptyState}>
            <Text style={styles.emptyText}>Nenhuma tarefa ainda</Text>
            <Text style={styles.emptySubtext}>
              Crie sua primeira tarefa para começar!
            </Text>
          </View>
        )}
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 20,
    paddingTop: 10,
  },
  headerLeft: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  userInfo: {
    marginLeft: 15,
  },
  welcomeText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
  planContainer: {
    marginTop: 2,
  },
  planText: {
    fontSize: 14,
    fontWeight: '600',
  },
  logoutButton: {
    backgroundColor: '#ff4757',
    paddingHorizontal: 15,
    paddingVertical: 8,
    borderRadius: 8,
  },
  logoutText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  creditsCard: {
    backgroundColor: '#16213e',
    margin: 20,
    padding: 25,
    borderRadius: 15,
    alignItems: 'center',
  },
  creditsTitle: {
    color: '#888',
    fontSize: 16,
    marginBottom: 10,
  },
  creditsAmount: {
    color: '#4CAF50',
    fontSize: 36,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  upgradeButton: {
    backgroundColor: '#4CAF50',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 8,
  },
  upgradeText: {
    color: '#fff',
    fontWeight: 'bold',
  },
  actionsContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    paddingHorizontal: 20,
    marginBottom: 30,
  },
  actionButton: {
    backgroundColor: '#16213e',
    padding: 20,
    borderRadius: 15,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: 5,
  },
  actionIcon: {
    fontSize: 30,
    marginBottom: 10,
  },
  actionText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
  tasksContainer: {
    paddingHorizontal: 20,
    paddingBottom: 20,
  },
  sectionTitle: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  emptyState: {
    backgroundColor: '#16213e',
    padding: 30,
    borderRadius: 15,
    alignItems: 'center',
  },
  emptyText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 5,
  },
  emptySubtext: {
    color: '#888',
    fontSize: 14,
    textAlign: 'center',
  },
});

export default DashboardScreen;
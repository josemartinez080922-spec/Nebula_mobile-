import React, {useState} from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import {useNavigation} from '@react-navigation/native';
import {TaskService} from '../services/TaskService';
import {NotificationService} from '../services/NotificationService';

const TaskScreen: React.FC = () => {
  const navigation = useNavigation();
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [loading, setLoading] = useState(false);

  const handleCreateTask = async () => {
    if (!title.trim() || !description.trim()) {
      Alert.alert('Erro', 'Preencha o título e a descrição da tarefa');
      return;
    }

    setLoading(true);
    try {
      const task = await TaskService.createTask({
        title: title.trim(),
        description: description.trim(),
      });

      Alert.alert(
        'Sucesso',
        'Tarefa criada com sucesso! Você será notificado quando ela for concluída.',
        [
          {
            text: 'OK',
            onPress: () => navigation.goBack(),
          },
        ]
      );

      // Simular notificação de conclusão após alguns segundos (para demonstração)
      setTimeout(() => {
        NotificationService.showTaskCompleted(
          task.title,
          'Sua tarefa foi processada com sucesso pelo Nebula AI!'
        );
      }, 5000);
    } catch (error: any) {
      Alert.alert('Erro', error.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        <Text style={styles.title}>Nova Tarefa para o Nebula AI</Text>
        <Text style={styles.subtitle}>
          Descreva o que você gostaria que o Nebula AI faça por você
        </Text>

        <View style={styles.form}>
          <Text style={styles.label}>Título da Tarefa</Text>
          <TextInput
            style={styles.input}
            placeholder="Ex: Analisar dados de vendas"
            placeholderTextColor="#666"
            value={title}
            onChangeText={setTitle}
            maxLength={100}
          />

          <Text style={styles.label}>Descrição Detalhada</Text>
          <TextInput
            style={[styles.input, styles.textArea]}
            placeholder="Descreva em detalhes o que você precisa. Quanto mais específico, melhor será o resultado."
            placeholderTextColor="#666"
            value={description}
            onChangeText={setDescription}
            multiline
            numberOfLines={6}
            textAlignVertical="top"
            maxLength={1000}
          />

          <View style={styles.infoCard}>
            <Text style={styles.infoTitle}>💡 Dicas para melhores resultados:</Text>
            <Text style={styles.infoText}>
              • Seja específico sobre o que você quer{'\n'}
              • Inclua contexto relevante{'\n'}
              • Mencione o formato de saída desejado{'\n'}
              • Forneça exemplos quando possível
            </Text>
          </View>

          <View style={styles.costInfo}>
            <Text style={styles.costText}>
              💰 Esta tarefa custará aproximadamente 1-5 créditos
            </Text>
          </View>

          <TouchableOpacity
            style={[styles.button, loading && styles.buttonDisabled]}
            onPress={handleCreateTask}
            disabled={loading}>
            {loading ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.buttonText}>Criar Tarefa</Text>
            )}
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#1a1a2e',
  },
  content: {
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
  },
  subtitle: {
    fontSize: 16,
    color: '#888',
    marginBottom: 30,
    lineHeight: 22,
  },
  form: {
    backgroundColor: '#16213e',
    borderRadius: 15,
    padding: 20,
  },
  label: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
    marginTop: 15,
  },
  input: {
    backgroundColor: '#0f3460',
    borderRadius: 10,
    padding: 15,
    color: '#fff',
    fontSize: 16,
    marginBottom: 10,
  },
  textArea: {
    height: 120,
    textAlignVertical: 'top',
  },
  infoCard: {
    backgroundColor: '#0f3460',
    borderRadius: 10,
    padding: 15,
    marginTop: 20,
  },
  infoTitle: {
    color: '#4CAF50',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },
  infoText: {
    color: '#ccc',
    fontSize: 14,
    lineHeight: 20,
  },
  costInfo: {
    backgroundColor: '#2d1b69',
    borderRadius: 10,
    padding: 15,
    marginTop: 15,
    alignItems: 'center',
  },
  costText: {
    color: '#FFD700',
    fontSize: 14,
    fontWeight: 'bold',
  },
  button: {
    backgroundColor: '#4CAF50',
    borderRadius: 10,
    padding: 15,
    alignItems: 'center',
    marginTop: 25,
  },
  buttonDisabled: {
    backgroundColor: '#666',
  },
  buttonText: {
    color: '#fff',
    fontSize: 18,
    fontWeight: 'bold',
  },
});

export default TaskScreen;